"use client";
/**
 * FINAL 10: 電波が もどったら（ブラウザの online の 合図）やりなおす。画面には なにも 出さない。
 * レッスン・テストの さいごに きろくを おくれなかった ときに つかう（ボタンでも やりなおせる）。
 * loop140: まえは 1回だけ（once）→ 1回めの やりなおしも 電波が よわくて だめだと、つぎに つながっても もう おくらなかった
 * （レッスンの「もういちど おくる」の 画面は きえない ので 入れなおされない）。いまは 毎回（3秒 いないの つづけての 合図は 1回）。
 * 2回 おくる ことは よぶ がわ（sending の しるし・サーバーの retry）が ふせぐ。
 */
import { useEffect, useRef } from "react";

const MIN_GAP_MS = 3000;

export function OnlineRetry({ onOnline }: { onOnline: () => void }) {
  const cb = useRef(onOnline);
  useEffect(() => { cb.current = onOnline; }, [onOnline]);
  useEffect(() => {
    let last = 0;
    const h = () => {
      const now = Date.now();
      if (now - last < MIN_GAP_MS) return;
      last = now;
      cb.current();
    };
    window.addEventListener("online", h);
    return () => window.removeEventListener("online", h);
  }, []);
  return null;
}
