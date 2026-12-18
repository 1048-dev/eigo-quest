/**
 * 改善ループ 1: 解説の 文で かっこが かさなる（「ache（（ずきずき）いたむ）」）のを なおす。
 * ことばの やく（ja）が「（木の）えだ」の ように かっこで はじまる とき、解説の「ことば（やく）」で（（ に なって いた。
 * 内がわの かっこを はずして「ache（ずきずき いたむ）」に する（純粋な 関数・tests/loop1.test.ts）。
 */
export function tidyNestedParens(text: string): string {
  let t = text;
  // 2回まで（（（ … ）…）…） の ような ことは ないが、念のため
  for (let i = 0; i < 2 && t.includes("（（"); i++) t = t.replace(/（（([^（）]*)）\s*/g, "（$1 ");
  // 改善ループ 71: おわりで かさなる「magnetism（じき（じしゃくの ちから））」→「magnetism（じき・じしゃくの ちから）」。
  // 「autograph（auto ＋ graph（かく））」の ような パーツの いみ（＋ が ある）は そのまま
  t = t.replace(/（([^（）＋+]+)（([^（）]+)））/g, "（$1・$2）");
  // 改善ループ 3: 「すわって。」。→「すわって」。
  return t.replace(/ ）/g, "）").replace(/。」。/g, "」。");
}
