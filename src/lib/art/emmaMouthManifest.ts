// scripts/emma-mouth-patch.ts が 書く（手で 直さない）。エマ先生の 話す 口の 絵（public/art/characters/mouth/emma-<pose>-<shape>.webp）の 場所。
// 立ち絵 470×800 の なかの px。1 つの ポーズの 口は ぜんぶ おなじ 箱。
export const EMMA_MOUTH_SHAPES = ["small","a","e","o","u","f"] as const;
export type EmmaMouthShape = (typeof EMMA_MOUTH_SHAPES)[number];
export const EMMA_MOUTH: Readonly<Record<string, { x: number; y: number; w: number; h: number }>> = {
  book: { x: 176, y: 149, w: 79, h: 71 },
  goodbye: { x: 227, y: 147, w: 78, h: 70 },
  happy: { x: 215, y: 150, w: 67, h: 61 },
  nod: { x: 206, y: 150, w: 78, h: 71 },
  "open_hands": { x: 191, y: 149, w: 79, h: 71 },
  "picture_card": { x: 155, y: 148, w: 80, h: 73 },
  point: { x: 225, y: 151, w: 79, h: 75 },
  "point_up": { x: 206, y: 149, w: 75, h: 72 },
  present: { x: 137, y: 147, w: 79, h: 74 },
  think: { x: 206, y: 148, w: 79, h: 75 },
};
