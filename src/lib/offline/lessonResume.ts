/**
 * 改善ループ 3: レッスンの「つづきから」。
 * レッスンは 25〜30分。とちゅうで 画面が 読みなおされる（スマホが ねる・電話が くる・まちがえて マップに もどる）と、
 * まえは せんせいの 授業から ぜんぶ やりなおしだった。→ ステップが すすむ たびに この 端末に お子さまごとに 1つだけ おぼえて おく（resumeStore.ts）。
 *
 *  - おぼえるのは さいごに やって いた 1レッスンだけ・2日まで。クリアしたら けす
 *  - ref: その子の しるし（サーバーが つくる ハッシュ。User.id では ない）。きょうだいの つづきは 出さない
 *  - ステップの ならび（kinds）が かわって いたら（教材の 更新）つかわない
 *  - localStorage が つかえない・こわれた 値 → なにも ない と して あつかう（例外を 投げない）
 *  - 改善ループ 39: さいしょの ステップ（先生の じゅぎょう・やく 30 パート・5〜10分）の とちゅうも パートの 番号（seg）で おぼえる。
 *    まえは ステップが おわるまで なにも のこらず、28 パートめで 画面が 読みなおされると 1 パートめから だった
 */
import type { AnswerLog } from "@/lib/services/progressService";
import { dropResume, readResume, writeResume } from "./resumeStore";

export const LESSON_RESUME_KEY = "eq-lesson-resume-v1";
// loop141: 2日 → 6日（4日の 家族旅行の あとでも とちゅうから。サーバーの sinceStartMs の 上限 7日 より みじかく）
export const LESSON_RESUME_MS = 6 * 24 * 60 * 60 * 1000;

export interface LessonResume {
  ref: string;
  lessonNo: number;
  kinds: string;
  step: number;
  /** step 0（先生の じゅぎょう）の とちゅう: パートの 番号。このとき logs は そこまでの「いってみよう」の 結果 */
  seg?: number;
  logs: AnswerLog[];
  quizScore: number;
  speedBest: number;
  at: number;
}

/** 先生の じゅぎょうは この パートまで きたら おぼえる（ひらいて すぐ もどった だけで、べつの レッスンの つづきを けさない） */
export const TEACHER_RESUME_FROM = 3;

const rate = (x: unknown): x is number => typeof x === "number" && x >= 0 && x <= 1;

/** つかえる「つづき」だけを かえす（ほかの 子・ほかの レッスン・古い・こわれた → null） */
export function parseLessonResume(raw: string | null, want: { ref: string; lessonNo: number; kinds: string[] }, now = Date.now()): LessonResume | null {
  if (!raw) return null;
  try {
    const v = JSON.parse(raw) as LessonResume;
    if (!v || v.ref !== want.ref || v.lessonNo !== want.lessonNo || v.kinds !== want.kinds.join()) return null;
    if (!Number.isInteger(v.step) || v.step < 0 || v.step >= want.kinds.length) return null;
    if (v.step === 0 && (want.kinds[0] !== "teacher_video" || !Number.isInteger(v.seg) || v.seg! < TEACHER_RESUME_FROM)) return null;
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

/**
 * loop140: さいごの きろく（/complete）を おくる まえに この 端末に のこす。おくれなかった あと iPhone が ねて タブが すてられても、
 * ひらきなおすと「もういちど おくる」の 画面から（まえは メモリだけ → かいわを もう 1回・サーバーに 入って いたら「おさらい」で コインなし）。
 * サーバーは 6時間 いないの retry を おなじ クリアと して あつかう ので 6時間まで。とどいたら けす
 * loop148: 6時間 → 24時間（サーバーは 26時間）。12/31 23:50 に おくれず 1/1 朝 ひらくと きえて いて、やりなおした レッスンが 1/1 に なり れんぞくが きれた
 */
export const LESSON_UNSENT_KEY = "eq-lesson-unsent-v1";
export const LESSON_UNSENT_MS = 24 * 60 * 60 * 1000;

export interface LessonUnsent {
  ref: string;
  lessonNo: number;
  logs: AnswerLog[];
  speedBest: number;
  quizScore: number;
  conversationFinished: boolean;
  /** レッスンを はじめた 時刻（sinceStartMs を ひらきなおしの 時刻に しない） */
  startedAt: number;
  /** loop148: さいしょに おくろうと した 時刻（retry の sinceFinishMs。サーバーが おわった 日で かぞえる）。古い きろくには ない */
  finishedAt?: number;
  at: number;
}

export function parseLessonUnsent(raw: string | null, want: { ref: string; lessonNo: number }, now = Date.now()): LessonUnsent | null {
  if (!raw) return null;
  try {
    const v = JSON.parse(raw) as LessonUnsent;
    if (!v || v.ref !== want.ref || v.lessonNo !== want.lessonNo) return null;
    if (typeof v.at !== "number" || now - v.at > LESSON_UNSENT_MS || v.at > now + 60_000) return null;
    if (!Array.isArray(v.logs) || !rate(v.quizScore) || !rate(v.speedBest) || typeof v.conversationFinished !== "boolean" || typeof v.startedAt !== "number") return null;
    return v;
  } catch {
    return null;
  }
}

export function loadLessonUnsent(want: { ref: string; lessonNo: number }): LessonUnsent | null {
  return parseLessonUnsent(readResume(LESSON_UNSENT_KEY, want.ref), want);
}

export function saveLessonUnsent(v: Omit<LessonUnsent, "at">): void {
  writeResume(LESSON_UNSENT_KEY, v.ref, v, LESSON_UNSENT_MS);
}

export function clearLessonUnsent(ref: string): void {
  dropResume(LESSON_UNSENT_KEY, ref);
}
