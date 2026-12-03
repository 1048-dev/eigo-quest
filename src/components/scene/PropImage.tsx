/**
 * run18: 小物の 絵（public/art/props/・透明・下が 地面）を SVG の 中に おく。
 * 原点 (0,0) は 地面に 接する 中心（CinematicScenery の 小物と 同じ つかい方）。
 * 絵が ない ときは fallback（今までの SVG）を 出す。
 */
import type { CSSProperties, ReactNode } from "react";
import { propArt } from "@/lib/art/renderedArt";

export function PropImage({ k, w, flip = false, opacity, style, fallback = null }: {
  k: string;
  /** 横はば（viewBox の 単位）。高さは 絵の 比率で きまる */
  w: number;
  flip?: boolean;
  opacity?: number;
  style?: CSSProperties;
  fallback?: ReactNode;
}) {
  const art = propArt(k);
  if (!art) return <>{fallback}</>;
  const h = (w * art.h) / art.w;
  return (
    <image
      data-prop={k}
      href={art.src}
      x={-w / 2}
      y={-h}
      width={w}
      height={h}
      opacity={opacity}
      style={style}
      transform={flip ? "scale(-1 1)" : undefined}
      preserveAspectRatio="xMidYMax meet"
    />
  );
}

/** 小物の 絵の 高さ（w の とき）。ない ときは undefined */
export function propHeight(k: string, w: number): number | undefined {
  const art = propArt(k);
  return art ? (w * art.h) / art.w : undefined;
}
