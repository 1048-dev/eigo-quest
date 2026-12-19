/**
 * run13 P5: ふつうの（本番の）ビルドで クリックの ロボットを うごかす 部品（npm run verify:prod）。
 *
 * 本番には 正解の しかけ（data-e2e-*。src/lib/e2e.ts）が ない ので、答えは カリキュラムの データから 出す:
 *  - レッスン: buildLessonFlow(getLesson(n)) は いつも おなじ 問題・おなじ じゅんばん・選択肢も ならべかえない
 *    → クイズ → スピードリスニング 3 ラウンドの じゅんに 1 問ずつ 答える（問題文で 合って いるか たしかめる）
 *  - テスト: /api/tests/:id/start の 答えに ある seed から buildTestQuestions で おなじ 問題を 作りなおす
 */
import type { Page, Response } from "playwright";
import { getAssessment, getLesson, itemsOfLesson } from "../../src/lib/curriculum";
import { buildLessonFlow, buildTestQuestions, type BuildTestOptions, type Question } from "../../src/lib/curriculum/questions";
import type { ArenaMode } from "../../src/lib/domain/arena";
import { setSay, waitArmed, type LessonOracle } from "./e2eRobot";

const T = 30_000;
/** QuestionView の いちばん 外の カード（さいしょの 子が 問題文の p） */
export const QUESTION_CARD = "div.card.p-5:has(> p.text-center.font-bold)";
/**
 * 選択肢の「えらぶ」ボタン（選択肢の じゅんばん）。run19 P1 から 🔊 つきの 選択肢は div[data-testid=choice-with-audio] に
 * つつまれて いる（さいしょの 子が えらぶ ボタン・2 つめが 🔊）ので、どちらの 形も 1 つの じゅんばんで ひろう
 */
export const CHOICE_BUTTONS = "div.grid-cols-2 > button, div.grid-cols-2 > [data-testid=choice-with-audio] > button:first-child";

/** 1 問 こたえる（選択式は 正解の 選択肢の じゅんばんで おす・スペルは 入力・発音は にせものの マイクに いわせる） */
export async function answerKnown(page: Page, q: Question | undefined, wrong = false): Promise<{ type: string; answer: string; late: boolean; ms: number }> {
  const card = page.locator(QUESTION_CARD).first();
  await card.waitFor({ timeout: T });
  const handle = await card.elementHandle();
  if (!handle) throw new Error("問題が 見つからない");
  const t0 = Date.now();
  const prompt = ((await card.locator("> p").first().textContent()) ?? "").trim();
  if (!q) throw new Error(`知らない 問題: ${prompt}`);
  if (prompt !== q.promptJa.trim()) throw new Error(`問題の じゅんばんが ちがう: 画面「${prompt}」/ データ「${q.promptJa}」`);
  const res = { type: q.type, answer: q.answer, late: false, ms: 0 };
  try {
    if (q.type === "spell") {
      await card.getByLabel("えいごで かいてね").fill(wrong ? "zzz" : q.answer, { timeout: 10_000 });
      await card.getByRole("button", { name: "こたえる" }).click({ timeout: 10_000 });
    } else if (q.type === "speak") {
      await setSay(page, wrong ? "" : (q.display ?? q.audioText ?? ""));
      await card.getByRole("button", { name: /いってみる/ }).click({ timeout: 10_000 });
      // FINAL 2: マイクが ない ブラウザ（Firefox など）は「いえたよ！」で すすむ（にせものの マイクの ときは すぐ つぎの 問題に なる）
      const self = card.getByRole("button", { name: "いえたよ！" });
      await Promise.race([
        self.waitFor({ timeout: 60_000 }).then(() => self.click({ timeout: 10_000 })).catch(() => undefined),
        handle.waitForElementState("hidden", { timeout: 60_000 }).catch(() => undefined),
      ]);
    } else {
      const choices = q.choices ?? [];
      const idx = wrong ? choices.findIndex((c) => c.id !== q.answer) : choices.findIndex((c) => c.id === q.answer);
      if (idx < 0) throw new Error(`正解の 選択肢が ない: ${q.id}`);
      await waitArmed(card);
      await card.locator(CHOICE_BUTTONS).nth(idx).click({ timeout: 10_000 });
    }
  } catch (e) {
    const gone = await handle.evaluate((el) => !el.isConnected || !!el.querySelector("div.grid-cols-2 button[disabled]")).catch(() => true);
    if (!gone) throw e;
    res.late = true;
  }
  res.ms = Date.now() - t0;
  await handle.waitForElementState("hidden", { timeout: T });
  return res;
}

/** レッスン n の 答えを 知っている 係（playLesson に わたす） */
export function lessonOracle(n: number): LessonOracle & { skipped: number } {
  const lesson = getLesson(n);
  if (!lesson) throw new Error(`Lesson ${n} が ない`);
  const flow = buildLessonFlow(lesson);
  const queue: Question[] = [];
  for (const s of flow) {
    if (s.kind === "quiz") queue.push(...s.questions);
    if (s.kind === "speed_listening") for (const r of s.rounds) queue.push(...r.questions.map((q) => ({ ...q, playbackRate: r.rate })));
  }
  let ptr = 0;
  const written = new Map(itemsOfLesson(lesson).map((i) => [i.ja, i.text] as const));
  const oracle = {
    questionSelector: QUESTION_CARD,
    /** FINAL QA: PC が 重くて ロボットが 見る まえに 時間切れで つぎへ すすんだ 問題の 数（アプリの 問題では ない） */
    skipped: 0,
    answer: async (page: Page) => {
      // 画面の 問題（問題文 ＋ 選択肢の 文字）と あう ものを すこし さきまで さがす（反射クイズの 時間切れで とばされた ぶんを よみとばす）
      const card = page.locator(QUESTION_CARD).first();
      await card.waitFor({ timeout: T }).catch(() => undefined);
      const prompt = ((await card.locator("> p").first().textContent().catch(() => "")) ?? "").trim();
      const labels = ((await card.locator(CHOICE_BUTTONS).allTextContents().catch(() => [])) ?? []).map((s) => s.replace(/\s+/g, ""));
      const fits = (q: Question | undefined) => !!q && q.promptJa.trim() === prompt
        && (!q.choices?.length || !labels.length || q.choices.every((c, i) => (labels[i] ?? "").includes(c.label.replace(/\s+/g, ""))));
      if (prompt && !fits(queue[ptr])) {
        for (let j = ptr + 1; j < Math.min(queue.length, ptr + 4); j++) if (fits(queue[j])) { oracle.skipped += j - ptr; ptr = j; break; }
      }
      return answerKnown(page, queue[ptr++]);
    },
    writeAnswer: (ja: string) => written.get(ja) ?? "",
  };
  return oracle;
}

/**
 * テストの ページ（/test/...）を ひらく 操作 open() を して、出題の seed から 正解を 作り、ぜんぶ こたえて 結果まで。
 * wrongFirst: はじめの なん問を わざと まちがえるか
 */
export async function playTestProd(page: Page, open: () => Promise<unknown>, opts: { wrongFirst?: number; arenaMode?: ArenaMode; wrongIf?: (q: Question) => boolean; memories?: BuildTestOptions["memories"] } = {}) {
  const started = page.waitForResponse((r: Response) => /\/api\/tests\/[^/]+\/start$/.test(new URL(r.url()).pathname) && r.request().method() === "POST", { timeout: 60_000 });
  started.catch(() => undefined); // open() が 失敗した ときに「処理されない reject」で 止まらない ように
  await open();
  const res = await started;
  const body = (await res.json()) as { seed: number; assessment: { id: string } | null; questions: { id: string; promptJa: string }[]; offline?: boolean };
  const a = body.assessment ? getAssessment(body.assessment.id) : undefined;
  if (!a) throw new Error(`テストが わからない: ${JSON.stringify(body).slice(0, 200)}`);
  // アリーナは サーバーが 学習者の 記憶（itemMemory）で 出題を えらぶ → おなじ 記憶を わたす（qa-play: きろくの ない 子は 空の Map）
  const local = buildTestQuestions(a, { seed: body.seed, arenaMode: opts.arenaMode, memories: a.kind === "ARENA" ? opts.memories : undefined });
  const same = local.length === body.questions.length && local.every((q, i) => q.id === body.questions[i].id && q.promptJa === body.questions[i].promptJa);
  if (!same) throw new Error(`seed から 作った 問題が サーバーと ちがう（${local.length} / ${body.questions.length}）`);
  const counter = page.getByText(/^\d+ \/ \d+$/).first();
  await counter.waitFor({ timeout: 45_000 });
  const types: Record<string, number> = {};
  for (let i = 0; i < local.length; i++) {
    const k = Number(/^(\d+) \//.exec(((await counter.textContent().catch(() => "")) ?? "").trim())?.[1] ?? i + 1);
    // run19 QA: wrongIf ＝ その子に できない 問題（書けない 子の スペル など）は まちがえる
    const r = await answerKnown(page, local[k - 1], i < (opts.wrongFirst ?? 0) || !!(local[k - 1] && opts.wrongIf?.(local[k - 1])));
    const type = r.late ? `${r.type}（おそかった）` : r.type;
    types[type] = (types[type] ?? 0) + 1;
  }
  const title = page.getByRole("heading", { name: /ごうかく！|おしい！/ });
  await title.waitFor({ timeout: 45_000 });
  const rate = ((await page.getByText(/^せいかいりつ/).first().textContent()) ?? "").trim();
  const unlock = ((await page.getByText(/^🔓 Lesson \d+ がひらいた！/).first().textContent({ timeout: 1000 }).catch(() => "")) ?? "").trim();
  return { id: a.id, answered: local.length, offline: !!body.offline, title: ((await title.textContent()) ?? "").trim(), rate, unlock, types, questions: local };
}
