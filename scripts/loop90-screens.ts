/**
 * 改善ループ 90: AFTER-DISK.md の 2 の 表の のこり（53・51・50・48 の 行）を 確認用 DB（5544）と 手元の ビルドで（音なし・390px）。
 *
 *   npx tsx scripts/loop90-screens.ts            # 使いすての DB（5544）を 起動して next start（.next は ビルドずみ）
 *   npx tsx scripts/loop90-screens.ts --only 53,50   # えらんで
 *
 * - 53 5・6年の ボスの 書く もんだいに「いぬ」: しらせと「こたえないで つぎへ」・入力欄と ボタンが キーボードの 上に 入る・つぎへ すすめる
 * - 51 3年いじょうの 書きとりに「いぬ」→ なおす → ⭕ → Enter 3回: さいてんは 1回・きろくは 1つ
 * - 51 かいわに「いぬが すき」: しらせ だけ・ターンは へらない
 * - 50 マイクを ことわって アリーナの はつおん: 2問めから はじめから「いえたよ！」・DB は speak_self
 * - 48 3G で /recap/1 を さいごまで: ことばの 声（mp3）が 出る・声が かさならない
 * スクリーンショットは .tmp/loop90
 */
import { mkdirSync } from "node:fs";
import path from "node:path";
import { PrismaClient } from "@prisma/client";
import { request, type APIRequestContext, type Page, type Response } from "playwright";
import { chromium, LAUNCH_OPTS } from "./lib/browserLaunch";
import { FAKE_MEDIA, playLesson, setSay } from "./lib/e2eRobot";
import { CHOICE_BUTTONS, QUESTION_CARD, lessonOracle } from "./lib/prodRobot";
import { hashSecret } from "@/lib/auth/password";
import { ASSESSMENTS, getLesson } from "@/lib/curriculum";
import { buildLessonFlow } from "@/lib/curriculum/questions";
import { localDate } from "@/lib/domain/dates";
import { argOf, ensureServer } from "./lib/checkServer";

const OUT = path.resolve(".tmp/loop90");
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
/** 声の 再生を きろく（音は 出さない: ブラウザは --mute-audio） */
const AUDIO_LOG = `(() => {
  window.__aud = [];
  const P = HTMLMediaElement.prototype;
  const play = P.play;
  P.play = function () {
    const rec = { src: String(this.currentSrc || this.src || "").slice(-48), t0: performance.now(), t1: 0 };
    window.__aud.push(rec);
    const end = () => { if (!rec.t1) rec.t1 = performance.now(); };
    this.addEventListener("ended", end, { once: true });
    this.addEventListener("pause", end, { once: true });
    this.addEventListener("error", end, { once: true });
    this.addEventListener("emptied", end, { once: true });
    const p = play.apply(this, arguments);
    if (p && p.catch) p.catch(end);
    return p;
  };
  const s = window.speechSynthesis;
  if (s) { const speak = s.speak.bind(s); window.__synth = 0; s.speak = (u) => { window.__synth++; return speak(u); }; }
})();`;

let ng = 0;
const check = (ok: boolean, what: string) => { if (!ok) ng++; console.log(`${ok ? "✔" : "✖"} ${what}`); };

async function main() {
  mkdirSync(OUT, { recursive: true });
  const server = await ensureServer(3790, "loop90");
  const db = new PrismaClient({ datasources: { db: { url: server.db! } } });
  const apis: APIRequestContext[] = [];
  try {
    const stamp = Date.now();
    const password = "loop90-pass-1234", pin = "1357";
    const [passwordHash, pinHash] = await Promise.all([hashSecret(password), hashSecret(pin)]);
    const family = async (tag: string) => {
      const email = `loop90-${tag}-${stamp}@example.com`;
      const parent = await db.parent.create({ data: { email, passwordHash, pinHash, settings: {} } });
      const api = await request.newContext({ baseURL: server.base });
      apis.push(api);
      const r = await api.post("/api/auth/login", { data: { email, password } });
      check(r.status() === 200, `ログイン（${tag}）`);
      return { parent, api };
    };
    /** cleared まで クリア。ゲート（まとめ・ボス）は gatesBelow より 前の ものだけ ごうかく */
    const kid = async (parentId: string, key: string, grade: number, cleared: number, gatesBelow = cleared + 1) => {
      const u = await db.user.create({ data: { parentId, nickname: key, schoolGrade: grade, friendCode: `L90${key}-${stamp % 100000}`, coins: 300, streakDays: 3, longestStreak: 5, lastStudyDate: day(-1) } });
      await db.lessonProgress.createMany({ data: Array.from({ length: cleared }, (_, n) => ({ userId: u.id, lessonNo: n + 1, status: "COMPLETED" as const, completedAt: new Date(Date.now() - 9 * 86_400_000), completedOn: day(-9), quizScore: 0.9, speedListeningBest: 0.8 })) });
      const gates = ASSESSMENTS.filter((a) => (a.kind === "MINI" || a.kind === "BOSS") && a.rangeEnd < gatesBelow);
      await db.testAttempt.createMany({ data: gates.map((a) => ({ userId: u.id, assessmentId: a.id, source: "NORMAL" as const, score: 0.9, passed: true, isFirstAttempt: true, takenOn: day(-9), createdAt: new Date(Date.now() - 9 * 86_400_000) })) });
      return u;
    };

    const browser = await chromium.launch(LAUNCH_OPTS);
    const open = async (api: APIRequestContext, url: string, extra: string[] = []) => {
      const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, locale: "ja-JP", timezoneId: "Asia/Tokyo", storageState: await api.storageState() });
      ctx.setDefaultTimeout(60_000);
      await ctx.addInitScript({ content: FAKE_MEDIA });
      for (const s of extra) await ctx.addInitScript({ content: s });
      const page = await ctx.newPage();
      const errors: string[] = [];
      page.on("pageerror", (e) => errors.push(e.message.slice(0, 160)));
      page.on("response", (r) => { if (r.status() >= 500) errors.push(`${r.status()} ${new URL(r.url()).pathname}`); });
      if (url) await page.goto(`${server.base}${url}`, { waitUntil: "domcontentloaded", timeout: 120_000 });
      await page.addStyleTag({ content: NAV_OFF }).catch(() => {});
      return { ctx, page, errors };
    };
    const lessonKinds = (n: number) => buildLessonFlow(getLesson(n)!).map((s) => s.kind);
    /** テストを ひらいて、start の 返事（問題の 形式）を かえす */
    const startTest = async (page: Page, url: string) => {
      const started = page.waitForResponse((r: Response) => /\/api\/tests\/[^/]+\/start$/.test(new URL(r.url()).pathname) && r.request().method() === "POST", { timeout: 90_000 });
      await page.goto(`${server.base}${url}`, { waitUntil: "domcontentloaded", timeout: 120_000 });
      await page.addStyleTag({ content: NAV_OFF }).catch(() => {});
      const body = (await (await started).json()) as { questions: { type: string; display?: string; audioText?: string }[] };
      await page.getByText(/^\d+ \/ \d+$/).first().waitFor({ timeout: 60_000 });
      return body.questions;
    };
    /** いまの 問題に こたえる（正解は 見ない: 選択は 1つめ・発音は 画面の ことば）。onSpell / onSpeak で かえられる */
    const answerAny = async (page: Page, hooks: { onSpell?: () => Promise<void>; onSpeak?: () => Promise<void> }) => {
      const card = page.locator(QUESTION_CARD).first();
      await card.waitFor({ timeout: 30_000 });
      const handle = await card.elementHandle();
      if (await card.getByLabel("えいごで かいてね").isVisible().catch(() => false)) {
        if (hooks.onSpell) await hooks.onSpell();
        else { await card.getByLabel("えいごで かいてね").fill("zzz"); await card.getByRole("button", { name: "こたえる" }).click(); }
      } else if (await card.getByRole("button", { name: /いってみる/ }).isVisible().catch(() => false)) {
        if (hooks.onSpeak) await hooks.onSpeak();
        else {
          await setSay(page, ((await card.locator("p.font-black").first().textContent().catch(() => "")) ?? "").trim());
          await card.getByRole("button", { name: /いってみる/ }).click();
        }
      } else {
        await card.locator("div.grid-cols-2:not(.pointer-events-none)").first().waitFor({ timeout: 5000 }).catch(() => undefined);
        await card.locator(CHOICE_BUTTONS).first().click({ timeout: 10_000 });
      }
      await handle?.waitForElementState("hidden", { timeout: 30_000 });
    };
    const finishTest = async (page: Page, hooks: Parameters<typeof answerAny>[1], max = 60) => {
      const title = page.getByRole("heading", { name: /ごうかく！|おしい！/ });
      for (let i = 0; i < max; i++) {
        if (await title.isVisible().catch(() => false)) break;
        await page.locator(QUESTION_CARD).first().or(title).first().waitFor({ timeout: 45_000 });
        if (await title.isVisible().catch(() => false)) break;
        await answerAny(page, hooks);
      }
      await title.waitFor({ timeout: 45_000 });
      return ((await title.textContent()) ?? "").trim();
    };

    try {
      const { parent, api } = await family("a");

      // 53 5・6年の ボスの 書く もんだいに「いぬ」（ボスの 書く もんだいは 出る ときと 出ない ときが ある → 出るまで ボスを かえる）
      if (want("53")) {
        let found = false;
        for (const [grade, boss] of [[5, "boss-1-870"], [5, "boss-1-930"], [6, "boss-1-1080"], [6, "boss-1-1170"]] as const) {
          const a = ASSESSMENTS.find((x) => x.id === boss);
          if (!a) { console.log(`  （${boss} が ない）`); continue; }
          const u = await kid(parent.id, `B${grade}${boss.slice(-4)}`, grade, a.rangeEnd, a.rangeEnd);
          await api.post(`/api/children/${u.id}/select`, { data: {} });
          const { ctx, page, errors } = await open(api, "");
          const qs = await startTest(page, `/test/${boss}`);
          const spells = qs.filter((q) => q.type === "spell").length;
          console.log(`  ${boss}（${grade}年）: ${qs.length} 問・書く もんだい ${spells}`);
          if (!spells) { await ctx.close(); continue; }
          found = true;
          let seen = 0;
          const title = await finishTest(page, {
            onSpell: async () => {
              const card = page.locator(QUESTION_CARD).first();
              const input = card.getByLabel("えいごで かいてね");
              if (seen++ > 0) { await input.fill("zzz"); await card.getByRole("button", { name: "こたえる" }).click(); return; }
              const counter = ((await page.getByText(/^\d+ \/ \d+$/).first().textContent()) ?? "").trim();
              await input.fill("いぬ");
              await input.press("Enter");
              const alert = card.getByRole("alert");
              const skip = card.getByTestId("spell-skip");
              await skip.waitFor({ timeout: 10_000 }).catch(() => undefined);
              const alertText = ((await alert.textContent().catch(() => "")) ?? "").trim();
              check(/キーボード|えいご/.test(alertText) && (await skip.isVisible()), `53 ${boss} ${counter}「いぬ」→ しらせ「${alertText.slice(0, 40)}」・「こたえないで つぎへ」${(await skip.isVisible()) ? "あり" : "なし"}`);
              const still = ((await page.getByText(/^\d+ \/ \d+$/).first().textContent()) ?? "").trim();
              check(still === counter, `53 ${boss}「いぬ」で つぎへ すすまない（${counter}→${still}）`);
              // キーボード（iPhone で 約 336px）の 上に 入る か: 入力欄を 上に よせた とき、入力欄から「つぎへ」の ボタンまでの 高さ
              await input.scrollIntoViewIfNeeded();
              const ib = await input.boundingBox();
              const sb = await skip.boundingBox();
              const span = ib && sb ? Math.round(sb.y + sb.height - ib.y) : -1;
              check(span > 0 && span <= 844 - 336 - 60, `53 入力欄から「こたえないで つぎへ」まで ${span}px（キーボードの 上の ${844 - 336 - 60}px に 入る）`);
              await page.screenshot({ path: path.join(OUT, `boss-kana-${boss}.png`) });
              await skip.click();
            },
          });
          check(/ごうかく|おしい/.test(title), `53 ${boss} さいごまで:「${title}」`);
          check(errors.length === 0, `53 エラー ${errors.join(" | ") || "なし"}`);
          await ctx.close();
          break;
        }
        check(found, "53 書く もんだいの ある ボスが 見つかった");
      }

      // 51 書きとり（3年・L450）と かいわ
      if (want("51")) {
        const N = 450;
        const u = await kid(parent.id, "サキ", 3, N - 1);
        await api.post(`/api/children/${u.id}/select`, { data: {} });
        const kinds = lessonKinds(N);
        const iw = kinds.indexOf("school_expressions"), ic = kinds.indexOf("conversation");
        check(iw > 0 && ic > iw, `51 L${N} の ステップ ${kinds.join("→")}`);
        const oracle = lessonOracle(N);
        const { ctx, page, errors } = await open(api, `/lesson/${N}`);
        let grades = 0;
        page.on("request", (r) => { if (new URL(r.url()).pathname === "/api/grade/written") grades++; });
        await playLesson(page, N, kinds.slice(0, iw), oracle, { partial: true });
        const input = page.locator('input[aria-label$="を えいごで かく"]').first();
        await input.waitFor({ timeout: 30_000 });
        const ja = /^「(.*)」を えいごで かく$/.exec((await input.getAttribute("aria-label")) ?? "")?.[1] ?? "";
        const answer = oracle.writeAnswer(ja) ?? "";
        await input.fill("いぬ");
        await input.press("Enter");
        const hint = page.getByRole("alert").filter({ hasText: /キーボード|えいご/ }).first();
        const hinted = await hint.waitFor({ timeout: 5000 }).then(() => true, () => false);
        check(hinted && grades === 0, `51 書きとり「${ja}」に「いぬ」→ しらせ ${hinted ? "あり" : "なし"}・さいてん ${grades} 回`);
        await page.screenshot({ path: path.join(OUT, "dictation-kana.png") });
        await input.fill(answer);
        await input.press("Enter");
        await page.getByText(/^(⭕ ごうかく|🟡 さいちょうせん|❌ ざんねん)/).first().waitFor({ timeout: 30_000 });
        const pass = await page.getByText(/^⭕ ごうかく/).first().isVisible();
        for (let i = 0; i < 3; i++) { await input.press("Enter"); await page.waitForTimeout(300); }
        await page.waitForTimeout(800);
        check(pass && grades === 1, `51 なおして「${answer}」→ ⭕ ${pass ? "あり" : "なし"}・Enter 3回 → さいてん ${grades} 回`);
        // のこりの 書きとりは とばして つぎの ステップへ（きろくは この 1つ だけ）
        await page.getByRole("button", { name: "つぎへ ▶" }).click();
        await playLesson(page, N, kinds.slice(iw + 1, ic), oracle, { partial: true });

        // かいわ:「いぬが すき」
        await page.getByText(/と おはなし しよう！/).first().waitFor({ timeout: 30_000 });
        await page.getByRole("button", { name: "▶ はじめる", exact: true }).click();
        const sugg = page.locator("div:has(> p:text('こんなふうに いえるよ（タップ）')) button:not([data-hear])").first();
        const clear = page.getByRole("button", { name: "レッスン クリア！ ▶" });
        await sugg.waitFor({ timeout: 45_000 });
        const turnsText = async () => ((await page.getByLabel("はなした かいすう").textContent()) ?? "").trim();
        const before = await turnsText();
        const childBubbles = () => page.locator("ul[aria-live] li p").count();
        const b0 = await childBubbles();
        const typed = page.getByLabel("えいごで かく", { exact: true });
        await typed.fill("いぬが すき");
        await page.getByRole("button", { name: "おくる" }).click();
        const convHint = page.getByRole("alert").filter({ hasText: /キーボード|えいご/ }).first();
        const shown = await convHint.waitFor({ timeout: 5000 }).then(() => true, () => false);
        await page.waitForTimeout(1500);
        const after = await turnsText();
        const b1 = await childBubbles();
        check(shown && after === before && b1 === b0, `51 かいわに「いぬが すき」→ しらせ ${shown ? "あり" : "なし"}・ターン「${before}」→「${after}」・ふきだし ${b0}→${b1}`);
        await page.screenshot({ path: path.join(OUT, "conversation-kana.png") });
        await typed.fill("");
        // あとは タップで さいごまで
        for (let t = 0; t < 10; t++) {
          await sugg.or(clear).first().waitFor({ timeout: 45_000 });
          if (await clear.isVisible().catch(() => false)) break;
          const n0 = await childBubbles();
          await sugg.click();
          await page.waitForFunction((b) => document.querySelectorAll("ul[aria-live] li p").length > b, n0, { timeout: 30_000 });
          await page.getByText(/が かんがえちゅう…/).waitFor({ state: "hidden", timeout: 30_000 });
        }
        await clear.click();
        if (kinds.length > ic + 1) await playLesson(page, N, kinds.slice(ic + 1), oracle);
        const title = ((await page.locator("div.rpg-rivets h2").first().textContent({ timeout: 60_000 })) ?? "").trim();
        check(title === `Lesson ${N} クリア！`, `51 L${N}:「${title}」`);
        await page.waitForTimeout(1500);
        const logs = await db.itemResponse.findMany({ where: { userId: u.id, questionType: "spell", skill: "WRITING" }, select: { itemId: true, correct: true, answer: true } });
        check(logs.length === 1 && logs[0].correct, `51 書きとりの きろく ${logs.length} つ（${logs.map((l) => `${l.answer}:${l.correct ? "⭕" : "❌"}`).join("・")}）`);
        const kanaLogs = await db.itemResponse.count({ where: { userId: u.id, answer: { contains: "いぬ" } } });
        check(kanaLogs === 0, `51「いぬ」の きろく ${kanaLogs}`);
        check(errors.length === 0, `51 エラー ${errors.join(" | ") || "なし"}`);
        await ctx.close();
      }

      // 50 マイクを ことわって アリーナの はつおん（1年・L60 まで）
      if (want("50")) {
        const u = await kid(parent.id, "ユウ", 1, 60);
        await api.post(`/api/children/${u.id}/select`, { data: {} });
        const arena = ASSESSMENTS.find((a) => a.kind === "ARENA" && a.rangeEnd <= 60)!;
        const { ctx, page, errors } = await open(api, "", [DENY_MIC]);
        await page.goto(`${server.base}/map`, { waitUntil: "domcontentloaded" });
        await page.evaluate("window.__e2eDeny = true");
        // ページを うつると window が かわるので、init script で つねに ことわる
        await ctx.addInitScript({ content: "window.__e2eDeny = true;" });
        const qs = await startTest(page, `/test/${arena.id}?mode=SPEAKING`);
        check(qs.length > 0 && qs.every((q) => q.type === "speak"), `50 ${arena.id} はつおん: ${qs.length} 問・ぜんぶ はつおん ${qs.every((q) => q.type === "speak")}`);
        let k = 0;
        const selfFromStart: boolean[] = [];
        const title = await finishTest(page, {
          onSpeak: async () => {
            const card = page.locator(QUESTION_CARD).first();
            const self = card.getByRole("button", { name: "いえたよ！" });
            const shownFirst = await self.isVisible().catch(() => false);
            selfFromStart.push(shownFirst);
            if (!shownFirst) {
              await card.getByRole("button", { name: /いってみる/ }).click();
              await self.waitFor({ timeout: 10_000 });
            }
            if (k++ === 1) await page.screenshot({ path: path.join(OUT, "arena-speak-denied-q2.png") });
            await self.click();
          },
        });
        const denied = Number(await page.evaluate("window.__e2eDenied || 0"));
        check(selfFromStart[0] === false && selfFromStart.slice(1).every(Boolean), `50 1問めは「いってみる」→ ことわる → 「いえたよ！」・2問めから はじめから「いえたよ！」（${selfFromStart.map((b) => (b ? "○" : "×")).join("")}・マイクを ためした 回数 ${denied}）`);
        check(/ごうかく|おしい/.test(title), `50 さいごまで:「${title}」`);
        await page.waitForTimeout(1500);
        const types = await db.itemResponse.groupBy({ by: ["questionType"], where: { userId: u.id }, _count: true });
        const self = types.find((t) => t.questionType === "speak_self")?._count ?? 0;
        check(self === qs.length && types.length === 1, `50 DB: ${types.map((t) => `${t.questionType} ${t._count}`).join("・") || "なし"}（speak_self ${qs.length} の はず）`);
        check(errors.length === 0, `50 エラー ${errors.join(" | ") || "なし"}`);
        await ctx.close();
      }

      // 48 3G で /recap/1 を さいごまで
      if (want("48")) {
        const u = await kid(parent.id, "メイ", 1, 1);
        await api.post(`/api/children/${u.id}/select`, { data: {} });
        const { ctx, page, errors } = await open(api, "/recap/1", [AUDIO_LOG]);
        await page.getByRole("button", { name: "さいせい" }).waitFor({ timeout: 90_000 });
        const cdp = await ctx.newCDPSession(page);
        await cdp.send("Network.enable");
        // Chrome DevTools の「Slow 3G」と おなじ（2秒・400 kbps）
        await cdp.send("Network.emulateNetworkConditions", { offline: false, latency: 2000, downloadThroughput: (400 * 1000) / 8 * 0.8, uploadThroughput: (400 * 1000) / 8 * 0.8 });
        let mp3 = 0;
        page.on("response", (r) => { if (/\/tts\/.*\.mp3/.test(r.url()) && r.status() < 400) mp3++; });
        const t0 = Date.now();
        // じどうで はじまった しゅんかん（ボタンが「⏸ とめる」に かわった すぐ）に おなじ 場所を タップ →（ループ 90 の なおし）とまらない
        await page.waitForFunction(() => !!document.querySelector('[aria-label="とめる"]'), null, { polling: 30, timeout: 60_000 });
        await page.evaluate(() => (document.querySelector('[aria-label="とめる"]') as HTMLButtonElement | null)?.click());
        await page.waitForTimeout(2000);
        const still = await page.locator('[aria-label="とめる"]').count();
        check(still === 1, `48 じどう再生の しゅんかんの タップで とまらない（「とめる」${still ? "のまま" : "→ ▶ さいせい（とまった）"}）`);
        if (!still) await page.getByRole("button", { name: "さいせい" }).click();
        const done = page.getByRole("heading", { name: "さいごまで みたね！" });
        // 20秒ごとに すすみぐあいを 出す（止まった ときに どこか わかる ように）
        for (let i = 0; i < 45 && !(await done.isVisible().catch(() => false)); i++) {
          await done.waitFor({ timeout: 20_000 }).catch(() => undefined);
          const st = await page.evaluate(`(() => {
            const t = [...document.querySelectorAll("span,p,div")].map((e) => e.childElementCount === 0 ? (e.textContent || "").trim() : "").find((s) => /^\\d+:\\d\\d \\/ \\d+:\\d\\d$/.test(s)) || "?";
            const a = window.__aud || [];
            const last = a[a.length - 1];
            const btn = document.querySelector('[aria-label="とめる"]') ? "⏸" : document.querySelector('[aria-label="さいせい"]') ? "▶" : "?";
            return t + " " + btn + " 再生 " + a.length + (last ? " さいご " + last.src.slice(-16) + (last.t1 ? " おわり" : " なりちゅう") : "");
          })()`).catch((e) => String(e).slice(0, 80));
          console.log(`  48 ${Math.round((Date.now() - t0) / 1000)}秒: ${st}`);
        }
        if (!(await done.isVisible().catch(() => false))) await page.screenshot({ path: path.join(OUT, "recap-3g-stuck.png"), fullPage: true });
        await done.waitFor({ timeout: 5_000 });
        const secs = Math.round((Date.now() - t0) / 1000);
        await page.waitForTimeout(1500);
        const aud = (await page.evaluate("window.__aud")) as { src: string; t0: number; t1: number }[];
        const synth = Number(await page.evaluate("window.__synth || 0"));
        let overlap = 0;
        const sorted = [...aud].sort((a, b) => a.t0 - b.t0);
        for (let i = 1; i < sorted.length; i++) { const prev = sorted[i - 1]; if (!prev.t1 || prev.t1 - sorted[i].t0 > 150) overlap++; }
        const open1 = aud.filter((a) => !a.t1).length;
        check(aud.length > 0 && mp3 > 0, `48 3G の まとめ（${secs}秒）: mp3 の 再生 ${aud.length}・とどいた mp3 ${mp3}・ブラウザの 声 ${synth}`);
        check(overlap === 0, `48 声が かさならない（かさなり ${overlap}・おわりの ない 再生 ${open1}）`);
        // 3G では「みた」の きろく（POST）の 返事が おそい → コインの 文を まつ
        await page.getByText(/コイン \+5|もう もらった|でんぱが とどかなくて/).first().waitFor({ timeout: 60_000 }).catch(() => undefined);
        const text = await page.locator("body").innerText();
        check(/コイン \+5/.test(text), `48 さいごの カード: ${text.match(/.{0,20}(コイン|🪙).{0,20}/)?.[0] ?? "コインの 文 なし"}`);
        check(errors.length === 0, `48 エラー ${errors.join(" | ") || "なし"}`);
        await page.screenshot({ path: path.join(OUT, "recap-3g-done.png"), fullPage: true });
        await ctx.close();
      }
    } finally { await browser.close(); }
  } finally {
    for (const a of apis) await a.dispose();
    await db.$disconnect();
    await server.stop();
  }
  console.log(ng === 0 ? "\nぜんぶ OK" : `\nNG ${ng}`);
  process.exitCode = ng === 0 ? 0 : 1;
}

main().catch((e) => { console.error(e); process.exitCode = 1; });
