import { prisma } from "@/lib/db";
import { isKanaFor } from "@/lib/kana";
import { currentSchoolGrade } from "@/lib/domain/schoolGrade";

/**
 * loop140: その 子が「かなモード」か（/api/kana-mode の 子の きまりと おなじ: 学年が あれば 学年、なければ いまの レッスン）。
 * サーバーで 問題を つくる とき（レッスンの クイズ・テストの 出題と さいてん）に つかう。
 */
export async function kanaForUser(userId: string, now = new Date()): Promise<boolean> {
  const me = await prisma.user.findUnique({ where: { id: userId }, select: { schoolGrade: true, createdAt: true } });
  const grade = me ? currentSchoolGrade(me.schoolGrade, me.createdAt, now) : null;
  if (typeof grade === "number") return isKanaFor(grade, 1);
  const top = await prisma.lessonProgress.findFirst({ where: { userId, status: "COMPLETED" }, orderBy: { lessonNo: "desc" }, select: { lessonNo: true } });
  return isKanaFor(null, (top?.lessonNo ?? 0) + 1);
}
