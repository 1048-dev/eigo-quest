/**
 * ワールド名（40ワールド）の ただ1つの もと。
 * マップ・レッスン画面・きょうのまとめ・docs/curriculum-plan.md・docs/curriculum-6year.md・README は この名前に そろえる。
 * 会話シーン（content/curriculum/worlds/world-NN.json）の 地名も この名前を つかっている。
 * worksheets/generate_worksheets.py は 下の WORLD_NAMES の ブロックを 読む（`N: "名前",` の形を 変えないこと）。
 *
 * run7: 6年カリキュラム（docs/curriculum-6year.md §4）。ワールド1〜12 = ステージ1、13〜40 = ステージ2〜5。
 * レッスンの データ（ワールドの JSON）が まだ無い ワールドも、名前・ステージ・レベルは ここで決まっている。
 */
// run19 P5: ワールド1〜14（L1〜420。小1・小2 が あそぶ）は 漢字を つかわない（データの 地名も scripts/lib/kidsKana.ts で おなじ 読みに した）
export const WORLD_NAMES: Readonly<Record<number, string>> = {
  1: "はじまりのもり",
  2: "ことばのまち",
  3: "せかいのみなと",
  4: "なぞなぞやま",
  5: "じかんのとう",
  6: "まなびのしろ",
  7: "ひかりのしま",
  8: "たびだちのみち",
  9: "そらのたいりく",
  10: "いのちのうみ",
  11: "ゆめのみやこ",
  12: "えいごのおうこく",
  13: "あさひのみなとまち",
  14: "にぎわいのいちば",
  15: "かぜの草原",
  16: "きおくの遺跡",
  17: "ほしふる天文台",
  18: "こだまの谷",
  19: "からくり工房",
  20: "まつりの島",
  21: "ことづての塔",
  22: "こはくの図書館",
  23: "みどりの研究所",
  24: "くもの上の鉄道",
  25: "なぞときの洞くつ",
  26: "ひびきの劇場",
  27: "いずみの里",
  28: "にじの架け橋",
  29: "かんがえる灯台",
  30: "みらい都市",
  31: "ときの回廊",
  32: "たいようの砂漠",
  33: "ほのおの火山島",
  34: "つばさの空港",
  35: "ちえの議事堂",
  36: "しんかいの都",
  37: "おとぎの迷宮",
  38: "こころの高原",
  39: "せかいの円卓",
  40: "はじまりの星",
};

/** ワールドの英語名（docs/curriculum-6year.md §4。1〜12 は マップの プレート用に つけた名前） */
export const WORLD_NAMES_EN: Readonly<Record<number, string>> = {
  1: "Forest of Beginnings", 2: "Town of Words", 3: "Harbor of the World", 4: "Riddle Mountain",
  5: "Tower of Time", 6: "Castle of Learning", 7: "Island of Light", 8: "Road of Departure",
  9: "Sky Continent", 10: "Sea of Life", 11: "City of Dreams", 12: "Kingdom of English",
  13: "Sunrise Harbor", 14: "Bustling Market", 15: "Windy Plains", 16: "Ruins of Memory",
  17: "Starfall Observatory", 18: "Echo Valley", 19: "Gadget Workshop", 20: "Festival Island",
  21: "Tower of Messages", 22: "Amber Library", 23: "Green Laboratory", 24: "Cloudtop Railway",
  25: "Cave of Riddles", 26: "Theater of Echoes", 27: "Village of Springs", 28: "Rainbow Bridge",
  29: "Lighthouse of Ideas", 30: "City of Tomorrow", 31: "Corridor of Time", 32: "Desert of the Sun",
  33: "Island of Fire", 34: "Airport of Wings", 35: "Hall of Wisdom", 36: "Deep Sea City",
  37: "Labyrinth of Tales", 38: "Highlands of the Heart", 39: "World Round Table", 40: "Star of Beginnings",
};

/** 計画上の ワールド数（6年 = 40ワールド × 30レッスン = 1,200）。実際に あそべる数は カリキュラムの 索引（TOTAL_LESSONS）で決まる */
export const WORLD_COUNT = 40;

/**
 * run20 D: ワールド名の かな（小1・小2 の 画面用）。ワールド1〜14 は もともと かな だけなので WORLD_NAMES の まま。
 * マップには まだ いけない ワールドの 名前も 出るので 40 ワールド ぶん。
 */
export const WORLD_NAMES_KANA: Readonly<Record<number, string>> = {
  15: "かぜの そうげん", 16: "きおくの いせき", 17: "ほしふる てんもんだい", 18: "こだまの たに", 19: "からくり こうぼう",
  20: "まつりの しま", 21: "ことづての とう", 22: "こはくの としょかん", 23: "みどりの けんきゅうじょ", 24: "くもの うえの てつどう",
  25: "なぞときの どうくつ", 26: "ひびきの げきじょう", 27: "いずみの さと", 28: "にじの かけはし", 29: "かんがえる とうだい",
  30: "みらい とし", 31: "ときの かいろう", 32: "たいようの さばく", 33: "ほのおの かざんとう", 34: "つばさの くうこう",
  35: "ちえの ぎじどう", 36: "しんかいの みやこ", 37: "おとぎの めいきゅう", 38: "こころの こうげん", 39: "せかいの えんたく", 40: "はじまりの ほし",
};

/** ワールド番号 → 名前（知らない番号は「ワールド n」）。kana = true なら かな だけの 名前 */
export function worldName(world: number, kana = false): string {
  if (kana) return WORLD_NAMES_KANA[world] ?? WORLD_NAMES[world] ?? `ワールド${world}`;
  return WORLD_NAMES[world] ?? `ワールド${world}`;
}

/** 改善ループ 127: 子どもの 画面の ワールド名（useK() で えらぶ。3〜6年は 学校で ならった 漢字だけ。まえは かなか 漢字かの 2つ だけで、3年にも「遺跡」「神殿」など） */
export function worldNameFor(world: number, k: (kanji: string, kana: string) => string): string {
  return k(worldName(world), worldName(world, true));
}

export function worldNameEn(world: number): string {
  return WORLD_NAMES_EN[world] ?? `World ${world}`;
}
