/**
 * run20: 画面（レッスンの ステップ）が つかう 小さな 関数だけ。
 * questions.ts（問題を 作る 大きな コード）を レッスン画面の JS に 入れない ために 分けた。questions.ts からも おなじ ものを 出す。
 */
import type { PublicQuestion, Question } from "./questions";

/** 文字列 → 32bit の ハッシュ（FNV-1a） */
export function hashSeed(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}

export const audioKeyOf = (itemId: string) => `a${hashSeed(itemId).toString(36)}`;

export const toPublic = ({ answer: _a, explanationJa: _e, itemId, ...q }: Question): PublicQuestion => ({
  ...q,
  // スペル問題は「日本語→英語で書く」学校テスト形式。読み上げ文字列＝正解なので ことば 1つは 渡さない。
  // 改善ループ 9: 文（スペース あり）は 日本語だけだと 正しい 英語が いくつも あるので「きいて 書く」（ループ 8 の questions.ts と セット）
  audioText: q.type === "spell" && !(q.audioText ?? "").includes(" ") ? undefined : q.audioText,
  audioKey: audioKeyOf(itemId),
});
