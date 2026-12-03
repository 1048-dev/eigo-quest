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

export async function recordStepReach(userId: string, lessonNo: number, step: number, kind: StepKind): Promise<void> {
  await prisma.lessonStepReach.createMany({ data: [{ userId, lessonNo, step, kind }], skipDuplicates: true });
}
