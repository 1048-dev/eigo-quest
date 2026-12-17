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

/**
 * 改善ループ 50: こたえた あとに「もういちど」きかせる 英語。correct = 正解の 文字（選択肢の 文・書く ことば）。
 * 「〜は えいごで どれ？」の 問題は 声が こたえに なる ので さきに ならさない（audioText が ない）→ こたえた あとは 正解の 文を きかせる。
 * まえは 解説が「もういちど きいて、まねして いってみよう！」と いうのに 🔊 が なく、声も なかった（3〜6年の まとめ・ボス）
 */
export function speechAfterAnswer(q: Pick<PublicQuestion, "type" | "audioText">, correct: string | undefined): string | undefined {
  if (q.type === "spell") return correct;
  return q.audioText ?? (q.type === "expression_choose" ? correct : undefined);
}

export const audioKeyOf = (itemId: string) => `a${hashSeed(itemId).toString(36)}`;

export const toPublic = ({ answer: _a, explanationJa: _e, itemId, ...q }: Question): PublicQuestion => ({
  ...q,
  // スペル問題は「日本語→英語で書く」学校テスト形式。読み上げ文字列＝正解なので ことば 1つは 渡さない。
  // 改善ループ 9: 文（スペース あり）は 日本語だけだと 正しい 英語が いくつも あるので「きいて 書く」（ループ 8 の questions.ts と セット）
  audioText: q.type === "spell" && !(q.audioText ?? "").includes(" ") ? undefined : q.audioText,
  audioKey: audioKeyOf(itemId),
});
