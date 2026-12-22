/**
 * オフラインの レッスン（DB に つながらない・サーバーに 届かない とき）。
 * run20: レッスン画面の JS を 小さく する ため、lib/offline/index.ts（おしらせ・モンスター・ガチャ・アリーナ など）から 分けた。
 * index.ts からも おなじ ものを 出して いる（API ルートは いままでどおり "@/lib/offline" から）。
 */
import { TOTAL_LESSONS, ensureLessonsLoaded, getLesson, itemsOfLesson, TEACHER } from "@/lib/curriculum";
import { MIX_BACK, buildLessonFlow } from "@/lib/curriculum/questions";
import { ensurePhonicsLoaded } from "@/lib/curriculum/phonicsWorlds";
import type { LessonResponse } from "@/lib/api/contracts";

const OFF = { success: true, offline: true } as const;

/**
 * ブラウザ用: そのレッスン（と スピードリスニングで使う 直前の4レッスン・クイズに まぜる まえの 10 レッスン）の ワールドを 読みこんでから 組み立てる。
 * run7: カリキュラム全体は ブラウザに のせず、ワールドごとの JSON を あとから 読む
 */
export async function loadOfflineLesson(lessonNo: number, opts: { kana?: boolean } = {}): Promise<LessonResponse> {
  // run8: ワールド13〜40 の フォニックス問題も その回の ワールドまで あとから 読む（最初の 読みこみに 入れない）
  if (Number.isInteger(lessonNo) && lessonNo >= 1 && lessonNo <= TOTAL_LESSONS) {
    await Promise.all([ensureLessonsLoaded(Math.max(1, lessonNo - MIX_BACK), lessonNo), ensurePhonicsLoaded(lessonNo)]);
  }
  return offlineLesson(lessonNo, opts);
}

/** レッスン: カリキュラムだけで組み立てられるので、DBなしでも全部遊べる（サーバー、または loadOfflineLesson の あと） */
// loop148: opts.kana = かなモードの 子（1・2年）。まえは 電波なしの レッスンだけ kana なしで つくり、L401〜 の 1・2年に 漢字の 問題の 形が 出た
export function offlineLesson(lessonNo: number, opts: { kana?: boolean } = {}): LessonResponse {
  const lesson = getLesson(lessonNo);
  if (!lesson) return { ...OFF, lesson: null, teacher: TEACHER, items: [], steps: [] };
  return { ...OFF, lesson, teacher: TEACHER, items: itemsOfLesson(lesson), steps: buildLessonFlow(lesson, lesson.lessonNo, opts) };
}

export { offlineLessonComplete } from "./lessonComplete";
