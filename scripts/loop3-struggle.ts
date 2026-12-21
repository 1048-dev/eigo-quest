/**
 * 改善ループ 3:「ほんとうの 速さの 声」と「うまく できない 子」で たしかめる。
 * いままでの ロボットは 声が 5ms で おわり、ぜんぶ 正しく こたえるので、つぎの ことが 見えなかった。
 *
 *   npx next build && npx tsx scripts/loop3-struggle.ts [--only quiz,speed,fail,resume,retry,tap,mic]
 *
 *  quiz   こたえた あとに まえの 問題の 声が もういちど ながれ、つぎの 問題に かさならないか
 *  mash   🔊 を 5回 つづけて おした 子: つぎの カードで まえの ことばが ながれないか
 *  speed  反射クイズ: 声が おわってから こたえる 時間が どれだけ あるか
 *  fail   クイズを ぜんぶ まちがえた 子: いつ・どこで やりなおすか
 *  resume レッスンの とちゅうで 読みなおした 子: どの ステップに いるか
 *  teacher 先生の じゅぎょうの とちゅうで 読みなおした 子: おなじ パートから つづくか（改善ループ 39）
 *  retry  テストに おちて「もういちど！」: まえの 問題が 見えて いないか（API が 1.5秒 かかる とき）
 *  tap    テストで 選択肢を 2回 つづけて おした 子: つぎの 問題まで こたえて しまわないか
 *  mic    アリーナ「はつおん」で マイクを ことわった・だまって いた 子: さきへ すすめるか
 */
import { mkdirSync } from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";
import { PrismaClient } from "@prisma/client";
import type { Page } from "playwright";
import { chromium, LAUNCH_OPTS } from "./lib/browserLaunch";
import { ASSESSMENTS, getLesson, itemsOfLesson } from "@/lib/curriculum";
import { buildLessonFlow, buildTestQuestions, type Question } from "@/lib/curriculum/questions";
import { FAKE_MEDIA, callLog, playLesson, waitArmed } from "./lib/e2eRobot";
import { CHOICE_BUTTONS, QUESTION_CARD, lessonOracle } from "./lib/prodRobot";
import { argOf, ensureServer } from "./lib/checkServer";

const OUT = path.resolve(argOf("out", ".tmp/loop3")!);
const ONLY = argOf("only", "quiz,mash,speed,fail,resume,teacher,retry,sound,tap,mic")!.split(",");
/** 声の ファイルが ない（ブラウザの 読み上げに なる）1年の レッスン */
const LESSON = Number(argOf("lesson", "131"));
const results: { name: string; ok: boolean; detail: string }[] = [];
const check = (name: string, ok: boolean, detail: string) => { results.push({ name, ok, detail }); console.log(`${ok ? "✔" : "✖"} ${name}: ${detail}`); };

/**
 * window.__slow = true の あいだ、読み上げは ほんものに ちかい 速さ（0.2秒 おくれて はじまり、0.4秒 ＋ 1語 0.33秒。順番まち・cancel あり）。
 * window.__voice に きろく。window.__mic: "ok"（__e2eSay）・"denied"・"silent"
 */
const SLOW_MEDIA = `(() => {
  const fast = window.speechSynthesis, log = (window.__voice = []);
  let queue = [], cur = null, timer = 0;
  const next = () => {
    if (cur || !queue.length) return;
    cur = queue.shift();
    timer = setTimeout(() => {
      log.push({ ev: "start", t: performance.now(), text: cur.text });
      if (cur.onstart) cur.onstart({ charIndex: 0 });
      timer = setTimeout(() => { const u = cur; cur = null; log.push({ ev: "end", t: performance.now(), text: u.text }); if (u.onend) u.onend({}); next(); },
        (400 + 330 * u_words(cur.text)) / (cur.rate || 1));
    }, 200);
  };
  const u_words = (s) => s.split(/\\s+/).filter(Boolean).length;
  const slow = {
    speaking: false, pending: false, paused: false, pause() {}, resume() {}, getVoices() { return []; }, addEventListener() {}, removeEventListener() {},
    speak(u) { if (!window.__slow) return fast.speak(u); queue.push(u); next(); },
    cancel() { clearTimeout(timer); const all = cur ? [cur, ...queue] : queue; cur = null; queue = []; if (all.length) log.push({ ev: "cancel", t: performance.now(), text: all.map((u) => u.text).join("|") }); for (const u of all) if (u.onerror) u.onerror({ error: "canceled" }); },
  };
  Object.defineProperty(window, "speechSynthesis", { configurable: true, value: slow });
  const Ok = window.SpeechRecognition;
  class Rec extends Ok {
    start() {
      if (window.__mic === "denied") { setTimeout(() => { if (this.onerror) this.onerror({ error: "not-allowed" }); if (this.onend) this.onend(); }, 60); return; }
      if (window.__mic === "silent") { setTimeout(() => { if (this.onerror) this.onerror({ error: "no-speech" }); if (this.onend) this.onend(); }, 60); return; }
      super.start();
    }
  }
  window.SpeechRecognition = Rec; window.webkitSpeechRecognition = Rec;
})();`;

interface Voice { ev: string; t: number; text: string }
const voice = (page: Page) => page.evaluate(() => (window as unknown as { __voice: Voice[] }).__voice);
const now = (page: Page) => page.evaluate(() => performance.now());
const slow = (page: Page, on: boolean) => page.evaluate((v) => { (window as unknown as { __slow: boolean }).__slow = v; }, on);

async function main() {
  mkdirSync(OUT, { recursive: true });
  const server = await ensureServer(3740, "loop3");
  const db = new PrismaClient({ datasources: { db: { url: server.db! } } });
  const browser = await chromium.launch(LAUNCH_OPTS);
  const child = async (cleared: number) => {
    await db.rateLimitBucket.deleteMany({ where: { key: { startsWith: "trial-create:" } } });
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, locale: "ja-JP", timezoneId: "Asia/Tokyo" });
    await ctx.addInitScript({ content: FAKE_MEDIA });
    await ctx.addInitScript({ content: SLOW_MEDIA });
    const page = await ctx.newPage();
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message.slice(0, 160)));
    await page.goto(`${server.base}/welcome`, { waitUntil: "domcontentloaded" });
    await page.getByRole("button", { name: "おためしで あそぶ" }).click({ timeout: 60_000 });
    await page.waitForURL(/\/map$/, { timeout: 60_000, waitUntil: "commit" });
    await page.waitForLoadState("networkidle", { timeout: 30_000 }).catch(() => undefined);
    const token = (await ctx.cookies()).find((c) => c.name === "eq_trial_learner")!.value;
    const user = await db.user.findFirstOrThrow({ where: { trialTokenHash: createHash("sha256").update(token).digest("hex") } });
    const at = new Date(Date.now() - 36 * 3600_000);
    const day = at.toLocaleDateString("sv-SE", { timeZone: "Asia/Tokyo" });
    await db.lessonProgress.createMany({ data: Array.from({ length: cleared }, (_, i) => ({ userId: user.id, lessonNo: i + 1, status: "COMPLETED" as const, completedAt: at, completedOn: day, quizScore: 1, speedListeningBest: 1 })) });
    return { ctx, page, errors, userId: user.id, day, at };
  };
  const pass = (c: { userId: string; day: string; at: Date }, upTo: number) => db.testAttempt.createMany({ data: ASSESSMENTS.filter((a) => (a.kind === "MINI" || a.kind === "BOSS") && a.rangeEnd <= upTo)
    .map((a) => ({ userId: c.userId, assessmentId: a.id, source: "NORMAL" as const, score: 1, passed: true, isFirstAttempt: true, takenOn: c.day, createdAt: c.at })) });
  const flow = buildLessonFlow(getLesson(LESSON)!);
  const kinds = flow.map((s) => s.kind);
  const quiz = (flow.find((s) => s.kind === "quiz") as { questions: Question[] }).questions;
  const speed = (flow.find((s) => s.kind === "speed_listening") as { rounds: { rate: number; questions: Question[] }[] }).rounds;
  const openAt = async (page: Page, stop: string) => {
    await page.goto(`${server.base}/lesson/${LESSON}`, { waitUntil: "domcontentloaded" });
    await page.addStyleTag({ content: "nav.fixed.bottom-0, nav.fixed.bottom-0 * { pointer-events: none !important; }" });
    await playLesson(page, LESSON, kinds.slice(0, kinds.indexOf(stop as (typeof kinds)[number])), lessonOracle(LESSON), { partial: true });
  };
  const pick = async (page: Page, q: Question, right: boolean) => {
    const i = q.choices!.findIndex((c) => (c.id === q.answer) === right);
    await waitArmed(page.locator(QUESTION_CARD).first());
    await page.locator(QUESTION_CARD).first().locator(CHOICE_BUTTONS).nth(i).click({ timeout: 10_000 });
  };
  const run = async (name: string, fn: () => Promise<void>) => {
    if (!ONLY.includes(name)) return;
    console.log(`▶ ${name}`);
    await fn().catch((e) => check(name, false, `とちゅうで 止まった: ${callLog(e)}`));
  };

  try {
    await run("quiz", async () => {
      const c = await child(LESSON - 1);
      await pass(c, LESSON - 1);
      // はじめの 問題から ほんとうの 速さに（quiz の 前の ステップの さいごの「つぎへ」の あと すぐ）
      await openAt(c.page, "quiz");
      await slow(c.page, true);
      const bad: string[] = [];
      for (let i = 0; i < 4; i++) {
        const q = quiz[i];
        const card = await c.page.locator(QUESTION_CARD).first().elementHandle();
        const shown = await now(c.page);
        // 1.2秒 きいてから こたえる
        await c.page.waitForTimeout(2200);
        await pick(c.page, q, true);
        await card!.waitForElementState("hidden", { timeout: 20_000 });
        const gone = await now(c.page);
        await c.page.waitForTimeout(1200);
        const after = (await voice(c.page)).filter((v) => v.t > gone);
        const old = after.filter((v) => q.audioText && v.text.replace(/\W/g, "") === q.audioText.replace(/\W/g, "") && quiz[i + 1]?.audioText !== q.audioText && v.ev !== "cancel");
        if (old.length) bad.push(`${i + 1}問めの「${q.audioText}」が つぎの 問題に かさなる（${Math.round(old.at(-1)!.t - gone)}ms まで）`);
        void shown;
      }
      check("quiz", bad.length === 0, bad.length ? bad.join(" / ") : "まえの 問題の 声は つぎの 問題に のこらない（4問）");
      await c.ctx.close();
    });

    await run("mash", async () => {
      const c = await child(LESSON - 1);
      await pass(c, LESSON - 1);
      await openAt(c.page, "flashcards");
      await c.page.getByTestId("flashcard-listen").waitFor({ timeout: 20_000 });
      await slow(c.page, true);
      // 🔊 を 5回 つづけて おす → カードを ひらいて つぎへ → 2まいめの 声が すぐ はじまるか
      for (let i = 0; i < 5; i++) { await c.page.getByTestId("flashcard-listen").click(); await c.page.waitForTimeout(120); }
      // 1まいめの ことばは データから（声の きろくから とると、なんども やりなおした とき「はじまった 声」が なくて 見のがす）
      const cards = flow.find((s) => s.kind === "flashcards") as { itemIds: string[] };
      const first = itemsOfLesson(getLesson(LESSON)!).find((i) => i.id === cards.itemIds[0])!.text;
      await c.page.locator("button[class*='aspect-[3/4]']").click();
      await c.page.getByRole("button", { name: "つぎへ ▶" }).click();
      const t = await now(c.page);
      await c.page.waitForTimeout(1500);
      const heard = (await voice(c.page)).filter((v) => v.ev === "start" && v.t > t).map((v) => `${v.text}（${Math.round(v.t - t)}ms）`);
      check("mash", heard.length > 0 && !heard.some((x) => x.startsWith(`${first}（`)), `1まいめ「${first}」を 5回 おして つぎへ → 2まいめで きこえた もの: ${heard.join("・") || "なし"}`);
      await c.ctx.close();
    });

    await run("speed", async () => {
      const c = await child(LESSON - 1);
      await pass(c, LESSON - 1);
      await openAt(c.page, "speed_listening");
      await slow(c.page, true);
      // こたえずに 時間切れを まつ: 2問め（はじめの 問題は 速い 声で はじまって いる）の 声の おわり → 時間切れ の ながさ
      const q = speed[0].questions[1];
      await pick(c.page, speed[0].questions[0], true);
      const want = (q.audioText ?? "").replace(/\W/g, "");
      const end = await c.page.waitForFunction((w) => {
        const v = (window as unknown as { __voice: Voice[] }).__voice.find((x) => x.ev === "end" && x.text.replace(/\W/g, "") === w);
        const flash = [...document.querySelectorAll("p.card.mt-3, p[data-quiz-flash]")].some((p) => (p.textContent ?? "").startsWith("❌"));
        return v ? { t: v.t, late: false } : flash ? { t: performance.now(), late: true } : null;
      }, want, { timeout: 30_000, polling: 30 }).then((h) => h.jsonValue() as Promise<{ t: number; late: boolean }>);
      const out = await c.page.waitForFunction(() => ([...document.querySelectorAll("p.card.mt-3, p[data-quiz-flash]")].some((p) => (p.textContent ?? "").startsWith("❌")) ? performance.now() : 0), undefined, { timeout: 30_000, polling: 30 }).then((h) => h.jsonValue() as Promise<number>);
      const left = end.late ? 0 : Math.round(out - end.t);
      const limit = q.timeLimitMs ?? 0;
      check("speed", left >= limit - 400, `「${q.audioText}」を きき おわってから こたえる 時間 ${left}ms（きまり ${limit}ms）`);
      await c.ctx.close();
    });

    await run("fail", async () => {
      const c = await child(LESSON - 1);
      await pass(c, LESSON - 1);
      await openAt(c.page, "quiz");
      for (const q of quiz) {
        const card = await c.page.locator(QUESTION_CARD).first().elementHandle();
        await pick(c.page, q, false);
        await c.page.waitForTimeout(400);
        if (q === quiz[0]) await c.page.screenshot({ path: path.join(OUT, "quiz-wrong.png") });
        await card!.waitForElementState("hidden", { timeout: 30_000 });
      }
      await c.page.waitForTimeout(800);
      await c.page.screenshot({ path: path.join(OUT, "quiz-failed.png") });
      const again = await c.page.getByTestId("quiz-again").isVisible().catch(() => false);
      const speedNow = await c.page.getByText(/スピードリスニング ラウンド/).first().isVisible().catch(() => false);
      check("fail", again && !speedNow, again ? "クイズの すぐ あとに やりなおせる" : `0てんでも スピードへ すすむ（やりなおしは かいわの あと）speed=${speedNow}`);
      if (again) {
        await c.page.getByTestId("quiz-again").click();
        for (const q of quiz) {
          const card = await c.page.locator(QUESTION_CARD).first().elementHandle();
          await pick(c.page, q, true);
          await card!.waitForElementState("hidden", { timeout: 30_000 });
        }
        await c.page.getByText(/スピードリスニング ラウンド1/).first().waitFor({ timeout: 15_000 });
        await playLesson(c.page, LESSON, kinds.slice(kinds.indexOf("speed_listening")), speedOracle(), {});
        const saved = await db.lessonProgress.findUnique({ where: { userId_lessonNo: { userId: c.userId, lessonNo: LESSON } } });
        check("fail（さいごまで）", saved?.status === "COMPLETED", `やりなおして クリア DB=${saved?.status} quizScore=${saved?.quizScore}`);
      }
      await c.ctx.close();
    });

    await run("resume", async () => {
      const c = await child(LESSON - 1);
      await pass(c, LESSON - 1);
      await openAt(c.page, "pronunciation");
      const at = () => c.page.locator('ol[aria-label="レッスンの すすみぐあい"] li[aria-current="step"]').textContent().catch(() => "");
      const before = await at();
      await c.page.reload({ waitUntil: "domcontentloaded" });
      await c.page.locator('ol[aria-label="レッスンの すすみぐあい"]').or(c.page.getByTestId("lesson-resume")).first().waitFor({ timeout: 45_000 });
      await c.page.waitForTimeout(600);
      await c.page.screenshot({ path: path.join(OUT, "resume.png") });
      const ask = c.page.getByTestId("lesson-resume-go");
      if (await ask.isVisible().catch(() => false)) await ask.click();
      const after = await at();
      check("resume", before === after, `読みなおす 前「${before}」→ あと「${after}」`);
      await c.ctx.close();
    });

    await run("teacher", async () => {
      const c = await child(LESSON - 1);
      await pass(c, LESSON - 1);
      const open = async () => {
        await c.page.waitForLoadState("domcontentloaded");
        await c.page.addStyleTag({ content: "nav.fixed.bottom-0, nav.fixed.bottom-0 * { pointer-events: none !important; }" });
      };
      const part = async () => Number(/(\d+) \/ \d+/.exec((await c.page.getByTestId("virtual-classroom").getByText(/^\d+ \/ \d+/).first().textContent({ timeout: 15_000 })) ?? "")?.[1] ?? 0);
      const skipTo = async (n: number) => { for (let i = 0; i < 60 && (await part()) < n; i++) { await c.page.getByTestId("teacher-skip").click(); await c.page.waitForTimeout(120); } };
      await c.page.goto(`${server.base}/lesson/${LESSON}`, { waitUntil: "domcontentloaded" });
      await open();
      await c.page.getByTestId("teacher-start").click({ timeout: 60_000 });
      // 1 パートめで もどった だけなら きかれない
      await c.page.reload();
      await open();
      await c.page.getByTestId("teacher-start").waitFor({ timeout: 60_000 });
      check("teacher（はじめの パート）", !(await c.page.getByTestId("lesson-resume").isVisible()), "すぐ 読みなおしても「おかえり」は 出ない");
      await c.page.getByTestId("teacher-start").click();
      await skipTo(20);
      await c.page.waitForTimeout(300);
      const before = await part();
      await c.page.reload();
      await open();
      await c.page.getByTestId("lesson-resume-go").click({ timeout: 60_000 });
      await c.page.getByTestId("teacher-start").waitFor({ timeout: 60_000 });
      await c.page.screenshot({ path: path.join(OUT, "teacher-resume.png") });
      await c.page.getByTestId("teacher-start").click();
      await c.page.waitForTimeout(150);
      const after = await part();
      check("teacher", before >= 20 && after >= before && after <= before + 2, `読みなおす 前 ${before} パートめ → あと ${after} パートめ`);
      // のこりを おわらせて カードへ。読みなおしても カードから
      await c.page.getByTestId("teacher-next").click();
      const at = () => c.page.locator('ol[aria-label="レッスンの すすみぐあい"] li[aria-current="step"]').textContent().catch(() => "");
      const step = await at();
      await c.page.reload();
      await open();
      await c.page.getByTestId("lesson-resume-go").click({ timeout: 60_000 });
      const step2 = await at();
      check("teacher（つぎの ステップ）", !!step && step !== "せんせい" && step === step2, `「${step}」→「${step2}」`);
      // はじめから → 1 パートめ
      await c.page.reload();
      await open();
      await c.page.getByTestId("lesson-resume-restart").click({ timeout: 60_000 });
      await c.page.getByTestId("teacher-start").click({ timeout: 60_000 });
      const first = await part();
      check("teacher（はじめから）", first <= 2, `${first} パートめ`);
      await c.ctx.close();
    });

    await run("retry", async () => {
      const c = await child(5);
      await c.page.goto(`${server.base}/test/mini-1-5`, { waitUntil: "domcontentloaded" });
      const counter = c.page.getByText(/^\d+ \/ \d+$/).first();
      await counter.waitFor({ timeout: 45_000 });
      const total = Number(/\/ (\d+)/.exec((await counter.textContent()) ?? "")![1]);
      for (let i = 0; i < total; i++) {
        const card = await c.page.locator(QUESTION_CARD).first().elementHandle();
        await c.page.locator(QUESTION_CARD).first().locator(CHOICE_BUTTONS).first().click();
        await card!.waitForElementState("hidden", { timeout: 20_000 });
      }
      await c.page.getByRole("heading", { name: /おしい！|ごうかく！/ }).waitFor({ timeout: 45_000 });
      await c.page.waitForTimeout(400);
      await c.page.screenshot({ path: path.join(OUT, "test-failed.png"), fullPage: true });
      await c.page.route("**/api/tests/*/start", async (r) => { await new Promise((ok) => setTimeout(ok, 1500)); await r.continue(); });
      await c.page.getByRole("button", { name: "もういちど！" }).click();
      await c.page.waitForTimeout(500);
      const stale = await c.page.locator(QUESTION_CARD).first().isVisible().catch(() => false);
      const top = await c.page.evaluate(() => window.scrollY);
      check("retry", !stale, stale ? "あたらしい 問題が とどく 前に、まえの 1問めが 見えて こたえられる" : `とどくまで「じゅんびちゅう」（scrollY ${top}）`);
      await c.ctx.close();
    });

    // 🔊 つきの 選択肢（字が よめなくても きいて えらべる）: 🔊 が えらぶ ボタンの 中に おさまって いるか
    await run("sound", async () => {
      // 🔊 つきの 選択肢が いちばん 多く 出る まとめテスト（種 3つで かぞえる）
      const count = (a: (typeof ASSESSMENTS)[number]) => [1, 2, 3].reduce((n, seed) => n + buildTestQuestions(a, { seed }).filter((q) => q.choices?.some((x) => x.audio)).length, 0);
      const best = ASSESSMENTS.filter((a) => a.kind === "MINI" && a.rangeEnd <= 800).map((a) => ({ a, n: count(a) })).sort((x, y) => y.n - x.n)[0].a;
      const c = await child(best.rangeEnd);
      await pass(c, best.rangeStart - 1);
      let seen = 0;
      for (const id of [best.id]) {
        await c.page.goto(`${server.base}/test/${id}`, { waitUntil: "domcontentloaded" });
        const counter = c.page.getByText(/^\d+ \/ \d+$/).first();
        await counter.waitFor({ timeout: 45_000 });
        const total = Number(/\/ (\d+)/.exec((await counter.textContent()) ?? "")![1]);
        for (let i = 0; i < total && !seen; i++) {
          const card = c.page.locator(QUESTION_CARD).first();
          const box = card.getByTestId("choice-with-audio").first();
          if (await box.isVisible().catch(() => false)) {
            seen++;
            await c.page.screenshot({ path: path.join(OUT, "choice-sound.png") });
            // ぜんぶの 選択肢を 見る（となりが 長い 文だと、みじかい ほうの 🔊 だけ はみ出して いた）
            const rows: string[] = [];
            let inside = true;
            for (const one of await card.getByTestId("choice-with-audio").all()) {
              const a = (await one.locator("button").nth(0).boundingBox())!;
              const b = (await one.locator("button").nth(1).boundingBox())!;
              if (b.y < a.y || b.y + b.height > a.y + a.height + 1) inside = false;
              rows.push(`${Math.round(a.y)}〜${Math.round(a.y + a.height)} / 🔊 ${Math.round(b.y)}〜${Math.round(b.y + b.height)}`);
            }
            check("sound", inside, `${rows.join("、")}（${id}）`);
            break;
          }
          const h = await card.elementHandle();
          await waitArmed(card);
          await card.locator(CHOICE_BUTTONS).first().click();
          await h!.waitForElementState("hidden", { timeout: 20_000 });
        }
        if (seen) break;
      }
      if (!seen) check("sound", false, "🔊 つきの 選択肢が 1つも 出なかった（たしかめて いない）");
      await c.ctx.close();
    });

    await run("tap", async () => {
      const c = await child(5);
      await c.page.goto(`${server.base}/test/mini-1-5`, { waitUntil: "domcontentloaded" });
      const counter = c.page.getByText(/^\d+ \/ \d+$/).first();
      await counter.waitFor({ timeout: 45_000 });
      await c.page.waitForTimeout(800);
      // 問題に よって 選択肢の 場所が ちがう（1問だけでは かさならない ことが ある）ので 8問
      for (let i = 0; i < 8; i++) {
        const box = (await c.page.locator(QUESTION_CARD).first().locator(CHOICE_BUTTONS).nth(2).boundingBox())!;
        const [x, y] = [box.x + box.width / 2, box.y + box.height / 3];
        await c.page.touchscreen.tap(x, y);
        await c.page.waitForTimeout(120);
        await c.page.touchscreen.tap(x, y);
        await c.page.waitForTimeout(700);
      }
      const n = ((await counter.textContent()) ?? "").trim();
      check("tap", n.startsWith("9 /"), `8問で 2回ずつ つづけて おした → ${n}（9 なら 正しい）`);
      await c.ctx.close();
    });

    await run("mic", async () => {
      for (const mode of ["denied", "silent"]) {
        const c = await child(30);
        await pass(c, 30);
        await c.page.goto(`${server.base}/test/arena-1-30?mode=SPEAKING`, { waitUntil: "domcontentloaded" });
        const counter = c.page.getByText(/^\d+ \/ \d+$/).first();
        await counter.waitFor({ timeout: 45_000 });
        await c.page.evaluate((m) => { (window as unknown as { __mic: string }).__mic = m; }, mode);
        const say = c.page.getByRole("button", { name: /いってみる/ });
        for (let i = 0; i < 3 && (await say.isVisible().catch(() => false)); i++) { await say.click(); await c.page.waitForTimeout(500); }
        await c.page.screenshot({ path: path.join(OUT, `mic-${mode}.png`) });
        const n1 = ((await counter.textContent()) ?? "").trim();
        const out = c.page.getByRole("button", { name: /^(いえたよ！|つぎへ ▶)$/ }).first();
        const can = await out.isVisible().catch(() => false);
        if (can) { await out.click(); await c.page.waitForTimeout(500); }
        const n2 = ((await counter.textContent()) ?? "").trim();
        check(`mic（${mode}）`, can && n1.startsWith("1 /") && n2.startsWith("2 /") && c.errors.length === 0, `3回 おして ${n1}・さきへ すすむ ボタン ${can ? "あり" : "なし"} → ${n2}${c.errors.length ? `・エラー ${c.errors[0]}` : ""}`);
        await c.ctx.close();
      }
    });
  } finally {
    await browser.close().catch(() => undefined);
    await server.stop();
    await Promise.race([db.$disconnect(), new Promise((ok) => setTimeout(ok, 5000))]);
  }
  const ng = results.filter((r) => !r.ok).length;
  console.log(`CHECK-SUMMARY: loop3-struggle ${ng ? `NG ${ng}` : "OK"} ${results.length - ng}/${results.length}`);
  process.exit(ng ? 1 : 0);

  /** クイズを もう おわった あとの 係（スピードだけ） */
  function speedOracle() {
    const queue = speed.flatMap((r) => r.questions);
    let i = 0;
    return { ...lessonOracle(LESSON), answer: async (page: Page) => {
      const q = queue[i++];
      const card = await page.locator(QUESTION_CARD).first().elementHandle();
      const t0 = Date.now();
      await pick(page, q, true);
      await card!.waitForElementState("hidden", { timeout: 20_000 });
      return { type: q.type, answer: q.answer, late: false, ms: Date.now() - t0 };
    } };
  }
}

main().catch((e) => { console.error(e); process.exit(1); });
