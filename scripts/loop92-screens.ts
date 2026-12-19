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
import { FAKE_MEDIA, playLesson, waitArmed, type LessonOracle } from "./lib/e2eRobot";
import { CHOICE_BUTTONS, QUESTION_CARD, answerKnown, lessonOracle } from "./lib/prodRobot";
import type { Question } from "@/lib/curriculum/questions";
import { hashSecret } from "@/lib/auth/password";
import { ALL_ITEMS, ASSESSMENTS, getLesson } from "@/lib/curriculum";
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
    const full = String(this.src || this.currentSrc || "");
    const rec = { src: full.startsWith("data:") ? "data:" : full.slice(-60), t0: performance.now(), t1: 0, tPlay: 0, ok: false, err: "", muted: !!this.muted, vol: this.volume };
    window.__aud.push(rec);
    const end = () => { if (!rec.t1) rec.t1 = performance.now(); };
    // おなじ <audio> を つかいまわす ので、いまの src が この きろくの ときだけ
    const mine = () => String(this.src || "") === full;
    rec.ev = [];
    for (const k of ["loadstart", "loadedmetadata", "playing", "error", "emptied", "abort"]) this.addEventListener(k, () => { if (rec.ev.length < 8) rec.ev.push(k + (mine() ? "" : "*") + "@" + Math.round(performance.now() - rec.t0)); });
    this.addEventListener("playing", () => { if (mine() && !rec.ok) { rec.ok = true; rec.tPlay = performance.now(); } });
    this.addEventListener("ended", () => { if (mine()) end(); });
    this.addEventListener("pause", () => { if (mine()) end(); });
    this.addEventListener("error", () => { if (mine() && !rec.err) { rec.err = "media-error"; end(); } });
    this.addEventListener("emptied", () => { if (!mine()) end(); });
    const p = play.apply(this, arguments);
    if (p && p.then) p.then(() => { rec.ev.push("resolved@" + Math.round(performance.now() - rec.t0)); }, (e) => { rec.err = String((e && e.name) || e); rec.ev.push("rejected@" + Math.round(performance.now() - rec.t0)); end(); });
    return p;
  };
  const s = window.speechSynthesis;
  window.__synth = [];
  if (s) { const speak = s.speak.bind(s); s.speak = (u) => { window.__synth.push({ t: performance.now(), text: String(u.text || "").slice(0, 40) }); return speak(u); }; }
})();`;

let ng = 0;
const check = (ok: boolean, what: string) => { if (!ok) ng++; console.log(`${ok ? "✔" : "✖"} ${what}`); };
type Aud = { src: string; t0: number; t1: number; tPlay: number; ev?: string[]; ok: boolean; err: string; muted: boolean; vol: number };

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
      const gates = ASSESSMENTS.filter((a) => (a.kind === "MINI" || a.kind === "BOSS" || a.kind === "DAILY_CHECK") && a.rangeEnd <= cleared);
      await db.testAttempt.createMany({ data: gates.map((a) => ({ userId: u.id, assessmentId: a.id, source: "NORMAL" as const, score: 0.9, passed: true, isFirstAttempt: true, takenOn: day(-3), createdAt: new Date(Date.now() - 3 * 86_400_000) })) });
      const api = await request.newContext({ baseURL: server.base });
      apis.push(api);
      check((await api.post("/api/auth/login", { data: { email, password } })).status() === 200, "52 ログイン");
      check((await api.post(`/api/children/${u.id}/select`, { data: {} })).status() === 200, "52 子どもを えらぶ");
      // WebKit は http://localhost の Secure cookie を おくらない（本番は https）→ 道具の ときだけ Secure を はずす
      const state = await api.storageState();
      state.cookies = state.cookies.map((c) => ({ ...c, secure: false }));
      const browser = await webkit.launch();
      try {
        const ctx = await browser.newContext({ ...devices["iPhone 13"], locale: "ja-JP", timezoneId: "Asia/Tokyo", storageState: state });
        ctx.setDefaultTimeout(60_000);
        await ctx.addInitScript({ content: FAKE_MEDIA });
        await ctx.addInitScript({ content: AUDIO_LOG });
        const page = await ctx.newPage();
        const errors: string[] = [];
        let crashed = false;
        page.on("crash", () => { crashed = true; });
        page.on("pageerror", (e) => errors.push(e.message.slice(0, 160)));
        page.on("response", (r) => { if (r.status() >= 500) errors.push(`${r.status()} ${new URL(r.url()).pathname}`); });
        const ttsRes: string[] = [];
        page.on("response", (r) => { const p = new URL(r.url()).pathname; if (p.includes("/tts/")) ttsRes.push(`${r.status()}:${p.slice(-30)}:${r.headers()["content-type"] ?? ""}`); });
        await page.goto(`${server.base}/map`, { waitUntil: "domcontentloaded", timeout: 120_000 });
        await page.addStyleTag({ content: NAV_OFF }).catch(() => {});
        const go = page.getByRole("link", { name: /しゅっぱつ/ }).first();
        const goShown = await go.waitFor({ timeout: 90_000 }).then(() => true, () => false);
        check(goShown, `52 マップに「しゅっぱつ！」`);
        await go.tap();
        await page.waitForURL(/\/lesson\/\d+/, { timeout: 90_000 });
        const at = new URL(page.url()).pathname;
        check(at === `/lesson/${cleared + 1}`, `52 しゅっぱつ → ${at}（/lesson/${cleared + 1} の はず）`);
        const start = page.getByTestId("teacher-start");
        await start.waitFor({ timeout: 90_000 });
        await page.waitForTimeout(1500);
        const before = (await page.evaluate("window.__aud.filter((a) => !a.src.startsWith('data:')).length + window.__synth.length")) as number;
        const tapAt = (await page.evaluate("performance.now()")) as number;
        await start.tap();
        // mp3 が 2つ ならせるまで。先生の 1つめの パートは 10秒 くらい
        await page.waitForFunction("window.__aud.filter((a) => a.src !== 'data:' && a.ok).length >= 2 || window.__synth.length > 0", null, { timeout: 60_000 }).catch(() => undefined);
        await page.waitForTimeout(1500);
        // data: の みじかい 無音は 声の じゅんび（iPhone で さいしょの タップの ときに ならす）→ かぞえない
        const all = (await page.evaluate("window.__aud")) as Aud[];
        for (const a of all) console.log(`   audio ${a.src.startsWith("data:") ? "data:（無音の じゅんび）" : a.src} ok=${a.ok} err=${a.err || "-"} muted=${a.muted} t0=${Math.round(a.t0 - tapAt)} ${(a.ev ?? []).join(" ")}`);
        console.log(`   /tts/ の 返事: ${ttsRes.join(" ") || "なし"}`);
        const aud = all.filter((a) => !a.src.startsWith("data:"));
        const synth = (await page.evaluate("window.__synth")) as { t: number; text: string }[];
        const first = aud[0];
        const firstSynth = synth[0];
        const firstIsMp3 = !!first && /\.mp3|\/tts\//.test(first.src) && (!firstSynth || firstSynth.t > first.t0);
        check(before === 0, `52「はじめる」まえは 声 0（${before}・無音の じゅんび ${all.length - aud.length}）`);
        check(firstIsMp3, `52 さいしょの 声: ${first ? `…${first.src.slice(-40)}` : "なし"}${firstSynth ? `・ブラウザの 声「${firstSynth.text}」` : "・ブラウザの 声 0"}`);
        // blob: が ならせない ブラウザでは ふつうの URL に かわる（ループ 92 の なおし）→ さいしょに「きこえた」mp3 まで の 時間を みる
        const heard = aud.find((a) => a.ok);
        const delay = heard ? Math.round(heard.tPlay - tapAt) : -1;
        check(!!heard && delay >= 0 && delay < 5000, `52「はじめる」から さいしょに mp3 が ながれる まで ${delay} ms（${heard ? (heard.src.includes("blob:") || /^[0-9a-f-]+#/.test(heard.src) ? "blob:" : "ふつうの URL") : "ながれない"}）`);
        const played = aud.filter((a) => a.ok).length;
        const badErr = aud.filter((a) => a.err && a.err !== "AbortError" && !/#\/tts\//.test(a.src));
        check(played >= 2 && badErr.length === 0, `52 つづけて mp3 ${played} こ（ぜんぶ ${aud.length}・ことわり ${aud.filter((a) => a.err).map((a) => `${a.err}${/#\/tts\//.test(a.src) ? "(blob:)" : ""}`).join(",") || "なし"}）`);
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
        // ひきついだ 記憶が あるので、もういちどの クイズには ふくしゅうの 問題が まざる（きまり どおり）→ 知らない 問題は どれかを おす
        const queue: Question[] = buildLessonFlow(getLesson(N)!).flatMap((s) => (s.kind === "quiz" ? s.questions : s.kind === "speed_listening" ? s.rounds.flatMap((r) => r.questions) : []));
        let ptr = 0, extra = 0;
        const lenient: LessonOracle = {
          ...oracle,
          answer: async (pg: Page) => {
            const card = pg.locator(QUESTION_CARD).first();
            await card.waitFor({ timeout: 30_000 }).catch(() => undefined);
            const prompt = ((await card.locator("> p").first().textContent().catch(() => "")) ?? "").trim();
            const labels = ((await card.locator(CHOICE_BUTTONS).allTextContents().catch(() => [])) ?? []).map((s) => s.replace(/\s+/g, ""));
            const fits = (q?: Question) => !!q && q.promptJa.trim() === prompt && (!q.choices?.length || !labels.length || q.choices.every((c, i) => (labels[i] ?? "").includes(c.label.replace(/\s+/g, ""))));
            for (let j = ptr; j < Math.min(queue.length, ptr + 4); j++) if (fits(queue[j])) { ptr = j + 1; return answerKnown(pg, queue[j]); }
            extra++;
            const t0 = Date.now();
            if (await card.getByLabel("えいごで かいてね").isVisible().catch(() => false)) {
              await card.getByLabel("えいごで かいてね").fill("zzz");
              await card.getByRole("button", { name: "こたえる" }).click();
            } else if (await card.getByRole("button", { name: /いってみる|いえたよ/ }).first().isVisible().catch(() => false)) {
              await card.getByRole("button", { name: /いってみる|いえたよ/ }).first().click();
              await card.getByRole("button", { name: "いえたよ！" }).click({ timeout: 10_000 }).catch(() => undefined);
            } else {
              await waitArmed(card);
              await card.locator(CHOICE_BUTTONS).first().click({ timeout: 10_000 }).catch(() => undefined);
            }
            await card.waitFor({ state: "detached", timeout: 20_000 }).catch(() => undefined);
            return { type: "review", answer: "?", late: false, ms: Date.now() - t0 };
          },
        };
        // native: マイクが ことわられて いる ので、はつおんは「いえたよ！」・かいわは タップで すすむ
        const p2 = await playLesson(page, N, kinds, lenient, { native: true });
        console.log(`   もういちどの クイズに まざった ふくしゅうの 問題 ${extra}`);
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
