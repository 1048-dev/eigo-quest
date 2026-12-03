// scripts/art-props.py が 書きだす（手で 直さない）。public/art/props/ に ある 小物の 絵と 大きさ（px）。
// ここに ない 小物は 今までの SVG を つかう。
// 合計 23 ファイル・1040 KB

export const ART_PROPS: Readonly<Record<string, { w: number; h: number }>> = {
  "boss-gate": { w: 546, h: 640 },
  "chest-closed": { w: 512, h: 428 },
  "crystal-amethyst": { w: 400, h: 512 },
  "crystal-emerald": { w: 361, h: 512 },
  "crystal-sapphire": { w: 365, h: 512 },
  "crystal-topaz": { w: 363, h: 512 },
  "fern-a": { w: 512, h: 366 },
  "fern-b": { w: 512, h: 377 },
  "relief-wall-a": { w: 720, h: 581 },
  "relief-wall-b": { w: 640, h: 458 },
  "stage-floor": { w: 960, h: 350 },
  "summon-circle": { w: 960, h: 648 },
  "tree-cactus": { w: 348, h: 512 },
  "tree-column": { w: 275, h: 512 },
  "tree-coral": { w: 419, h: 512 },
  "tree-jungle": { w: 494, h: 512 },
  "tree-lantern": { w: 173, h: 512 },
  "tree-mushroom": { w: 419, h: 512 },
  "tree-oak": { w: 482, h: 512 },
  "tree-palm": { w: 366, h: 512 },
  "tree-pine": { w: 262, h: 512 },
  "tree-sakura": { w: 506, h: 512 },
  "tree-skyrock": { w: 335, h: 512 },
};
