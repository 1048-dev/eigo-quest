import { resolveLearner } from "@/lib/auth";
import { learnerRefOf, planRequired } from "@/lib/auth/learnerRef";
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
  // loop135: しるしも かえす（30秒の よみなおしで、べつの タブで えらばれた きょうだいの 数に かわらない ように）
  const learner = await resolveLearner({ create: true });
  // loop137: プランが おわって だれも えらべない → 402（画面は まえの 数を のこす）。まえは "no-learner" の 0 で 上書きした
  const plan = planRequired(learner);
  if (plan) return plan;
  const userId = learner.userId;
  const [d, user] = await Promise.all([
    getDashboard(userId),
    prisma.user.findUnique({ where: { id: userId }, select: { nickname: true, coins: true, streakDays: true, lastStudyDate: true, avatarCharacter: true } }),
  ]);
  return jsonOk({
    ...(learner.kind === "none" ? {} : { learnerRef: learnerRefOf(learner) }),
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
