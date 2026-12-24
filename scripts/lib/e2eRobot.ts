/**
 * run10 Phase 4: クリックで すすめる ロボット（npm run check:e2e）の ブラウザ側の 部品。
 *
 *  - FAKE_MEDIA: 音の ない 環境の かわり（読みあげは すぐ おわる・マイクは window.__e2eSay を 「きこえた ことば」に する）
 *  - answerQuestion(): E2E=1 の ビルドが 出す 正解（data-e2e-answer / data-e2e-correct。src/lib/e2e.ts）で 1 問 こたえる
 *  - playLesson(): レッスンを 先生の 授業 → … → かいわ → クリア まで ぜんぶ クリックで すすめる
 * どの 操作にも 時間制限が ある（ふだんは 30 秒）。
 */
import type { Locator, Page } from "playwright";
import { DOUBLE_TAP_MS } from "../../src/lib/device/tapGuard";

/** ループ 213: 2どおし ガード（src/lib/device/tapGuard.ts）より すこし ながく まってから つぎの タップ */
const TAP_GAP_MS = DOUBLE_TAP_MS + 80;

/**
 * ブラウザに 入れる にせものの 声と マイク（tsx が 関数に __name を 入れるので 文字列で わたす）。
 *  - speechSynthesis: speak() は 5ms で onstart → onend。声の 一覧は から（先生の 授業は 字幕の 時間で すすむ）
 *  - SpeechRecognition: start() の 40ms あとに window.__e2eSay を 「きこえた ことば」（確信度 0.95）に して かえす
 */
export const FAKE_MEDIA = `(() => {
  const synth = {
    speaking: false, pending: false, paused: false,
    speak(u) { setTimeout(() => { try { u.onstart && u.onstart({ charIndex: 0 }); } catch (e) {} try { u.onend && u.onend({}); } catch (e) {} }, 5); },
    cancel() {}, pause() {}, resume() {},
    getVoices() { return []; },
    addEventListener() {}, removeEventListener() {},
  };
  Object.defineProperty(window, "speechSynthesis", { configurable: true, value: synth });
  class FakeRecognition {
    constructor() { this.lang = "en-US"; this.interimResults = false; this.maxAlternatives = 1; this.continuous = false; this.onresult = null; this.onerror = null; this.onend = null; this._t = 0; }
    start() {
      const say = String(window.__e2eSay || "");
      window.__e2eHeard = (window.__e2eHeard || 0) + 1;
      this._t = setTimeout(() => {
        if (say && this.onresult) this.onresult({ results: [[{ transcript: say, confidence: 0.95 }]] });
        if (this.onend) this.onend();
      }, 40);
    }
    stop() {}
    abort() { clearTimeout(this._t); }
  }
  window.SpeechRecognition = FakeRecognition;
  window.webkitSpeechRecognition = FakeRecognition;
})();`;

const T = 30_000;

/** つぎに マイクに 「きこえる」 ことば */
export const setSay = (page: Page, text: string) => page.evaluate(`window.__e2eSay = ${JSON.stringify(text)}`);

/**
 * 改善ループ 3: 問題が 出て すぐ（0.35秒）は 選択肢が おせない（2回 つづけて おした 子の ため）。おせるまで まつ。
 * またずに click すると Playwright が おせる 場所を さがして ページを 上下に 動かし、スクリーンショットが ずれる
 */
export const waitArmed = (card: Locator) => card.locator("div.grid-cols-2:not(.pointer-events-none)").first().waitFor({ timeout: 5000 }).catch(() => undefined);

/**
 * いま 画面に ある 問題（QuestionView）に 正しく こたえる。こたえた 問題の 形式を かえす。
 * 反射クイズ（tpr_reflex・4 秒）は ロボットが おそいと アプリの 時間切れが さきに こたえる → "late"（アプリの まちがいでは ない）。
 * 1 問の あいだの やりとりを へらして はやく こたえる（属性は 1 回の evaluate で よむ）。
 */
export async function answerQuestion(page: Page, opts: { wrong?: boolean } = {}): Promise<{ type: string; answer: string; late: boolean; ms: number }> {
  const root = page.locator("[data-e2e-type]").first();
  await root.waitFor({ timeout: T });
  const handle = await root.elementHandle();
  if (!handle) throw new Error("問題が 見つからない");
  const t0 = Date.now();
  const info = await handle.evaluate((el) => ({ type: el.getAttribute("data-e2e-type") ?? "", answer: el.getAttribute("data-e2e-answer") ?? "", answered: !!el.querySelector("[data-e2e-correct][disabled]") }));
  const res = { type: info.type, answer: info.answer, late: false, ms: 0 };
  try {
    if (info.answered) throw new Error("もう こたえが きまっている");
    if (info.type === "spell") {
      await root.getByLabel("えいごで かいてね").fill(opts.wrong ? "zzz" : info.answer, { timeout: 10_000 });
      await root.getByRole("button", { name: "こたえる" }).click({ timeout: 10_000 });
    } else if (info.type === "speak") {
      await setSay(page, opts.wrong ? "" : info.answer);
      await root.getByRole("button", { name: /いってみる/ }).click({ timeout: 10_000 });
    } else {
      // run15: さいしょに 見た 問題（handle）の 中の ボタンを おす。root（ロケーター）だと 時間切れで つぎの 問題に
      // かわった とき つぎの 問題の ボタンを おして しまい、アプリの 時間切れが ロボットの まちがいに 見えた
      const pick = await handle.$(opts.wrong ? "button:not([data-e2e-correct]):not([aria-label])" : '[data-e2e-correct="1"]');
      if (!pick) throw new Error("ボタンが 見つからない");
      await waitArmed(root);
      await pick.click({ timeout: 10_000 });
    }
  } catch (e) {
    // ボタンが もう おせない（時間切れで こたえが きまった・つぎの 問題に なった）なら "late"、ちがえば ほんとうの 失敗
    const gone = await handle.evaluate((el) => !el.isConnected || !!el.querySelector("[data-e2e-correct][disabled]")).catch(() => true);
    if (!gone) throw e;
    res.late = true;
  }
  // run15: おした ときには もう アプリの 時間切れが さきに こたえて いた（data-e2e-timedout）→ "late"（アプリの まちがいでは ない）
  if (!res.late) res.late = await handle.evaluate((el) => el.getAttribute("data-e2e-timedout") === "1").catch(() => false);
  res.ms = Date.now() - t0;
  // つぎの 問題に なる（key が かわって 作りなおされる）か、おわって 消えるまで まつ
  await handle.waitForElementState("hidden", { timeout: T });
  return res;
}

/**
 * run13 P5: ふつうの（本番の）ビルドには 正解の しかけ（data-e2e-*）が ない。そのとき playLesson に わたす「答えを 知っている 係」。
 * カリキュラムの データ（buildLessonFlow は いつも おなじ 問題・おなじ じゅんばん）から 答える（scripts/lib/prodRobot.ts）。
 */
export interface LessonOracle {
  /** いま 出ている 問題の カード（QuestionView）の セレクター */
  questionSelector: string;
  /** いま 出ている 問題に 1 問 こたえる（answerQuestion と おなじ 形を かえす） */
  answer: (page: Page) => Promise<{ type: string; answer: string; late: boolean; ms: number }>;
  /** 書きとり: 日本語（「…」の 中）→ 英語の 正解 */
  writeAnswer: (ja: string) => string;
}

export interface StepLog { kind: string; detail: string; ms: number }
export interface LessonPlay { steps: StepLog[]; resultTitle: string; coinsText: string; quizFlashes: { ok: number; ng: number; late: number; wrong: string[] }; conversationTurns: number; teacherSegments: number; notes: string[];
  /** かいわの あいて・めあて・ふきだし（PARTNER:/CHILD:）・ターンごとの 「こんなふうに いえるよ」 */
  conversationPartner?: string; conversationGoal?: string; conversationLog?: string[]; conversationSuggestions?: string[][] }

/** Playwright の エラーから 1 行目と「なぜ まったか」の 行だけ */
export function callLog(e: unknown): string {
  // 改善ループ 1: 1行めが 空の エラー（改行で はじまる・message なし）で「とちゅうで 止まった: 」だけに なって いた → 空でない 行・名前・スタック
  const raw = e instanceof Error ? (e.message.trim() ? e.message : `${e.name}: ${(e.stack ?? "").split("\n").slice(0, 3).join(" ")}`) : String(e);
  const all = raw.split("\n");
  const lines = all.slice(Math.max(0, all.findIndex((l) => l.trim() !== "")));
  if (!lines[0]?.trim()) return "(エラーの 文が ない)";
  return [lines[0], ...lines.slice(1).filter((l) => /waiting|intercept|stable|visible|enabled|retrying|scroll|detached/i.test(l)).slice(-4)].map((l) => l.trim()).join(" / ");
}

const waitText = (page: Page, text: string | RegExp, timeout = T) => page.getByText(text).first().waitFor({ timeout });
const btn = (scope: Page | Locator, name: string | RegExp, exact = false) => scope.getByRole("button", { name, exact });

/** おしらせ（QuizRun の <p class="card mt-3">「⭕ せいかい！」「❌ …」）を ぜんぶ window.__e2eFlashes に きろくする。いまの 数を かえす */
// 文字列で わたす（tsx が 名前つきの 関数に __name(...) を つけ、ブラウザで ReferenceError に なる ため）
const FLASH_RECORDER = `(() => {
  if (!window.__e2eFlashObs) {
    const seen = new WeakSet();
    const flashes = (window.__e2eFlashes = []);
    window.__e2eFlashObs = new MutationObserver(() => {
      for (const p of Array.from(document.querySelectorAll("p.card.mt-3, p[data-quiz-flash]"))) {
        const t = p.textContent || "";
        if (!seen.has(p) && /^(⭕ せいかい！|❌ )/.test(t)) { seen.add(p); flashes.push(t); }
      }
    });
    window.__e2eFlashObs.observe(document.body, { childList: true, subtree: true, characterData: true });
  }
  return window.__e2eFlashes.length;
})()`;

async function installFlashRecorder(page: Page): Promise<number> {
  return page.evaluate(FLASH_RECORDER) as Promise<number>;
}

/** before ばんめの おしらせ（なければ waitMs まで まつ）→ "ok" / "ng <文>" / "none" */
async function flashAt(page: Page, before: number, waitMs: number): Promise<string> {
  const read = () => page.evaluate((i) => (window as unknown as { __e2eFlashes?: string[] }).__e2eFlashes?.[i] ?? null, before);
  let t = await read().catch(() => null);
  if (t === null && waitMs > 0) {
    t = await page.waitForFunction((i) => (window as unknown as { __e2eFlashes?: string[] }).__e2eFlashes?.[i] ?? null, before, { timeout: waitMs })
      .then((h) => h.jsonValue() as Promise<string>).catch(() => null);
  }
  return t === null ? "none" : t.startsWith("⭕") ? "ok" : `ng ${t}`;
}

/** クイズ・スピードリスニングの 1 ラウンド: title が 見えて いる あいだ こたえつづける */
async function answerWhile(page: Page, title: RegExp, flashes: { ok: number; ng: number; late: number; wrong: string[] }, oracle?: LessonOracle, max = 60): Promise<number> {
  let n = 0;
  await waitText(page, title);
  for (; n < max; n++) {
    const still = await page.getByText(title).first().isVisible().catch(() => false);
    const q = page.locator(oracle?.questionSelector ?? "[data-e2e-type]").first();
    if (!still || !(await q.isVisible().catch(() => false))) {
      // つぎの 問題が 出る まえの 一瞬かも しれないので すこし まつ
      const again = await q.waitFor({ timeout: 1500 }).then(() => true).catch(() => false);
      if (!again || !(await page.getByText(title).first().isVisible().catch(() => false))) break;
    }
    // 正解・まちがいの おしらせ（QuizRun の <p class="card mt-3">）。選択肢にも「❌ からだで X を…」が あるので ボタンは 見ない
    // run15: おしらせは ブラウザの 中の MutationObserver が ぜんぶ きろくする（⭕ は 0.7 秒で きえるので、ロボットが 重い ときに
    // 見のがすと ⭕ を まちつづけ、その あいだに つぎの 反射クイズが 時間切れに なって その ❌ を じぶんの こたえと まちがえていた）
    const before = await installFlashRecorder(page);
    const r = oracle ? await oracle.answer(page) : await answerQuestion(page);
    const f = r.late ? await flashAt(page, before, 0) : await flashAt(page, before, 3000);
    if (r.late) { flashes.late++; flashes.wrong.push(`ロボットが おそかった ${r.type}=${r.answer}（${r.ms}ms）${f.slice(3, 60)}`); }
    else if (f === "ok") flashes.ok++;
    else if (f.startsWith("ng")) { flashes.ng++; flashes.wrong.push(`${r.type}=${r.answer}（${r.ms}ms）${f.slice(3, 80)}`); }
  }
  return n;
}

/** FINAL 2: マイクが つかえない ときの「いえたよ！」/「つぎへ」が 出て いれば おす（おしたら true） */
async function settleSpeakFallback(page: Page): Promise<boolean> {
  const fb = page.locator('[data-testid="speak-self"]:visible, [data-testid="speak-next"]:visible').first();
  if (!(await fb.isVisible().catch(() => false))) return false;
  await fb.click();
  return true;
}

export interface PlayOpts {
  /** FINAL 2: にせものの 声・マイク（FAKE_MEDIA）を 入れずに、その ブラウザの ほんものの 声・マイクで すすめる */
  native?: boolean;
  /** 改善ループ 3: kinds の ところまで（レッスンの とちゅう）で やめる。クリアの 画面は またない */
  partial?: boolean;
}

/**
 * レッスンを 1 つ クリックで さいごまで。kinds は ステップの じゅんばん（buildLessonFlow と おなじ）。
 * /lesson/<n> を ひらいた あとに よぶ。
 */
export async function playLesson(page: Page, lessonNo: number, kinds: string[], oracle?: LessonOracle, opts: PlayOpts = {}): Promise<LessonPlay> {
  const out: LessonPlay = { steps: [], resultTitle: "", coinsText: "", quizFlashes: { ok: 0, ng: 0, late: 0, wrong: [] }, conversationTurns: 0, teacherSegments: 0, notes: [] };
  const progress = page.getByRole("list", { name: "レッスンの すすみぐあい" });
  // 改善ループ 3: とちゅうで やめた レッスンは「つづきから／はじめから」。ロボットは はじめから
  const restart = page.getByTestId("lesson-resume-restart");
  await progress.or(restart).first().waitFor({ timeout: 45_000 });
  if (await restart.isVisible().catch(() => false)) { await restart.click(); await progress.waitFor({ timeout: T }); }
  for (const kind of kinds) {
    const t0 = Date.now();
    let detail = "";
    if (kind === "teacher_video") {
      const vc = page.getByTestId("virtual-classroom");
      const video = page.locator("video");
      await vc.or(video).first().waitFor({ timeout: 45_000 });
      if (await video.isVisible().catch(() => false)) {
        await btn(page, "つぎへ ▶").click();
        detail = "動画";
      } else {
        await page.getByTestId("teacher-start").click();
        const counter = vc.getByText(/^\d+ \/ \d+　/);
        await counter.waitFor({ timeout: T });
        const total = Number(/\/ (\d+)/.exec((await counter.textContent()) ?? "")?.[1] ?? 0);
        const next = page.getByTestId("teacher-next");
        const seen = new Set<number>();
        for (let i = 0; i < total + 5; i++) {
          const m = /^(\d+) \//.exec((await counter.textContent().catch(() => "")) ?? "");
          if (m) seen.add(Number(m[1]));
          if (/れんしゅう/.test((await next.textContent()) ?? "")) break;
          // 1 つめの パートは すこし 再生してから とばす（字幕が 出る ことも みる）
          if (i === 0) await page.waitForTimeout(400);
          // 改善ループ 23: いう ばんの 黒板が 出た しゅんかん などに 画面が うごき、クリックが「とばす」に あたらない ことが ある
          //（WebKit・ループ 13・21・22 で 1回ずつ 10秒 待ちきれない）→ 子どもと おなじく、かわらなければ もういちど おす
          const moved = (timeout: number) => page.waitForFunction((prev) => {
            const el = [...document.querySelectorAll('[data-testid="virtual-classroom"] p')].find((p) => /^\d+ \/ \d+　/.test(p.textContent ?? ""));
            const nx = document.querySelector('[data-testid="teacher-next"]')?.textContent ?? "";
            return /れんしゅう/.test(nx) || (el && !el.textContent!.startsWith(`${prev} /`));
          }, m ? Number(m[1]) : 0, { timeout, polling: 100 });
          await page.getByTestId("teacher-skip").click();
          if (!(await moved(4_000).then(() => true, () => false))) {
            out.notes.push(`先生 ${m?.[1] ?? "?"}: とばすを もういちど おした`);
            await page.getByTestId("teacher-skip").click({ timeout: 5_000 }).catch(() => undefined);
            await moved(10_000);
          }
        }
        if (!/れんしゅう/.test((await next.textContent()) ?? "")) throw new Error(`先生の 授業が おわらない（${seen.size}/${total}）`);
        out.teacherSegments = seen.size;
        detail = `パート ${seen.size}/${total}`;
        await next.click();
      }
    } else if (kind === "flashcards") {
      // run19 P9: 5・6年は「カードを タップして いみを みよう」。FINAL 5: 1〜4年は なぞの カード（mystery）・えを さがす（find）も
      const CARD_RE = /(?:カードをタップしてね|カードを タップして いみを みよう)（\d+\/\d+）/;
      const plainCards = async (): Promise<number> => {
        const label = page.getByText(CARD_RE).first();
        await label.waitFor({ timeout: T });
        const total = Number(/\/(\d+)）/.exec((await label.textContent()) ?? "")?.[1] ?? 0);
        for (let i = 0; i < total; i++) {
          await page.getByText(new RegExp(`(?:カードをタップしてね|カードを タップして いみを みよう)（${i + 1}/${total}）`)).waitFor({ timeout: T });
          await page.locator("button[class*='aspect-[3/4]']").click();
          // ループ 213: カードの「つぎへ」は ループ 130 から 2どおし ガード（DOUBLE_TAP_MS 350）。ロボットの はやい タップは むしされて 3まいめで とまった
          await page.waitForTimeout(TAP_GAP_MS);
          await btn(page, "つぎへ ▶").click();
        }
        return total;
      };
      const mystery = page.getByTestId("mystery-cards");
      const find = page.getByTestId("find-pictures");
      await page.getByText(CARD_RE).first().or(mystery).or(find).first().waitFor({ timeout: T });
      if (await mystery.isVisible().catch(() => false)) {
        const label = page.getByText(/なんの ことば かな？.*（\d+\/\d+）/).first();
        const total = Number(/\/(\d+)）/.exec((await label.textContent()) ?? "")?.[1] ?? 0);
        for (let i = 0; i < total; i++) {
          await page.getByText(new RegExp(`なんの ことば かな？.*（${i + 1}/${total}）`)).waitFor({ timeout: T });
          await page.locator("button[class*='aspect-[3/4]']").click();
          await btn(page, "つぎへ ▶").click();
        }
        detail = `なぞの カード ${total}`;
      } else if (await find.isVisible().catch(() => false)) {
        let n = 0;
        for (; n < 12; n++) {
          if (!(await find.isVisible().catch(() => false))) break;
          const label = ((await find.getByText(/（\d+\/\d+）/).first().textContent().catch(() => "")) ?? "");
          await find.locator('[data-find="target"]').click();
          await page.waitForFunction((prev) => {
            const el = document.querySelector('[data-testid="find-pictures"] p');
            return !el || (el.textContent ?? "") !== prev;
          }, label.trim(), { timeout: T });
        }
        await page.getByTestId("find-done").waitFor({ timeout: T });
        await btn(page, "つぎへ ▶").click();
        const rest = await page.getByText(CARD_RE).first().waitFor({ timeout: 2500 }).then(() => true).catch(() => false);
        const more = rest ? await plainCards() : 0;
        detail = `えさがし ${n}${more ? ` ＋ カード ${more}` : ""}`;
      } else {
        detail = `カード ${await plainCards()}`;
      }
    } else if (kind === "tpr") {
      await waitText(page, /せんせいの (?:えいご|めいれい)を きいて うごこう！|Listen and do|エマせんせいが いったら うごこう/);
      let n = 0;
      const game = page.getByTestId("emma-says");
      if (await game.isVisible().catch(() => false)) {
        // FINAL 5: エマせんせいが いったら うごく・ビリモが いったら フリーズ（data-tpr-who）
        for (; n < 40; n++) {
          if (!(await game.isVisible().catch(() => false))) break;
          const who = await game.getAttribute("data-tpr-who");
          const label = ((await game.locator("p").first().textContent()) ?? "").trim();
          await page.getByTestId(who === "birimo" ? "tpr-freeze" : "tpr-move").click();
          await page.waitForFunction((prev) => {
            const el = document.querySelector('[data-testid="emma-says"] p');
            return !el || (el.textContent ?? "").trim() !== prev;
          }, label, { timeout: T });
        }
        detail = `エマせんせいが いったら ${n}`;
      } else {
        while (n < 40 && (await btn(page, "できた！").isVisible().catch(() => false))) { await page.waitForTimeout(TAP_GAP_MS); await btn(page, "できた！").click(); n++; }
        detail = `めいれい ${n}`;
      }
      await waitText(page, /からだで おぼえたね/);
      await btn(page, "つぎへ ▶").click();
    } else if (kind === "phonics") {
      await waitText(page, "おとを つなげて よもう（ブレンディング）");
      const words = page.locator("div.grid-cols-2 > button");
      const nw = await words.count();
      if (nw > 0) await words.first().click();
      await btn(page, "つぎへ ▶").click();
      detail = `ことば ${nw}`;
    } else if (kind === "school_expressions") {
      await page.getByText(/がっこうの テストに でる ポイント|がっこうで つかう えいご/).first().waitFor({ timeout: T });
      // run19 P1: 1・2年は「おとで えらぼう」（タイプなし）。E2E の ビルドは 正解の「これ！」に data-e2e-correct
      let picks = 0;
      for (; picks < 10; picks++) {
        const pick = page.locator('[data-testid="listen-pick"] [data-e2e-correct="1"]:not([disabled])');
        if (!(await pick.isVisible().catch(() => false))) break;
        await pick.click();
        await page.getByText(/^(⭕ せいかい！|❌ おしい！)/).first().waitFor({ timeout: T });
        const more = page.locator('[data-testid="listen-pick"]').getByRole("button", { name: "つぎ", exact: true });
        if (!(await more.isVisible().catch(() => false))) { picks++; break; }
        await more.click();
      }
      let n = 0;
      for (; n < 20; n++) {
        const input = page.locator(oracle ? 'input[aria-label$="を えいごで かく"]' : "input[data-e2e-answer]");
        if (!(await input.isVisible().catch(() => false))) break;
        const ja = /^「(.*)」を えいごで かく$/.exec((await input.getAttribute("aria-label")) ?? "")?.[1] ?? "";
        await input.fill((oracle ? oracle.writeAnswer(ja) : await input.getAttribute("data-e2e-answer")) ?? "");
        await btn(page, "さいてん").click();
        await page.getByText(/^(⭕ ごうかく|🟡 さいちょうせん|❌ ざんねん)/).first().waitFor({ timeout: T });
        if (!(await page.getByText(/^⭕ ごうかく/).first().isVisible())) throw new Error(`書きとりが 合格に ならない: ${await page.getByText(/^(🟡|❌)/).first().textContent()}`);
        await btn(page, "つぎ", true).click();
      }
      await btn(page, "つぎへ ▶").click();
      detail = picks ? `おとで えらぼう ${picks}` : `書きとり ${n}`;
    } else if (kind === "passage") {
      // run19 P9: 5・6年の「きいて よもう」→ しつもん（E2E の ビルドは 正解に data-e2e-correct）
      await btn(page, "しつもんへ ▶").click();
      let n = 0;
      for (; n < 6; n++) {
        const q = page.getByText(/しつもん \d+ \/ \d+/).first();
        if (!(await q.isVisible().catch(() => false))) break;
        const label = ((await q.textContent()) ?? "").trim();
        const ok = page.locator('[data-e2e-correct="1"]').first();
        if (await ok.isVisible().catch(() => false)) await ok.click();
        else await page.locator("div.grid.gap-2 > button").first().click();
        await page.waitForFunction((prev) => !document.body.innerText.includes(prev), label, { timeout: T });
      }
      await waitText(page, /もん せいかい|よく きけたね/);
      await btn(page, "つぎへ ▶").click();
      detail = `しつもん ${n}`;
    } else if (kind === "pronunciation") {
      // run15 B: 「つぎの ことば」は いえた あとに だけ 出る（それまでは 「いってみよう」の 部品）
      await page.getByTestId("speak-check").or(page.getByText("🎤✨")).first().waitFor({ timeout: T });
      let n = 0;
      let selfDone = 0;
      for (; n < 30; n++) {
        // つぎの ことばの 部品が でる（「いってみる」→ マイクが ない ときは すぐ「いえたよ！」に かわる）まで まつ
        if (opts.native) {
          await page.locator('[data-testid="speak-self"]:visible, [data-testid="speak-next"]:visible, button:has-text("いってみる"):visible')
            .or(page.getByText("🎤✨")).first().waitFor({ timeout: T }).catch(() => undefined);
          await page.waitForTimeout(300);
        }
        // FINAL 2: マイクが ない ブラウザ（Firefox など）は さいしょから「いえたよ！」。ほんものの マイクが きけない ときは
        // 3 回 ためして「つぎへ」（speak-next）。どちらも 子どもが すすめる ことを たしかめる
        if (await settleSpeakFallback(page)) { selfDone++; await btn(page, "つぎの ことば ▶").click(); continue; }
        // ふつうの ビルド（oracle）: 画面の 大きな 字（Pronunciation の p.text-4xl）が いう ことば
        const say = page.locator(oracle ? "div.flex-col.items-center.gap-3:has(button:has-text('いってみる'))" : "[data-e2e-say]").first();
        if (!(await say.isVisible().catch(() => false))) break;
        if (opts.native) {
          // ほんものの マイク: おして、いえた（⭐）か「いえたよ！」/「つぎへ」が 出るまで まつ
          await btn(say, /いってみる/).click();
          const star = page.getByTestId("speak-check").first().getByText(/⭐/).first();
          const fb = page.locator('[data-testid="speak-self"], [data-testid="speak-next"]').first();
          await star.or(fb).first().waitFor({ timeout: 60_000 });
          if (await settleSpeakFallback(page)) selfDone++;
          await btn(page, "つぎの ことば ▶").click();
          continue;
        }
        await setSay(page, (oracle ? await page.locator("div.card.p-6.text-center > p.text-4xl").first().textContent() : await say.getAttribute("data-e2e-say")) ?? "");
        await btn(say, /いってみる/).click();
        // run15 E: ふつうの ビルドの ロケーターは「いってみる」ボタンが ある 部品 → おした あと ボタンが きえて 見つからなく なる。
        // ほしは speak-check の 部品で まつ
        // 改善ループ 92: マイクを ことわった 子（loop92-screens の 47）は ⭐ では なく「いえたよ！」が 出る → それも おす
        const fbAfter = page.locator('[data-testid="speak-self"], [data-testid="speak-next"]').first();
        await page.getByTestId("speak-check").first().getByText("⭐⭐⭐").or(fbAfter).first().waitFor({ timeout: T });
        if (await settleSpeakFallback(page)) selfDone++;
        await btn(page, "つぎの ことば ▶").click();
      }
      await waitText(page, "🎤✨");
      await btn(page, "つぎへ ▶").click();
      detail = selfDone ? `ことば ${n}（マイクなし「いえたよ！」/「つぎへ」${selfDone}）` : `ことば ${n}（⭐⭐⭐）`;
    } else if (kind === "quiz") {
      // FINAL 5: 1〜4年は クイズショー・たからさがし・ボス クイズショー（もんだいは おなじ QuizRun）
      const n = await answerWhile(page, /✅ かくにんクイズ|🎤 クイズショー|💎 たからさがしクイズ|👑 ボス クイズショー/, out.quizFlashes, oracle);
      detail = `${n} 問`;
    } else if (kind === "speed_listening") {
      let n = 0;
      for (let r = 1; r <= 3; r++) n += await answerWhile(page, new RegExp(`スピードリスニング ラウンド${r}：`), out.quizFlashes, oracle);
      detail = `${n} 問（3 ラウンド）`;
    } else if (kind === "conversation") {
      await waitText(page, /と おはなし しよう！/);
      out.conversationPartner = ((await page.getByText(/と おはなし しよう！/).first().textContent()) ?? "").replace(/^💬\s*/, "").replace(/と おはなし しよう！.*$/, "").trim();
      out.conversationGoal = ((await page.getByText(/^🎯/).first().textContent().catch(() => "")) ?? "").trim();
      const suggestionsSeen: string[][] = [];
      const startBtn = btn(page, "▶ はじめる", true);
      try {
        await startBtn.click({ timeout: 15_000 });
      } catch (e) {
        // 15 秒 おせなかった わけ（Playwright の call log）を のこして、もう一度 おす
        out.notes.push(`かいわの「▶ はじめる」が 15 秒 おせなかった: ${callLog(e)}`);
        await startBtn.click({ timeout: 15_000 });
      }
      const clear = btn(page, "レッスン クリア！ ▶");
      let turns = 0;
      for (; turns < 10; turns++) {
        if (await clear.isVisible().catch(() => false)) break;
        const sugg = page.locator("div:has(> p:text('こんなふうに いえるよ（タップ）')) button:not([data-hear])").first();
        await sugg.or(clear).first().waitFor({ timeout: T });
        if (await clear.isVisible().catch(() => false)) break;
        const text = ((await sugg.textContent()) ?? "").trim();
        suggestionsSeen.push(((await page.locator("div:has(> p:text('こんなふうに いえるよ（タップ）')) button:not([data-hear])").allTextContents()).map((s) => s.trim())));
        const before = await page.locator("ul[aria-live] li p").count();
        const mic = btn(page, "🎤 おして えいごで はなす");
        const grew = () => page.waitForFunction((b) => document.querySelectorAll("ul[aria-live] li p").length > b, before, { timeout: T });
        if (turns === 0 && !opts.native) {
          // 1 回目は 🎤（にせものの マイクが その ことばを きく）
          // 改善ループ 9: 〇〇 は じぶんの なまえ・こたえを いれて いう（〇〇 の まま いうと アプリは「まだ いって いない」と 見る）
          await setSay(page, text.replace(/〇〇/g, "Ken"));
          await mic.click();
        } else if (turns === 0 && (await mic.isVisible().catch(() => false))) {
          // FINAL 2: ほんものの マイク（きこえない）→ 🎤 を おしても こわれず、タップで つづけられる こと
          await mic.click();
          const heard = await page.waitForFunction((b) => document.querySelectorAll("ul[aria-live] li p").length > b, before, { timeout: 20_000 }).then(() => true).catch(() => false);
          out.notes.push(heard ? "🎤 で なにか きこえた" : "🎤 は きこえず → タップ");
          if (!heard) {
            await page.getByText(/きいてるよ… はなしてね/).waitFor({ state: "hidden", timeout: T }).catch(() => undefined);
            await sugg.click();
          }
        } else {
          if (turns === 0) out.notes.push("🎤 ボタン なし（マイクが ない ブラウザ）→ タップ");
          await sugg.click();
        }
        await grew();
        await page.getByText(/が かんがえちゅう…/).waitFor({ state: "hidden", timeout: T });
      }
      await clear.waitFor({ timeout: T });
      out.conversationTurns = turns;
      // かいわの きろく（本番の 確認で 筋が とおって いるか 見る）。AI の ふきだしは button、子どもは p
      out.conversationLog = (await page.locator("ul[aria-live] > li").evaluateAll((lis) => lis.map((li) => {
        const b = li.querySelector("button span.block");
        if (b) return `PARTNER: ${(b.firstChild?.textContent ?? "").trim()}`;
        const p = li.querySelector("p");
        return p ? `CHILD: ${(p.textContent ?? "").trim()}` : "";
      }).filter(Boolean))) as string[];
      out.conversationSuggestions = suggestionsSeen;
      detail = `${turns} ターン`;
      await clear.click();
    } else {
      throw new Error(`知らない ステップ: ${kind}`);
    }
    out.steps.push({ kind, detail, ms: Date.now() - t0 });
  }
  if (opts.partial) return out;
  // 結果の カード（div.rpg-rivets の h2）。レッスンの タイトル（h1）に「クイズ」が ある 回も あるので h2 だけ
  const title = page.locator("div.rpg-rivets h2").first();
  await title.waitFor({ timeout: 45_000 });
  out.resultTitle = ((await title.textContent()) ?? "").trim();
  out.coinsText = ((await page.getByText(/^🪙 \+\d+/).first().textContent().catch(() => "")) ?? "").trim();
  return out;
}

/** テスト（/test/...）を ぜんぶ 正しく こたえて 結果まで。結果の 見出しと 正解率の 文を かえす */
export async function playTest(page: Page, opts: { wrongFirst?: number } = {}): Promise<{ answered: number; title: string; rate: string; unlock: string; types: Record<string, number> }> {
  const counter = page.getByText(/^\d+ \/ \d+$/).first();
  await counter.waitFor({ timeout: 45_000 });
  const total = Number(/\/ (\d+)/.exec((await counter.textContent()) ?? "")?.[1] ?? 0);
  const types: Record<string, number> = {};
  let answered = 0;
  for (let i = 0; i < total; i++) {
    const r = await answerQuestion(page, { wrong: i < (opts.wrongFirst ?? 0) });
    const type = r.late ? `${r.type}（おそかった）` : r.type;
    types[type] = (types[type] ?? 0) + 1;
    answered++;
  }
  const title = page.getByRole("heading", { name: /ごうかく！|おしい！/ });
  await title.waitFor({ timeout: 45_000 });
  const rate = ((await page.getByText(/^せいかいりつ/).first().textContent()) ?? "").trim();
  const unlock = ((await page.getByText(/^🔓 Lesson \d+ がひらいた！/).first().textContent({ timeout: 1000 }).catch(() => "")) ?? "").trim();
  return { answered, title: ((await title.textContent()) ?? "").trim(), rate, unlock, types };
}
