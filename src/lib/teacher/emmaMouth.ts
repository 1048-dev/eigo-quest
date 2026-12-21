/**
 * 改善ループ 117（PLAN「Update Dec 20 Emma motion」C）: 3DCG の エマ先生の 口の かたちを えらぶ。
 *  - 文字の 口（timeline の visemeAt: a / e / o / u / m / f / c / rest）で かたちの しゅるい
 *  - 声の 大きさ（lib/speech/audioEnvelope: 0〜1）で あけかた（しずか → とじる・小さい → すこし あける）
 *  - 大きさが わからない（ブラウザの 読み上げ・よみこみ中）ときは 文字の 口だけ
 * null = もとの 絵（口を とじた ほほえみ）。絵は public/art/characters/mouth/emma-<pose>-<shape>.webp。
 */
import type { Viseme } from "@/lib/teacher/timeline";
import { EMMA_MOUTH, type EmmaMouthShape } from "@/lib/art/emmaMouthManifest";

/** これより しずか なら 口を とじる */
export const MOUTH_SILENT = 0.1;
/** これより 小さい 声 なら a / e / o は「すこし あける」 */
export const MOUTH_SOFT = 0.38;

export function emmaMouthShape(v: Viseme, level: number | null): EmmaMouthShape | null {
  if (v === "rest" || v === "m") return null;
  if (level !== null && level < MOUTH_SILENT) return null;
  if (v === "f" || v === "u") return v;
  if (v === "c") return "small"; // 子音は すこし だけ あける
  if (level !== null && level < MOUTH_SOFT) return "small";
  return v;
}

/** 口の 絵が ある ポーズ か */
export function hasEmmaMouth(pose: string): boolean {
  return Object.prototype.hasOwnProperty.call(EMMA_MOUTH, pose);
}
