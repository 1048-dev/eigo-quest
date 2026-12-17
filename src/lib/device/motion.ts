"use client";
/** 改善ループ 52: 端末の「うごきを へらす」設定の ときは、なめらかに うごかさず すぐ その 場所へ */
export function scrollBehavior(): ScrollBehavior {
  return typeof window !== "undefined" && !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
}
