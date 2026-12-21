/**
 * 改善ループ 125: スピードリスニングの はやさの 名前。
 * かなの 子（1〜4年・L400 まで）に「0.8ばいそく」「1.2ばいそく」は わからない → ゆっくり／ふつう／はやい。
 * 漢字の 子（5・6年の L401〜）は いままで どおり 数で。
 */
export function speedLabel(rate: number, kana: boolean): string {
  if (!kana) return `${rate}ばいそく`;
  if (rate < 0.95) return "ゆっくり";
  if (rate > 1.05) return "はやい";
  return "ふつうの はやさ";
}
