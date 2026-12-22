import { z } from "zod";
import { resolveLearner } from "@/lib/auth";
import { learnerMismatch } from "@/lib/auth/learnerRef";
import { checkDailyLessonLimit } from "@/lib/services/dailyLimit";
import { mergeRewards, publicReward } from "@/lib/domain/coins";
import { clipAnswer } from "@/lib/domain/clipAnswer";
import { completeLesson } from "@/lib/services/progressService";
import { jsonError, jsonOk, readJsonBody, withOffline } from "@/lib/api/server";
import { offlineLessonComplete } from "@/lib/offline";
import type { LessonCompleteResponse } from "@/lib/api/contracts";

const Body = z.object({
  quizScore: z.number().min(0).max(1),
  speedListeningBest: z.number().min(0).max(1).optional(),
  /** AIキャラとの かいわを さいごまで やった（レッスンごとに1回 +5） */
  conversationFinished: z.boolean().optional(),
  /** 改善ループ 4: はじめた 子の しるし（GET /api/lessons/:n の learnerRef）と「もういちど おくる」 */
  learnerRef: z.string().max(40).optional(),
  retry: z.boolean().optional(),
  /** 改善ループ 129: この レッスンを はじめてから の ミリ秒（端末の 時計の ずれに よらない）。retry の「もう きろくずみ」を この 回の ものに かぎる */
  sinceStartMs: z.number().int().nonnegative().max(7 * 24 * 3600_000).optional(),
  /** loop148: retry の とき、さいしょに おくろうと した（レッスンが おわった）ときから の ミリ秒。おわった 日で かぞえる */
  sinceFinishMs: z.number().int().nonnegative().max(7 * 24 * 3600_000).optional(),
  logs: z.array(z.object({
    itemId: z.string(),
    skill: z.enum(["SCHOOL_TEST", "PHONICS", "LISTENING", "SPEAKING", "VOCABULARY", "WRITING"]),
    questionType: z.string(),
    correct: z.boolean(),
    score: z.number().min(0).max(1).optional(),
    responseMs: z.number().int().nonnegative().optional(),
    playbackRate: z.number().optional(),
    answer: z.string().transform(clipAnswer).optional(),
  })).max(200).default([]),
});

/** POST /api/lessons/:n/complete — レッスン完了・コイン付与・記憶モデル更新 */
export const POST = withOffline<{ params: Promise<{ lessonNo: string }> }>("lesson-complete", async (req, { params }) => {
  const parsed = Body.safeParse(await readJsonBody(req));
  if (!parsed.success) return jsonError("きろくを よみとれなかったよ。", 400);
  const learner = await resolveLearner({ create: true });
  const other = learnerMismatch(parsed.data.learnerRef, learner);
  if (other) return other;
  const lessonNo = Number((await params).lessonNo);
  const r = await completeLesson(learner.userId, lessonNo, parsed.data);
  // 1日の 回数に とどいた → 画面は「つぎのレッスンへ」を 出さない（おしても「きょうは ここまで」に なるだけ）
  const dayDone = r.ok && !(await checkDailyLessonLimit(learner.userId, lessonNo + 1).catch(() => ({ ok: true }))).ok;
  // trial: ログインした子どもでは ない（この端末の おためし学習者）。きろくは DB の おためし学習者に入る
  const trial = learner.kind !== "child";
  const body: LessonCompleteResponse = r.ok
    ? { ok: true, reasonJa: "", reward: publicReward(mergeRewards(r.reward, r.streakReward)), nextTest: r.nextTest, trial, dayDone, again: "again" in r ? r.again : undefined }
    : { ok: false, reasonJa: r.reasonJa ?? "", reward: { total: 0, rareGachaTickets: 0, coins: [] }, nextTest: undefined, code: "code" in r ? r.code : undefined };
  return jsonOk(body, r.ok ? 200 : 403);
}, async (req, { params }) => {
  const b = await readJsonBody(req);
  const conversationFinished = !!(b && typeof b === "object" && (b as { conversationFinished?: unknown }).conversationFinished === true);
  return offlineLessonComplete(Number((await params).lessonNo), { conversationFinished });
});
