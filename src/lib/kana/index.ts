/**
 * run20 D: 小1・小2（いまの レッスンが L1〜400）の 子どもの 画面には 漢字を 出さない（「かなモード」）。
 * ここは サーバー・ブラウザ どちらでも つかえる 小さな きまりだけ。画面の きりかえは ./KanaMode.tsx。
 */

/** かなモードに なる さいごの レッスン（L1〜200 = 小1、L201〜400 = 小2） */
export const KANA_MAX_LESSON = 400;

/** 漢字（CJK 統合漢字・拡張A・互換漢字・々〆） */
export const KANJI_RE = /[㐀-鿿豈-﫿々〆]/;
export const KANJI_RE_G = /[㐀-鿿豈-﫿々〆]/g;

export const hasKanji = (s: string): boolean => KANJI_RE.test(s);

/** いまの レッスン（つぎに やる レッスン）が L400 まで なら かなモード */
export function isKanaLesson(currentLesson: number): boolean {
  return !Number.isFinite(currentLesson) || currentLesson <= KANA_MAX_LESSON;
}

/** かなモードに なる さいごの 学年（小1・小2。0 = 未就学も かな） */
export const KANA_MAX_GRADE = 2;

/**
 * 改善ループ 126（オーナーの きめた こと 12/22）: かなモードは 子どもの いまの 学年で きめる（レッスンの 番号では ない）。
 *  - 学年が わかる（0〜6）: 小1・小2（と 未就学）は どの レッスンでも かな、小3〜6 は L1 でも 漢字の 文
 *  - 学年が わからない（おためし・学年未設定）: いままでどおり レッスンの 番号（L400 まで かな）
 */
export function isKanaFor(schoolGrade: number | null | undefined, currentLesson: number): boolean {
  if (typeof schoolGrade === "number" && Number.isFinite(schoolGrade)) return schoolGrade <= KANA_MAX_GRADE;
  return isKanaLesson(currentLesson);
}

/** クリアした レッスン番号から いまの レッスン（いちばん 大きい 番号 + 1。なにも なければ 1） */
export function currentLessonFrom(completed: Iterable<number>): number {
  let max = 0;
  for (const n of completed) if (Number.isInteger(n) && n > max) max = n;
  return max + 1;
}

/** 先生の 名前（「エマ先生」）の かな（小1・小2 の 画面・L400 までの レッスン） */
export const teacherNameKana = (nameJa: string): string => nameJa.replace(/先生/g, "せんせい");

/** かなモードなら かなの 文、そうで なければ 漢字の 文 */
export const pickKana = (kana: boolean, kanji: string, kanaText: string): string => (kana ? kanaText : kanji);
