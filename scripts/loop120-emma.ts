/**
 * 改善ループ 120: エマ先生の うごき（ループ 116〜119）を はじめて ブラウザで 見る（音なし・まどなし）。
 *
 *   npx tsx scripts/loop120-emma.ts                 # 使いすての DB（5544）＋ next start（.next は ビルドずみ）
 *   npx tsx scripts/loop120-emma.ts --only talk     # talk / play / tests を えらぶ
 *   npx tsx scripts/loop120-emma.ts --only play --lessons 71,2 --width 320
 *
 * - talk : L1 の 授業を ほんものの mp3 で 40 秒。ポーズ・まばたき・口の かたちを 50 ms ごとに きろく（音量 0 でも 再生は すすむ）
 * - play : レッスンを さいごまで（ロボット）。口の カード・うごこうの エマ・クイズの ⭕／❌ の よこの エマを 出た しゅんかんに とる
 * - tests: まとめテスト 1〜5 を ごうかく／ふごうかくで。けっかの エマ
 * スクリーンショットは .tmp/loop120
 */
import { createHash } from "node:crypto";
import { mkdirSync } from "node:fs";
import path from "node:path";
import { PrismaClient } from "@prisma/client";
import type { Browser, Page } from "playwright";
import { chromium, LAUNCH_OPTS } from "./lib/browserLaunch";
import { FAKE_MEDIA, playLesson, type LessonOracle } from "./lib/e2eRobot";
import { QUESTION_CARD, answerKnown, lessonOracle, playTestProd } from "./lib/prodRobot";
import { ASSESSMENTS, getLesson } from "../src/lib/curriculum";
import { buildLessonFlow, type Question } from "../src/lib/curriculum/questions";
import { localDate } from "../src/lib/domain/dates";
import { argOf, ensureServer } from "./lib/checkServer";

const OUT = path.resolve(".tmp/loop120");
const ONLY = argOf("only")?.split(",");
const want = (k: string) => !ONLY || ONLY.includes(k);
const LESSONS = (argOf("lessons") ?? "1,2,71,74").split(",").map(Number);
const WIDTH = Number(argOf("width") ?? "390");
const NAV_OFF = `(() => {
  const add = () => { const s = document.createElement("style"); s.textContent = "nav.fixed.bottom-0, nav.fixed.bottom-0 * { pointer-events: none !important; }"; (document.head || document.documentElement).appendChild(s); };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", add); else add();
})();`;
/** 授業の ようすを 50 ms ごとに きろく */
const SAMPLER = `(() => {
  window.__smp = [];
  const P = HTMLMediaElement.prototype, play = P.play;
  P.play = function () { window.__lastAudio = this; return play.apply(this, arguments); };
  setInterval(() => {
    const e = document.querySelector('[data-art="photo"]');
    if (!e) return;
    const m = e.querySelector('[data-mouth][data-on]');
    const b = e.querySelector('[data-blink]');
    const a = window.__lastAudio;
    window.__smp.push({ t: Math.round(performance.now()), pose: e.getAttribute("data-pose"), has: !!e.querySelector("[data-mouth]"), mouth: m ? m.getAttribute("data-mouth") : "",
      blink: b ? Number(getComputedStyle(b).opacity) : -1, playing: !!a && !a.paused && !a.ended && String(a.src).indexOf("data:") !== 0, gone: ![...e.querySelectorAll("img:not([data-blink]):not([data-mouth])")].some((i) => i.complete && i.naturalWidth > 0 && i.parentElement.style.opacity === "1"), broken: [...e.querySelectorAll("img")].filter((i) => i.complete && !i.naturalWidth).length });
  }, 50);
})();`;
type Smp = { t: number; pose: string; has: boolean; mouth: string; blink: number; playing: boolean; gone: boolean; broken: number };

let ng = 0;
const check = (ok: boolean, what: string) => { if (!ok) ng++; console.log(`${ok ? "✔" : "✖"} ${what}`); };

async function trial(browser: Browser, base: string, db: PrismaClient, before: number, opts: { fake: boolean; width?: number; gatesBelow?: number }) {
  const width = opts.width ?? WIDTH;
  const ctx = await browser.newContext({ viewport: { width, height: 664 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, locale: "ja-JP", timezoneId: "Asia/Tokyo" });
  ctx.setDefaultTimeout(45_000);
  if (opts.fake) await ctx.addInitScript({ content: FAKE_MEDIA });
  await ctx.addInitScript({ content: NAV_OFF });
  await ctx.addInitScript({ content: SAMPLER });
  const page = await ctx.newPage();
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message.slice(0, 160)));
  page.on("response", (r) => { const p = new URL(r.url()).pathname; if (r.status() >= 500 || (r.status() === 404 && p.startsWith("/art/"))) errors.push(`${r.status()} ${p}`); });
  await db.rateLimitBucket.deleteMany({ where: { key: { startsWith: "trial-create:" } } });
  await page.goto(`${base}/welcome`, { waitUntil: "domcontentloaded", timeout: 120_000 });
  await page.getByRole("button", { name: "おためしで あそぶ" }).click({ timeout: 60_000 });
  await page.waitForURL(/\/map$/, { timeout: 60_000, waitUntil: "commit" });
  await page.waitForLoadState("networkidle").catch(() => undefined);
  const token = (await ctx.cookies()).find((c) => c.name === "eq_trial_learner")?.value ?? "";
  const user = await db.user.findFirst({ where: { trialTokenHash: createHash("sha256").update(token).digest("hex") }, select: { id: true } });
  if (!user) throw new Error("おためし学習者が ない");
  const at = new Date(Date.now() - 2 * 86_400_000), day = localDate(at);
  if (before > 0) await db.lessonProgress.createMany({ data: Array.from({ length: before }, (_, i) => ({ userId: user.id, lessonNo: i + 1, status: "COMPLETED" as const, completedAt: at, completedOn: day, quizScore: 1, speedListeningBest: 1 })), skipDuplicates: true });
  const gates = ASSESSMENTS.filter((a) => (a.kind === "MINI" || a.kind === "BOSS") && a.rangeEnd <= (opts.gatesBelow ?? before));
  if (gates.length) await db.testAttempt.createMany({ data: gates.map((a) => ({ userId: user.id, assessmentId: a.id, source: "NORMAL" as const, score: 1, passed: true, isFirstAttempt: true, takenOn: day, createdAt: at })) });
  return { page, errors, userId: user.id, close: () => ctx.close() };
}

/** selector が 出た しゅんかんに とる（さいだい max まい）。stop() で おわり */
function watch(page: Page, name: string, targets: Record<string, string>, max = 2) {
  let live = true;
  const count: Record<string, number> = {};
  const seen = new Set<string>();
  const overflow: string[] = [];
  const loop = (async () => {
    while (live && !page.isClosed()) {
      for (const [key, sel] of Object.entries(targets)) {
        if ((count[key] ?? 0) >= max) continue;
        const el = page.locator(sel).first();
        const id = await el.evaluate((e) => `${e.getAttribute("data-pose") ?? ""}|${(e.closest(".card")?.textContent ?? "").slice(0, 60)}`, undefined, { timeout: 50 }).catch(() => null);
        if (id === null || seen.has(`${key}${id}`)) continue;
        seen.add(`${key}${id}`);
        count[key] = (count[key] ?? 0) + 1;
        const wide = (await page.evaluate("document.documentElement.scrollWidth - window.innerWidth").catch(() => 0)) as number;
        if (key === "wrong") {
          const inView = await el.evaluate((e) => { const b = e.getBoundingClientRect(); const x = e.previousElementSibling!.getBoundingClientRect(); return b.bottom <= window.innerHeight + 1 && x.top >= 0; }).catch(() => null);
          if (inView === false) overflow.push("❌ の せつめい・「わかった」が 画面の そと");
        }
        if (wide > 1) overflow.push(`${key}: よこに ${wide}px はみだし`);
        await page.screenshot({ path: path.join(OUT, `${name}-${key}-${count[key]}.png`), timeout: 8000 }).catch(() => { count[key]--; });
      }
      await new Promise((r) => setTimeout(r, 60));
    }
  })();
  return { stop: async () => { live = false; await loop; return { count, overflow }; } };
}

async function talk(browser: Browser, base: string, db: PrismaClient) {
  const t = await trial(browser, base, db, 0, { fake: false });
  // おそい 電波の まね: 絵だけ 0.7 秒 おくれる（ポーズが つづけて かわる ときに きえないか）
  await t.page.route(/\/art\/characters\/emma-[a-z_]+\.webp/, async (r) => { await new Promise((ok) => setTimeout(ok, 700)); await r.continue().catch(() => undefined); });
  await t.page.goto(`${base}/lesson/1`, { waitUntil: "domcontentloaded" });
  await t.page.getByTestId("teacher-start").click({ timeout: 90_000 });
  const room = t.page.getByTestId("virtual-classroom");
  const got: Record<string, number> = {};
  const end = Date.now() + 40_000;
  while (Date.now() < end) {
    const m = (await t.page.evaluate(`(document.querySelector('[data-mouth][data-on]') || { getAttribute: () => "" }).getAttribute("data-mouth")`)) as string;
    const blink = (await t.page.evaluate(`(() => { const b = document.querySelector("[data-blink]"); return b ? Number(getComputedStyle(b).opacity) : 0; })()`)) as number;
    const key = blink > 0.9 ? "blink" : m;
    if (key && !got[key]) { got[key] = 1; await room.screenshot({ path: path.join(OUT, `talk-${key}.png`) }).catch(() => undefined); }
    // 「いってみよう」で とまったら すすむ
    const listen = t.page.locator('[data-testid="speak-self"]:visible, [data-testid="speak-next"]:visible').first();
    if (await listen.isVisible().catch(() => false)) await listen.click().catch(() => undefined);
    await t.page.waitForTimeout(80);
  }
  const s = (await t.page.evaluate("window.__smp")) as Smp[];
  const playing = s.filter((x) => x.playing);
  const withMouth = playing.filter((x) => x.has);
  const open = withMouth.filter((x) => x.mouth);
  const quietOpen = s.filter((x) => !x.playing && x.mouth).length;
  const changes = withMouth.filter((x, i) => i > 0 && x.mouth !== withMouth[i - 1].mouth).length;
  const secs = (withMouth.length * 50) / 1000;
  const poses = s.filter((x, i) => i === 0 || x.pose !== s[i - 1].pose).map((x) => x.pose);
  const shapes: Record<string, number> = {};
  for (const x of open) shapes[x.mouth] = (shapes[x.mouth] ?? 0) + 1;
  const blinks = s.filter((x, i) => x.blink > 0.5 && !(i > 0 && s[i - 1].blink > 0.5)).length;
  console.log(`   きろく ${s.length}・声 ${playing.length}・口の 絵の ある 声 ${withMouth.length}・あいて いる ${open.length}・かたち ${JSON.stringify(shapes)}・かわる ${(changes / Math.max(1, secs)).toFixed(1)} 回/秒`);
  console.log(`   ポーズ: ${poses.join(" → ")}・まばたき ${blinks}`);
  check(playing.length > 120, `授業の 声が すすむ（${Math.round(playing.length / 20)} 秒）`);
  check(open.length / Math.max(1, withMouth.length) > 0.25 && open.length / Math.max(1, withMouth.length) < 0.95, `口が うごく（声の ${Math.round((100 * open.length) / Math.max(1, withMouth.length))}% で あいて いる）`);
  check(Object.keys(shapes).length >= 4, `口の かたち ${Object.keys(shapes).length} しゅるい`);
  check(quietOpen < 20, `声が ない ときに 口が あいた まま ${quietOpen} コマ`);
  check(new Set(poses).size >= 4, `ポーズ ${new Set(poses).size} しゅるい`);
  check(blinks >= 3, `まばたき ${blinks} 回`);
  check(s.every((x) => x.broken === 0), "われた 絵 なし");
  // さいしょの 1 まいが とどく まで は のぞく
  const firstSeen = s.findIndex((x) => !x.gone);
  const goneAt = s.slice(Math.max(0, firstSeen)).filter((x) => x.gone).length;
  check(firstSeen >= 0 && goneAt === 0, `エマ先生が きえない（きえた コマ ${goneAt}）`);
  check(t.errors.length === 0, `エラー ${t.errors.join(" | ") || "なし"}`);
  await t.close();
}

async function play(browser: Browser, base: string, db: PrismaClient, n: number) {
  const t = await trial(browser, base, db, n - 1, { fake: true });
  const flow = buildLessonFlow(getLesson(n)!);
  await t.page.goto(`${base}/lesson/${n}`, { waitUntil: "domcontentloaded" });
  const oracle = lessonOracle(n);
  const firstQuiz: Question | undefined = flow.flatMap((s) => (s.kind === "quiz" ? s.questions : []))[0];
  let asked = 0;
  // 1 問め だけ わざと まちがえる（❌ の エマ先生を 見る）
  const mixed: LessonOracle = { ...oracle, answer: async (p) => (asked++ === 0 && firstQuiz?.choices?.length ? answerKnown(p, firstQuiz, true) : oracle.answer(p)) };
  const w = watch(t.page, `L${n}-${WIDTH}`, {
    card: '[data-testid="mouth-cards"]', says: '[data-testid="emma-says-emma"]', saysDone: '[data-testid="emma-says-done"]',
    react: '[data-testid="emma-react"]', wrong: '[data-testid="quiz-go-on"]', loading: '[data-testid="conversation-loading"]',
  });
  const r = await playLesson(t.page, n, flow.map((s) => s.kind), mixed).catch((e: Error) => { check(false, `L${n} とちゅうで: ${e.message.split("\n")[0].slice(0, 200)}`); return null; });
  const seen = await w.stop();
  console.log(`   L${n} 出た もの ${JSON.stringify(seen.count)}`);
  if (r) check(r.resultTitle === `Lesson ${n} クリア！`, `L${n} ${r.resultTitle}・⭕${r.quizFlashes.ok} ❌${r.quizFlashes.ng}`);
  await t.page.screenshot({ path: path.join(OUT, `L${n}-${WIDTH}-end.png`) }).catch(() => undefined);
  check((seen.count.react ?? 0) > 0, `L${n} クイズの よこに エマ先生`);
  check(seen.overflow.length === 0, `L${n} よこの はみだし ${seen.overflow.join(" | ") || "なし"}`);
  check(t.errors.length === 0, `L${n} エラー ${t.errors.join(" | ") || "なし"}`);
  await t.close();
}

/** フォニックスの ステップで とまって 口の カードを 見る（ロボットは はやすぎて カードが 出る まえに つぎへ すすむ） */
async function cards(browser: Browser, base: string, db: PrismaClient, n: number) {
  const t = await trial(browser, base, db, n - 1, { fake: true });
  const kinds = buildLessonFlow(getLesson(n)!).map((s) => s.kind);
  await t.page.goto(`${base}/lesson/${n}`, { waitUntil: "domcontentloaded" });
  await playLesson(t.page, n, kinds.slice(0, kinds.indexOf("phonics")), lessonOracle(n), { partial: true });
  const box = t.page.getByTestId("mouth-cards");
  const t0 = Date.now();
  const shown = await box.waitFor({ timeout: 15_000 }).then(() => true, () => false);
  const keys = await t.page.locator("[data-mouth-card]").evaluateAll((els) => els.map((e) => e.getAttribute("data-mouth-card")));
  check(shown, `L${n} 口の カード ${keys.join("・")}（${Date.now() - t0} ms）`);
  if (shown) {
    await box.scrollIntoViewIfNeeded();
    await t.page.waitForTimeout(1200);
    for (const k of [1, 2, 3, 4]) { await box.screenshot({ path: path.join(OUT, `card-L${n}-${WIDTH}-${k}.png`) }); await t.page.waitForTimeout(500); }
    await t.page.screenshot({ path: path.join(OUT, `card-L${n}-${WIDTH}-page.png`), fullPage: true });
  }
  check(t.errors.length === 0, `L${n} カード エラー ${t.errors.join(" | ") || "なし"}`);
  await t.close();
}

async function tests(browser: Browser, base: string, db: PrismaClient) {
  const id = "mini-1-5";
  for (const pass of [true, false]) {
    const t = await trial(browser, base, db, 5, { fake: true, gatesBelow: 0 });
    const r = await playTestProd(t.page, () => t.page.goto(`${base}/test/${id}`, { waitUntil: "domcontentloaded" }), { wrongIf: () => !pass });
    const box = t.page.getByTestId("emma-result");
    await box.waitFor({ timeout: 10_000 }).catch(() => undefined);
    check(await box.isVisible().catch(() => false), `テスト ${r.title} ${r.rate}: エマ先生（${await box.getAttribute("data-pose").catch(() => "-")}）`);
    await t.page.waitForTimeout(700);
    await t.page.screenshot({ path: path.join(OUT, `test-${pass ? "pass" : "fail"}-${WIDTH}.png`), fullPage: true });
    check(t.errors.length === 0, `テスト エラー ${t.errors.join(" | ") || "なし"}`);
    await t.close();
  }
}

async function main() {
  mkdirSync(OUT, { recursive: true });
  Object.assign(process.env, { SITE_ACCESS_PASSWORD: "", BLOB_READ_WRITE_TOKEN: "", ANTHROPIC_API_KEY: "", E2E: "0", SKIP_DAILY_LOCK: "" });
  const server = await ensureServer(3820, "loop120");
  const db = new PrismaClient({ datasources: { db: { url: server.db ?? argOf("db")! } } });
  const browser = await chromium.launch(LAUNCH_OPTS);
  try {
    // おなじ ブラウザの 中で 3 つ ずつ（qa-play と おなじ 数。PC を おもく しすぎない）
    const jobs: (() => Promise<void>)[] = [];
    if (want("talk")) jobs.push(() => talk(browser, server.base, db));
    if (want("play")) for (const n of LESSONS) jobs.push(() => play(browser, server.base, db, n));
    if (want("cards")) for (const n of LESSONS.filter((x) => getLesson(x)?.phonics)) jobs.push(() => cards(browser, server.base, db, n));
    if (want("tests")) jobs.push(() => tests(browser, server.base, db));
    await Promise.all(Array.from({ length: 3 }, async () => {
      for (let j = jobs.shift(); j; j = jobs.shift()) await j().catch((e: Error) => check(false, `とちゅうで 止まった: ${e.message.split("\n")[0].slice(0, 200)}`));
    }));
  } finally {
    await browser.close();
    await db.$disconnect();
    await server.stop();
  }
  console.log(ng === 0 ? "\nぜんぶ OK" : `\nNG ${ng}`);
  process.exitCode = ng === 0 ? 0 : 1;
}

void QUESTION_CARD;
main().catch((e) => { console.error(e); process.exitCode = 1; });
