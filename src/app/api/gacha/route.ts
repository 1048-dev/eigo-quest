import { resolveLearner } from "@/lib/auth";
import { learnerMismatch } from "@/lib/auth/learnerRef";
import { prisma } from "@/lib/db";
import { GACHA_RULES } from "@/lib/domain/config";
import { rollMonster } from "@/lib/domain/gacha";
import { MONSTERS } from "@/lib/game/monsters";
import { jsonOk, readJsonBody, withOffline } from "@/lib/api/server";
import { offlineGacha } from "@/lib/offline";
import type { GachaResponse } from "@/lib/api/contracts";

/** POST /api/gacha  body: { useRareTicket?: boolean } — コイン（またはレア券）でガチャを1回。図鑑100体から出る */
export const POST = withOffline("gacha", async (req) => {
  const body = (await readJsonBody(req)) as { useRareTicket?: unknown; learnerRef?: unknown };
  const useRareTicket = body?.useRareTicket === true;
  const learner = await resolveLearner({ create: true });
  // loop132: べつの タブで きょうだいが えらばれた → その 子の コイン・レア券を つかわない（レッスン・テストと おなじ）
  const other = learnerMismatch(typeof body?.learnerRef === "string" ? body.learnerRef.slice(0, 40) : undefined, learner);
  if (other) return other;
  const userId = learner.userId;

  const result: GachaResponse = await prisma.$transaction(async (tx) => {
    const fail = async (reasonJa: string): Promise<GachaResponse> => {
      const u = await tx.user.findUnique({ where: { id: userId }, select: { coins: true } });
      const t = await tx.gachaTicket.count({ where: { userId, kind: "RARE", usedAt: null } });
      return { ok: false, monster: null, isNew: false, coins: u?.coins ?? 0, rareTickets: t, reasonJa };
    };
    let kind: "NORMAL" | "RARE" = "NORMAL";
    if (useRareTicket) {
      const ticket = await tx.gachaTicket.findFirst({ where: { userId, kind: "RARE", usedAt: null } });
      if (!ticket) return fail("レアしょうかんけんが ないよ。ボスを たおすと もらえるよ！");
      // 2つの 端末から 同時に おしても、券も コインも 1回ぶんしか つかえない（まだ つかって いない ときだけ）
      const used = await tx.gachaTicket.updateMany({ where: { id: ticket.id, usedAt: null }, data: { usedAt: new Date() } });
      if (used.count === 0) return fail("もう いっかい おしてね。");
      kind = "RARE";
    } else {
      const u = await tx.user.findUnique({ where: { id: userId } });
      if (!u) return fail("もう いっかい おしてね。");
      const paid = await tx.user.updateMany({ where: { id: userId, coins: { gte: GACHA_RULES.normalCost } }, data: { coins: { decrement: GACHA_RULES.normalCost } } });
      if (paid.count === 0) return fail("コインが たりないよ。レッスンや ふくしゅうクエストで あつめよう！");
      await tx.coinLedger.create({ data: { userId, amount: -GACHA_RULES.normalCost, reason: "GACHA_SPEND", refType: "gacha", idempotencyKey: `gacha:${userId}:${Date.now()}:${Math.random().toString(36).slice(2, 8)}` } });
    }
    const m = rollMonster(MONSTERS, kind, Math.random);
    // 図鑑のマスタがまだDBにない環境（seed前）でも動くよう、先に登録しておく
    await tx.monster.upsert({
      where: { id: m.id },
      create: { id: m.id, nameEn: m.nameEn, nameJa: m.nameJa, rarity: m.rarity, theme: m.theme, imageKey: m.imageKey },
      update: {},
    });
    const before = await tx.userMonster.findUnique({ where: { userId_monsterId: { userId, monsterId: m.id } } });
    await tx.userMonster.upsert({ where: { userId_monsterId: { userId, monsterId: m.id } }, create: { userId, monsterId: m.id }, update: { count: { increment: 1 } } });
    const u = await tx.user.findUnique({ where: { id: userId }, select: { coins: true } });
    const t = await tx.gachaTicket.count({ where: { userId, kind: "RARE", usedAt: null } });
    return {
      ok: true,
      monster: { id: m.id, nameEn: m.nameEn, nameJa: m.nameJa, rarity: m.rarity, theme: m.theme, imageKey: m.imageKey },
      isNew: !before,
      coins: u?.coins ?? 0,
      rareTickets: t,
      reasonJa: "",
    };
  });
  return jsonOk(result, result.ok ? 200 : 400);
}, async (req) => {
  // DBにつながらないときは「おためし召喚」（記録はされない）
  const body = (await readJsonBody(req)) as { useRareTicket?: unknown };
  return offlineGacha(body?.useRareTicket === true);
});
