"use client";
import { useEffect, useState } from "react";
/** 改善ループ 52: 端末の「うごきを へらす」設定の ときは、なめらかに うごかさず すぐ その 場所へ */
export function scrollBehavior(): ScrollBehavior {
  return typeof window !== "undefined" && !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
}

const REDUCE = "(prefers-reduced-motion: reduce)";
/**
 * loop143: 「うごきを へらす」を いまの 設定で（ページを ひらいた まま かえても すぐ）。まえは エマ先生の 口が SVG では
 * 設定を みず、3DCG では ひらいた ときに 1回 だけ みて いた
 */
export function useReducedMotion(): boolean {
  const [reduce, setReduce] = useState(false);
  useEffect(() => {
    const m = typeof window !== "undefined" ? window.matchMedia?.(REDUCE) : undefined;
    if (!m) return;
    const h = () => setReduce(m.matches);
    h();
    m.addEventListener?.("change", h);
    return () => m.removeEventListener?.("change", h);
  }, []);
  return reduce;
}
