"use client";
/** 改善ループ 26: 電波なしで ひらいた ときの 1まい（public/sw.js）を じゅんびする。画面の 読みこみが おわってから・つかえない ブラウザでは なにも しない */
import { useEffect } from "react";

export function OfflineHome() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production" || process.env.E2E === "1" || !("serviceWorker" in navigator)) return;
    const go = () => { void navigator.serviceWorker.register("/sw.js").catch(() => undefined); };
    if (document.readyState === "complete") { go(); return; }
    window.addEventListener("load", go, { once: true });
    return () => window.removeEventListener("load", go);
  }, []);
  return null;
}
