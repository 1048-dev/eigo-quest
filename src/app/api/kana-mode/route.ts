import { loadParent, resolveLearner } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { jsonOk, withOffline } from "@/lib/api/server";
import { isKanaFor } from "@/lib/kana";
import { KANJI_SCHOOL_GRADE_MAX, currentSchoolGrade } from "@/lib/domain/schoolGrade";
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
 * GET /api/kana-mode — run20 D: いま あそんでいる 子どもの いまの レッスンと「かなモード」。
 *  改善ループ 126: かなは 子どもの いまの 学年で きめる（小1・小2 = かな・小3〜6 = 漢字）。学年が ない ときだけ レッスン（L400 まで かな）
 *  - えらんだ 子ども → その 子・おためし → おためし学習者（ここでは つくらない。いなければ L1）
 *  - ログイン中で まだ だれも えらんで いない（だれが あそぶ？）→ 子どもの うち ひとりでも かなの 子が いれば かな（レッスンは いちばん 小さい 番号）
 *  - DB に つながらない → L1（かな。ブラウザの きろくで 画面が きめなおす）
 */
export const GET = withOffline("kana-mode", async (req: Request) => {
  // 改善ループ 46: DB が いっしゅん とまった →「わからない」（まえは L1 と こたえ、5・6年の 画面が ぜんぶ かなに なった）
  const learner = await resolveLearner({ create: false, orThrow: true });
  // 改善ループ 129: 「だれが あそぶ？」（?scope=family）は いま えらばれて いる 子では なく 家族 ぜんたいで きめる。
  // まえは 5年の 子が「かわる」を おすと、つぎに えらぶ 1年の きょうだいにも 5年の 子の 漢字の 画面（1・2年の きまりを やぶる）
  const family = new URL(req.url).searchParams.get("scope") === "family";
  let currentLesson = 1;
  let kana = true;
  let schoolGrade: number | null = null;
  if (learner.kind === "child" && !family) {
    currentLesson = (await currentLessonOf([learner.userId])).get(learner.userId) ?? 1;
    const me = await prisma.user.findUnique({ where: { id: learner.userId }, select: { schoolGrade: true, createdAt: true } });
    schoolGrade = me ? currentSchoolGrade(me.schoolGrade, me.createdAt, undefined, KANJI_SCHOOL_GRADE_MAX) : null;
    kana = isKanaFor(schoolGrade, currentLesson);
  } else {
    const ctx = await loadParent();
    if (ctx) {
      const kids = await prisma.user.findMany({ where: { parentId: ctx.parent.id }, select: { id: true, schoolGrade: true, createdAt: true } });
      if (kids.length) {
        const lessons = await currentLessonOf(kids.map((k) => k.id));
        currentLesson = Math.min(...lessons.values());
        const grades = kids.map((k) => currentSchoolGrade(k.schoolGrade, k.createdAt, undefined, KANJI_SCHOOL_GRADE_MAX));
        kana = kids.some((k, i) => isKanaFor(grades[i], lessons.get(k.id) ?? 1));
        // 改善ループ 128: みんな 3〜6年 なら、いちばん 下の 子の 学年の 漢字だけ（まえは 学年 なし = 漢字の 文 そのまま。
        // 「だれが あそぶ？」で 3年の 子にも「暗証番号が必要」）。学年の わからない 子が いれば いままでどおり
        // loop136: 学年の わからない 子が いても、わかる 子の いちばん 下の 学年で きめる（まえは 漢字の 文 そのまま → 3年の 子に「暗証番号」）
        const known = grades.filter((g): g is number => typeof g === "number");
        if (!kana && known.length) schoolGrade = Math.min(...known);
      } else kana = isKanaFor(null, currentLesson);
    } else if (learner.kind === "trial") {
      currentLesson = (await currentLessonOf([learner.userId])).get(learner.userId) ?? 1;
      kana = isKanaFor(null, currentLesson);
    }
  }
  return jsonOk({ currentLesson, kana, schoolGrade } satisfies KanaModeResponse);
}, () => ({ currentLesson: 1, kana: true, schoolGrade: null }));
