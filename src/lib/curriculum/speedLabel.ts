/**
 * 改善ループ 125: スピードリスニングの はやさの 名前。
 * かなの 子（1・2年）に「0.8ばいそく」「1.2ばいそく」は わからない → ゆっくり／ふつう／はやい。
 * 改善ループ 127: かなモードが 学年で きまる ように なって（ループ 126）、3・4年の 子は 漢字の 子に なり「1.2ばいそく」に もどって いた
 * → 学年が わかる ときは 4年まで ことばで。5・6年と 学年が わからない 漢字の 子（おためしの L401〜）は いままで どおり 数で。
 */
export const SPEED_WORDS_MAX_GRADE = 4;

export function speedLabel(rate: number, kana: boolean, schoolGrade?: number | null): string {
  const words = kana || (typeof schoolGrade === "number" && schoolGrade <= SPEED_WORDS_MAX_GRADE);
  if (!words) return `${rate}ばいそく`;
  if (rate < 0.95) return "ゆっくり";
  if (rate > 1.05) return "はやい";
  return "ふつうの はやさ";
}
