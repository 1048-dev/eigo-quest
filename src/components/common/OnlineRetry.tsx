"use client";
/**
 * FINAL 10: 電波が もどったら（ブラウザの online の 合図）1回だけ やりなおす。画面には なにも 出さない。
 * レッスン・テストの さいごに きろくを おくれなかった ときに つかう（ボタンでも やりなおせる）。
 */
import { useEffect, useRef } from "react";

export function OnlineRetry({ onOnline }: { onOnline: () => void }) {
  const cb = useRef(onOnline);
  useEffect(() => { cb.current = onOnline; }, [onOnline]);
  useEffect(() => {
    const h = () => cb.current();
    window.addEventListener("online", h, { once: true });
    return () => window.removeEventListener("online", h);
  }, []);
  return null;
}
