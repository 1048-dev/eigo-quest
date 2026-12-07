/**
 * 改善ループ 7: 「ほんものの スマホ・タブレットの つかいかた」で こまらないか。
 * いままでの ロボットは 画面が ずっと ついて いて、キーボードは 英語、声が おわってから つぎを おす 子だった。
 *
 *   npx next build && npx tsx scripts/loop7-device.ts [--only wake,speed,...]
 *
 *  wake     さわらずに きいて いる あいだに 画面が きえないか（Screen Wake Lock を たのんで いるか）
 *  speed    スピードリスニングの とちゅうで 電話が きた（画面が かくれた）→ その あいだに 時間切れで すすまないか
 *  teacher  先生の 授業の とちゅうで 画面が かくれた → きいて いない ぶんが すすまないか・もどったら つづくか
 *  recap    きょうの まとめも おなじか
 *  story    としょかんの 読み聞かせも おなじか
 *  passage  5・6年の「きいて よもう」: とちゅうで「しつもんへ」→ 文章の 声が しつもんに かさならないか
 *  talk     かいわ: 🎤 で きいて いる あいだに ことばを タップ → 2回 おくらないか
 *  echo     はつおん: お手本が ながれて いる ときに 🎤 → アプリの 声を きいて しまわないか
 *  board    先生の 授業の いう ばんに 黒板の ことばを タップ → マイクが アプリの 声を きかないか
 *  micback1回 電波で 🎤 が だめだった・ことわった あと → また 🎤 を つかえるか
 *  kana     日本語キーボード: 「。」で おわる 正しい 文・かなの まま「こたえる」・Enter で さいてん
 *  tpr      「きいて うごこう」: 声が 自分から ながれるか
 *  phonics  ことばを おして すぐ つぎへ → つぎの ステップに 声が のこらないか
 *  quizsay  おはなしの クイズ: しつもんを なんども おして つぎへ → まえの しつもんの 声が のこらないか
 *  yearly   ちからだめし: きいて いる とちゅうで 画面が かくれた → きける 回数（2回）が へらないか
 *
 * 画面が かくれる・Wake Lock・声・マイクは ブラウザの 中で まねる（ほんものの iPhone では ない）。
 */
import { mkdirSync } from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";
import { PrismaClient } from "@prisma/client";
import { chromium, type Page } from "playwright";
import { ASSESSMENTS, getLesson, itemsOfLesson } from "@/lib/curriculum";
import { buildLessonFlow, type LessonStep, type Question } from "@/lib/curriculum/questions";
import { FAKE_MEDIA, callLog, waitArmed } from "./lib/e2eRobot";
import { CHOICE_BUTTONS, QUESTION_CARD } from "./lib/prodRobot";
import { argOf, ensureServer } from "./lib/checkServer";
import { LAUNCH_OPTS } from "./lib/browserLaunch";

const OUT = path.resolve(argOf("out", ".tmp/loop7")!);
const ONLY = argOf("only")?.split(",");
/** 声の ファイルが ない（ブラウザの 読み上げ）1年の レッスンと、5年の「きいて よもう（listen）」の レッスン */
const YOUNG = 131;
const OLDER = 905;
const SOUNDS = 221;
const results: { name: string; ok: boolean }[] = [];
const check = (name: string, ok: boolean, detail: string) => { results.push({ name, ok }); console.log(`${ok ? "✔" : "✖"} ${name}: ${detail}`); };
const flat = (s: string) => s.replace(/[^a-z0-9]/gi, "").toLowerCase();

/**
 * ほんものに ちかい 速さの 声（loop3 と おなじ）＋ マイク（__mic: ok / silent / denied / network / hold）＋ Wake Lock ＋ 画面が かくれる（__hide）。
 * __mics: マイクを はじめた ときに アプリの 声が ながれて いたか
 */
const DEVICE = `(() => {
  const log = (window.__voice = []);
  let queue = [], cur = null, timer = 0;
  const words = (s) => s.split(/\\s+/).filter(Boolean).length;
  const next = () => {
    if (cur || !queue.length) return;
    cur = queue.shift();
    timer = setTimeout(() => {
      log.push({ ev: "start", t: performance.now(), text: cur.text, mic: !!window.__rec });
      if (cur.onstart) cur.onstart({ charIndex: 0 });
      timer = setTimeout(() => { const u = cur; cur = null; log.push({ ev: "end", t: performance.now(), text: u.text }); if (u.onend) u.onend({}); next(); },
        (400 + 330 * words(cur.text)) / (cur.rate || 1));
    }, 200);
  };
  Object.defineProperty(window, "speechSynthesis", { configurable: true, value: {
    speaking: false, pending: false, paused: false, pause() {}, resume() {}, getVoices() { return []; }, addEventListener() {}, removeEventListener() {},
    speak(u) { queue.push(u); next(); },
    cancel() { clearTimeout(timer); const all = cur ? [cur, ...queue] : queue; cur = null; queue = []; for (const u of all) if (u.onerror) u.onerror({ error: "canceled" }); },
  } });
  window.__mics = [];
  class Rec {
    start() {
      window.__mics.push({ t: performance.now(), over: !!cur || queue.length > 0 });
      const mode = window.__mic || "ok";
      const err = { denied: "not-allowed", network: "network", silent: "no-speech" }[mode];
      if (err) { this._t = setTimeout(() => { if (this.onerror) this.onerror({ error: err }); if (this.onend) this.onend(); }, 60); return; }
      window.__rec = this;
      const hear = (say) => { if (this._dead) return; window.__rec = null; if (say && this.onresult) this.onresult({ results: [[{ transcript: say, confidence: 0.95 }]] }); if (this.onend) this.onend(); };
      if (mode === "hold") { window.__hear = hear; return; }
      this._t = setTimeout(() => hear(String(window.__e2eSay || "")), 300);
    }
    stop() {}
    abort() { this._dead = true; clearTimeout(this._t); if (window.__rec === this) window.__rec = null; }
  }
  window.SpeechRecognition = Rec; window.webkitSpeechRecognition = Rec;
  let locks = [];
  window.__locks = () => locks.length;
  Object.defineProperty(navigator, "wakeLock", { configurable: true, value: { request: async () => {
    if (document.visibilityState !== "visible") throw new DOMException("hidden", "NotAllowedError");
    const l = new EventTarget(); l.released = false;
    l.release = async () => { if (l.released) return; l.released = true; locks = locks.filter((x) => x !== l); l.dispatchEvent(new Event("release")); };
    locks.push(l); return l;
  } } });
  let hidden = false;
  Object.defineProperty(document, "hidden", { configurable: true, get: () => hidden });
  Object.defineProperty(document, "visibilityState", { configurable: true, get: () => (hidden ? "hidden" : "visible") });
  window.__hide = (v) => { hidden = v; if (v) for (const l of [...locks]) l.release(); document.dispatchEvent(new Event("visibilitychange", { bubbles: true })); };
})();`;

interface Voice { ev: string; t: number; text: string; mic?: boolean }
type W = { __voice: Voice[]; __mics: { t: number; over: boolean }[]; __mic: string; __e2eSay: string; __hide: (v: boolean) => void; __locks: () => number; __hear?: (s: string) => void };
const starts = async (page: Page, from = 0) => (await page.evaluate(() => (window as unknown as W).__voice)).filter((v) => v.ev === "start" && v.t >= from);
const now = (page: Page) => page.evaluate(() => performance.now());
const hide = (page: Page, v: boolean) => page.evaluate((x) => (window as unknown as W).__hide(x), v);
const locks = (page: Page) => page.evaluate(() => (window as unknown as W).__locks());
const setMic = (page: Page, mode: string, say = "") => page.evaluate(([m, s]) => { const w = window as unknown as W; w.__mic = m; w.__e2eSay = s; }, [mode, say]);

async function main() {
  mkdirSync(OUT, { recursive: true });
  const server = await ensureServer(3800, "loop7");
  const db = new PrismaClient({ datasources: { db: { url: server.db! } } });
  const browser = await chromium.launch(LAUNCH_OPTS);

  /** upTo まで クリアした おためしの 子（ゲートも ごうかく） */
  const child = async (upTo: number) => {
    await db.rateLimitBucket.deleteMany({ where: { key: { startsWith: "trial-create:" } } });
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, locale: "ja-JP", timezoneId: "Asia/Tokyo" });
    await ctx.addInitScript({ content: FAKE_MEDIA });
    await ctx.addInitScript({ content: DEVICE });
    const page = await ctx.newPage();
    await page.goto(`${server.base}/welcome`, { waitUntil: "domcontentloaded" });
    await page.getByRole("button", { name: "おためしで あそぶ" }).click({ timeout: 60_000 });
    await page.waitForURL(/\/map$/, { timeout: 60_000, waitUntil: "commit" });
    await page.waitForLoadState("networkidle", { timeout: 30_000 }).catch(() => undefined);
    const token = (await ctx.cookies()).find((c) => c.name === "eq_trial_learner")!.value;
    const user = await db.user.findFirstOrThrow({ where: { trialTokenHash: createHash("sha256").update(token).digest("hex") } });
    const at = new Date(Date.now() - 36 * 3600_000);
    const day = at.toLocaleDateString("sv-SE", { timeZone: "Asia/Tokyo" });
    await db.lessonProgress.createMany({ data: Array.from({ length: upTo }, (_, i) => ({ userId: user.id, lessonNo: i + 1, status: "COMPLETED" as const, completedAt: at, completedOn: day, quizScore: 1, speedListeningBest: 1 })) });
    await db.testAttempt.createMany({ data: ASSESSMENTS.filter((a) => (a.kind === "MINI" || a.kind === "BOSS") && a.rangeEnd <= upTo)
      .map((a) => ({ userId: user.id, assessmentId: a.id, source: "NORMAL" as const, score: 1, passed: true, isFirstAttempt: true, takenOn: day, createdAt: at })) });
    return { ctx, page };
  };
  const open = async (page: Page, url: string) => {
    await page.goto(server.base + url, { waitUntil: "domcontentloaded" });
    await page.addStyleTag({ content: "nav.fixed.bottom-0, nav.fixed.bottom-0 * { pointer-events: none !important; }" });
  };
  /** 「つづきから」で その ステップへ（まえの ステップは あそばない） */
  const jump = async (page: Page, n: number, kind: LessonStep["kind"]) => {
    await page.goto(`${server.base}/stickers`, { waitUntil: "domcontentloaded" });
    await page.evaluate(async ([no, k]) => {
      const d = await (await fetch(`/api/lessons/${no}`)).json() as { learnerRef: string; steps: { kind: string }[] };
      const kinds = d.steps.map((s) => s.kind);
      localStorage.setItem(`eq-lesson-resume-v1:${d.learnerRef}`, JSON.stringify({ ref: d.learnerRef, lessonNo: no, kinds: kinds.join(), step: kinds.indexOf(k as string), logs: [], quizScore: 1, speedBest: 1, at: Date.now() }));
    }, [n, kind] as const);
    await open(page, `/lesson/${n}`);
    await page.getByTestId("lesson-resume-go").click({ timeout: 45_000 });
  };
  const stepOf = <K extends LessonStep["kind"]>(n: number, kind: K) => buildLessonFlow(getLesson(n)!).find((s) => s.kind === kind) as Extract<LessonStep, { kind: K }>;
  const item = (n: number, id: string) => itemsOfLesson(getLesson(n)!).find((i) => i.id === id)!;
  const shot = (page: Page, name: string) => page.screenshot({ path: path.join(OUT, `${name}.png`) });
  const run = async (name: string, fn: () => Promise<void>) => {
    if (ONLY && !ONLY.includes(name)) return;
    console.log(`▶ ${name}`);
    await fn().catch((e) => check(name, false, `とちゅうで 止まった: ${callLog(e)}`));
  };

  try {
    await run("wake", async () => {
      const c = await child(YOUNG - 1);
      const rows: string[] = [];
      let ok = true;
      const at = async (label: string, want: boolean) => {
        await c.page.waitForTimeout(500);
        const n = await locks(c.page);
        if ((n > 0) !== want) ok = false;
        rows.push(`${label} ${n > 0 ? "つけた まま" : "きえる"}`);
      };
      await open(c.page, `/lesson/${YOUNG}`);
      await c.page.getByTestId("teacher-start").click({ timeout: 45_000 });
      await at("授業", true);
      await hide(c.page, true);
      await hide(c.page, false);
      await at("かくれて もどった あと", true);
      await c.page.getByRole("link", { name: "◀ マップ" }).click();
      await c.page.getByLabel("ステータスボード").waitFor({ timeout: 60_000 });
      await at("マップ", false);
      await open(c.page, "/recap/1");
      // まとめは ひらいて 0.7秒 あとに 自分から はじまる
      await c.page.getByRole("button", { name: "とめる" }).waitFor({ timeout: 45_000 });
      await at("まとめ", true);
      await open(c.page, "/library/story/s1-01");
      const play = c.page.getByRole("button", { name: "▶ よみきかせ" });
      if (await play.waitFor({ timeout: 30_000 }).then(() => true, () => false)) { await play.click(); await at("おはなし", true); } else { ok = false; rows.push("おはなしが ひらかない"); }
      check("wake", ok, rows.join("・"));
      await c.ctx.close();
    });

    await run("speed", async () => {
      const c = await child(YOUNG - 1);
      await jump(c.page, YOUNG, "speed_listening");
      const qs = stepOf(YOUNG, "speed_listening").rounds[0].questions as Question[];
      const card = c.page.locator(QUESTION_CARD).first();
      const labels = async () => (await card.locator(CHOICE_BUTTONS).allTextContents()).join("/");
      await card.waitFor({ timeout: 20_000 });
      const before = await labels();
      await c.page.waitForTimeout(800);
      await hide(c.page, true);
      const t = await now(c.page);
      await c.page.waitForTimeout(25_000);
      const spoke = (await starts(c.page, t)).length;
      await hide(c.page, false);
      await c.page.waitForTimeout(400);
      const after = await labels();
      const wrong = await c.page.getByText(/^❌/).count();
      await shot(c.page, "speed");
      await waitArmed(card);
      await card.locator(CHOICE_BUTTONS).nth(qs[0].choices!.findIndex((x) => x.id === qs[0].answer)).click({ timeout: 8000 }).catch(() => undefined);
      const right = await c.page.getByText("⭕ せいかい！").first().waitFor({ timeout: 3000 }).then(() => true, () => false);
      check("speed", before === after && wrong === 0 && spoke === 0 && right, `1問めで 25秒 はなれた → ${before === after && !wrong ? "おなじ 問題で まって いた" : "時間切れで すすんだ（❌）"}・はなれて いる あいだの 声 ${spoke}回・もどって こたえる ${right ? "⭕" : "できない"}`);
      await c.ctx.close();
    });

    await run("teacher", async () => {
      const c = await child(YOUNG - 1);
      await open(c.page, `/lesson/${YOUNG}`);
      await c.page.getByTestId("teacher-start").click({ timeout: 45_000 });
      const counter = c.page.getByTestId("virtual-classroom").getByText(/^\d+ \/ \d+　/);
      const at = async () => Number(/^(\d+)/.exec((await counter.textContent())!)![1]);
      await c.page.waitForTimeout(1500);
      const a = await at();
      await hide(c.page, true);
      await c.page.waitForTimeout(25_000);
      const b = await at();
      await hide(c.page, false);
      const went = await c.page.waitForFunction((n) => {
        const el = [...document.querySelectorAll('[data-testid="virtual-classroom"] p')].find((p) => /^\d+ \/ \d+　/.test(p.textContent ?? ""));
        return Number(/^(\d+)/.exec(el?.textContent ?? "0")![1]) > n || !!document.querySelector('[data-testid="teacher-listen"]');
      }, b, { timeout: 30_000 }).then(() => true, () => false);
      check("teacher", a === b && went, `パート ${a} で 25秒 はなれた → パート ${b}・もどったら ${went ? "つづきが はじまる" : "とまった まま"}`);
      await c.ctx.close();
    });

    await run("recap", async () => {
      const c = await child(5);
      await open(c.page, "/recap/1");
      const bar = c.page.getByRole("progressbar", { name: "さいせいの すすみぐあい" });
      await bar.waitFor({ timeout: 45_000 });
      const at = async () => Number(await bar.getAttribute("aria-valuenow"));
      await c.page.waitForTimeout(4000);
      await hide(c.page, true);
      await c.page.waitForTimeout(400);
      const a = await at();
      await c.page.waitForTimeout(20_000);
      const b = await at();
      await hide(c.page, false);
      await c.page.waitForTimeout(12_000);
      const d = await at();
      check("recap", b - a <= 1 && d > b, `${a}% で 20秒 はなれた → ${b}%・もどって 12秒 → ${d}%`);
      await c.ctx.close();
    });

    await run("story", async () => {
      const c = await child(10);
      await open(c.page, "/library/story/s1-01");
      await c.page.getByRole("button", { name: "▶ よみきかせ" }).click({ timeout: 45_000 });
      await c.page.waitForTimeout(1500);
      await hide(c.page, true);
      const t = await now(c.page);
      const line = (await starts(c.page)).at(-1)!.text;
      await c.page.waitForTimeout(12_000);
      const away = (await starts(c.page, t)).length;
      await hide(c.page, false);
      const t2 = await now(c.page);
      await c.page.waitForTimeout(1500);
      const back = (await starts(c.page, t2))[0]?.text ?? "";
      check("story", away === 0 && flat(back) === flat(line), `「${line}」で 12秒 はなれた → その あいだに ${away}行 読んだ・もどったら「${back || "なにも 読まない"}」`);
      await c.ctx.close();
    });

    await run("passage", async () => {
      const c = await child(OLDER - 1);
      await jump(c.page, OLDER, "passage");
      const s = stepOf(OLDER, "passage");
      await c.page.getByRole("button", { name: "▶ ぜんぶ きく" }).click({ timeout: 20_000 });
      await c.page.waitForTimeout(1200);
      await c.page.getByRole("button", { name: "しつもんへ ▶" }).click();
      const t = await now(c.page);
      // 1行めが おわってから 2行めが はじまるまで 見る（9秒では しつもんの 声しか 見えなかった）
      await c.page.waitForTimeout(20_000);
      const heard = await starts(c.page, t);
      const q = flat(s.questions[0].audioText!);
      const old = heard.filter((v) => !q.includes(flat(v.text)));
      const wait = heard.length ? Math.round(heard[0].t - t) : -1;
      check("passage", old.length === 0 && wait >= 0 && wait < 1500, `しつもんの 画面で 文章の 声 ${old.length}回${old.length ? `「${old[0].text}」` : ""}・しつもんの 声が はじまるまで ${wait}ms`);
      await c.ctx.close();
    });

    await run("talk", async () => {
      const c = await child(YOUNG - 1);
      const begin = async () => {
        await jump(c.page, YOUNG, "conversation");
        await c.page.getByRole("button", { name: "▶ はじめる" }).click({ timeout: 20_000 });
        return c.page.locator("div.flex-wrap.gap-2 > button").first();
      };
      const kids = () => c.page.locator("ul[aria-live=polite] li.self-end").count();
      let sug = await begin();
      await setMic(c.page, "hold");
      const text = (await sug.locator("span").first().textContent())!;
      await c.page.getByRole("button", { name: /おして えいごで はなす/ }).click();
      await c.page.waitForTimeout(400);
      await sug.click();
      await c.page.waitForTimeout(300);
      await c.page.evaluate((s) => (window as unknown as W).__hear?.(s), text);
      await c.page.waitForTimeout(3000);
      const a = await kids();
      // きこえない → お手本を いって いる あいだに タップ → もういちど きかない
      sug = await begin();
      await setMic(c.page, "silent");
      await c.page.getByRole("button", { name: /おして えいごで はなす/ }).click();
      await c.page.waitForTimeout(500);
      const t = await now(c.page);
      await sug.click();
      await c.page.waitForTimeout(6000);
      const mics = (await c.page.evaluate(() => (window as unknown as W).__mics)).filter((m) => m.t > t).length;
      await shot(c.page, "talk");
      check("talk", a === 1 && mics === 0, `🎤 の とちゅうで ことばを タップ → 子どもの ことば ${a}回（1 なら 正しい）・タップの あとに かってに きく ${mics}回`);
      await c.ctx.close();
    });

    await run("echo", async () => {
      const c = await child(YOUNG - 1);
      await jump(c.page, YOUNG, "pronunciation");
      const say = c.page.getByRole("button", { name: "🎤 いってみる" });
      await say.waitFor({ timeout: 20_000 });
      await c.page.waitForFunction(() => (window as unknown as W).__voice.some((v) => v.ev === "start"), undefined, { timeout: 8000, polling: 20 });
      await say.click();
      await c.page.waitForTimeout(200);
      const m = (await c.page.evaluate(() => (window as unknown as W).__mics))[0];
      check("echo", !!m && !m.over, `お手本の とちゅうで 🎤 → マイクが はじまった とき アプリの 声は ${m?.over ? "ながれて いる（じぶんの 声で ⭐⭐⭐）" : "とまって いる"}`);
      await c.ctx.close();
    });

    await run("board", async () => {
      const c = await child(YOUNG - 1);
      await open(c.page, `/lesson/${YOUNG}`);
      await c.page.getByTestId("teacher-start").waitFor({ timeout: 45_000 });
      await setMic(c.page, "hold");
      await c.page.getByTestId("teacher-start").click();
      const word = c.page.getByTestId("teacher-word");
      const panel = c.page.getByTestId("teacher-listen");
      // いう ばん（大きな 絵の パート）に なるまで。とばしすぎない ように、絵の パートでは まつ
      for (let i = 0; i < 40 && !(await panel.isVisible().catch(() => false)); i++) {
        if (await c.page.getByTestId("teacher-focus").isVisible().catch(() => false)) { if (await panel.waitFor({ timeout: 12_000 }).then(() => true, () => false)) break; }
        await c.page.getByTestId("teacher-skip").click();
        await c.page.waitForTimeout(250);
      }
      await word.waitFor({ timeout: 5000 });
      await c.page.waitForTimeout(400);
      const t = await now(c.page);
      await word.click();
      await c.page.waitForTimeout(4000);
      const v = await starts(c.page, t);
      const again = (await c.page.evaluate(() => (window as unknown as W).__mics)).filter((m) => m.t > t);
      check("board", v.length === 1 && !v[0].mic && again.length === 1 && !again[0].over, `いう ばんに 黒板の ことばを タップ → 声「${v[0]?.text ?? "なし"}」の とき マイクは ${v[0]?.mic ? "ついて いる（アプリの 声で「いえた」）" : "とまって いる"}・そのあと もういちど きく ${again.length}回`);
      await c.ctx.close();
    });

    await run("micback", async () => {
      const c = await child(YOUNG - 1);
      const ids = stepOf(YOUNG, "pronunciation").itemIds;
      await jump(c.page, YOUNG, "pronunciation");
      const say = c.page.getByRole("button", { name: "🎤 いってみる" });
      await say.waitFor({ timeout: 20_000 });
      await setMic(c.page, "network");
      await say.click();
      await c.page.getByTestId("speak-self").click({ timeout: 8000 });
      await c.page.getByRole("button", { name: "つぎの ことば ▶" }).click();
      await setMic(c.page, "ok", item(YOUNG, ids[1]).text);
      // 出て すぐは どちらの ボタンに なるか きまって いない
      await c.page.waitForTimeout(1000);
      const again = await say.isVisible();
      // ことわった → おうちの 人が ゆるした → もういちど
      await jump(c.page, YOUNG, "pronunciation");
      await say.waitFor({ timeout: 20_000 });
      await setMic(c.page, "denied");
      await say.click();
      await c.page.getByTestId("speak-self").waitFor({ timeout: 8000 });
      await shot(c.page, "mic-denied");
      await setMic(c.page, "ok", item(YOUNG, ids[0]).text);
      const retry = c.page.getByTestId("speak-mic-again");
      let praised = false;
      if (await retry.isVisible().catch(() => false)) { await retry.click(); praised = await c.page.getByText("すごい！ じょうずに いえたね！").waitFor({ timeout: 5000 }).then(() => true, () => false); }
      check("micback", again && praised, `電波で 1回 だめ → つぎの ことばで 🎤 ${again ? "あり" : "なし（読みなおすまで ずっと）"}・ことわった あと ゆるした → ${praised ? "また つかえる" : "つかえない"}`);
      await c.ctx.close();
    });

    await run("kana", async () => {
      const c = await child(845);
      await jump(c.page, 842, "school_expressions");
      const s = stepOf(842, "school_expressions");
      const core = s.itemIds.map((id) => item(842, id)).find((i) => i.schoolCore && /\.$/.test(i.text) && !/[.?!] /.test(i.text)) ?? item(842, s.itemIds[0]);
      const box = c.page.getByLabel(`「${core.ja}」を えいごで かく`);
      const verdict = c.page.getByText(/^(⭕ ごうかく|🟡 さいちょうせん|❌ ざんねん)/).first();
      // まえの 文は とばして その 文まで
      for (let i = 0; i < 6 && !(await box.isVisible().catch(() => false)); i++) {
        const any = c.page.getByLabel(/を えいごで かく$/);
        await any.waitFor({ timeout: 20_000 });
        if (await box.isVisible().catch(() => false)) break;
        await any.fill("x");
        await c.page.getByRole("button", { name: "さいてん" }).click();
        await c.page.getByRole("button", { name: "つぎ", exact: true }).click({ timeout: 15_000 });
      }
      await box.fill(core.text.replace(/\.$/, "。"));
      await box.press("Enter");
      const enter = await verdict.waitFor({ timeout: 5000 }).then(() => true, () => false);
      if (!enter) { await c.page.getByRole("button", { name: "さいてん" }).click(); await verdict.waitFor({ timeout: 15_000 }); }
      const v = (await verdict.textContent())!;
      check("kana（。・Enter）", enter && v.startsWith("⭕"), `「${core.text.replace(/\.$/, "。")}」→ ${v.slice(0, 60)}・Enter で さいてん ${enter ? "できる" : "できない"}`);

      await open(c.page, "/test/mini-841-845");
      const counter = c.page.getByText(/^\d+ \/ \d+$/).first();
      await counter.waitFor({ timeout: 45_000 });
      const spell = c.page.getByLabel("えいごで かいてね");
      for (let i = 0; i < 15 && !(await spell.isVisible().catch(() => false)); i++) {
        const card = c.page.locator(QUESTION_CARD).first();
        const h = await card.elementHandle();
        await waitArmed(card);
        await card.locator(CHOICE_BUTTONS).first().click({ timeout: 10_000 });
        await h!.waitForElementState("hidden", { timeout: 20_000 });
      }
      const n1 = (await counter.textContent())!.trim();
      await spell.fill("あっぷる");
      await c.page.getByRole("button", { name: "こたえる" }).click();
      await c.page.waitForTimeout(800);
      const n2 = (await counter.textContent().catch(() => ""))?.trim();
      const hint = await c.page.getByText(/キーボードを えいごに/).count();
      await shot(c.page, "kana-test");
      check("kana（テスト）", n1 === n2 && hint > 0, `日本語の まま「こたえる」→ ${n1} → ${n2}${n1 === n2 ? "" : "（まちがいに なって つぎへ）"}・キーボードの 案内 ${hint ? "あり" : "なし"}`);
      await c.ctx.close();
    });

    await run("tpr", async () => {
      const c = await child(YOUNG - 1);
      const s = stepOf(YOUNG, "tpr");
      await jump(c.page, YOUNG, "tpr");
      await c.page.getByRole("button", { name: "できた！" }).waitFor({ timeout: 20_000 });
      await c.page.waitForTimeout(1500);
      const first = (await starts(c.page))[0]?.text ?? "";
      const t = await now(c.page);
      await c.page.getByRole("button", { name: "できた！" }).click();
      await c.page.waitForTimeout(1500);
      const second = (await starts(c.page, t))[0]?.text ?? "";
      const want = s.itemIds.slice(0, 2).map((id) => item(YOUNG, id).text);
      check("tpr", flat(first) === flat(want[0]) && flat(second) === flat(want[1]), `「きいて うごこう」で 自分から ながれた 声: 1つめ「${first || "なし"}」・2つめ「${second || "なし"}」`);
      await c.ctx.close();
    });

    await run("phonics", async () => {
      const c = await child(SOUNDS - 1);
      // どの ことばも 声の ファイルが ない レッスン（ファイルの 声は まねの 読み上げに 出ない）
      const s = stepOf(SOUNDS, "phonics");
      await jump(c.page, SOUNDS, "phonics");
      const words = c.page.locator("div.grid-cols-2 > button");
      await words.first().click({ timeout: 20_000 });
      await words.nth(1).click();
      await c.page.waitForTimeout(6000);
      const both = (await starts(c.page)).map((v) => v.text);
      await words.first().click();
      await c.page.waitForTimeout(300);
      await c.page.getByRole("button", { name: "つぎへ ▶" }).click();
      const t = await now(c.page);
      await c.page.waitForTimeout(4000);
      const after = (await starts(c.page, t)).map((v) => v.text);
      check("phonics", !both.some((x) => flat(x) === flat(s.words[0])) && after.length === 0, `2つ つづけて おした → ${both.join("・")}（まえの「${s.words[0]}」は いらない）・おして すぐ つぎへ → つぎの ステップで ${after.length ? `「${after[0]}」` : "のこらない"}`);
      await c.ctx.close();
    });

    await run("quizsay", async () => {
      const c = await child(10);
      await open(c.page, "/library/story/s1-01");
      await c.page.getByRole("button", { name: /クイズに こたえる/ }).click({ timeout: 45_000 });
      const q = c.page.getByRole("button", { name: /（もういちど きく）$/ });
      for (let i = 0; i < 4; i++) { await q.click(); await c.page.waitForTimeout(150); }
      await c.page.locator("div.grid.gap-2 > button").first().click();
      await c.page.getByRole("button", { name: "つぎへ ▶" }).click();
      const t = await now(c.page);
      await c.page.waitForTimeout(5000);
      const after = (await starts(c.page, t)).map((v) => v.text);
      const here = (await q.locator("span").first().textContent()) ?? "";
      const old = after.filter((x) => !flat(here).includes(flat(x)));
      check("quizsay", old.length === 0, `1問めを 4回 おして つぎへ → 2問めで まえの 声 ${old.length}回${old.length ? `「${old[0]}」` : ""}`);
      await c.ctx.close();
    });

    await run("yearly", async () => {
      const c = await child(10);
      await open(c.page, "/yearly");
      await c.page.getByRole("button", { name: "はじめる ▶" }).click({ timeout: 45_000 });
      const play = c.page.getByRole("button", { name: /^きく（のこり/ });
      const left = async () => Number(/のこり (\d)/.exec((await play.getAttribute("aria-label"))!)![1]);
      const a = await left();
      await play.click();
      await c.page.waitForTimeout(700);
      await hide(c.page, true);
      await c.page.waitForTimeout(6000);
      await hide(c.page, false);
      await c.page.waitForTimeout(600);
      const b = await left();
      const can = await play.isEnabled();
      check("yearly", a === b && can, `きいて いる とちゅうで 電話 → のこり ${a}かい → ${b}かい・もういちど きく ${can ? "できる" : "できない"}`);
      await c.ctx.close();
    });
  } finally {
    await browser.close().catch(() => undefined);
    await server.stop();
    await Promise.race([db.$disconnect(), new Promise((ok) => setTimeout(ok, 5000))]);
  }
  const ng = results.filter((r) => !r.ok).length;
  console.log(`CHECK-SUMMARY: loop7-device ${ng ? `NG ${ng}` : "OK"} ${results.length - ng}/${results.length}`);
  process.exit(ng ? 1 : 0);
}

main().catch((e) => { console.error(callLog(e)); process.exit(1); });
