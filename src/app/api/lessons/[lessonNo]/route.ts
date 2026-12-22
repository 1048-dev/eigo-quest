import { getLesson, itemsOfLesson, TEACHER } from "@/lib/curriculum";
import { buildLessonFlow } from "@/lib/curriculum/questions";
import { resolveLearner } from "@/lib/auth";
import { learnerRefOf, planRequired } from "@/lib/auth/learnerRef";
import { getStageMap } from "@/lib/services/progressService";
import { kanaForUser } from "@/lib/services/kanaService";
import { canStartLesson } from "@/lib/domain/progression";
import { checkDailyLessonLimit } from "@/lib/services/dailyLimit";
import { jsonError, jsonOk, withOffline } from "@/lib/api/server";
import { prisma } from "@/lib/db";
import { offlineLesson } from "@/lib/offline";
import type { LessonResponse } from "@/lib/api/contracts";

/** GET /api/lessons/:n — その日のレッスン構成（教師動画 → カード → TPR → フォニックス → 学校表現 → 発音 → クイズ → スピードリスニング） */
export const GET = withOffline<{ params: Promise<{ lessonNo: string }> }>("lesson", async (_req, { params }) => {
  const n = Number((await params).lessonNo);
  const lesson = Number.isInteger(n) ? getLesson(n) : undefined;
  if (!lesson) return jsonError("レッスンが みつからないよ。", 404);

  const learner = await resolveLearner({ create: true });
  // loop137: プランが おわって だれも えらべない → さきに 402（まえは "no-learner" で ひらき、15分 やって おくる ときに はじめて わかった）
  const plan = planRequired(learner);
  if (plan) return plan;
  const { userId } = learner;
  const { nodes } = await getStageMap(userId);
  const guard = canStartLesson(nodes, n);
  if (!guard.ok) return jsonError(guard.reasonJa ?? "まだ ひらいていないよ。", 403);
  // おうちの方が決めた「1日のレッスン回数」に届いていたら、あたらしいレッスンは あした
  const limit = await checkDailyLessonLimit(userId, n);
  if (!limit.ok) return jsonError(limit.reasonJa, 403, { code: limit.code, reasonJa: limit.reasonJa });

  // レッスン内クイズは「その場で答え合わせ」するので正解付きで返す（ゲートテストは /api/tests で正解を伏せる）
  // learnerRef: 「つづきから」を ほかの 子（きょうだい）に 出さない ための しるし（User.id を そのまま 見せない）
  const cleared = nodes.some((x) => x.key === `L-${n}` && x.status === "CLEARED");
  // 改善ループ 130: かいわの コインは レッスンごとに 1回（progressService の convKey と おなじ キー）
  const conversationRewarded = cleared && (await prisma.coinLedger.findUnique({ where: { idempotencyKey: `${userId}:conversation:${n}:CONVERSATION_FINISHED:0` }, select: { id: true } })) != null;
  return jsonOk({ learnerRef: learnerRefOf(learner), cleared, conversationRewarded, lesson, teacher: TEACHER, items: itemsOfLesson(lesson), steps: buildLessonFlow(lesson, lesson.lessonNo, { kana: await kanaForUser(userId) }) } satisfies LessonResponse);
}, async (_req, { params }) => offlineLesson(Number((await params).lessonNo)));
