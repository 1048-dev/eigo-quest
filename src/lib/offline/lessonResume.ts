/**
 * 改善ループ 3: レッスンの「つづきから」。
 * レッスンは 25〜30分。とちゅうで 画面が 読みなおされる（スマホが ねる・電話が くる・まちがえて マップに もどる）と、
 * まえは せんせいの 授業から ぜんぶ やりなおしだった。→ ステップが すすむ たびに この 端末に お子さまごとに 1つだけ おぼえて おく（resumeStore.ts）。
 *
 *  - おぼえるのは さいごに やって いた 1レッスンだけ・2日まで。クリアしたら けす
 *  - ref: その子の しるし（サーバーが つくる ハッシュ。User.id では ない）。きょうだいの つづきは 出さない
 *  - ステップの ならび（kinds）が かわって いたら（教材の 更新）つかわない
 *  - localStorage が つかえない・こわれた 値 → なにも ない と して あつかう（例外を 投げない）
 */
import type { AnswerLog } from "@/lib/services/progressService";
import { dropResume, readResume, writeResume } from "./resumeStore";

export const LESSON_RESUME_KEY = "eq-lesson-resume-v1";
export const LESSON_RESUME_MS = 2 * 24 * 60 * 60 * 1000;

export interface LessonResume {
  ref: string;
  lessonNo: number;
  kinds: string;
  step: number;
  logs: AnswerLog[];
  quizScore: number;
  speedBest: number;
  at: number;
}

const rate = (x: unknown): x is number => typeof x === "number" && x >= 0 && x <= 1;

/** つかえる「つづき」だけを かえす（ほかの 子・ほかの レッスン・古い・こわれた → null） */
export function parseLessonResume(raw: string | null, want: { ref: string; lessonNo: number; kinds: string[] }, now = Date.now()): LessonResume | null {
  if (!raw) return null;
  try {
    const v = JSON.parse(raw) as LessonResume;
    if (!v || v.ref !== want.ref || v.lessonNo !== want.lessonNo || v.kinds !== want.kinds.join()) return null;
    if (!Number.isInteger(v.step) || v.step < 1 || v.step >= want.kinds.length) return null;
    if (typeof v.at !== "number" || now - v.at > LESSON_RESUME_MS || v.at > now + 60_000) return null;
    if (!Array.isArray(v.logs) || !rate(v.quizScore) || !rate(v.speedBest)) return null;
    return v;
  } catch {
    return null;
  }
}

export function loadLessonResume(want: { ref: string; lessonNo: number; kinds: string[] }): LessonResume | null {
  return parseLessonResume(readResume(LESSON_RESUME_KEY, want.ref), want);
}

export function saveLessonResume(v: Omit<LessonResume, "at">): void {
  writeResume(LESSON_RESUME_KEY, v.ref, v, LESSON_RESUME_MS);
}

export function clearLessonResume(ref: string): void {
  dropResume(LESSON_RESUME_KEY, ref);
}
