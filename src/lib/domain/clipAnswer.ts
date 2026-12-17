/**
 * 改善ループ 46: 子どもが 書いた こたえの 長さ。
 * まえは 1つでも 200もじを こえると（キーを おしっぱなし など）サーバーが レッスン・テストの きろくを ぜんぶ ことわり、
 * なんど おくっても クリアに ならなかった → 入力らんは 200もじまで。こえて とどいても 切って うけとる。
 */
export const ANSWER_MAX = 200;

/** max もじに 切る。絵文字を はんぶんに しない・DB に 入らない もじ（半端な サロゲート・NUL）は のぞく */
export const clipText = (s: string, max: number): string =>
  [...s.slice(0, max * 2)].slice(0, max).join("").replace(/\p{Cs}|\u0000/gu, "");

export const clipAnswer = (s: string): string => clipText(s, ANSWER_MAX);

/** 改善ループ 49: UTF-16 で max まで（schema の max と おなじ 数え方）。さいごの 絵文字が はんぶんに なったら その もじは のぞく */
export const clipUnits = (s: string, max: number): string => s.slice(0, max).replace(/\p{Cs}|\u0000/gu, "");
