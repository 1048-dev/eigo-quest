/**
 * run19 QA: ふつうの ビルド（E2E なし）・おためしモードで、スマホの 大きさの ブラウザが レッスンと テストを さいごまで あそぶ。
 *
 *   npx tsx scripts/qa-play.ts                 # next build（ふつう）→ 確認用 DB（5544）→ next start → ぜんぶ
 *   npx tsx scripts/qa-play.ts --skip-build    # いまの .next を つかう
 *   npx tsx scripts/qa-play.ts --only lessons  # レッスンだけ（tests でも）
 *   npx tsx scripts/qa-play.ts --lessons 1,30 --tests mini-1-5,boss-1-30   # えらんで
 *   npx tsx scripts/qa-play.ts --workers 4     # いっしょに うごかす ブラウザの 数（既定 3）
 *   npx tsx scripts/qa-play.ts --resume        # まえの けっか（.tmp/qa-play/results.json）の PASS は とばして のこりだけ
 *   npx tsx scripts/qa-play.ts --base http://localhost:3000 --db <url>   # うごいて いる サーバーと DB（5544）を つかう
 *
 * あそぶ もの:
 *  - レッスン 1〜30 と、どの ワールドも 1・10・20・30 ばんめの レッスン（scripts/lib/e2eRobot.ts の playLesson ＋ prodRobot.ts の lessonOracle）
 *  - どの ワールドも まとめテスト（mini）5 つと ボステスト 1 つ（playTestProd）。答える 子は「書けない 子」:
 *      1・2年（L1〜400）: スペル（タイプ）は まちがえる。そもそも スペルが 出たら 失敗（1・2年は タイプなし）
 *      3・4年（L401〜800）: スペルは まちがえる（ゲートを スペルで きめない）
 *      5・6年（L801〜）: ぜんぶ できる（文を 書くのは 5年から）
 *    それでも ごうかく して つぎの レッスンが ひらく こと。
 * どの レッスン・テストも あたらしい おためし学習者（ブラウザの cookie）で、それまでの きろくは DB に 入れて おく（ゲートは 合格・
 * きのう クリア）。下の メニューは ロボットの ときだけ pointer-events を 切る（アプリには 手を 入れない）。
 * けっかは docs/run19/QA.md（表）と .tmp/qa-play/results.json。失敗の スクリーンショットは .tmp/qa-play/。
 * ANTHROPIC_API_KEY は 空（かいわは 台本の エンジン）。ひみつの 値は 出さない。
 */
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { PrismaClient } from "@prisma/client";
import type { Browser, Page } from "playwright";
import { chromium, LAUNCH_OPTS } from "./lib/browserLaunch";
import { FAKE_MEDIA, callLog, playLesson } from "./lib/e2eRobot";
import { lessonOracle, playTestProd } from "./lib/prodRobot";
import { argOf, ensureServer } from "./lib/checkServer";
import { isWin } from "./lib/checkKit";
import { NEXT_BUILD } from "./lib/buildCmd";
import { pcLoadLines, pcLoadNote, startPcLoad } from "./lib/pcLoad";
import { ASSESSMENTS, TOTAL_LESSONS, getAssessment, getLesson } from "../src/lib/curriculum";
import { buildLessonFlow, type Question } from "../src/lib/curriculum/questions";
import { CURRICULUM_RULES } from "../src/lib/domain/config";

const ROOT = path.resolve(__dirname, "..");
// FINAL 1: --all ＝ 1,200 レッスン ぜんぶ ＋ ぜんぶの テスト（まとめ・ボス・アリーナ（ミックス）・ふくしゅうクエスト）。
//   けっかは docs/final/QA.md と .tmp/qa-final/。--max-minutes N: N 分を すぎたら あたらしい ものを はじめずに おわる（--resume で つづき）
const ALL = process.argv.includes("--all");
const WORK = path.join(ROOT, ".tmp", ALL ? "qa-final" : "qa-play");
// --doc <path>: 改善ループの けっかを べつの ファイルに（run19 の QA.md を 上書きしない）
const DOC = path.resolve(ROOT, argOf("doc") ?? (ALL ? path.join("docs", "final", "QA.md") : path.join("docs", "run19", "QA.md")));
const MAX_MS = Number(argOf("max-minutes", "0")) * 60_000;
const PHONE = { width: 390, height: 844 };
const WORKERS = Math.max(1, Number(argOf("workers", "3")));
const ONLY = argOf("only");
const PER_WORLD = CURRICULUM_RULES.lessonsPerWorld;

/** ロボットの ときだけ: 下の メニュー（BottomNav の fixed な nav）を おせなく する */
const NAV_OFF = `(() => {
  const add = () => { if (document.getElementById("qa-nav-off")) return; const s = document.createElement("style"); s.id = "qa-nav-off";
    s.textContent = "nav.fixed.bottom-0, nav.fixed.bottom-0 * { pointer-events: none !important; }"; (document.head || document.documentElement).appendChild(s); };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", add); else add();
})();`;

const gradeOf = (n: number) => Math.min(6, Math.floor((n - 1) / 200) + 1);

// ---------------------------------------------------------------------------
// あそぶ もの
// ---------------------------------------------------------------------------
function lessonTargets(): number[] {
  const list = argOf("lessons");
  if (list) return list.split(",").map(Number).filter((n) => getLesson(n));
  if (ALL) return Array.from({ length: TOTAL_LESSONS }, (_, i) => i + 1).filter((n) => getLesson(n));
  const set = new Set<number>();
  for (let n = 1; n <= 30; n++) set.add(n);
  for (let w = 0; w * PER_WORLD < TOTAL_LESSONS; w++) for (const k of [1, 10, 20, 30]) set.add(w * PER_WORLD + k);
  return [...set].filter((n) => n <= TOTAL_LESSONS && getLesson(n)).sort((a, b) => a - b);
}
function testTargets(): string[] {
  const list = argOf("tests");
  if (list) return list.split(",").filter((id) => getAssessment(id));
  // --all: ゲート（まとめ・ボス）→ アリーナ → ふくしゅうクエスト の じゅん
  const order: Record<string, number> = { MINI: 0, BOSS: 0, ARENA: 1, DAILY_CHECK: 2 };
  if (ALL) return [...ASSESSMENTS].sort((a, b) => order[a.kind] - order[b.kind] || a.rangeEnd - b.rangeEnd || a.rangeStart - b.rangeStart).map((a) => a.id);
  return ASSESSMENTS.filter((a) => a.kind === "MINI" || a.kind === "BOSS").sort((a, b) => a.rangeEnd - b.rangeEnd).map((a) => a.id);
}

// ---------------------------------------------------------------------------
// けっか
// ---------------------------------------------------------------------------
interface Row { kind: "lesson" | "test"; target: string; grade: number; ok: boolean; result: string; detail: string; sec: number; problems: string[] }
const rows: Row[] = [];
let resumed = 0;

// ---------------------------------------------------------------------------
// おためし学習者 と それまでの きろく
// ---------------------------------------------------------------------------
const sha = (s: string) => createHash("sha256").update(s).digest("hex");
const yesterday = () => new Date(Date.now() - 36 * 3600_000).toLocaleDateString("sv-SE", { timeZone: process.env.APP_TIMEZONE || "Asia/Tokyo" });

async function seedProgress(db: PrismaClient, userId: string, lessonsBefore: number) {
  const day = yesterday();
  const at = new Date(Date.now() - 36 * 3600_000);
  if (lessonsBefore > 0) {
    await db.lessonProgress.createMany({
      data: Array.from({ length: lessonsBefore }, (_, i) => ({ userId, lessonNo: i + 1, status: "COMPLETED" as const, completedAt: at, completedOn: day, quizScore: 1, speedListeningBest: 1 })),
      skipDuplicates: true,
    });
  }
  const gates = ASSESSMENTS.filter((a) => (a.kind === "MINI" || a.kind === "BOSS") && a.rangeEnd <= lessonsBefore);
  if (gates.length) {
    await db.testAttempt.createMany({ data: gates.map((a) => ({ userId, assessmentId: a.id, source: "NORMAL" as const, score: 1, passed: true, isFirstAttempt: true, takenOn: day, createdAt: at })) });
  }
}

interface Tab { page: Page; errors: string[]; close: () => Promise<void>; userId: string }
async function newTrial(browser: Browser, base: string, db: PrismaClient): Promise<Tab> {
  const ctx = await browser.newContext({ viewport: PHONE, deviceScaleFactor: 2, isMobile: true, hasTouch: true, locale: "ja-JP", timezoneId: "Asia/Tokyo" });
  ctx.setDefaultTimeout(30_000);
  ctx.setDefaultNavigationTimeout(90_000);
  await ctx.addInitScript({ content: FAKE_MEDIA });
  await ctx.addInitScript({ content: NAV_OFF });
  const page = await ctx.newPage();
  const errors: string[] = [];
  let navAt = Date.now();
  page.on("request", (r) => { if (r.isNavigationRequest() && r.frame() === page.mainFrame()) navAt = Date.now(); });
  // 改善ループ 24: #418 が どの 画面で・いつ 出たか のこす
  page.on("pageerror", (e) => errors.push(`pageerror（${new URL(page.url()).pathname}・ひらいて から ${Date.now() - navAt} ms）: ${e.message.slice(0, 200)}`));
  page.on("console", (m) => {
    if (m.type() !== "error") return;
    const t = m.text();
    if (/^Failed to load resource|Failed to fetch RSC payload/.test(t)) return;
    errors.push(`console.error: ${t.slice(0, 200)}`);
  });
  page.on("response", (r) => { if (r.status() >= 500) errors.push(`${r.status()} ${r.request().method()} ${new URL(r.url()).pathname}`); });
  // FINAL 8 から おためしの 子は 同じ IP で 1時間 30人まで → 確認用 DB（5544）の その 数だけ 0 に する
  await db.rateLimitBucket.deleteMany({ where: { key: { startsWith: "trial-create:" } } });
  try {
    await page.goto(`${base}/welcome`, { waitUntil: "domcontentloaded" });
    await page.getByRole("button", { name: "おためしで あそぶ" }).click({ timeout: 60_000 });
    await page.waitForURL(/\/map$/, { timeout: 60_000, waitUntil: "commit" });
  } catch (e) {
    const shotPath = await failShot(page, `trial-${Date.now()}`);
    await ctx.close().catch(() => undefined);
    throw new Error(`おためしで あそぶ → マップに 行けない: ${callLog(e)} 📷 ${shotPath}`);
  }
  // マップの API が ぜんぶ おわるまで まつ。cookie が とちゅうで かわったら（おためし学習者が いくつも できた）アプリの 問題
  const first = (await ctx.cookies()).find((x) => x.name === "eq_trial_learner")?.value ?? "";
  await page.waitForLoadState("networkidle", { timeout: 30_000 }).catch(() => undefined);
  const after = (await ctx.cookies()).find((x) => x.name === "eq_trial_learner")?.value ?? "";
  if (!first || first !== after) errors.push(`おためしの cookie が マップを ひらいた あとで ${first ? "かわった" : "入った"}（おためし学習者が いくつも できる）`);
  let userId = "";
  for (let i = 0; i < 40 && !userId; i++) {
    const c = (await ctx.cookies()).find((x) => x.name === "eq_trial_learner");
    if (c) userId = (await db.user.findFirst({ where: { trialTokenHash: sha(c.value) }, select: { id: true } }))?.id ?? "";
    if (!userId) await page.waitForTimeout(250);
  }
  if (!userId) throw new Error("おためし学習者が DB に できない");
  return { page, errors, userId, close: () => ctx.close() };
}

/**
 * 失敗の しょうこ。ループ 9 で L359 の スクリーンショットが のこらなかった（PC が 重くて 15秒で とれず、だまって すてて いた・
 * つぎの 回が おなじ 名前で 上書き）→ 回ごとの フォルダ（--doc の 名前）に、とれる まで 3回（さいごは 45秒・アニメなし）。
 * とれなくても その とき の URL・見出し・画面の 文字・ボタンを .txt に のこし、表には「📷 なし」と 書く（ない ファイルを さない）。
 */
const SHOT_DIR = path.join(WORK, path.basename(DOC, ".md"));
async function failShot(page: Page, name: string): Promise<string> {
  mkdirSync(SHOT_DIR, { recursive: true });
  const stamp = new Date().toISOString().replace(/[:.]/g, "-").slice(11, 19);
  const base = path.join(SHOT_DIR, `fail-${name}-${stamp}`);
  const rel = (f: string) => path.relative(ROOT, f).replace(/\\/g, "/");
  let shot = "";
  let why = "";
  for (const timeout of [15_000, 30_000, 45_000]) {
    try {
      await page.screenshot({ path: `${base}.png`, fullPage: false, timeout, animations: "disabled", caret: "hide" });
      shot = rel(`${base}.png`);
      break;
    } catch (e) {
      why = (e as Error).message.split("\n")[0].slice(0, 120);
      if (page.isClosed()) break;
    }
  }
  const info = await Promise.race([
    // 改善ループ 12: 関数で わたすと tsx の __name が 入って ブラウザで「__name is not defined」（ループ 12 の L225 で 文字が とれなかった）→ 文字列で わたす
    page.evaluate<string>(`(() => {
      const vis = (el) => { const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
      const buttons = [...document.querySelectorAll("button")].filter(vis).map((b) => (b.textContent || "").trim().slice(0, 40) + (b.disabled ? "（おせない）" : ""));
      return ["URL: " + location.href, "見出し: " + [...document.querySelectorAll("h1,h2")].map((h) => (h.textContent || "").trim()).join(" / "),
        "ボタン: " + buttons.join(" | "), "", ((document.body && document.body.innerText) || "").slice(0, 4000)].join("\\n");
    })()`),
    new Promise<string>((res) => setTimeout(() => res("（画面の 文字も 30秒で とれなかった）"), 30_000)),
  ]).catch((e) => `（画面の 文字が とれない: ${(e as Error).message.slice(0, 120)}）`);
  // 改善ループ 13: その 前 3分の PC の ようす（scripts/lib/pcLoad.ts）
  writeFileSync(`${base}.txt`, `${shot ? "" : `スクリーンショット なし: ${why}\n`}${pcLoadNote()}\n${pcLoadLines()}\n\n${info}\n`);
  return `${shot ? `${shot}（📝 ${rel(`${base}.txt`)}）` : `なし（${why}）📝 ${rel(`${base}.txt`)}`} 🖥 ${pcLoadNote()}`;
}

// ---------------------------------------------------------------------------
// 1 つ あそぶ
// ---------------------------------------------------------------------------
async function runLesson(browser: Browser, base: string, db: PrismaClient, n: number): Promise<Row> {
  const t0 = Date.now();
  const row: Row = { kind: "lesson", target: `L${n}`, grade: gradeOf(n), ok: false, result: "", detail: "", sec: 0, problems: [] };
  let tab: Tab | null = null;
  try {
    tab = await newTrial(browser, base, db);
    await seedProgress(db, tab.userId, n - 1);
    await tab.page.goto(`${base}/lesson/${n}`, { waitUntil: "domcontentloaded" });
    const kinds = buildLessonFlow(getLesson(n)!).map((s) => s.kind);
    const oracle = lessonOracle(n);
    const r = await playLesson(tab.page, n, kinds, oracle);
    if (oracle.skipped) r.notes.push(`PC が 重くて 時間切れで とばされた 問題 ${oracle.skipped}`);
    if (oracle.skipped > 2) row.problems.push(`時間切れで とばされた 問題 ${oracle.skipped}`);
    const saved = await db.lessonProgress.findUnique({ where: { userId_lessonNo: { userId: tab.userId, lessonNo: n } } });
    if (r.resultTitle !== `Lesson ${n} クリア！`) row.problems.push(`クリア画面が「${r.resultTitle}」`);
    if (!/🪙 \+\d+/.test(r.coinsText)) row.problems.push(`コインが 出ない（${r.coinsText}）`);
    if (saved?.status !== "COMPLETED") row.problems.push("DB に クリアが のこらない");
    if (r.quizFlashes.ng > 0) row.problems.push(`正しく こたえたのに ❌ ${r.quizFlashes.ng}: ${r.quizFlashes.wrong.slice(0, 3).join(" / ")}`);
    if (r.quizFlashes.late > 2) row.problems.push(`時間切れ ${r.quizFlashes.late}`);
    if (r.conversationTurns < 1) row.problems.push("かいわが 0 ターン");
    if (tab.errors.length) row.problems.push(...tab.errors.slice(0, 3));
    row.result = r.resultTitle;
    row.detail = [`⭕${r.quizFlashes.ok}${r.quizFlashes.late ? ` ⏱${r.quizFlashes.late}` : ""}`, ...r.steps.map((s) => `${s.kind}:${s.detail}`), ...r.notes].join(" / ");
    if (row.problems.length) row.detail += ` 📷 ${await failShot(tab.page, `L${n}`)}`;
  } catch (e) {
    row.problems.push(`とちゅうで 止まった: ${callLog(e)}`);
    if (tab) { row.problems.push(...tab.errors.slice(0, 2)); row.detail = `📷 ${await failShot(tab.page, `L${n}`)}`; }
  } finally {
    await tab?.close().catch(() => undefined);
  }
  row.ok = row.problems.length === 0;
  row.sec = Math.round((Date.now() - t0) / 1000);
  return row;
}

/** 書けない 子: 1〜4年は スペル（タイプ）が できない */
const cannotDo = (grade: number) => (q: Question) => grade <= 4 && q.type === "spell";

async function runTest(browser: Browser, base: string, db: PrismaClient, id: string): Promise<Row> {
  const t0 = Date.now();
  const a = getAssessment(id)!;
  const grade = gradeOf(a.rangeEnd);
  const row: Row = { kind: "test", target: id, grade, ok: false, result: "", detail: "", sec: 0, problems: [] };
  let tab: Tab | null = null;
  try {
    tab = await newTrial(browser, base, db);
    await seedProgress(db, tab.userId, a.rangeEnd);
    // ゲートの テストは「その 範囲の さいごの レッスンを クリア」して いれば ひらく（その ゲートは まだ 合格して いない）
    await db.testAttempt.deleteMany({ where: { userId: tab.userId, assessmentId: id } });
    const page = tab.page;
    const arena = a.kind === "ARENA";
    const memories = arena ? new Map((await db.itemMemory.findMany({ where: { userId: tab.userId } })).map((m) => [m.itemId, { ...m }])) : undefined;
    const r = await playTestProd(page, () => page.goto(`${base}/test/${id}${arena ? "?mode=MIXED" : ""}`, { waitUntil: "domcontentloaded" }), { wrongIf: cannotDo(grade), arenaMode: arena ? "MIXED" : undefined, memories });
    const spell = r.questions.filter((q) => q.type === "spell").length;
    const missed = r.questions.filter(cannotDo(grade)).length;
    if (grade <= 2 && spell > 0) row.problems.push(`1・2年の テストに スペル ${spell} 問`);
    if (r.title !== "ごうかく！") row.problems.push(`書けない 子が 合格できない（${r.rate}）`);
    if (r.offline) row.problems.push("サーバーで なく オフラインの 出題");
    if (a.unlocksLesson && !r.unlock.includes(`Lesson ${a.unlocksLesson}`)) row.problems.push(`Lesson ${a.unlocksLesson} が ひらかない（${r.unlock || "表示なし"}）`);
    const passed = await db.testAttempt.findFirst({ where: { userId: tab.userId, assessmentId: id, ...(arena ? { source: "ARENA" as const } : { passed: true }) } });
    if (!passed) row.problems.push(arena ? "DB に アリーナの きろくが のこらない" : "DB に 合格が のこらない");
    if (tab.errors.length) row.problems.push(...tab.errors.slice(0, 3));
    row.result = `${r.title} ${r.rate}`;
    row.detail = `${r.answered} 問（${Object.entries(r.types).map(([k, v]) => `${k} ${v}`).join("・")}）${missed ? `・できない 問題 ${missed}（まちがえた）` : ""}${r.unlock ? `・${r.unlock}` : ""}`;
    if (row.problems.length) row.detail += ` 📷 ${await failShot(page, id)}`;
  } catch (e) {
    row.problems.push(`とちゅうで 止まった: ${callLog(e)}`);
    if (tab) { row.problems.push(...tab.errors.slice(0, 2)); row.detail = `📷 ${await failShot(tab.page, id)}`; }
  } finally {
    await tab?.close().catch(() => undefined);
  }
  row.ok = row.problems.length === 0;
  row.sec = Math.round((Date.now() - t0) / 1000);
  return row;
}

// ---------------------------------------------------------------------------
// ひょう
// ---------------------------------------------------------------------------
const KIND_JA: Record<string, string> = { BOSS: "ボス", MINI: "まとめ", ARENA: "アリーナ", DAILY_CHECK: "ふくしゅう" };
const cell = (s: string) => s.replace(/\|/g, "／").replace(/\r?\n/g, " ");
function writeDoc(startedAt: Date, sec: number) {
  const sorted = [...rows].sort((x, y) => (x.kind === y.kind ? 0 : x.kind === "lesson" ? -1 : 1) || (x.kind === "lesson" ? Number(x.target.slice(1)) - Number(y.target.slice(1)) : (getAssessment(x.target)!.rangeEnd - getAssessment(y.target)!.rangeEnd)));
  const ng = rows.filter((r) => !r.ok);
  const lessons = rows.filter((r) => r.kind === "lesson");
  const tests = rows.filter((r) => r.kind === "test");
  const lines = [
    ALL ? "# FINAL QA: 1,200 レッスン ぜんぶ と ぜんぶの テストを スマホで さいごまで あそぶ（scripts/qa-play.ts --all）" : "# run19 QA: スマホで さいごまで あそぶ（scripts/qa-play.ts）",
    "",
    `- 日時: ${startedAt.toISOString()}（${Math.round(sec / 60)} 分・ブラウザ ${WORKERS} つ）${resumed ? `・--resume（おなじ ビルドの まえの 回の PASS ${resumed} こを のこし、のこりを この 回で あそんだ）` : ""}`,
    "- ビルド: ふつうの next build（E2E なし・正解の しかけ なし）／ next start ／ 確認用 DB（5544）／ ANTHROPIC_API_KEY なし（かいわは 台本の エンジン）",
    `- 画面: ${PHONE.width}×${PHONE.height}（スマホ・タッチ）／ おためしモード（レッスン・テスト ごとに あたらしい おためし学習者。それまでの きろくは DB に 入れる）`,
    "- ロボット: scripts/lib/e2eRobot.ts の playLesson ＋ scripts/lib/prodRobot.ts の lessonOracle / playTestProd。下の メニューは ロボットの ときだけ pointer-events: none",
    "- テストの 子: 1・2年は 書けない（スペルは まちがえる・1・2年の ゲートに スペルが あれば 失敗）／ 3・4年も スペルは まちがえる（ゲートを スペルで きめない）／ 5・6年は ぜんぶ できる",
    ...(ALL ? ["- テスト: まとめ・ボス（ゲート）・アリーナ（ミックス。ごうかく と DB の ARENA きろく）・ふくしゅうクエスト（DAILY_CHECK）。--resume の ときは まえの 回の PASS も のこる"] : []),
    `- けっか: **${ng.length === 0 ? "ぜんぶ PASS" : `${ng.length} こ FAIL`}**（レッスン ${lessons.filter((r) => r.ok).length}/${lessons.length}・テスト ${tests.filter((r) => r.ok).length}/${tests.length}）`,
    "",
    "| しゅるい | もの | 学年 | けっか | 画面の けっか | くわしく | 秒 |",
    "|---|---|---|---|---|---|---|",
    ...sorted.map((r) => `| ${r.kind === "lesson" ? "レッスン" : KIND_JA[getAssessment(r.target)!.kind]} | ${r.target} | ${r.grade} | ${r.ok ? "PASS" : "**FAIL**"} | ${cell(r.result)} | ${cell([...r.problems.map((p) => `❗${p}`), r.detail].filter(Boolean).join(" ").slice(0, 900))} | ${r.sec} |`),
    "",
  ];
  mkdirSync(path.dirname(DOC), { recursive: true });
  writeFileSync(DOC, lines.join("\n"));
  mkdirSync(WORK, { recursive: true });
  writeFileSync(path.join(WORK, "results.json"), JSON.stringify(sorted, null, 1));
}

async function main() {
  const startedAt = new Date();
  // 確認用の サーバーに 本番の 設定を もちこまない（合い言葉・Blob・AI）
  Object.assign(process.env, { SITE_ACCESS_PASSWORD: "", BLOB_READ_WRITE_TOKEN: "", ANTHROPIC_API_KEY: "", E2E: "0", SKIP_DAILY_LOCK: "" });
  if (!argOf("base") && !process.argv.includes("--skip-build")) {
    console.log("$ next build（ふつう）");
    const b = spawnSync(NEXT_BUILD[0], NEXT_BUILD.slice(1), { cwd: ROOT, stdio: "inherit", shell: isWin, timeout: 1_800_000, env: { ...process.env, E2E: "0" } });
    if (b.status !== 0) throw new Error("next build に 失敗");
  }
  const server = await ensureServer(3460, "qa-play");
  const dbUrl = server.db ?? argOf("db");
  if (!dbUrl) throw new Error("確認用 DB（5544）の URL が ない（--base の ときは --db も）");
  if (/:5432\//.test(dbUrl)) throw new Error("5432 は つかわない");
  const db = new PrismaClient({ datasources: { db: { url: dbUrl } } });
  // --resume: まえの けっか（.tmp/qa-play/results.json）の PASS は のこして、のこり（と FAIL）だけ あそぶ
  const resultsFile = path.join(WORK, "results.json");
  if (process.argv.includes("--resume") && existsSync(resultsFile)) {
    for (const r of JSON.parse(readFileSync(resultsFile, "utf8")) as Row[]) if (r.ok) rows.push(r);
    resumed = rows.length;
    console.log(`  まえの PASS ${rows.length} こを のこす`);
  }
  const have = new Set(rows.map((r) => r.target));
  type Job = (b: Browser) => Promise<Row>;
  const jobs: { target: string; run: Job }[] = [];
  if (ONLY !== "tests") for (const n of lessonTargets()) jobs.push({ target: `L${n}`, run: (b) => runLesson(b, server.base, db, n) });
  if (ONLY !== "lessons") for (const id of testTargets()) jobs.push({ target: id, run: (b) => runTest(b, server.base, db, id) });
  let stopped = false;
  let crashStreak = 0;
  const CRASH = /Target page, context or browser has been closed|browser has disconnected|Browser closed/;
  const crashed = (r: Row, b: Browser) => !r.ok && (!b.isConnected() || r.problems.some((p) => CRASH.test(p)));
  const DB_DOWN = /P1001|Can't reach database server|Invalid `db\.\w+\.\w+\(\)` invocation/;
  const dbDown = (r: Row) => !r.ok && r.problems.some((p) => DB_DOWN.test(p));
  const waitDb = async (client: PrismaClient): Promise<boolean> => {
    for (let i = 0; i < 18; i++) {
      try { await client.$queryRaw`SELECT 1`; return true; } catch { await new Promise((res) => setTimeout(res, 10_000)); }
    }
    return false;
  };
  /** ふつうの chromium（scripts/lib/browserLaunch.ts。headless-shell は そとから とめられる）。立ちあがらなければ すこし まって やりなおす */
  const launch = async (): Promise<Browser> => {
    for (let i = 0; ; i++) {
      try { return await chromium.launch(LAUNCH_OPTS); } catch (e) {
        if (i >= 4) throw e;
        console.log(`↻ ブラウザが 立ちあがらない（${(e as Error).message.slice(0, 80)}）→ ${10 * (i + 1)} 秒 まって やりなおす`);
        await new Promise((res) => setTimeout(res, 10_000 * (i + 1)));
      }
    }
  };
  const todo = jobs.filter((j) => !have.has(j.target));
  console.log(`▶ qa-play: ${todo.length} こ（ぜんぶで ${jobs.length}・ブラウザ ${WORKERS}）`);
  const stopPc = startPcLoad(path.join(SHOT_DIR, "pc-load.csv"));
  try {
    let next = 0;
    let done = 0;
    await Promise.all(Array.from({ length: WORKERS }, async () => {
      // ブラウザは 1 つずつ・ときどき（30 こ ごと）あたらしく する（ながく うごかすと Playwright の 通信が こわれる ことが あった）
      let browser: Browser | null = null;
      let used = 0;
      try {
        while (next < todo.length && !stopped) {
          // --max-minutes を すぎた・.tmp/qa-final/STOP（ファイル）が ある → あたらしい ものを はじめずに おわる（--resume で つづき）
          if ((MAX_MS && Date.now() - startedAt.getTime() > MAX_MS) || existsSync(path.join(WORK, "STOP"))) { stopped = true; break; }
          const job = todo[next++];
          if (!browser || used >= 30 || !browser.isConnected()) {
            await browser?.close().catch(() => undefined);
            browser = await launch();
            used = 0;
          }
          used++;
          let r = await job.run(browser);
          // ブラウザごと おちた（PC の メモリが たりない・そとから とめられた）→ アプリの 問題では ないので たてなおして やりなおす（2 回まで）
          for (let k = 1; k <= 2 && crashed(r, browser); k++) {
            console.log(`↻ ${job.target}: ブラウザが おちた ので たてなおして やりなおす（${k}）`);
            await browser.close().catch(() => undefined);
            await new Promise((res) => setTimeout(res, 5_000 * k));
            browser = await launch();
            used = 1;
            r = await job.run(browser);
          }
          // 改善ループ 19: 確認用 DB（5544）が とまった（P1001・ロボットの `db.…` が つながらない）→ アプリでは なく この PC の 問題。
          // ループ 19 の さいしょの QA は メモリ 13 MB の とき DB が とまり、つづく 20 こが「とちゅうで 止まった」に なった。
          // DB が もどるまで まって（さいだい 3分）1 回だけ やりなおす。それでも だめなら「確認用 DB」と 書いて のこす。
          if (dbDown(r)) {
            console.log(`↻ ${job.target}: 確認用 DB に つながらない → もどるまで まって やりなおす`);
            if (await waitDb(db)) r = await job.run(browser);
            if (dbDown(r)) r.problems.unshift("（確認用 DB が とまった ため。アプリの 失敗 とは かぎらない）");
          }
          if (crashed(r, browser)) {
            // それでも おちる: きろくに のこさない（--resume で やりなおす）。つづけて 10 こ おちたら PC が あぶないので とめる
            if (++crashStreak >= 10) { stopped = true; console.log("⏸ ブラウザが つづけて おちる ので とめる（--resume で つづき）"); break; }
            console.log(`… ${job.target}: ブラウザが おちて あそべない（あとで --resume）`);
            continue;
          }
          crashStreak = 0;
          rows.push(r);
          done++;
          console.log(`${r.ok ? "✔" : "✖"} [${done}/${todo.length}] ${r.target}（${r.sec}s）${r.ok ? "" : `\n    ${r.problems.join("\n    ").slice(0, 800)}`}`);
          writeDoc(startedAt, (Date.now() - startedAt.getTime()) / 1000);
        }
      } finally {
        await browser?.close().catch(() => undefined);
      }
    }));
  } finally {
    stopPc();
    // さきに サーバーと DB を とめる（disconnect が ほかの レーンの とちゅうの 問い合わせで まつ ことが ある）
    await server.stop();
    await Promise.race([db.$disconnect(), new Promise((res) => setTimeout(res, 10_000))]);
  }
  writeDoc(startedAt, (Date.now() - startedAt.getTime()) / 1000);
  const ng = rows.filter((r) => !r.ok);
  if (stopped) console.log(`\n⏸ --max-minutes で とめた: のこり ${jobs.length - rows.length} こ（--resume で つづき）`);
  console.log(`\nCHECK-SUMMARY: qa-play ${ng.length === 0 ? "OK" : "NG"} ${rows.length - ng.length}/${rows.length}`);
  for (const r of ng) console.log(`  ✖ ${r.target}: ${r.problems.join(" / ").slice(0, 300)}`);
  process.exitCode = ng.length === 0 ? 0 : 1;
}

main().catch((e) => {
  console.error(`エラー: ${(e as Error)?.stack ?? e}`);
  process.exit(1);
});
