/**
 * 改善ループ 46: 子どもが 書いた こたえの 長さ。
 * まえは 1つでも 200もじを こえると（キーを おしっぱなし など）サーバーが レッスン・テストの きろくを ぜんぶ ことわり、
 * なんど おくっても クリアに ならなかった → 入力らんは 200もじまで。こえて とどいても 切って うけとる。
 */
export const ANSWER_MAX = 200;

/** ANSWER_MAX もじに 切る。絵文字を はんぶんに しない・DB に 入らない もじ（半端な サロゲート・NUL）は のぞく */
export const clipAnswer = (s: string): string =>
  [...s.slice(0, ANSWER_MAX * 2)].slice(0, ANSWER_MAX).join("").replace(/\p{Cs}|\u0000/gu, "");
