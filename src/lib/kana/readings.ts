/**
 * loop146（loop145 で きめた こと）: 小3〜6 の 子に まだ ならって いない 学年の 漢字を「ことばごと」に かなに する。
 *   レッスンの 日本語は ことばごとに スペースが ある ので、かな・漢字の つづき（ことば）ごとに 見て、
 *   ならって いない 漢字の ある ことばだけ 表（readings.json: ことば → よみ）の よみに する。
 *   例: 小3（1学期・2年まで）「図書館で 本を 読む」→「としょかんで 本を 読む」（館 は 3年）。
 *   表に ない ことばは そのまま（いままでどおり）。声（say・en・audioText）には つかわない（画面の 文だけ）。
 *
 * 表は 2年までの 漢字の 子に 読めない ことば だけ（L1〜1200 の レッスンの 日本語・1,137 語・約 40 KB）。
 * 1・2年（かなモード）と 学年が わからない 子は つかわない ので、表は 小3〜6 の とき だけ よみこむ（loadReadings）。
 */
import { kanjiAllLearned } from "./gradeKanji";

export type Readings = Readonly<Record<string, string>>;

/** ことば = かな・カタカナ・漢字の つづき（漢字が ある もの だけ 見る） */
const WORD_RE = /[ぁ-ゖァ-ヺー一-鿿々〆]+/g;
const HAS_KANJI = /[一-鿿]/;

/** 文の なかの ならって いない 漢字の ある ことばを 表の よみに（表に ない ことばは そのまま） */
export function jaForGrade(text: string, maxGrade: number, table: Readings): string {
  if (!text || !HAS_KANJI.test(text) || kanjiAllLearned(text, maxGrade)) return text;
  return text.replace(WORD_RE, (w) => {
    if (!HAS_KANJI.test(w) || kanjiAllLearned(w, maxGrade)) return w;
    return Object.prototype.hasOwnProperty.call(table, w) ? table[w] : w;
  });
}

let cache: Readings | null = null;
let pending: Promise<Readings> | null = null;

/** 表を よみこむ（いちど だけ。つかえない ときは 空の 表 = いままでどおり） */
export function loadReadings(): Promise<Readings> {
  if (cache) return Promise.resolve(cache);
  pending ??= import("./readings.json")
    .then((m) => (cache = ((m as { default?: Readings }).default ?? (m as unknown as Readings))))
    .catch(() => {
      pending = null;
      return {} as Readings;
    });
  return pending;
}

/** すでに よみこんで あれば その 表（描画の なかで まつ ことなく つかう） */
export const readingsIfLoaded = (): Readings | null => cache;
