/**
 * run18: ワールドごとに マップに おく 小物の 絵（public/art/props/）。
 * 町・海・空の ワールドに ジャングルの 木が 出ない ように、その 場所に 合う 木（や 柱・街灯・サンゴ）を えらぶ。
 * trees: 奥と 手前に こうごに つかう 2 しゅるい。ground: 手前の ふちの 草（なし＝海・砂漠・空など）。
 */
export type TreeKey =
  | "tree-jungle" | "tree-oak" | "tree-pine" | "tree-palm" | "tree-sakura" | "tree-cactus"
  | "tree-coral" | "tree-mushroom" | "tree-skyrock" | "tree-lantern" | "tree-column";

export type WorldProps = { trees: readonly [TreeKey, TreeKey]; ground?: "fern-a" | "fern-b" };

const F = "fern-a" as const;
const B = "fern-b" as const;

export const WORLD_PROPS: Readonly<Record<number, WorldProps>> = {
  1: { trees: ["tree-jungle", "tree-oak"], ground: F }, // はじまりのもり
  2: { trees: ["tree-lantern", "tree-oak"], ground: B }, // ことばのまち
  3: { trees: ["tree-palm", "tree-lantern"] }, // せかいのみなと
  4: { trees: ["tree-pine", "tree-oak"], ground: F }, // なぞなぞやま
  5: { trees: ["tree-column", "tree-lantern"] }, // じかんのとう
  6: { trees: ["tree-oak", "tree-column"], ground: B }, // まなびのしろ
  7: { trees: ["tree-palm", "tree-jungle"], ground: B }, // ひかりのしま
  8: { trees: ["tree-oak", "tree-pine"], ground: F }, // たびだちのみち
  9: { trees: ["tree-skyrock", "tree-skyrock"] }, // そらのたいりく
  10: { trees: ["tree-coral", "tree-coral"] }, // いのちのうみ
  11: { trees: ["tree-sakura", "tree-lantern"], ground: B }, // ゆめのみやこ
  12: { trees: ["tree-oak", "tree-column"], ground: B }, // えいごのおうこく
  13: { trees: ["tree-palm", "tree-lantern"] }, // あさひのみなとまち
  14: { trees: ["tree-lantern", "tree-oak"], ground: B }, // にぎわいのいちば
  15: { trees: ["tree-oak", "tree-oak"], ground: B }, // かぜの草原
  16: { trees: ["tree-column", "tree-jungle"], ground: F }, // きおくの遺跡
  17: { trees: ["tree-pine", "tree-column"] }, // ほしふる天文台
  18: { trees: ["tree-pine", "tree-oak"], ground: F }, // こだまの谷
  19: { trees: ["tree-lantern", "tree-oak"] }, // からくり工房
  20: { trees: ["tree-palm", "tree-sakura"], ground: B }, // まつりの島
  21: { trees: ["tree-column", "tree-lantern"] }, // ことづての塔
  22: { trees: ["tree-lantern", "tree-column"] }, // こはくの図書館
  23: { trees: ["tree-oak", "tree-mushroom"], ground: F }, // みどりの研究所
  24: { trees: ["tree-skyrock", "tree-pine"] }, // くもの上の鉄道
  25: { trees: ["tree-mushroom", "tree-mushroom"] }, // なぞときの洞くつ
  26: { trees: ["tree-lantern", "tree-column"] }, // ひびきの劇場
  27: { trees: ["tree-sakura", "tree-oak"], ground: B }, // いずみの里
  28: { trees: ["tree-skyrock", "tree-sakura"] }, // にじの架け橋
  29: { trees: ["tree-palm", "tree-lantern"] }, // かんがえる灯台
  30: { trees: ["tree-lantern", "tree-oak"] }, // みらい都市
  31: { trees: ["tree-column", "tree-column"] }, // ときの回廊
  32: { trees: ["tree-cactus", "tree-palm"] }, // たいようの砂漠
  33: { trees: ["tree-palm", "tree-cactus"] }, // ほのおの火山島
  34: { trees: ["tree-skyrock", "tree-lantern"] }, // つばさの空港
  35: { trees: ["tree-column", "tree-oak"] }, // ちえの議事堂
  36: { trees: ["tree-coral", "tree-coral"] }, // しんかいの都
  37: { trees: ["tree-mushroom", "tree-jungle"], ground: F }, // おとぎの迷宮
  38: { trees: ["tree-pine", "tree-oak"], ground: B }, // こころの高原
  39: { trees: ["tree-column", "tree-oak"], ground: B }, // せかいの円卓
  40: { trees: ["tree-skyrock", "tree-sakura"] }, // はじまりの星
};

/** 知らない 番号は 1〜40 を くりかえす */
export function propsOfWorld(w: number): WorldProps {
  return WORLD_PROPS[w] ?? WORLD_PROPS[((Math.max(1, w) - 1) % 40) + 1];
}
