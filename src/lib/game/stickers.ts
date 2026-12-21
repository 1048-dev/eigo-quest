/**
 * FINAL 5: シール（1〜4年・L1〜800 の レッスンを クリアすると 1まい）。
 * 一覧は content/stickers.json（scripts/stickers-index.ts が つくる）。ブラウザでは つかう ときに だけ よみこむ（はじめの 読みこみを かるく）。
 */
import type { StickerRow } from "@/lib/curriculum/variety";

let cache: Promise<StickerRow[]> | null = null;

export function loadStickers(): Promise<StickerRow[]> {
  cache ??= import("@content/stickers.json").then((m) => (m.default as unknown as StickerRow[])).catch(() => {
    cache = null;
    return [];
  });
  return cache;
}

/**
 * 改善ループ 123: 数の シール（1️⃣3️⃣・2️⃣0️⃣・3️⃣0️⃣・1️⃣0️⃣0️⃣0️⃣）は 絵文字が 2〜4つ → まるの 中に 入る 大きさ（4つは 2×2）。
 * まえは たてに ならんで、1000 の シールが 3 だん ぶんの 長さに なり シールちょうが くずれた。大きさは まわりの 字の 大きさ（em）から きめる。1つ なら ""（そのまま）
 */
export function emojiFit(emoji: string): string {
  const n = emoji.match(/\p{RI}{2}|[0-9#*]\uFE0F?\u20E3|\p{Extended_Pictographic}[\uFE0F\u{1F3FB}-\u{1F3FF}]*(?:\u200D\p{Extended_Pictographic}[\uFE0F\u{1F3FB}-\u{1F3FF}]*)*/gu)?.length ?? 1;
  if (n <= 1) return "";
  return n === 2 ? "whitespace-nowrap text-[0.55em] leading-none" : "block w-[2.8em] break-all text-center text-[0.42em] leading-tight";
}

export interface Sticker { lessonNo: number; emoji: string; text: string; ja: string }
export const toSticker = (r: StickerRow): Sticker => ({ lessonNo: r[0], emoji: r[1], text: r[2], ja: r[3] });
