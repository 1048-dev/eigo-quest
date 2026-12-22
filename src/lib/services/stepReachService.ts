/**
 * レッスンの ステップの 到達（run16 B）。運営の /admin の「どこで 止まったか」だけに 使う。
 *  - 1人・1レッスン・1ステップに 1行（はじめて 来た ときだけ。2回目からは なにも しない）
 *  - 答え・音声・名前は 持たない（ステップの 番号と 種類だけ）
 */
import { prisma } from "@/lib/db";

export const STEP_KINDS = [
  "teacher_video", "flashcards", "tpr", "phonics", "school_expressions", "passage", "pronunciation", "quiz", "speed_listening", "conversation",
] as const;
export type StepKind = (typeof STEP_KINDS)[number];
export const MAX_STEP_INDEX = 20;

/** レッスンを はじめた と みなす 時間（1レッスン 25〜30分・とちゅうで 休む ことも ある） */
export const STARTED_WINDOW_MS = 24 * 3600_000;

/**
 * 改善ループ 27: この レッスンを さいきん はじめて いるか。レッスンを ひらく ときに 回数は たしかめて あるので、
 * あそんで いる とちゅうで おうちの方が 回数を へらしても、さいごまで やった ぶんは きろくする
 */
export async function startedRecently(userId: string, lessonNo: number, now = new Date()): Promise<boolean> {
  const n = await prisma.lessonStepReach.count({ where: { userId, lessonNo, reachedAt: { gte: new Date(now.getTime() - STARTED_WINDOW_MS) } } }).catch(() => 0);
  return n > 0;
}

/**
 * loop151: 2回目からは reachedAt を いまに する（1ステップ 1行は そのまま）。まえは はじめて 来た 時刻 だけ で、
 * まえに とちゅうで やめた（クイズが 7わりに とどかなかった）レッスンを 12/31 に やりなおして おくれず、1/1 に おくりなおすと
 * この 回の ひらいた きろくが なく（trustedFinishMs）1/1 で かぞえ、12/31 が きえて れんぞくが 1 に もどった
 */
export async function recordStepReach(userId: string, lessonNo: number, step: number, kind: StepKind): Promise<void> {
  const u = await prisma.lessonStepReach.updateMany({ where: { userId, lessonNo, step }, data: { reachedAt: new Date(), kind } });
  if (u.count > 0) return;
  await prisma.lessonStepReach.createMany({ data: [{ userId, lessonNo, step, kind }], skipDuplicates: true });
}
