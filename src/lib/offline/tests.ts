/**
 * テストのオフライン処理（DBなし）。出題は本物と同じ seed から作り、採点はルール採点（localGrader）で行う。
 * 記録・コインは保存されない（offline: true）。
 */
import { ensureLessonsLoaded, getAssessment } from "@/lib/curriculum";
import { buildTestQuestions, hashSeed, toPublic, type Question } from "@/lib/curriculum/questions";
import { ensurePhonicsLoaded } from "@/lib/curriculum/phonicsWorlds";
import { CURRICULUM_RULES } from "@/lib/domain/config";
import { rewardForTest } from "@/lib/domain/coins";
import type { AssessmentDef } from "@/lib/domain/types";
import type { ArenaMode } from "@/lib/domain/arena";
import { gradeLocally } from "@/lib/grading/localGrader";
import { spokenOk } from "@/lib/speech/pronunciation";
import type { TestStartResponse, TestSubmitResponse } from "@/lib/api/contracts";

/**
 * E2E=1 の ビルドだけ: 問題 id → 正解（クリックの ロボット用）。ふつうの ビルドでは いつも {}（正解は 送らない）。
 * サーバーの 出題（/api/tests/:id/start）と、つながらない ときの ブラウザの 出題の どちらも これを つかう。
 */
export function e2eAnswersOf(questions: readonly Question[]): { e2eAnswers?: Record<string, string> } {
  if (process.env.E2E !== "1") return {}; // ふつうの ビルドでは "0" !== "1" → いつも ここで おわり（下は 消える）
  return { e2eAnswers: Object.fromEntries(questions.map((q) => [q.id, q.answer])) };
}

function assessmentOf(id: string): AssessmentDef | undefined {
  const a = getAssessment(id);
  if (a) return a;
  const m = /^treasure-(\d+)$/.exec(id);
  if (!m) return undefined;
  const n = Number(m[1]);
  return { id, kind: "TREASURE", rangeStart: n, rangeEnd: n, questionCount: CURRICULUM_RULES.treasureQuestions, passRate: CURRICULUM_RULES.treasurePassRate, unlocksLesson: null };
}

/**
 * ブラウザ用: テストの 範囲の ワールドを 読みこんでから 作る / 採点する（run7: カリキュラムは ワールドごとに あとから 読む）。
 * サーバーでは 全ワールドが あるので 同期版と 同じ。
 */
export async function loadOfflineTestStart(id: string, opts: { arenaMode?: ArenaMode; kana?: boolean }): Promise<TestStartResponse> {
  const a = assessmentOf(id);
  if (a) await loadRange(a);
  return offlineTestStart(id, opts);
}

export async function loadOfflineTestSubmit(id: string, body: { seed?: unknown; arenaMode?: ArenaMode; answers?: unknown; askedKeys?: string[]; kana?: boolean }): Promise<TestSubmitResponse> {
  const a = assessmentOf(id);
  if (a) await loadRange(a);
  return offlineTestSubmit(id, body);
}

/**
 * run10 P4: 出題が とどいた あとで、ブラウザの 採点に いる 範囲の データを 先に 読んでおく（とちゅうで 電波が なくなっても 採点できる）。
 * 範囲が maxLessons（既定 60 = 2 ワールド）より 広い テスト（1〜n の ボス・アリーナ）は 大きいので 読まない。
 */
export async function prefetchOfflineTest(id: string, maxLessons = 60): Promise<boolean> {
  const a = assessmentOf(id);
  if (!a || a.rangeEnd - a.rangeStart + 1 > maxLessons) return false;
  await loadRange(a);
  return true;
}

/** テストの 範囲の レッスンと、その 範囲の フォニックス問題（ワールド13〜範囲の さいごの ワールド。run8）を 読む */
function loadRange(a: AssessmentDef): Promise<unknown> {
  // loop144: きいて えらぶ フォニックス（listenWordQuestion）は 9回 まえの ことばも つかう → まえの ワールドも 読む（サーバーと おなじ 問題に）
  // loop145: まえの ワールドは「とれたら」（電波なしで まだ ブラウザに ない ときに テストぜんたいを はじめられなく しない。とれない ときは まえと おなじ）
  const before = a.rangeStart > 1 ? ensureLessonsLoaded(Math.max(1, a.rangeStart - 9), a.rangeStart - 1).catch(() => undefined) : undefined;
  return Promise.all([ensureLessonsLoaded(a.rangeStart, a.rangeEnd), ensurePhonicsLoaded(a.rangeEnd), before]);
}

export function offlineTestStart(id: string, opts: { arenaMode?: ArenaMode; kana?: boolean }): TestStartResponse {
  const a = assessmentOf(id);
  if (!a) return { success: true, offline: true, assessment: null, seed: 0, questions: [] };
  const seed = hashSeed(`offline:${id}:${Date.now()}`);
  // loop141: 1・2年（かなモード）の 子は 電波なしでも サーバーと おなじ かなの 問題（さいてんも この kana で）
  const kana = opts.kana === true;
  const questions = buildTestQuestions(a, { seed, arenaMode: opts.arenaMode, kana });
  return { success: true, offline: true, assessment: a, seed, kana, questions: questions.map(toPublic), ...e2eAnswersOf(questions) };
}

function grade(q: Question, value: string, strictness: "lenient" | "school") {
  if (q.type === "spell") {
    const g = gradeLocally(q.answer, value, strictness);
    const correct = g.verdict === "PASS";
    return { questionId: q.id, correct, verdict: g.verdict, feedbackJa: g.feedbackJa, explanationJa: correct ? undefined : q.explanationJa, correctAnswer: correct ? undefined : q.answer };
  }
  if (q.type === "speak") {
    const correct = spokenOk(value);
    return { questionId: q.id, correct, verdict: undefined, feedbackJa: correct ? "いい はつおん！" : "もういちど まねして みよう！", explanationJa: correct ? undefined : q.explanationJa, correctAnswer: undefined };
  }
  const correct = value === q.answer;
  const right = q.choices?.find((c) => c.id === q.answer)?.label ?? q.answer;
  return { questionId: q.id, correct, verdict: undefined, feedbackJa: correct ? "せいかい！" : "ざんねん！", explanationJa: correct ? undefined : q.explanationJa, correctAnswer: correct ? undefined : right };
}

/** askedKeys: サーバーが 出題した テスト（アリーナ・おたから）を ブラウザで 採点する とき。ブラウザが 出題した ものには つけない */
export function offlineTestSubmit(id: string, body: { seed?: unknown; arenaMode?: ArenaMode; answers?: unknown; askedKeys?: string[]; kana?: unknown }): TestSubmitResponse {
  const a = assessmentOf(id);
  const empty: TestSubmitResponse = { success: true, offline: true, ok: true, reasonJa: "", score: 0, passed: false, passRate: 0.8, feedback: [], reward: { total: 0, rareGachaTickets: 0, coins: [] }, unlocksLesson: null };
  if (!a) return empty;
  const seed = typeof body.seed === "number" && Number.isFinite(body.seed) ? body.seed : 0;
  const answers = Array.isArray(body.answers) ? (body.answers as { questionId?: unknown; value?: unknown }[]) : [];
  const questions = buildTestQuestions(a, { seed, arenaMode: body.arenaMode, askedKeys: body.askedKeys, kana: body.kana === true });
  const strictness = a.kind === "MINI" || a.kind === "BOSS" ? "school" : "lenient";
  const feedback = questions.map((q) => {
    const ans = answers.find((x) => x?.questionId === q.id);
    return grade(q, typeof ans?.value === "string" ? ans.value : "", strictness);
  });
  const score = questions.length ? feedback.filter((f) => f.correct).length / questions.length : 0;
  const passed = score >= a.passRate;
  const r = rewardForTest({ kind: a.kind, passed, score, isFirstAttempt: true, alreadyPassed: false, arenaPlaysToday: 0, viaTreasureAlert: a.kind === "TREASURE" });
  return {
    ...empty,
    score, passed, passRate: a.passRate, feedback,
    reward: { total: r.total, rareGachaTickets: r.rareGachaTickets, coins: r.coins.map((c) => ({ amount: c.amount, labelJa: c.labelJa, labelKana: c.labelKana })) },
    unlocksLesson: passed ? a.unlocksLesson : null,
  };
}
