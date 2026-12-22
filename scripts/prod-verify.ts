/**
 * run13 P5: 本番（試験公開）の サイトを 外から たしかめる（Playwright・ふつうの ビルド = 正解の しかけ なし）。
 *
 *   npm run verify:prod                      # ひみつファイル（デスクトップの eigo-quest-secrets.txt）を よむ
 *   npm run verify:prod -- --secrets <path>  # べつの ひみつファイル
 *   npm run verify:prod -- --skip monthly    # 毎月の dry-run を とばす
 *
 * しらべる こと: /api/health → 合い言葉ゲート（画面で 入力）→ スタート画面 → おためし → レッスン1（先生の 授業 → … → クリア）
 *   → テスト（レッスン2〜5 を クリアして まとめテスト mini-1-5）→ まとめ動画 → としょかん → 保護者の 登録 → お子さま 追加・ひきつぎ
 *   → run15: エマ先生の 声（ElevenLabs の mp3）・「いってみよう」は いえるまで すすまない（だまる → 3 回で つぎへ・いえた → すすむ・マイクなし → いえたよ！）
 *   → お子さまで レッスン1 → おうちの方ページ → 毎月の PDF（dry-run）の ダウンロードページ → 退会（テストの アカウントを 消す）
 *
 *   → run16 B: おうちの方ページから ご意見を 送る → ご利用ガイド /guide（合い言葉 なし）→ 運営ページ /admin（ADMIN_PASSWORD）
 *
 * ひみつ（合い言葉・DB の URL・トークン）は 画面にも ログにも 出さない。DB は 読むだけ（保護者 ID と 退会の たしかめ）。
 * ただし ためしに 送った ご意見（"[verify:prod]" で はじまる）だけは さいごに 消す。
 * スクリーンショットは docs/run13/screens/ に。さいごに「CHECK-SUMMARY: …」。失敗が あれば 終了コード 1。
 */
import { spawn } from "node:child_process";
import { existsSync, mkdirSync, readFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { PrismaClient } from "@prisma/client";
import { PDFDocument } from "pdf-lib";
import type { Browser, BrowserContext, Page } from "playwright";
import { chromium } from "./lib/browserLaunch";
import { FAKE_MEDIA, callLog, playLesson } from "./lib/e2eRobot";
import { lessonOracle, playTestProd } from "./lib/prodRobot";
import { argOf } from "./lib/checkServer";
import { getLesson } from "../src/lib/curriculum";
import { buildLessonFlow } from "../src/lib/curriculum/questions";
import { loadStory } from "../src/lib/library/catalog";

const ROOT = path.resolve(__dirname, "..");
const SHOTS = path.join(ROOT, "docs", "run15", "screens", "prod");
const WORK = path.join(ROOT, ".tmp", "prod-verify");
const SECRETS = argOf("secrets") ?? path.join(os.homedir(), "Desktop", "eigo-quest-secrets.txt");
const SKIP = (argOf("skip") ?? "").split(",").map((s) => s.trim()).filter(Boolean);
const PHONE = { width: 390, height: 844 };
const TABLET = { width: 1024, height: 768 };
const isWin = process.platform === "win32";

// ---------------------------------------------------------------------------
// ひみつファイル（KEY=VALUE）。値は どこにも 出さない
// ---------------------------------------------------------------------------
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
const ADMIN_PASSWORD = S.ADMIN_PASSWORD ?? "";
/** run16 B: verify:prod が 送る ご意見の 目じるし（さいごに DB から 消す） */
const FEEDBACK_MARK = `[verify:prod] 本番の 動作確認 ${new Date().toISOString()}`;
const SECRET_VALUES = Object.entries(S).filter(([k, v]) => v.length >= 8 && k !== "APP_BASE_URL" && k !== "SUPABASE_REGION" && k !== "STORAGE_DRIVER").map(([, v]) => v);
/** ひみつの 値・ダウンロードの トークンを 伏せる */
const mask = (s: string) => {
  let t = s;
  for (const v of SECRET_VALUES) t = t.split(v).join("***");
  return t.replace(/\/d\/[A-Za-z0-9_-]{20,}/g, "/d/***");
};

// ---------------------------------------------------------------------------
// けっか
// ---------------------------------------------------------------------------
const results: { section: string; label: string; ok: boolean; detail?: string }[] = [];
let shotNo = 0;
async function shot(page: Page, name: string, fullPage = true): Promise<string | null> {
  if (page.isClosed()) return null;
  mkdirSync(SHOTS, { recursive: true });
  const file = `${String(++shotNo).padStart(2, "0")}-${name}.png`;
  try {
    await page.screenshot({ path: path.join(SHOTS, file), fullPage, timeout: 15_000 });
    return file;
  } catch {
    return null;
  }
}
async function check(section: string, label: string, cond: boolean, detail?: unknown, page?: Page) {
  const d = detail === undefined ? "" : mask(typeof detail === "string" ? detail : JSON.stringify(detail)).slice(0, 600);
  results.push({ section, label, ok: cond, detail: cond ? undefined : d });
  console.log(`${cond ? "✔" : "✖"} [${section}] ${label}`);
  if (!cond) {
    if (d) console.log(`    ${d}`);
    if (page) await shot(page, `fail-${section}`);
  }
  return cond;
}
async function flow(section: string, label: string, page: Page, fn: () => Promise<void>) {
  try {
    await fn();
  } catch (e) {
    await check(section, `${label}（とちゅうで 止まった）`, false, callLog(e), page);
  }
}

// ---------------------------------------------------------------------------
// ブラウザ
// ---------------------------------------------------------------------------
interface Tab { ctx: BrowserContext; page: Page; errors: string[] }
async function newTab(browser: Browser, viewport = PHONE, cookiesFrom?: BrowserContext): Promise<Tab> {
  const ctx = await browser.newContext({ viewport, locale: "ja-JP", timezoneId: "Asia/Tokyo", acceptDownloads: true });
  ctx.setDefaultTimeout(30_000);
  ctx.setDefaultNavigationTimeout(60_000);
  await ctx.addInitScript({ content: FAKE_MEDIA });
  if (cookiesFrom) await ctx.addCookies((await cookiesFrom.cookies()).filter((c) => c.name === "eq_site_gate"));
  const page = await ctx.newPage();
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(`pageerror: ${e.message.slice(0, 200)}`));
  page.on("console", (m) => {
    if (m.type() !== "error") return;
    const t = m.text();
    if (/^Failed to load resource/.test(t)) return;
    if (/^Failed to fetch RSC payload for .* Falling back to browser navigation/.test(t)) return;
    errors.push(`console.error: ${t.slice(0, 200)}`);
  });
  page.on("response", (r) => {
    if (r.status() >= 500) errors.push(`${r.status()} ${r.request().method()} ${new URL(r.url()).pathname}`);
  });
  return { ctx, page, errors };
}
async function noErrors(section: string, label: string, t: Tab) {
  await check(section, `${label}: 画面の エラー・5xx なし`, t.errors.length === 0, t.errors.slice(0, 5), t.page);
  t.errors.length = 0;
}
const api = <T = Record<string, unknown>>(page: Page, url: string, method = "GET", body?: unknown) =>
  page.evaluate(async ({ url, method, body }) => {
    const r = await fetch(url, { method, headers: body === undefined ? {} : { "content-type": "application/json" }, body: body === undefined ? undefined : JSON.stringify(body) });
    let json: unknown = null;
    try { json = await r.json(); } catch { /* json では ない */ }
    return { status: r.status, json };
  }, { url, method, body }) as Promise<{ status: number; json: T }>;
const kindsOf = (n: number) => buildLessonFlow(getLesson(n)!).map((s) => s.kind);

/** 子プロセス（出力は あとで 伏せて 見る） */
function spawnAsync(cmd: string, args: string[], env: NodeJS.ProcessEnv, timeoutMs: number): Promise<{ status: number | null; stdout: string; stderr: string }> {
  return new Promise((resolve) => {
    const p = spawn(cmd, args, { cwd: ROOT, env, shell: isWin });
    let stdout = "";
    let stderr = "";
    p.stdout.on("data", (b: Buffer) => { stdout += b.toString("utf8"); });
    p.stderr.on("data", (b: Buffer) => { stderr += b.toString("utf8"); });
    const t = setTimeout(() => p.kill(), timeoutMs);
    p.on("close", (status) => { clearTimeout(t); resolve({ status, stdout, stderr }); });
  });
}

// ---------------------------------------------------------------------------
// 1. /api/health と ゲート（fetch）
// ---------------------------------------------------------------------------
async function healthAndGate() {
  const H = "health";
  const r = await fetch(`${BASE}/api/health`);
  const h = (await r.json()) as { ok?: boolean; db?: { reachable?: boolean }; storage?: { driver?: string; reachable?: boolean; persistent?: boolean; workbooks?: number; reports?: string }; cron?: { configured?: boolean }; mail?: { deliverable?: boolean }; line?: { messaging?: boolean }; gate?: { enabled?: boolean } };
  await check(H, `GET /api/health ${r.status}`, r.status === 200 && h.ok === true, h);
  await check(H, "DB つながる", h.db?.reachable === true, h.db);
  await check(H, `PDF: ${h.storage?.driver}（ワークブック ${h.storage?.workbooks} 冊）・レポート ${h.storage?.reports}`, h.storage?.driver === "static" && (h.storage?.workbooks ?? 0) >= 60 && h.storage?.reports === "on-demand" && h.storage?.persistent === true, h.storage);
  await check(H, "cron 設定あり", h.cron?.configured === true, h.cron);
  await check(H, "合い言葉ゲート 有効", h.gate?.enabled === true, h.gate);
  await check(H, "メール・LINE は 未設定（予定どおり）", h.mail?.deliverable === false && h.line?.messaging === false, { mail: h.mail, line: h.line });
  const locked = await fetch(`${BASE}/welcome`, { redirect: "manual" });
  const lockedApi = await fetch(`${BASE}/api/map`, { redirect: "manual" });
  await check(H, `cookie なしでは 画面 ${locked.status}・API ${lockedApi.status}`, locked.status === 401 && lockedApi.status === 401);
  const cron = await fetch(`${BASE}/api/cron/trial-cleanup`, { redirect: "manual" });
  await check(H, `cron を トークンなしで よぶと ${cron.status}`, cron.status === 401 || cron.status === 403 || cron.status === 404, cron.status);
}

/** 合い言葉の ページで 入力（画面の 操作） */
async function enterGate(t: Tab) {
  const G = "gate";
  await t.page.goto(BASE + "/welcome", { waitUntil: "domcontentloaded" });
  await t.page.getByLabel("合い言葉").waitFor();
  await shot(t.page, "gate");
  await t.page.getByLabel("合い言葉").fill("wrong-" + Date.now());
  await t.page.getByRole("button", { name: "入る" }).click();
  await t.page.getByLabel("合い言葉").waitFor();
  await check(G, "ちがう 合い言葉では 入れない", !(await t.ctx.cookies()).some((c) => c.name === "eq_site_gate"), undefined, t.page);
  await t.page.getByLabel("合い言葉").fill(PASSWORD);
  await t.page.getByRole("button", { name: "入る" }).click();
  await t.page.waitForURL(/\/welcome$/);
  const c = (await t.ctx.cookies()).find((x) => x.name === "eq_site_gate");
  await check(G, "合い言葉で 入る → スタート画面・cookie（httpOnly・Secure）", !!c && c.httpOnly && c.secure, c && { httpOnly: c.httpOnly, secure: c.secure, sameSite: c.sameSite }, t.page);
}

// ---------------------------------------------------------------------------
// 1.5 run15 E: エマ先生の 声（ElevenLabs の mp3）と「いってみよう」が まつ こと（レッスン1・本番）
// ---------------------------------------------------------------------------
/** HTMLMediaElement.play を 数える（/tts/audio/ の mp3 だけ） */
const PLAY_COUNTER = "(() => { const p = HTMLMediaElement.prototype.play; window.__plays = []; HTMLMediaElement.prototype.play = function () { if (this.src && this.src.indexOf('/tts/audio/') >= 0) window.__plays.push(this.src); return p.apply(this, arguments); }; })()";
/** マイクが ない きかい（SpeechRecognition を けす） */
const NO_MIC = "(() => { try { delete window.SpeechRecognition; delete window.webkitSpeechRecognition; } catch (e) {} window.SpeechRecognition = undefined; window.webkitSpeechRecognition = undefined; })()";
/** 先生の 授業の「n / m　パートの 名前」の n（全角スペースまで みる。SpeakCheck の「1 / 3 かいめ」と まちがえない） */
const segNo = (page: Page) => page.evaluate(() => {
  const el = [...document.querySelectorAll('[data-testid="virtual-classroom"] p')].find((p) => /^\d+ \/ \d+　/.test(p.textContent ?? ""));
  return Number(/^(\d+) \//.exec(el?.textContent ?? "")?.[1] ?? 0);
});

async function voiceLane(browser: Browser, A: Tab) {
  const V = "voice";
  const man = await api<{ hashes?: string[] }>(A.page, "/tts/manifest.json");
  const hashes = man.json?.hashes ?? [];
  await check(V, `manifest: ${hashes.length} 文の 音声`, man.status === 200 && hashes.length > 1000, man.status);
  if (hashes[0]) {
    const r = await A.ctx.request.get(`${BASE}/tts/audio/${hashes[0]}.mp3`, { headers: { range: "bytes=0-1" } });
    await check(V, `mp3 を Range で とれる（${r.status()}）`, r.status() === 206 && (await r.body()).length === 2, r.status());
  }

  // (a) マイクは あるが 子どもが だまって いる（にせの 認識が なにも きこえない）
  await flow(V, "先生の mp3・だまって いると すすまない", A.page, async () => {
    const ctx = await browser.newContext({ viewport: PHONE, locale: "ja-JP", timezoneId: "Asia/Tokyo" });
    await ctx.addCookies((await A.ctx.cookies()).filter((c) => c.name === "eq_site_gate" || c.name === "eq_trial_learner"));
    await ctx.addInitScript({ content: FAKE_MEDIA });
    await ctx.addInitScript({ content: PLAY_COUNTER });
    const page = await ctx.newPage();
    const errors: string[] = [];
    const mp3: number[] = [];
    page.on("pageerror", (e) => errors.push(e.message.slice(0, 200)));
    page.on("response", (r) => { if (/\/tts\/audio\/[0-9a-z]{22}\.mp3/.test(r.url())) mp3.push(r.status()); });
    try {
      await page.goto(`${BASE}/lesson/1`, { waitUntil: "domcontentloaded" });
      await page.getByTestId("teacher-start").waitFor({ timeout: 45_000 });
      await page.waitForTimeout(1500);
      await page.getByTestId("teacher-start").click();
      // 改善ループ 15: 6秒 きめうち → 30秒まで まつ（目じるしを よんでから 1つめの mp3。さめた CDN では 6秒を こえる）
      await page.waitForFunction("window.__plays && window.__plays.length > 0", undefined, { timeout: 30_000 }).catch(() => undefined);
      await page.waitForTimeout(500);
      const plays = (await page.evaluate("window.__plays")) as string[];
      await check(V, `先生が 話す とき ElevenLabs の mp3 を ならす（play ${plays.length} 回・mp3 ${mp3.filter((s) => s === 200 || s === 206).length} こ）`, plays.length >= 1 && mp3.some((s) => s === 200 || s === 206), { plays: plays.length, mp3 }, page);
      const sc = page.getByTestId("virtual-classroom").getByTestId("speak-check").first();
      const got = await sc.waitFor({ timeout: 90_000 }).then(() => true).catch(() => false);
      await check(V, "音声が おわって つぎの セグメントへ →「いってみよう」", got, undefined, page);
      if (!got) return;
      await shot(page, "voice-speak-check", false);
      const seg = await segNo(page);
      // 3 回 きいて だまって いる → お手本 → もういちど … →「つぎへ」ボタン（それまで すすまない）
      const nextBtn = page.getByTestId("speak-next");
      const shown = await nextBtn.waitFor({ timeout: 90_000 }).then(() => true).catch(() => false);
      const heard = (await page.evaluate("window.__e2eHeard || 0")) as number;
      await check(V, `だまって いると 3 回 きいて「つぎへ」ボタン（きいた ${heard} 回・パート ${seg} の まま）`, shown && heard >= 3 && (await segNo(page)) === seg, { shown, heard, seg, now: await segNo(page) }, page);
      await page.waitForTimeout(15_000);
      const still = (await segNo(page)) === seg && (await nextBtn.isVisible().catch(() => false));
      await check(V, "「つぎへ」を おさないと 15 秒 まっても すすまない", still, { seg, now: await segNo(page) }, page);
      await shot(page, "voice-speak-next", false);
      await nextBtn.click();
      await page.waitForFunction((s) => {
        const el = [...document.querySelectorAll('[data-testid="virtual-classroom"] p')].find((p) => /^\d+ \/ \d+　/.test(p.textContent ?? ""));
        return Number(/^(\d+) \//.exec(el?.textContent ?? "")?.[1] ?? 0) > s || !document.querySelector('[data-testid="speak-check"]');
      }, seg, { timeout: 30_000 });
      await check(V, "「つぎへ」を おすと すすむ", true);
      await check(V, "画面の エラー なし（声）", errors.length === 0, errors.slice(0, 3), page);
    } finally {
      await ctx.close();
    }
  });

  // (b) いえた → ほめて すすむ
  await flow(V, "いえたら すすむ", A.page, async () => {
    const ctx = await browser.newContext({ viewport: PHONE, locale: "ja-JP", timezoneId: "Asia/Tokyo" });
    await ctx.addCookies((await A.ctx.cookies()).filter((c) => c.name === "eq_site_gate" || c.name === "eq_trial_learner"));
    await ctx.addInitScript({ content: FAKE_MEDIA });
    await ctx.addInitScript({ content: "window.__e2eSay = 'hello'" });
    const page = await ctx.newPage();
    try {
      await page.goto(`${BASE}/lesson/1`, { waitUntil: "domcontentloaded" });
      await page.getByTestId("teacher-start").waitFor({ timeout: 45_000 });
      await page.getByTestId("teacher-start").click();
      const sc = page.getByTestId("virtual-classroom").getByTestId("speak-check").first();
      await sc.waitFor({ timeout: 90_000 });
      const seg = await segNo(page);
      const moved = await page.waitForFunction((s) => {
        const el = [...document.querySelectorAll('[data-testid="virtual-classroom"] p')].find((p) => /^\d+ \/ \d+　/.test(p.textContent ?? ""));
        return Number(/^(\d+) \//.exec(el?.textContent ?? "")?.[1] ?? 0) > s;
      }, seg, { timeout: 45_000 }).then(() => true).catch(() => false);
      await check(V, `「Hello」と いえた → ほめて つぎの パートへ（パート ${seg} → ${await segNo(page)}）`, moved, { seg, now: await segNo(page) }, page);
    } finally {
      await ctx.close();
    }
  });

  // (c) マイクが ない →「いえたよ！」を まつ
  await flow(V, "マイクなし →「いえたよ！」", A.page, async () => {
    const ctx = await browser.newContext({ viewport: PHONE, locale: "ja-JP", timezoneId: "Asia/Tokyo" });
    await ctx.addCookies((await A.ctx.cookies()).filter((c) => c.name === "eq_site_gate" || c.name === "eq_trial_learner"));
    await ctx.addInitScript({ content: FAKE_MEDIA });
    await ctx.addInitScript({ content: NO_MIC });
    const page = await ctx.newPage();
    try {
      await page.goto(`${BASE}/lesson/1`, { waitUntil: "domcontentloaded" });
      await page.getByTestId("teacher-start").waitFor({ timeout: 45_000 });
      await page.getByTestId("teacher-start").click();
      const self = page.getByTestId("speak-self");
      await self.waitFor({ timeout: 90_000 });
      const seg = await segNo(page);
      await page.waitForTimeout(15_000);
      const help = await page.getByTestId("mic-help").isVisible().catch(() => false);
      await check(V, `マイクなし: 大きな「いえたよ！」・マイクの せつめい・15 秒 まっても すすまない（パート ${seg}）`, (await segNo(page)) === seg && (await self.isVisible()) && help, { seg, now: await segNo(page), help }, page);
      await shot(page, "voice-self-done", false);
      await self.click();
      const moved = await page.waitForFunction((s) => {
        const el = [...document.querySelectorAll('[data-testid="virtual-classroom"] p')].find((p) => /^\d+ \/ \d+　/.test(p.textContent ?? ""));
        return Number(/^(\d+) \//.exec(el?.textContent ?? "")?.[1] ?? 0) > s;
      }, seg, { timeout: 45_000 }).then(() => true).catch(() => false);
      await check(V, "「いえたよ！」で すすむ", moved, undefined, page);
    } finally {
      await ctx.close();
    }
  });
}

// ---------------------------------------------------------------------------
// 2. おためし: スタート画面 → レッスン1 → テスト → まとめ動画 → としょかん
// ---------------------------------------------------------------------------
async function trialLane(browser: Browser, A: Tab) {
  const S = "trial";
  await flow(S, "スタート画面 → おためし", A.page, async () => {
    await A.page.getByRole("button", { name: "おためしで あそぶ" }).waitFor({ timeout: 45_000 });
    await shot(A.page, "welcome");
    await A.page.getByRole("button", { name: "おためしで あそぶ" }).click();
    await A.page.waitForURL(/\/map$/);
    await A.page.getByRole("list", { name: "ぼうけんマップ" }).waitFor({ timeout: 45_000 });
    await check(S, "「おためしで あそぶ」→ ぼうけんマップ", true);
    await check(S, "おためしの cookie", (await A.ctx.cookies()).some((x) => x.name === "eq_trial_learner"), undefined, A.page);
    await shot(A.page, "map", false);
  });

  await flow(S, "レッスン1（先生の 授業 → … → クリア）", A.page, async () => {
    await A.page.goto(`${BASE}/lesson/1`, { waitUntil: "domcontentloaded" });
    // 先生の 授業の 画面（はじめる まえ）を とっておく
    await A.page.getByTestId("virtual-classroom").or(A.page.locator("video")).first().waitFor({ timeout: 45_000 });
    await A.page.waitForTimeout(1500);
    await shot(A.page, "lesson1-teacher", false);
    const r = await playLesson(A.page, 1, kindsOf(1), lessonOracle(1));
    await check(S, `先生の 授業を さいごの パートまで（${r.steps[0]?.detail}）`, r.teacherSegments > 3, r.steps[0], A.page);
    await check(S, `クイズ・スピードリスニング ぜんぶ ⭕（${r.quizFlashes.ok} 問${r.quizFlashes.late ? `・時間切れ ${r.quizFlashes.late}` : ""}）`, r.quizFlashes.ng === 0 && r.quizFlashes.ok >= 8 && r.quizFlashes.late <= 2, r.quizFlashes, A.page);
    await check(S, `かいわ さいごまで（${r.conversationTurns} ターン）`, r.conversationTurns >= 1, r.notes, A.page);
    await check(S, `クリア画面「${r.resultTitle}」${r.coinsText}`, r.resultTitle === "Lesson 1 クリア！" && /🪙 \+\d+/.test(r.coinsText), r.resultTitle, A.page);
    await shot(A.page, "lesson1-clear", false);
    console.log(`    ステップ: ${r.steps.map((s) => `${s.kind}:${s.detail}（${Math.round(s.ms / 1000)}s）`).join(" / ")}`);
  });
  await noErrors(S, "スタート画面・レッスン1", A);

  await flow(S, "テスト（まとめテスト mini-1-5）", A.page, async () => {
    // レッスン2〜5 は クリアの API（レッスンの さいごに 画面が よぶ もの）で すすめる
    for (const n of [2, 3, 4, 5]) {
      const quiz = buildLessonFlow(getLesson(n)!).find((s) => s.kind === "quiz");
      const logs = quiz && quiz.kind === "quiz" ? quiz.questions.map((q) => ({ itemId: q.itemId, skill: q.skill, questionType: q.type, correct: true, responseMs: 1500 })) : [];
      const c = await api<{ ok?: boolean; nextTest?: string }>(A.page, `/api/lessons/${n}/complete`, "POST", { quizScore: 1, speedListeningBest: 1, logs, conversationFinished: true });
      if (n === 5) await check(S, `レッスン2〜5 を クリア → つぎは まとめテスト（${c.json.nextTest}）`, c.status === 200 && c.json.ok === true && c.json.nextTest === "mini-1-5", c, A.page);
    }
    const r = await playTestProd(A.page, async () => {
      await A.page.goto(BASE + "/map", { waitUntil: "domcontentloaded" });
      const node = A.page.locator('[data-stage="mini-1-5 AVAILABLE"]');
      await node.waitFor({ timeout: 45_000 });
      await node.click();
      await A.page.waitForURL(/\/test\/mini-1-5$/);
    }, { wrongFirst: 1 });
    await check(S, `まとめテスト ${r.id}: ${r.answered} 問（${Object.entries(r.types).map(([k, v]) => `${k} ${v}`).join("・")}）→ ${r.title}（${r.rate}）${r.unlock}`, r.title === "ごうかく！" && !r.offline && r.unlock.includes("Lesson 6"), r, A.page);
    await check(S, "まちがえた 問題の かいせつが 出る", await A.page.getByRole("heading", { name: /まちがえた(問題の|\s*もんだいの\s*)かいせつ/ }).isVisible().catch(() => false), undefined, A.page);
    await shot(A.page, "test-result");
  });

  await flow(S, "まとめ動画", A.page, async () => {
    const R = await newTab(browser, PHONE);
    await R.ctx.addCookies(await A.ctx.cookies());
    // 改善ループ 15: L1 の まとめは ほんものの 声（mp3）。mp3 は ほんとうの 時間で ながれ、にせの 時計では すすまない → この 確認では
    // mp3 を とめて ブラウザの 読み上げ（にせの 時計で すすむ）に する。声そのものは voice の 確認で たしかめる
    await R.ctx.route(/\/tts\/audio\/.*\.mp3/, (route) => route.abort());
    await R.page.clock.install();
    await R.page.goto(`${BASE}/recap/1`, { waitUntil: "domcontentloaded" });
    const done = R.page.getByRole("heading", { name: "さいごまで みたね！" });
    await R.page.waitForTimeout(2000);
    await R.page.clock.runFor(8_000);
    await shot(R.page, "recap-playing", false);
    for (let i = 0; i < 60 && !(await done.isVisible().catch(() => false)); i++) await R.page.clock.runFor(5_000);
    await done.waitFor({ timeout: 10_000 });
    const coin = ((await R.page.getByText(/^🪙 \+\d+$/).first().textContent({ timeout: 15_000 }).catch(() => "")) ?? "").trim();
    await check(S, `まとめ動画を さいごまで → ${coin || "（コインなし）"}`, coin === "🪙 +5", coin, R.page);
    await noErrors(S, "まとめ動画", R);
    await R.ctx.close();
  });

  await flow(S, "としょかん", A.page, async () => {
    await A.page.goto(`${BASE}/library`, { waitUntil: "domcontentloaded" });
    await A.page.getByRole("link").filter({ hasText: /./ }).first().waitFor({ timeout: 45_000 });
    await A.page.waitForLoadState("networkidle").catch(() => undefined);
    await shot(A.page, "library", false);
    const story = (await loadStory("s1-01"))!;
    await A.page.goto(`${BASE}/library/story/${story.id}`, { waitUntil: "domcontentloaded" });
    await A.page.getByRole("button", { name: "▶ よみきかせ" }).click();
    await A.page.getByRole("button", { name: "▶ よみきかせ" }).waitFor({ timeout: 60_000 });
    await A.page.getByRole("button", { name: /クイズに こたえる/ }).click();
    for (const [i, q] of story.questions.entries()) {
      await A.page.getByText(`クイズ ${i + 1} / ${story.questions.length}`).waitFor();
      await A.page.getByRole("button", { name: q.choices[q.answer], exact: true }).click();
      await A.page.getByText("せいかい！ 🎉").waitFor();
      await A.page.getByRole("button", { name: /つぎへ ▶|けっかを みる ▶/ }).click();
    }
    await A.page.getByText(`${story.questions.length} / ${story.questions.length} もん せいかい！`).waitFor();
    await A.page.getByText("きろくしているよ…").waitFor({ state: "hidden", timeout: 20_000 });
    const msg = ((await A.page.locator("p.mt-2.font-bold").last().textContent()) ?? "").trim();
    await check(S, `おはなし ${story.id} を よんで クイズ ${story.questions.length}/${story.questions.length}（${msg}）`, /🪙|コイン/.test(msg), msg, A.page);
  });
  await noErrors(S, "テスト・としょかん", A);
}

// ---------------------------------------------------------------------------
// 3. 保護者: 登録 → お子さま → ひきつぎ → レッスン1 → おうちの方 → 毎月の dry-run → 退会
// ---------------------------------------------------------------------------
async function parentLane(A: Tab, db: PrismaClient) {
  const P = "parent";
  const email = `p5-verify-${Date.now()}@example.com`;
  const PW = `Verify-${Math.random().toString(36).slice(2, 10)}-pw1`;
  const PIN = "2468";
  let parentId = "";
  let childId = "";
  let downloadUrl = "";

  await flow(P, "登録・お子さま・ひきつぎ", A.page, async () => {
    await A.page.goto(BASE + "/register", { waitUntil: "networkidle" });
    await A.page.getByLabel("メールアドレス").fill(email);
    await A.page.getByLabel("パスワード", { exact: true }).fill(PW);
    await A.page.getByLabel("パスワード（確認）", { exact: true }).fill(PW);
    await A.page.getByLabel("暗証番号", { exact: true }).fill(PIN);
    await A.page.getByLabel("暗証番号（確認）", { exact: true }).fill(PIN);
    await A.page.locator('form button[type="submit"]').click();
    await A.page.waitForURL(/\/parent/, { timeout: 45_000 });
    const p = await db.parent.findUnique({ where: { email }, select: { id: true } });
    parentId = p?.id ?? "";
    await check(P, "テストの 保護者を 登録 → おうちの方ページ（DB に 保護者）", !!p, A.page.url(), A.page);

    const form = A.page.getByRole("form", { name: "お子さまを追加" });
    const add = A.page.getByRole("button", { name: "＋ お子さまを追加" });
    await form.or(add).first().waitFor({ timeout: 45_000 });
    if ((await form.count()) === 0) await add.click();
    await form.getByLabel("ニックネーム").fill("ためし");
    await form.getByRole("radio", { name: "リコ" }).check({ force: true });
    await form.getByRole("radio", { name: "1年", exact: true }).check({ force: true }); // loop153: 学年は えらぶ まで 未選択
    await form.getByRole("button", { name: "追加する" }).click();
    await A.page.getByRole("heading", { name: /ためし/ }).first().waitFor({ timeout: 30_000 });
    const kid = await db.user.findFirst({ where: { parentId, nickname: "ためし" }, select: { id: true, avatarCharacter: true } });
    childId = kid?.id ?? "";
    await check(P, "お子さま「ためし」（リコ）を 追加", kid?.avatarCharacter === "riko", kid, A.page);

    await A.page.goto(BASE + "/who", { waitUntil: "networkidle" });
    const me = A.page.getByRole("button", { name: /^ためし\s*さん/ });
    await me.waitFor({ timeout: 30_000 });
    await me.click();
    const dialog = A.page.getByRole("dialog");
    await dialog.getByText("おためしで あそんだ きろくを ひきつぐ？").waitFor({ timeout: 30_000 });
    await dialog.getByRole("button", { name: "はい、ひきつぐ" }).click();
    await dialog.getByRole("heading", { name: "ひきついだよ！" }).waitFor({ timeout: 30_000 });
    await dialog.getByRole("button", { name: "マップへ いく" }).click();
    await A.page.waitForURL(/\/map$/);
    const lp = await db.lessonProgress.findMany({ where: { userId: childId }, select: { lessonNo: true }, orderBy: { lessonNo: "asc" } });
    await check(P, `おためしの きろくを ひきつぎ（レッスン ${lp.map((x) => x.lessonNo).join(",")}）`, lp.length === 5 && !(await A.ctx.cookies()).some((x) => x.name === "eq_trial_learner"), lp, A.page);
  });

  await flow(P, "お子さまで レッスン1", A.page, async () => {
    await A.page.goto(`${BASE}/lesson/1`, { waitUntil: "domcontentloaded" });
    const r = await playLesson(A.page, 1, kindsOf(1), lessonOracle(1));
    await check(P, `お子さまで レッスン1 → 「${r.resultTitle}」${r.coinsText}（クイズ ⭕ ${r.quizFlashes.ok}・✖ ${r.quizFlashes.ng}）`, r.resultTitle === "Lesson 1 クリア！" && r.quizFlashes.ng === 0, r.quizFlashes, A.page);
    const done = await db.lessonProgress.findUnique({ where: { userId_lessonNo: { userId: childId, lessonNo: 1 } }, select: { status: true } });
    await check(P, "DB: お子さまの レッスン1 は COMPLETED", done?.status === "COMPLETED", done, A.page);
  });

  await flow(P, "おうちの方ページ", A.page, async () => {
    await A.page.goto(BASE + "/parent", { waitUntil: "domcontentloaded" });
    const overview = A.page.getByRole("heading", { name: "お子さまのようす" });
    const pad = A.page.getByRole("button", { name: "数字 1" });
    await overview.or(pad).first().waitFor({ timeout: 45_000 });
    if (await pad.isVisible().catch(() => false)) for (const d of PIN) await A.page.getByRole("button", { name: `数字 ${d}` }).click();
    await overview.waitFor({ timeout: 30_000 });
    await A.page.getByRole("heading", { name: /ためし/ }).first().waitFor();
    await A.page.waitForLoadState("networkidle").catch(() => undefined);
    await check(P, "おうちの方ページに お子さまの ようす", true);
    await shot(A.page, "parent");
  });

  // run16 B: おうちの方ページの「ご意見」を 画面から 送る → DB に 1件（あとで /admin で 見て から 消す）
  await flow(P, "ご意見", A.page, async () => {
    const box = A.page.getByTestId("feedback-parent");
    await box.getByTestId("feedback-open").click();
    await box.getByTestId("feedback-rating-5").click();
    await box.getByTestId("feedback-message").fill(FEEDBACK_MARK);
    await box.getByTestId("feedback-send").click();
    await box.getByTestId("feedback-done").waitFor({ timeout: 30_000 });
    const row = await db.feedback.findFirst({ where: { message: FEEDBACK_MARK }, select: { parentId: true, page: true, rating: true, device: true, path: true } });
    await check(P, `ご意見を 送る → 「ありがとう」・DB に 1件（${row?.page}・★${row?.rating}・${row?.device}）`, !!row && row.parentId === parentId && row.page === "parent" && row.rating === 5 && row.path === "/parent", row, A.page);
    await shot(A.page, "feedback-sent", false);
  });

  if (!SKIP.includes("monthly")) await flow(P, "毎月の PDF（dry-run）", A.page, async () => {
    const month = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Tokyo", year: "numeric", month: "2-digit" }).format(new Date()).slice(0, 7);
    const env: NodeJS.ProcessEnv = {
      ...process.env,
      DATABASE_URL: S.DATABASE_URL, DIRECT_URL: S.DIRECT_URL, APP_BASE_URL: BASE, APP_TIMEZONE: "Asia/Tokyo",
      // run16 A: PDF は 置き場所を 使わない（Blob の キーは わたさない）
      STORAGE_DRIVER: "local", BLOB_READ_WRITE_TOKEN: "",
      LINE_OUTBOX_DIR: path.join(WORK, "line-outbox"), ANTHROPIC_API_KEY: "", LINE_MESSAGING_CHANNEL_ACCESS_TOKEN: "",
    };
    const out = await spawnAsync("npx", ["tsx", "scripts/line-monthly.ts", "--dry-run", "--parent", parentId, "--month", month, "--timeout", "240"], env, 330_000);
    await check(P, `npm run line:monthly -- --dry-run --parent（${month}・終了コード ${out.status}）`, out.status === 0 && out.stdout.includes("dry-run"), mask((out.stderr || out.stdout).slice(-400)));
    downloadUrl = (out.stdout.match(/https?:\/\/\S+\/d\/[A-Za-z0-9_-]{43}/g) ?? [])[0] ?? "";
    await check(P, "ダウンロードページの リンク（本番の URL）", downloadUrl.startsWith(`${BASE}/d/`), mask(out.stdout.slice(-400)));
    if (!downloadUrl) return;
    await A.page.goto(downloadUrl, { waitUntil: "networkidle" });
    await check(P, "ダウンロードページに「ためし さん」", (await A.page.locator("body").innerText()).includes("ためし さん"), undefined, A.page);
    await shot(A.page, "monthly-download");
    const hrefs = await A.page.locator('a[href*="/d/"], a[href*="/workbooks/"]').evaluateAll((as) => as.map((a) => (a as HTMLAnchorElement).href));
    const report = hrefs.find((h) => h.endsWith("/report"));
    if (report) {
      const r = await A.page.request.get(report);
      let pages = 0;
      try { pages = (await PDFDocument.load(await r.body(), { updateMetadata: false })).getPageCount(); } catch { /* 下で 失敗 */ }
      await check(P, `レポートの PDF（その場で 作る・${pages} ページ）`, r.status() === 200 && r.headers()["content-type"] === "application/pdf" && pages >= 1, r.status(), A.page);
    } else await check(P, "レポートの ボタン", false, hrefs.length, A.page);
    const ws = hrefs.find((h) => /\/workbooks\/month-\d{2}\.pdf$/.test(h));
    if (ws) {
      const r = await A.page.request.get(ws);
      const b = await r.body();
      await check(P, `ワークブックの PDF（しずかな ファイル ${Math.round(b.length / 1024)} KB）`, r.status() === 200 && b.subarray(0, 5).toString() === "%PDF-", r.status(), A.page);
    } else await check(P, "ワークブックの ボタン", false, hrefs.length, A.page);
    // 合い言葉の cookie が ない ときは ワークブックも 見えない
    if (ws) {
      const anon = await fetch(ws, { redirect: "manual" });
      await check(P, `合い言葉 なしの ワークブックは 401（${anon.status}）`, anon.status === 401, anon.status);
    }
  });

  await flow(P, "退会", A.page, async () => {
    await A.page.goto(BASE + "/parent", { waitUntil: "domcontentloaded" });
    const overview = A.page.getByRole("heading", { name: "お子さまのようす" });
    const pad = A.page.getByRole("button", { name: "数字 1" });
    await overview.or(pad).first().waitFor({ timeout: 45_000 });
    if (await pad.isVisible().catch(() => false)) for (const d of PIN) await A.page.getByRole("button", { name: `数字 ${d}` }).click();
    await overview.waitFor({ timeout: 30_000 });
    // FINAL 7: 解約・退会の ながれ（#cancel）: 手続きに すすむ → 理由（任意・空で 次へ）→ 理解の チェック → パスワード
    const del = A.page.locator("#cancel");
    await del.getByRole("button", { name: "退会の手続きにすすむ" }).click();
    await del.getByRole("button", { name: "次へ" }).click();
    await del.getByLabel("すべての記録が削除されることを理解しました").check();
    await del.getByRole("button", { name: "次へ" }).click();
    await del.getByLabel("パスワード", { exact: true }).fill(PW);
    await del.getByRole("button", { name: "完全に削除する" }).click();
    await A.page.getByRole("heading", { name: "退会が完了しました" }).waitFor({ timeout: 30_000 });
    await A.page.waitForTimeout(3000); // レポートの ファイルの 削除は 答えの あと
    const left = {
      parent: await db.parent.count({ where: { id: parentId } }),
      kids: await db.user.count({ where: { parentId } }),
      child: await db.user.count({ where: { id: childId } }),
      sessions: await db.session.count({ where: { parentId } }),
    };
    await check(P, "退会 → 保護者・お子さま・セッションが DB から 消える", Object.values(left).every((v) => v === 0) && !!parentId, left, A.page);
    const relogin = await api(A.page, "/api/auth/login", "POST", { email, password: PW });
    await check(P, `退会した アカウントでは ログインできない（${relogin.status}）`, relogin.status === 401, relogin.status, A.page);
    if (downloadUrl) {
      // ページは 200 の「リンクが使えません」（ふつうの 期限切れと おなじ 表示）。名前も ファイルも 出ない
      await A.page.goto(downloadUrl, { waitUntil: "networkidle" });
      const body = await A.page.locator("body").innerText();
      await check(P, "退会の あと ダウンロードページは「リンクが使えません」（名前も 出ない）", body.includes("リンクが使えません") && !body.includes("ためし さん"), body.slice(0, 200), A.page);
      const f = await A.page.request.get(`${downloadUrl}/report`);
      await check(P, `退会の あと レポートの PDF は ダウンロードできない（${f.status()}）`, f.status() >= 400 && f.status() < 500, f.status(), A.page);
    }
  });
  await noErrors(P, "保護者", A);
}

// ---------------------------------------------------------------------------
// 4. run16 B: ご利用ガイド /guide（合い言葉の 外）と 運営ページ /admin（ADMIN_PASSWORD）
// ---------------------------------------------------------------------------
async function guideLane(browser: Browser) {
  const G = "guide";
  const r = await fetch(`${BASE}/guide`, { redirect: "manual" });
  const html = await r.text();
  await check(G, `合い言葉 なしで /guide ${r.status}`, r.status === 200 && html.includes("ご利用ガイド"), r.status);
  for (const k of ["合い言葉", "ホーム画面に追加", "マイク", "消音", "レッスン", "ご意見", "保存しません"]) {
    await check(G, `ガイドに「${k}」`, html.includes(k));
  }
  await check(G, "ガイドに 合い言葉そのものは 書いて いない", !html.includes(PASSWORD));
  const t = await newTab(browser, PHONE);
  try {
    await t.page.goto(BASE + "/welcome", { waitUntil: "domcontentloaded" });
    const link = t.page.locator('a[href="/guide"]').first();
    await check(G, "合い言葉の 画面に ガイドへの リンク", (await link.count()) > 0, undefined, t.page);
    await link.click();
    await t.page.waitForURL(/\/guide$/);
    await t.page.getByRole("heading", { level: 1 }).first().waitFor();
    await shot(t.page, "guide-phone");
    await check(G, "リンクから ガイドが 開く（スマホ）", (await t.page.locator("body").innerText()).includes("ご利用ガイド"), undefined, t.page);
  } finally {
    await t.ctx.close();
  }
}

async function adminLane(browser: Browser, A: Tab, db: PrismaClient) {
  const AD = "admin";
  if (!ADMIN_PASSWORD) {
    await check(AD, "ひみつファイルに ADMIN_PASSWORD", false);
    return;
  }
  const t = await newTab(browser, TABLET, A.ctx); // 合い言葉の cookie だけ もらう
  try {
    await flow(AD, "運営ページ", t.page, async () => {
      await t.page.goto(BASE + "/admin", { waitUntil: "domcontentloaded" });
      const pw = t.page.getByLabel("パスワード");
      await pw.waitFor();
      const body0 = await t.page.locator("body").innerText();
      await check(AD, "パスワード なしでは ログインの 画面だけ（数字・ご意見が 出ない）", !body0.includes("ご家庭") && !body0.includes(FEEDBACK_MARK), body0.slice(0, 200), t.page);
      await shot(t.page, "admin-login");
      await pw.fill("wrong-" + Date.now());
      await t.page.getByRole("button", { name: "入る" }).click();
      await t.page.waitForURL(/\/admin\?e=wrong/);
      await check(AD, "ちがう パスワード → /admin?e=wrong（cookie なし）", !(await t.ctx.cookies()).some((c) => /admin/i.test(c.name)), undefined, t.page);
      await t.page.getByLabel("パスワード").fill(ADMIN_PASSWORD);
      await t.page.getByRole("button", { name: "入る" }).click();
      await t.page.getByRole("button", { name: "ログアウト" }).waitFor({ timeout: 45_000 });
      const body = await t.page.locator("body").innerText();
      const c = (await t.ctx.cookies()).find((x) => /admin/i.test(x.name));
      await check(AD, "ADMIN_PASSWORD で 運営ページ（cookie は httpOnly・Secure）", !!c && c.httpOnly && c.secure, c && { httpOnly: c.httpOnly, secure: c.secure }, t.page);
      for (const k of ["ご家庭", "お子さま", "レッスン", "ご意見"]) await check(AD, `運営ページに「${k}」`, body.includes(k), undefined, t.page);
      await check(AD, "送った ご意見が 一覧に 出る", body.includes(FEEDBACK_MARK), undefined, t.page);
      const robots = await t.page.locator('meta[name="robots"]').getAttribute("content").catch(() => null);
      await check(AD, `検索に のらない（robots: ${robots}）`, !!robots && robots.includes("noindex"), robots, t.page);
      await shot(t.page, "admin");
      await t.page.getByRole("button", { name: "ログアウト" }).click();
      await t.page.getByLabel("パスワード").waitFor({ timeout: 30_000 });
      await check(AD, "ログアウト → ログインの 画面に もどる", true);
    });
    await noErrors(AD, "運営ページ", t);
  } finally {
    await t.ctx.close();
    // ためしの ご意見は のこさない（運営の 一覧を よごさない）
    const del = await db.feedback.deleteMany({ where: { message: { startsWith: "[verify:prod]" } } });
    console.log(`  （ためしの ご意見を ${del.count} 件 けしました）`);
  }
}

// ---------------------------------------------------------------------------
async function main() {
  if (!/^https:\/\//.test(BASE) || !PASSWORD) throw new Error("ひみつファイルに APP_BASE_URL と SITE_ACCESS_PASSWORD が ない");
  console.log(`▶ 本番を たしかめる: ${BASE}`);
  const t0 = Date.now();
  await healthAndGate();
  const db = new PrismaClient({ datasources: { db: { url: S.DIRECT_URL || S.DATABASE_URL } } });
  const browser = await chromium.launch({ args: ["--autoplay-policy=no-user-gesture-required"] });
  try {
    const A = await newTab(browser, PHONE);
    if (process.argv.includes("--gate-api")) {
      // 画面の フォームを つかわず API で cookie を もらう（ゲートの 画面が こわれて いるときに のこりを しらべる ため）
      const r = await A.ctx.request.post(`${BASE}/api/site-gate`, { form: { password: PASSWORD, next: "/welcome" }, headers: { origin: BASE }, maxRedirects: 0 });
      await check("gate", `API で 合い言葉 → ${r.status()}（--gate-api）`, r.status() === 303, r.status());
      await A.page.goto(BASE + "/welcome", { waitUntil: "domcontentloaded" });
    } else await flow("gate", "合い言葉", A.page, () => enterGate(A));
    if (!(await A.ctx.cookies()).some((c) => c.name === "eq_site_gate")) throw new Error("合い言葉ゲートを とおれないので ここで やめる");
    await trialLane(browser, A);
    if (!SKIP.includes("voice")) await voiceLane(browser, A);
    // 保護者の 画面は タブレットの 大きさで（おなじ cookie の まま）
    await A.page.setViewportSize(TABLET);
    await parentLane(A, db);
    if (!SKIP.includes("guide")) await guideLane(browser);
    if (!SKIP.includes("admin")) await adminLane(browser, A, db);
    await A.ctx.close();
  } finally {
    await browser.close();
    await db.$disconnect();
  }
  const ok = results.filter((r) => r.ok).length;
  const ng = results.length - ok;
  console.log(`\n== ${ok} OK / ${ng} NG（${Math.round((Date.now() - t0) / 1000)} 秒）`);
  for (const r of results.filter((x) => !x.ok)) console.log(`  ✖ [${r.section}] ${r.label} ${r.detail ?? ""}`);
  console.log(`CHECK-SUMMARY: verify:prod ${ng === 0 ? "OK" : "NG"} ${ok}/${results.length}`);
  process.exitCode = ng === 0 ? 0 : 1;
}

main().catch((e) => {
  console.error(mask(`エラー: ${(e as Error)?.message ?? e}`));
  process.exit(1);
});
