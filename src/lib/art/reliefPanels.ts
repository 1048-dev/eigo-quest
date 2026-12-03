/**
 * run18: レリーフの かべの 絵（public/art/props/relief-wall-*.webp）の「文字を 彫る 面」の 位置と、
 * そこに 文字を ならべる 計算（絵の モデルには 文字を かかせない → アプリで 重ねる。docs/run18/letters-overlay.md）。
 *
 * 位置は 絵の 幅・高さに 対する 割合（0〜1）。scripts/art-props.py で 絵を つくりなおしたら 目で 見て 直す
 * （docs/run18/sheets/relief-letters.jpg で たしかめる）。
 */

export type ReliefVariant = "relief-wall-a" | "relief-wall-b";

export interface Rect { x: number; y: number; w: number; h: number }

/** へこんだ 平らな 面の 内がわ（わくの 彫りこみは ふくまない） */
export const RELIEF_PANELS: Readonly<Record<ReliefVariant, Rect>> = {
  // 720×581: 石積みの まんなかの 横長の 面（左上に つたが 少し かかる）
  "relief-wall-a": { x: 0.205, y: 0.313, w: 0.597, h: 0.392 },
  // 640×458: 横長の 神殿の かべの かけら・左右に うずまきの かざり
  "relief-wall-b": { x: 0.2, y: 0.465, w: 0.609, h: 0.338 },
};

/** 太い サンセリフの 1 文字の はばの めやす（em）。小文字・大文字・記号の 平均 */
const CHAR_EM = 0.6;
/** 文字の かたまりの あいだの すきま（em） */
const GAP_EM = 0.8;
/** 面の ふちから 文字までの よゆう（面の はばに 対する 割合） */
const PAD = 0.07;

export interface CarvedLayout {
  fontSize: number;
  /** text-anchor="middle" の 中心 x と ベースライン y */
  items: { text: string; x: number; y: number; width: number }[];
}

/**
 * 面（rect・単位は 何でも よい）に 文字の かたまり（例 ["E","F"]・["have"]）を 横に ならべる。
 * 大きさは 面の 高さの 64% を 上限に、ながい ことばでも 面から はみださない ように 小さく する。
 */
export function layoutCarvedGlyphs(glyphs: readonly string[], panel: Rect): CarvedLayout {
  const groups = glyphs.filter((g) => g.length > 0);
  if (!groups.length) return { fontSize: 0, items: [] };
  const innerW = panel.w * (1 - PAD * 2);
  const ems = groups.reduce((n, g) => n + g.length * CHAR_EM, 0) + GAP_EM * (groups.length - 1);
  const fontSize = Math.min(panel.h * 0.64, innerW / ems);
  const widths = groups.map((g) => g.length * CHAR_EM * fontSize);
  const used = widths.reduce((a, b) => a + b, 0);
  // のこりの はばを かたまりの あいだと 両はしに 均等に わける（1 つなら まんなか）
  const gap = (panel.w - used) / (groups.length + 1);
  // 大文字・小文字が まざっても 見た目の まんなかに くる ように、ベースラインは 中心から 0.34em 下
  const y = panel.y + panel.h / 2 + fontSize * 0.34;
  let x = panel.x + gap;
  const items = groups.map((text, i) => {
    const item = { text, x: x + widths[i] / 2, y, width: widths[i] };
    x += widths[i] + gap;
    return item;
  });
  return { fontSize, items };
}
