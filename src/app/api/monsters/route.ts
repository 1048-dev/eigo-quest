import { resolveLearner } from "@/lib/auth";
import { learnerRefOf } from "@/lib/auth/learnerRef";
import { prisma } from "@/lib/db";
import { getMonster } from "@/lib/game/monsters";
import { jsonOk, withOffline } from "@/lib/api/server";
import { offlineCollection } from "@/lib/offline";
import type { CollectionResponse } from "@/lib/api/contracts";

/** GET /api/monsters — 図鑑: 持っているモンスターと、コイン・レアガチャ券の数 */
export const GET = withOffline("monsters", async () => {
  const learner = await resolveLearner({ create: true });
  const userId = learner.userId;
  const [rows, user, rareTickets] = await Promise.all([
    prisma.userMonster.findMany({ where: { userId }, select: { monsterId: true, count: true } }),
    prisma.user.findUnique({ where: { id: userId }, select: { coins: true } }),
    prisma.gachaTicket.count({ where: { userId, kind: "RARE", usedAt: null } }),
  ]);
  // 今の図鑑（100体）にあるものだけ返す（古いモンスターIDは図鑑の数に入れない）
  const owned = rows.filter((r) => !!getMonster(r.monsterId)).map((r) => ({ id: r.monsterId, count: r.count }));
  // loop132: ガチャで「ひらいた 子」と「おした ときの 子」を くらべる しるし
  return jsonOk({ owned, coins: user?.coins ?? 0, rareTickets, ...(learner.kind === "none" ? {} : { learnerRef: learnerRefOf(learner) }) } satisfies CollectionResponse);
}, () => offlineCollection());
