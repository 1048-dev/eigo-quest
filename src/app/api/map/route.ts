import { resolveLearner } from "@/lib/auth";
import { learnerRefOf } from "@/lib/auth/learnerRef";
import { isAvatarCharacter } from "@/lib/domain/avatars";
import { prisma } from "@/lib/db";
import { currentStreak } from "@/lib/domain/coins";
import { localDate } from "@/lib/domain/dates";
import { getStageMap, questTried } from "@/lib/services/progressService";
import { checkDailyLessonLimit } from "@/lib/services/dailyLimit";
import { jsonOk, withOffline } from "@/lib/api/server";
import { offlineMap } from "@/lib/offline";
import { learnerHasAccess } from "@/lib/billing/service";
import type { MapResponse } from "@/lib/api/contracts";

/** GET /api/map — ぼうけんマップのステージ状態 + ユーザーのコイン/連続日数 */
export const GET = withOffline("map", async () => {
  const learner = await resolveLearner({ create: true });
  // loop137: プランが おわって だれも えらべない → ステージも 名前も 出さない（まえは "no-learner" の L1 だけ ひらいた マップと 0 コインの ボード）
  if (learner.kind === "none" && learner.reason === "PLAN") {
    return jsonOk({ nodes: [], current: null, arenas: [], user: null, planLocked: true } satisfies MapResponse);
  }
  const { userId } = learner;
  const [map, user, access, limit] = await Promise.all([
    getStageMap(userId),
    prisma.user.findUnique({ where: { id: userId }, select: { nickname: true, coins: true, streakDays: true, lastStudyDate: true, avatarCharacter: true } }),
    // FINAL 8: 課金が 無効なら DB を よまずに true
    // loop136: プランが おわって だれも えらべない（reason "PLAN"）も planLocked（まえは "no-learner" で からっぽの マップ）
    learner.reason === "PLAN" ? Promise.resolve(false) : learnerHasAccess(userId),
    // 改善ループ 52: 0 ＝ まだ やって いない レッスン（きょうの 回数だけ 見る）。わからない ときは いままで どおり「しゅっぱつ！」
    checkDailyLessonLimit(userId, 0).catch(() => ({ ok: true as const })),
  ]);
  const tried = await questTried(userId, map.current);
  return jsonOk({ nodes: map.nodes, current: map.current, arenas: map.arenas, user: user && { nickname: user.nickname, coins: user.coins, streakDays: currentStreak(user, localDate(new Date())), avatar: isAvatarCharacter(user.avatarCharacter) ? user.avatarCharacter : null }, learnerRef: learnerRefOf(learner), ...(access ? {} : { planLocked: true }), ...(limit.ok ? {} : { dayDone: true }), ...(tried ? { questTried: true } : {}) } satisfies MapResponse);
}, () => offlineMap());
