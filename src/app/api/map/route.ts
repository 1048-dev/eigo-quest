import { currentUserId } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { currentStreak } from "@/lib/domain/coins";
import { localDate } from "@/lib/domain/dates";
import { getStageMap } from "@/lib/services/progressService";
import { jsonOk, withOffline } from "@/lib/api/server";
import { offlineMap } from "@/lib/offline";
import { learnerHasAccess } from "@/lib/billing/service";
import type { MapResponse } from "@/lib/api/contracts";

/** GET /api/map — ぼうけんマップのステージ状態 + ユーザーのコイン/連続日数 */
export const GET = withOffline("map", async () => {
  const userId = await currentUserId();
  const [map, user, access] = await Promise.all([
    getStageMap(userId),
    prisma.user.findUnique({ where: { id: userId }, select: { nickname: true, coins: true, streakDays: true, lastStudyDate: true } }),
    // FINAL 8: 課金が 無効なら DB を よまずに true
    learnerHasAccess(userId),
  ]);
  return jsonOk({ nodes: map.nodes, current: map.current, arenas: map.arenas, user: user && { nickname: user.nickname, coins: user.coins, streakDays: currentStreak(user, localDate(new Date())) }, ...(access ? {} : { planLocked: true }) } satisfies MapResponse);
}, () => offlineMap());
