"use client";
/**
 * 改善ループ 5: ひらいた ままの 画面に もどって きた ときに 読みなおす。
 * タブレットは とじずに ねかせる ことが 多い。まえは つぎの 日も きのうの マップの まま で、「あした ひらく」の
 * ふくしゅうクエスト（いちばん コインが もらえる）が ひらかず、れんぞくの 数も かわらなかった。
 * 日が かわったか、さいごに 読んでから 10分 すぎた ときだけ。
 */
import { useEffect, useRef } from "react";
import { localDate } from "@/lib/domain/dates";

export const RETURN_MS = 10 * 60_000;
export const shouldReload = (last: number, now: number) => now - last > RETURN_MS || localDate(new Date(now)) !== localDate(new Date(last));

export function useOnReturn(reload: () => void) {
  const cb = useRef(reload);
  useEffect(() => { cb.current = reload; }, [reload]);
  useEffect(() => {
    let last = Date.now();
    const h = () => {
      if (document.visibilityState !== "visible" || !shouldReload(last, Date.now())) return;
      last = Date.now();
      cb.current();
    };
    document.addEventListener("visibilitychange", h);
    window.addEventListener("pageshow", h);
    return () => { document.removeEventListener("visibilitychange", h); window.removeEventListener("pageshow", h); };
  }, []);
}
