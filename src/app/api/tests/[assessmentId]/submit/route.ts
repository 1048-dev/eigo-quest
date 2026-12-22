import { z } from "zod";
import { resolveLearner } from "@/lib/auth";
import { learnerMismatch } from "@/lib/auth/learnerRef";
import { checkDailyLessonLimit } from "@/lib/services/dailyLimit";
import { mergeRewards, publicReward } from "@/lib/domain/coins";
import { clipAnswer } from "@/lib/domain/clipAnswer";
import { submitTest } from "@/lib/services/progressService";
import { jsonError, jsonOk, readJsonBody, withOffline } from "@/lib/api/server";
import { offlineTestSubmit } from "@/lib/offline/tests";
import type { TestSubmitResponse } from "@/lib/api/contracts";

const Body = z.object({
  seed: z.number().int(),
  arenaMode: z.enum(["MIXED", "LISTENING", "SPEAKING", "WRITING"]).optional(),
  reviewAlertId: z.string().optional(),
  /** 改善ループ 4: はじめた 子の しるし・出題した 問題の audioKey（出題の じゅん）・「もういちど さいてん」 */
  learnerRef: z.string().max(40).optional(),
  askedKeys: z.array(z.string().max(20)).max(60).optional(),
  retry: z.boolean().optional(),
  /** loop141: 出題の ときの かなモード（start の 返事の kana。なければ サーバーが きめる） */
  kana: z.boolean().optional(),
  /** loop147: 電波なしで ブラウザが つくった テストの まえの レッスンの いちばん 下（start の 返事の minLesson） */
  minLesson: z.number().int().min(1).max(1200).optional(),
  answers: z.array(z.object({ questionId: z.string(), value: z.string().transform(clipAnswer), responseMs: z.number().int().optional() })).max(60),
});

/** POST /api/tests/:id/submit — 採点（選択式＋AI筆記採点）・解説（救済措置）・コイン付与 */
export const POST = withOffline<{ params: Promise<{ assessmentId: string }> }>("test-submit", async (req, { params }) => {
  const parsed = Body.safeParse(await readJsonBody(req));
  if (!parsed.success) return jsonError("こたえを よみとれなかったよ。", 400);
  const learner = await resolveLearner({ create: true });
  const other = learnerMismatch(parsed.data.learnerRef, learner);
  if (other) return other;
  const r = await submitTest(learner.userId, { assessmentId: (await params).assessmentId, ...parsed.data });
  if (!r.ok) return jsonError(r.reasonJa ?? "さいてん できなかったよ。", 403);
  const dayDone = !!r.unlocksLesson && !(await checkDailyLessonLimit(learner.userId, r.unlocksLesson).catch(() => ({ ok: true }))).ok;
  return jsonOk({
    ok: true, reasonJa: "", dayDone, score: r.score, passed: r.passed, passRate: r.passRate,
    feedback: r.feedback.map((f) => ({ questionId: f.questionId, correct: f.correct, verdict: f.verdict, feedbackJa: f.feedbackJa, explanationJa: f.explanationJa, correctAnswer: f.correctAnswer })),
    reward: publicReward(mergeRewards(r.reward, r.streakReward)),
    unlocksLesson: r.unlocksLesson,
    alreadyPassed: r.alreadyPassed,
    trial: learner.kind !== "child",
  } satisfies TestSubmitResponse);
}, async (req, { params }) => {
  const parsed = Body.safeParse(await readJsonBody(req));
  return offlineTestSubmit((await params).assessmentId, parsed.success ? parsed.data : {});
});
