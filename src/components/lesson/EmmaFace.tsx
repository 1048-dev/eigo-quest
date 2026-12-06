/**
 * エマせんせいの かお（絵が なければ 👩‍🏫）。
 * FINAL 10: マップの はじめての ガイドが LessonGames（ミニゲーム ぜんぶ）を よみこまない ように 小さな ファイルに 分けた。
 */
import { portraitSrc } from "@/lib/art/renderedArt";

export function EmmaFace({ size = 56 }: { size?: number }) {
  const src = portraitSrc("emma");
  // eslint-disable-next-line @next/next/no-img-element
  return src ? <img src={src} alt="" aria-hidden width={size} height={size} className="rounded-full bg-[var(--bg)] object-cover" /> : <span aria-hidden style={{ fontSize: size * 0.7 }}>👩‍🏫</span>;
}
