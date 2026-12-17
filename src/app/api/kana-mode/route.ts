import { loadParent, resolveLearner } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { jsonOk, withOffline } from "@/lib/api/server";
import { isKanaLesson } from "@/lib/kana";
import type { KanaModeResponse } from "@/lib/api/contracts";

export const dynamic = "force-dynamic";

/** いちばん 大きい クリアずみの レッスン + 1（その 子の いまの レッスン） */
async function currentLessonOf(userIds: string[]): Promise<Map<string, number>> {
  const rows = await prisma.lessonProgress.groupBy({ by: ["userId"], where: { userId: { in: userIds }, status: "COMPLETED" }, _max: { lessonNo: true } });
  const out = new Map(userIds.map((id) => [id, 1]));
  for (const r of rows) out.set(r.userId, (r._max.lessonNo ?? 0) + 1);
  return out;
}

/**
 * GET /api/kana-mode — run20 D: いま あそんでいる 子どもの いまの レッスンと「かなモード」（L400 まで = 小1・小2）。
 *  - えらんだ 子ども → その 子・おためし → おためし学習者（ここでは つくらない。いなければ L1）
 *  - ログイン中で まだ だれも えらんで いない（だれが あそぶ？）→ 子どもの うち いちばん 小さい レッスン（ひとりでも 小1・小2 なら かな）
 *  - DB に つながらない → L1（かな。ブラウザの きろくで 画面が きめなおす）
 */
export const GET = withOffline("kana-mode", async () => {
  // 改善ループ 46: DB が いっしゅん とまった →「わからない」（まえは L1 と こたえ、5・6年の 画面が ぜんぶ かなに なった）
  const learner = await resolveLearner({ create: false, orThrow: true });
  let currentLesson = 1;
  if (learner.kind === "child") {
    currentLesson = (await currentLessonOf([learner.userId])).get(learner.userId) ?? 1;
  } else {
    const ctx = await loadParent();
    if (ctx) {
      const kids = await prisma.user.findMany({ where: { parentId: ctx.parent.id }, select: { id: true } });
      if (kids.length) currentLesson = Math.min(...(await currentLessonOf(kids.map((k) => k.id))).values());
    } else if (learner.kind === "trial") {
      currentLesson = (await currentLessonOf([learner.userId])).get(learner.userId) ?? 1;
    }
  }
  return jsonOk({ currentLesson, kana: isKanaLesson(currentLesson) } satisfies KanaModeResponse);
}, () => ({ currentLesson: 1, kana: true }));
