/**
 * run19 本番の 確認: デプロイした サイトで（ふつうの ビルド・合い言葉あり・ANTHROPIC_API_KEY なし = 台本の かいわ）
 *   1. おためしで レッスン1 を さいごまで（先生の 授業 → … → かいわ → クリア）
 *   2. レッスン1 の かいわが 筋が とおって いるか（相手は 1人の キャラ・ほかの なまえを 名のらない・子どもに 相手の なまえを 名のらせない・
 *      2人の セリフを つながない・とちゅうで さよならしない・めあてに「AI」が ない・Good job! を いわない）
 *   3. レッスン2〜5 を クリア（レッスンの さいごに 画面が よぶ API）→ まとめテスト mini-1-5 を「書けない・よめない 子」で → ごうかく・Lesson 6 が ひらく
 *
 *   npx tsx scripts/run19-prod-verify.ts [--secrets <path>]
 *
 * ひみつ（合い言葉など）は 画面にも ログにも 出さない。けっかは docs/run19/prod-verify.md。
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import type { Page } from "playwright";
import { chromium } from "./lib/browserLaunch";
import { FAKE_MEDIA, callLog, playLesson } from "./lib/e2eRobot";
import { lessonOracle, playTestProd } from "./lib/prodRobot";
import { argOf } from "./lib/checkServer";
import { getLesson } from "../src/lib/curriculum";
import { buildLessonFlow, type Question } from "../src/lib/curriculum/questions";

const ROOT = path.resolve(__dirname, "..");
const SECRETS = argOf("secrets") ?? path.join(os.homedir(), "Desktop", "eigo-quest-secrets.txt");
const SHOTS = path.join(ROOT, "docs", "run19", "screens", "prod");
const DOC = path.join(ROOT, "docs", "run19", "prod-verify.md");
const PHONE = { width: 390, height: 844 };

function readSecrets(file: string): Record<string, string> {
  if (!existsSync(file)) throw new Error("ひみつファイルが ない");
  const out: Record<string, string> = {};
  for (const line of readFileSync(file, "utf8").split(/\r?\n/)) {
    const m = /^([A-Z][A-Z0-9_]*)=(.*)$/.exec(line.trim());
    if (m) out[m[1]] = m[2].trim().replace(/^"(.*)"$/, "$1");
  }
  return out;
}
const S = readSecrets(SECRETS);
const BASE = (S.APP_BASE_URL ?? "").replace(/\/+$/, "");
const PASSWORD = S.SITE_ACCESS_PASSWORD ?? "";
const SECRET_VALUES = Object.entries(S).filter(([k, v]) => v.length >= 8 && k !== "APP_BASE_URL" && k !== "SUPABASE_REGION" && k !== "STORAGE_DRIVER").map(([, v]) => v);
const mask = (s: string) => SECRET_VALUES.reduce((t, v) => t.split(v).join("***"), s);

const results: { label: string; ok: boolean; detail?: string }[] = [];
const report: string[] = [];
function check(label: string, ok: boolean, detail?: unknown) {
  const d = detail === undefined ? undefined : mask(typeof detail === "string" ? detail : JSON.stringify(detail)).slice(0, 800);
  results.push({ label, ok, detail: ok ? undefined : d });
  console.log(`${ok ? "✔" : "✖"} ${label}${!ok && d ? `\n    ${d}` : ""}`);
  return ok;
}
async function shot(page: Page, name: string) {
  mkdirSync(SHOTS, { recursive: true });
  await page.screenshot({ path: path.join(SHOTS, `${name}.png`), fullPage: false, timeout: 15_000 }).catch(() => undefined);
}

// ---------------------------------------------------------------------------
// かいわの 筋（src/lib/conversation/simulate.ts と おなじ 見かたを、本番の 画面の 文に）
// ---------------------------------------------------------------------------
const NAMES: Record<string, string> = { ハル: "Haru", リコ: "Riko", キコ: "Kiko", ビリモ: "Birimo", エマ: "Emma", エマ先生: "Emma", "エマ せんせい": "Emma" };
const NAME_RE = "(?:Ms\\.\\s+)?(Haru|Riko|Kiko|Birimo|Emma)";
const claimed = (t: string) => [...t.replace(/"[^"]*"/g, "").matchAll(new RegExp(`\\b(?:I'm|I am|My name is|Call me)\\s+${NAME_RE}\\b`, "g"))].map((m) => m[1]);

function conversationProblems(partnerJa: string, goal: string, log: string[], suggestions: string[][]): string[] {
  const p: string[] = [];
  // 画面の 見出しは 英語名（Haru）の ことも 日本語名（ハル）の ことも ある
  const english = new RegExp(`^${NAME_RE}$`).exec(partnerJa)?.[1];
  const partner = english ?? NAMES[partnerJa] ?? Object.entries(NAMES).find(([k]) => partnerJa.includes(k))?.[1];
  if (!partner) p.push(`相手の なまえが わからない（${partnerJa}）`);
  if (/AI/.test(goal)) p.push(`めあてに「AI」: ${goal}`);
  const kana = Object.entries(NAMES).filter(([, v]) => v === partner).map(([k]) => k.replace(/\s*せんせい|先生/, ""));
  if (partner && !kana.some((k) => goal.includes(k)) && !goal.includes(partner)) p.push(`めあてに 相手（${partner}）の なまえが ない: ${goal}`);
  const partnerLines = log.filter((l) => l.startsWith("PARTNER: ")).map((l) => l.slice(9));
  const childLines = log.filter((l) => l.startsWith("CHILD: ")).map((l) => l.slice(7));
  if (partnerLines.length < 2) p.push(`相手の セリフが すくない（${partnerLines.length}）`);
  if (childLines.length < 1) p.push("子どもの セリフが ない");
  partnerLines.forEach((t, i) => {
    for (const n of claimed(t)) if (n !== partner) p.push(`相手（${partner}）が「${t}」と ほかの なまえを 名のった`);
    if (new RegExp(`^${NAME_RE}[,!]|,\\s*${NAME_RE}[.!?]$`).test(t.replace(/"[^"]*"/g, ""))) p.push(`相手が 子どもを キャラの なまえで よんだ「${t}」`);
    if (/your turn/i.test(t)) p.push(`相手が「${t}」`);
    if (i < partnerLines.length - 1 && /See you next time|See you in World|Let's go to World/i.test(t)) p.push(`とちゅうで さよなら「${t}」`);
    if (/\bGood job!/.test(t)) p.push(`Good job!「${t}」`);
    if (/[぀-ヿ㐀-鿿]/.test(t)) p.push(`英語の セリフに 日本語「${t}」`);
    if (i > 0 && t === partnerLines[i - 1]) p.push(`おなじ セリフを くりかえした「${t}」`);
  });
  for (const t of childLines) for (const n of claimed(t)) if (n === partner) p.push(`子どもが 相手の なまえを 名のった「${t}」`);
  suggestions.forEach((list, k) => {
    for (const s of list) {
      for (const n of claimed(s)) p.push(`ターン${k + 1} の 候補で キャラの なまえ（${n}）を 名のらせる「${s}」`);
      if (/[―—]/.test(s)) p.push(`ターン${k + 1} の 候補が 2人の セリフ「${s}」`);
      if (s.split(/\s+/).length >= 4 && partnerLines.some((t) => t.toLowerCase() === s.toLowerCase())) p.push(`ターン${k + 1} の 候補が 相手の セリフ「${s}」`);
    }
  });
  return p;
}

/** 1年生の 子: 書けない（スペル）・英語の 文字が よめない（🔊 の ない 英語の 選択肢・英語の 文の 表示で 音が ない） */
const ENGLISH = /[A-Za-z]{2,}/;
const needsReading = (q: Question) =>
  (q.choices ?? []).some((c) => ENGLISH.test(c.label) && !c.audio) || (!!q.display && ENGLISH.test(q.display) && !q.audioText);
const cannotDo = (q: Question) => q.type === "spell" || needsReading(q);

async function main() {
  if (!/^https:\/\//.test(BASE) || !PASSWORD) throw new Error("ひみつファイルに APP_BASE_URL と SITE_ACCESS_PASSWORD が ない");
  console.log("▶ run19 本番の 確認（レッスン1・かいわ・mini-1-5）");
  const t0 = Date.now();
  const anon = await fetch(`${BASE}/welcome`, { redirect: "manual" });
  check(`合い言葉 なしでは /welcome ${anon.status}`, anon.status === 401, anon.status);
  const health = (await fetch(`${BASE}/api/health`).then((r) => r.json()).catch(() => null)) as { ok?: boolean; db?: { reachable?: boolean } } | null;
  check("/api/health ok・DB つながる", health?.ok === true && health?.db?.reachable === true, health);

  const browser = await chromium.launch({ args: ["--autoplay-policy=no-user-gesture-required"] });
  const ctx = await browser.newContext({ viewport: PHONE, deviceScaleFactor: 2, isMobile: true, hasTouch: true, locale: "ja-JP", timezoneId: "Asia/Tokyo" });
  ctx.setDefaultTimeout(30_000);
  ctx.setDefaultNavigationTimeout(90_000);
  await ctx.addInitScript({ content: FAKE_MEDIA });
  const page = await ctx.newPage();
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(`pageerror: ${e.message.slice(0, 200)}`));
  page.on("console", (m) => {
    if (m.type() !== "error") return;
    const t = m.text();
    if (/^Failed to load resource|Failed to fetch RSC payload/.test(t)) return;
    errors.push(`console.error: ${t.slice(0, 200)}`);
  });
  page.on("response", (r) => { if (r.status() >= 500) errors.push(`${r.status()} ${r.request().method()} ${new URL(r.url()).pathname}`); });
  try {
    // 合い言葉（画面で 入力。値は 出さない）
    await page.goto(`${BASE}/welcome`, { waitUntil: "domcontentloaded" });
    await page.getByLabel("合い言葉").fill(PASSWORD);
    await page.getByRole("button", { name: "入る" }).click();
    await page.waitForURL(/\/welcome$/);
    check("合い言葉で 入る（cookie eq_site_gate）", (await ctx.cookies()).some((c) => c.name === "eq_site_gate"));
    await page.getByRole("button", { name: "おためしで あそぶ" }).click({ timeout: 60_000 });
    await page.waitForURL(/\/map$/, { timeout: 60_000 });
    await page.getByRole("list", { name: "ぼうけんマップ" }).waitFor({ timeout: 45_000 });
    check("おためしで あそぶ → マップ", (await ctx.cookies()).some((c) => c.name === "eq_trial_learner"));

    // 1. レッスン1 を さいごまで
    try {
      await page.goto(`${BASE}/lesson/1`, { waitUntil: "domcontentloaded" });
      const kinds = buildLessonFlow(getLesson(1)!).map((s) => s.kind);
      const r = await playLesson(page, 1, kinds, lessonOracle(1));
      check(`レッスン1 ステップ ${r.steps.length}/${kinds.length}（${r.steps.map((s) => `${s.kind}:${s.detail}`).join(" / ")}）`, r.steps.length === kinds.length, r.steps);
      check(`先生の 授業 ${r.teacherSegments} パート`, r.teacherSegments > 3, r.teacherSegments);
      check(`クイズ・スピードリスニング ⭕ ${r.quizFlashes.ok}・❌ ${r.quizFlashes.ng}・時間切れ ${r.quizFlashes.late}`, r.quizFlashes.ng === 0 && r.quizFlashes.ok >= 8 && r.quizFlashes.late <= 2, r.quizFlashes);
      check(`クリア画面「${r.resultTitle}」${r.coinsText}`, r.resultTitle === "Lesson 1 クリア！" && /🪙 \+\d+/.test(r.coinsText), r);
      await shot(page, "lesson1-clear");
      // 2. かいわの 筋
      const log = r.conversationLog ?? [];
      const probs = conversationProblems(r.conversationPartner ?? "", r.conversationGoal ?? "", log, r.conversationSuggestions ?? []);
      check(`レッスン1 の かいわ（${r.conversationPartner}・${r.conversationTurns} ターン）の 筋が とおる`, r.conversationTurns >= 1 && probs.length === 0, probs);
      report.push("## レッスン1 の かいわ（本番の 画面）", "", `- 相手: ${r.conversationPartner}`, `- めあて: ${r.conversationGoal}`, "", "| だれ | セリフ |", "|---|---|",
        ...log.map((l) => { const [who, ...rest] = l.split(": "); return `| ${who === "PARTNER" ? r.conversationPartner : "子ども"} | ${rest.join(": ").replace(/\|/g, "／")} |`; }),
        "", "ターンごとの「こんなふうに いえるよ」:", "", ...(r.conversationSuggestions ?? []).map((s, k) => `- ターン${k + 1}: ${s.map((x) => `「${x}」`).join(" ")}`), "");
      console.log(`    かいわ:\n      ${log.join("\n      ")}`);
    } catch (e) {
      check("レッスン1（とちゅうで 止まった）", false, callLog(e));
      await shot(page, "fail-lesson1");
    }

    // 3. レッスン2〜5 → mini-1-5（書けない・よめない 子）
    try {
      for (const n of [2, 3, 4, 5]) {
        const quiz = buildLessonFlow(getLesson(n)!).find((s) => s.kind === "quiz");
        const logs = quiz && quiz.kind === "quiz" ? quiz.questions.map((q) => ({ itemId: q.itemId, skill: q.skill, questionType: q.type, correct: true, responseMs: 1500 })) : [];
        const c = (await page.evaluate(async ({ n, logs }) => {
          const res = await fetch(`/api/lessons/${n}/complete`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ quizScore: 1, speedListeningBest: 1, logs, conversationFinished: true }) });
          return { status: res.status, json: await res.json().catch(() => null) };
        }, { n, logs })) as { status: number; json: { ok?: boolean; nextTest?: string } | null };
        if (n === 5) check(`レッスン2〜5 を クリア → つぎは ${c.json?.nextTest}`, c.status === 200 && c.json?.ok === true && c.json?.nextTest === "mini-1-5", c);
        else if (c.status !== 200) check(`レッスン${n} の クリア API`, false, c);
      }
      const r = await playTestProd(page, async () => {
        await page.goto(`${BASE}/map`, { waitUntil: "domcontentloaded" });
        const node = page.locator('[data-stage="mini-1-5 AVAILABLE"]');
        await node.waitFor({ timeout: 45_000 });
        await node.click();
        await page.waitForURL(/\/test\/mini-1-5$/);
      }, { wrongIf: cannotDo });
      const spell = r.questions.filter((q) => q.type === "spell").length;
      const reading = r.questions.filter(needsReading).length;
      const missed = r.questions.filter(cannotDo).length;
      check(`mini-1-5: スペル ${spell} 問・よむ 問題 ${reading} 問（1年生の ゲートには 0）`, spell === 0 && reading === 0, r.questions.filter(cannotDo).map((q) => `${q.type}: ${q.promptJa}`));
      check(`mini-1-5 を 書けない 子で: ${r.answered} 問（${Object.entries(r.types).map(([k, v]) => `${k} ${v}`).join("・")}）・できない 問題 ${missed} → ${r.title}（${r.rate}）${r.unlock}`, r.title === "ごうかく！" && !r.offline && r.unlock.includes("Lesson 6"), r.title);
      report.push("## まとめテスト mini-1-5（書けない・よめない 子）", "", `- ${r.answered} 問: ${Object.entries(r.types).map(([k, v]) => `${k} ${v}`).join("・")}`, `- スペル ${spell}・よむ 問題 ${reading}・まちがえた（できない）${missed}`, `- けっか: ${r.title}（${r.rate}）${r.unlock}`, "");
      await shot(page, "mini-1-5-result");
    } catch (e) {
      check("mini-1-5（とちゅうで 止まった）", false, callLog(e));
      await shot(page, "fail-mini-1-5");
    }
    check("画面の エラー・5xx なし", errors.length === 0, errors.slice(0, 5));
  } finally {
    await browser.close();
  }
  const ng = results.filter((x) => !x.ok);
  const summary = `run19-prod-verify ${ng.length === 0 ? "OK" : "NG"} ${results.length - ng.length}/${results.length}（${Math.round((Date.now() - t0) / 1000)} 秒）`;
  mkdirSync(path.dirname(DOC), { recursive: true });
  writeFileSync(DOC, mask([
    "# run19 本番の 確認（scripts/run19-prod-verify.ts）", "",
    `- 日時: ${new Date().toISOString()}／スマホ 390×844／おためし／ANTHROPIC_API_KEY なし（台本の かいわ）`, `- けっか: **${summary}**`, "",
    ...results.map((x) => `- ${x.ok ? "✅" : "❌"} ${x.label}${x.detail ? `（${x.detail}）` : ""}`), "", ...report,
  ].join("\n")) + "\n");
  console.log(`\nCHECK-SUMMARY: ${summary}`);
  for (const x of ng) console.log(`  ✖ ${x.label} ${x.detail ?? ""}`);
  process.exitCode = ng.length === 0 ? 0 : 1;
}

main().catch((e) => {
  console.error(mask(`エラー: ${(e as Error)?.message ?? e}`));
  process.exit(1);
});
