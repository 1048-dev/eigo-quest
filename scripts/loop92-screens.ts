/**
 * 改善ループ 92: AFTER-DISK.md の 2 の 表の のこり（52 WebKit・47 の 行）を 確認用 DB（5544）と 手元の ビルドで（音なし）。
 *
 *   npx tsx scripts/loop92-screens.ts               # 使いすての DB（5544）を 起動して next start（.next は ビルドずみ）
 *   npx tsx scripts/loop92-screens.ts --only 52     # えらんで
 *
 * - 52 WebKit（iPhone 13 の まね・タッチ）で マップ → レッスン →「はじめる」: さいしょの 声が mp3（ブラウザの 声 では ない）・
 *      とまらずに ならせる（play() が ことわられない）・つぎの 声も mp3
 * - 47 おためしで L1 → 登録 → お子さまを つくる → おうちの方で ひきつぐ → マイクを ことわって L1 を もういちど（「いえたよ！」）:
 *      おうちの方の「おぼえた たんご」が へらない・DB に speak_self が ある
 * スクリーンショットは .tmp/loop92
 */
import { mkdirSync } from "node:fs";
import path from "node:path";
import { PrismaClient } from "@prisma/client";
import { devices, request, type APIRequestContext, type Page } from "playwright";
import { chromium, webkit, LAUNCH_OPTS } from "./lib/browserLaunch";
import { FAKE_MEDIA, playLesson } from "./lib/e2eRobot";
import { lessonOracle } from "./lib/prodRobot";
import { hashSecret } from "@/lib/auth/password";
import { ALL_ITEMS, getLesson } from "@/lib/curriculum";
import { buildLessonFlow } from "@/lib/curriculum/questions";
import { localDate } from "@/lib/domain/dates";
import { argOf, ensureServer } from "./lib/checkServer";

const OUT = path.resolve(".tmp/loop92");
const day = (off: number) => localDate(new Date(Date.now() + off * 86_400_000));
const NAV_OFF = "nav.fixed.bottom-0, nav.fixed.bottom-0 * { pointer-events: none !important; }";
const ONLY = argOf("only")?.split(",");
const want = (row: string) => !ONLY || ONLY.includes(row);
/** マイクを「ゆるさない」: SpeechRecognition が not-allowed（window.__e2eDeny） */
const DENY_MIC = `(() => {
  const R = window.SpeechRecognition;
  if (!R) return;
  const start = R.prototype.start;
  R.prototype.start = function () {
    if (!window.__e2eDeny) return start.call(this);
    window.__e2eDenied = (window.__e2eDenied || 0) + 1;
    setTimeout(() => { try { this.onerror && this.onerror({ error: "not-allowed" }); } catch (e) {} try { this.onend && this.onend(); } catch (e) {} }, 30);
  };
})();`;
/** 声の 再生を きろく（音は 出さない）。ok = playing まで いった・err = play() が ことわられた */
const AUDIO_LOG = `(() => {
  window.__aud = [];
  const P = HTMLMediaElement.prototype;
  const play = P.play;
  P.play = function () {
    const rec = { src: String(this.currentSrc || this.src || "").slice(-60), t0: performance.now(), t1: 0, ok: false, err: "", muted: !!this.muted, vol: this.volume };
    window.__aud.push(rec);
    const end = () => { if (!rec.t1) rec.t1 = performance.now(); };
    this.addEventListener("playing", () => { rec.ok = true; }, { once: true });
    this.addEventListener("ended", end, { once: true });
    this.addEventListener("pause", end, { once: true });
    this.addEventListener("error", () => { rec.err = rec.err || "media-error"; end(); }, { once: true });
    const p = play.apply(this, arguments);
    if (p && p.catch) p.catch((e) => { rec.err = String((e && e.name) || e); end(); });
    return p;
  };
  const s = window.speechSynthesis;
  window.__synth = [];
  if (s) { const speak = s.speak.bind(s); s.speak = (u) => { window.__synth.push({ t: performance.now(), text: String(u.text || "").slice(0, 40) }); return speak(u); }; }
})();`;

let ng = 0;
const check = (ok: boolean, what: string) => { if (!ok) ng++; console.log(`${ok ? "✔" : "✖"} ${what}`); };
type Aud = { src: string; t0: number; t1: number; ok: boolean; err: string; muted: boolean; vol: number };

async function main() {
  mkdirSync(OUT, { recursive: true });
  const server = await ensureServer(3792, "loop92");
  const db = new PrismaClient({ datasources: { db: { url: server.db! } } });
  const apis: APIRequestContext[] = [];
  try {
    const stamp = Date.now();
    const password = "loop92-pass-1234", pin = "2468";
    const [passwordHash, pinHash] = await Promise.all([hashSecret(password), hashSecret(pin)]);
    const lessonKinds = (n: number) => buildLessonFlow(getLesson(n)!).map((s) => s.kind);

    // 52 WebKit で マップ → レッスン →「はじめる」
    if (want("52")) {
      const email = `loop92-wk-${stamp}@example.com`;
      const parent = await db.parent.create({ data: { email, passwordHash, pinHash, settings: {} } });
      const cleared = 9;
      const u = await db.user.create({ data: { parentId: parent.id, nickname: "ソラ", schoolGrade: 1, friendCode: `L92W-${stamp % 100000}`, coins: 120, streakDays: 2, longestStreak: 3, lastStudyDate: day(-1) } });
      await db.lessonProgress.createMany({ data: Array.from({ length: cleared }, (_, n) => ({ userId: u.id, lessonNo: n + 1, status: "COMPLETED" as const, completedAt: new Date(Date.now() - 3 * 86_400_000), completedOn: day(-3), quizScore: 0.9, speedListeningBest: 0.8 })) });
      const api = await request.newContext({ baseURL: server.base });
      apis.push(api);
      check((await api.post("/api/auth/login", { data: { email, password } })).status() === 200, "52 ログイン");
      check((await api.post(`/api/children/${u.id}/select`, { data: {} })).status() === 200, "52 子どもを えらぶ");
      const browser = await webkit.launch();
      try {
        const ctx = await browser.newContext({ ...devices["iPhone 13"], locale: "ja-JP", timezoneId: "Asia/Tokyo", storageState: await api.storageState() });
        ctx.setDefaultTimeout(60_000);
        await ctx.addInitScript({ content: FAKE_MEDIA });
        await ctx.addInitScript({ content: AUDIO_LOG });
        const page = await ctx.newPage();
        const errors: string[] = [];
        let crashed = false;
        page.on("crash", () => { crashed = true; });
        page.on("pageerror", (e) => errors.push(e.message.slice(0, 160)));
        page.on("response", (r) => { if (r.status() >= 500) errors.push(`${r.status()} ${new URL(r.url()).pathname}`); });
        await page.goto(`${server.base}/map`, { waitUntil: "domcontentloaded", timeout: 120_000 });
        await page.addStyleTag({ content: NAV_OFF }).catch(() => {});
        const go = page.getByRole("link", { name: /しゅっぱつ/ }).first();
        const goShown = await go.waitFor({ timeout: 90_000 }).then(() => true, () => false);
        check(goShown, `52 マップに「しゅっぱつ！」`);
        await go.tap();
        await page.waitForURL(new RegExp(`/lesson/${cleared + 1}`), { timeout: 90_000 });
        const start = page.getByTestId("teacher-start");
        await start.waitFor({ timeout: 90_000 });
        await page.waitForTimeout(1500);
        const before = (await page.evaluate("window.__aud.length + window.__synth.length")) as number;
        await start.tap();
        await page.waitForFunction("window.__aud.filter((a) => a.ok || a.err).length >= 2", null, { timeout: 60_000 }).catch(() => undefined);
        await page.waitForTimeout(1500);
        const aud = (await page.evaluate("window.__aud")) as Aud[];
        const synth = (await page.evaluate("window.__synth")) as { t: number; text: string }[];
        const first = aud[0];
        const firstSynth = synth[0];
        const firstIsMp3 = !!first && /\.mp3|\/tts\//.test(first.src) && (!firstSynth || firstSynth.t > first.t0);
        check(before === 0, `52「はじめる」まえは 声 0（${before}）`);
        check(firstIsMp3, `52 さいしょの 声: ${first ? `…${first.src.slice(-40)}` : "なし"}${firstSynth ? `・ブラウザの 声「${firstSynth.text}」` : "・ブラウザの 声 0"}`);
        check(!!first && first.ok && !first.err, `52 さいしょの mp3 が ならせた（playing ${first?.ok}・ことわり ${first?.err || "なし"}）`);
        const played = aud.filter((a) => a.ok).length;
        check(played >= 2 && aud.every((a) => !a.err || a.err === "AbortError"), `52 つづけて mp3 ${played} こ（ぜんぶ ${aud.length}・ことわり ${aud.filter((a) => a.err).map((a) => a.err).join(",") || "なし"}）`);
        await page.screenshot({ path: path.join(OUT, "webkit-teacher.png") });
        check(!crashed && errors.length === 0, `52 crash ${crashed}・エラー ${errors.join(" | ") || "なし"}`);
        await ctx.close();
      } finally { await browser.close(); }
    }

    // 47 おためし → 登録 → ひきつぎ →「いえたよ」
    if (want("47")) {
      await db.rateLimitBucket.deleteMany({ where: { OR: [{ key: { startsWith: "trial-create:" } }, { key: { startsWith: "register:" } }] } });
      const browser = await chromium.launch(LAUNCH_OPTS);
      try {
        const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, locale: "ja-JP", timezoneId: "Asia/Tokyo" });
        ctx.setDefaultTimeout(60_000);
        await ctx.addInitScript({ content: FAKE_MEDIA });
        await ctx.addInitScript({ content: DENY_MIC });
        const page = await ctx.newPage();
        const errors: string[] = [];
        page.on("pageerror", (e) => errors.push(e.message.slice(0, 160)));
        page.on("response", (r) => { if (r.status() >= 500) errors.push(`${r.status()} ${new URL(r.url()).pathname}`); });
        const N = 1;
        const kinds = lessonKinds(N);
        const oracle = lessonOracle(N);
        // (1) おためしで L1
        await page.goto(`${server.base}/welcome`, { waitUntil: "domcontentloaded", timeout: 120_000 });
        await page.getByRole("button", { name: "おためしで あそぶ" }).click({ timeout: 60_000 });
        await page.waitForURL(/\/map$/, { timeout: 60_000, waitUntil: "commit" });
        await page.goto(`${server.base}/lesson/${N}`, { waitUntil: "domcontentloaded" });
        await page.addStyleTag({ content: NAV_OFF }).catch(() => {});
        const p1 = await playLesson(page, N, kinds, oracle);
        check(p1.resultTitle.includes(`Lesson ${N} クリア`), `47 おためしで L${N}:「${p1.resultTitle}」`);
        await page.waitForTimeout(1500);
        // (2) 登録 → お子さま（おなじ ブラウザの cookie）
        const email = `loop92-carry-${stamp}@example.com`;
        const reg = await page.request.post(`${server.base}/api/auth/register`, { data: { email, password, pin } });
        check(reg.status() === 201, `47 登録 ${reg.status()}`);
        const kidRes = await page.request.post(`${server.base}/api/children`, { data: { nickname: "メイ", schoolGrade: 1 } });
        const kidId = ((await kidRes.json()) as { child?: { id?: string }; data?: { child?: { id?: string } } });
        const childId = kidId.child?.id ?? kidId.data?.child?.id ?? (await db.user.findFirst({ where: { parent: { email } }, select: { id: true } }))?.id ?? "";
        check(kidRes.status() === 201 && !!childId, `47 お子さま ${kidRes.status()}`);
        // (3) おうちの方で ひきつぐ（画面の ボタン）
        await page.request.post(`${server.base}/api/parent/verify-pin`, { data: { pin } });
        await page.goto(`${server.base}/parent`, { waitUntil: "domcontentloaded" });
        const panel = page.locator("section[aria-labelledby='trial-carry-title']");
        const panelShown = await panel.waitFor({ timeout: 60_000 }).then(() => true, () => false);
        check(panelShown, `47 おうちの方に「おためしの記録」`);
        if (panelShown) {
          await panel.getByText("メイ").click();
          await panel.getByRole("button", { name: "おためしの記録を引き継ぐ" }).click();
          const carried = page.waitForResponse((r) => /\/carry-over$/.test(new URL(r.url()).pathname), { timeout: 45_000 });
          await panel.getByRole("button", { name: "引き継ぐ" }).click();
          const cr = await carried.catch(() => null);
          check(cr?.status() === 200, `47 ひきつぎ ${cr?.status()}`);
          await page.waitForTimeout(1500);
        }
        const words = async () => {
          await page.request.post(`${server.base}/api/parent/verify-pin`, { data: { pin } });
          await page.goto(`${server.base}/parent`, { waitUntil: "domcontentloaded" });
          const box = page.getByTestId("words-learned").first();
          await box.waitFor({ timeout: 60_000 });
          return Number(/(\d+)\s*こ/.exec((await box.textContent()) ?? "")?.[1] ?? -1);
        };
        const w1 = await words();
        const mem = await db.itemMemory.count({ where: { userId: childId } });
        check(w1 > 0 && mem > 0, `47 ひきついだ あとの「おぼえた たんご」${w1} こ（記憶 ${mem}）`);
        await page.screenshot({ path: path.join(OUT, "carry-words-before.png"), fullPage: true });
        // (4) その子で、マイクを ことわって L1 を もういちど（はつおんは「いえたよ！」）
        check((await page.request.post(`${server.base}/api/children/${childId}/select`, { data: {} })).status() === 200, "47 その子を えらぶ");
        await ctx.addInitScript({ content: "window.__e2eDeny = true;" });
        await page.goto(`${server.base}/lesson/${N}`, { waitUntil: "domcontentloaded" });
        await page.addStyleTag({ content: NAV_OFF }).catch(() => {});
        const p2 = await playLesson(page, N, kinds, oracle);
        const pron = p2.steps.find((s) => s.kind === "pronunciation")?.detail ?? "";
        check(/いえたよ/.test(pron), `47 はつおん: ${pron}`);
        check(p2.resultTitle.length > 0, `47 もういちど L${N}:「${p2.resultTitle}」`);
        await page.waitForTimeout(1500);
        const l1Words = new Set(ALL_ITEMS.filter((i) => i.lessonNo === N && i.kind === "WORD").map((i) => i.id));
        const self = await db.itemResponse.findMany({ where: { userId: childId, questionType: "speak_self" }, select: { itemId: true } });
        const selfWords = new Set(self.map((s) => s.itemId).filter((id) => l1Words.has(id)));
        check(selfWords.size > 0, `47 DB: L${N} の 単語の speak_self ${selfWords.size} こ`);
        const w2 = await words();
        check(w2 >= w1, `47「いえたよ」の あと「おぼえた たんご」${w1} → ${w2} こ（へらない）`);
        await page.screenshot({ path: path.join(OUT, "carry-words-after.png"), fullPage: true });
        check(errors.length === 0, `47 エラー ${errors.join(" | ") || "なし"}`);
        await ctx.close();
      } finally { await browser.close(); }
    }
  } finally {
    for (const a of apis) await a.dispose();
    await db.$disconnect();
    await server.stop();
  }
  console.log(ng === 0 ? "\nぜんぶ OK" : `\nNG ${ng}`);
  process.exitCode = ng === 0 ? 0 : 1;
}

main().catch((e) => { console.error(e); process.exitCode = 1; });

export type { Page };
