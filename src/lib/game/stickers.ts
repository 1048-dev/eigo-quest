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

export interface Sticker { lessonNo: number; emoji: string; text: string; ja: string }
export const toSticker = (r: StickerRow): Sticker => ({ lessonNo: r[0], emoji: r[1], text: r[2], ja: r[3] });
