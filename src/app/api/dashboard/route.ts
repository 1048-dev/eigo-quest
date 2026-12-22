import { currentUserId } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { isAvatarCharacter } from "@/lib/domain/avatars";
import { currentStreak } from "@/lib/domain/coins";
import { localDate } from "@/lib/domain/dates";
import { TOTAL_LESSONS } from "@/lib/curriculum";
import { getDashboard } from "@/lib/services/progressService";
import { jsonOk, withOffline } from "@/lib/api/server";
import { offlineDashboard } from "@/lib/offline";
import type { DashboardResponse } from "@/lib/api/contracts";

/** GET /api/dashboard — リアルタイム習得率（6軸 + 総合 + 進捗 + 推移 + にがて項目）+ ステータスボード用のユーザー情報 */
export const GET = withOffline("dashboard", async () => {
  const userId = await currentUserId();
  const [d, user] = await Promise.all([
    getDashboard(userId),
    prisma.user.findUnique({ where: { id: userId }, select: { nickname: true, coins: true, streakDays: true, lastStudyDate: true, avatarCharacter: true } }),
  ]);
  return jsonOk({
    user: user && { nickname: user.nickname, coins: user.coins, streakDays: currentStreak(user, localDate(new Date())), avatar: isAvatarCharacter(user.avatarCharacter) ? user.avatarCharacter : null },
    scores: d.scores,
    overall: d.overall,
    coverage: d.coverage,
    lessonsCompleted: d.lessonsCompleted,
    totalLessons: TOTAL_LESSONS,
    weakSkill: d.weakSkill,
    untried: d.untried ?? [],
    weakest: d.weakest.filter((w): w is NonNullable<typeof w> => !!w),
    history: d.history.map((h) => ({ date: h.date, overall: h.overall })),
  } satisfies DashboardResponse);
}, () => offlineDashboard());
