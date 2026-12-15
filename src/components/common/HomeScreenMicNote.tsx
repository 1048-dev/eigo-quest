"use client";
/**
 * 改善ループ 25: iPhone・iPad の ホーム画面の アイコン（Web アプリ）で マイクの 聞きとりが つかえなかった とき、
 * 入口の 画面で おうちの 人に なおしかたを 知らせる（レッスン中は 出さない。レッスンは「いえたよ！」で すすめる）。
 */
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { MIC_BLOCKED_EVENT, micBlockedHere } from "@/lib/device/homeScreen";

const ENTRY = new Set(["/map", "/who", "/parent"]);

export function HomeScreenMicNote() {
  const path = usePathname() ?? "/";
  const [show, setShow] = useState(false);
  useEffect(() => {
    const look = () => setShow(micBlockedHere());
    look();
    window.addEventListener(MIC_BLOCKED_EVENT, look);
    return () => window.removeEventListener(MIC_BLOCKED_EVENT, look);
  }, [path]);
  if (!show || !ENTRY.has(path)) return null;
  return (
    <div className="card mb-3 p-3 text-center text-sm font-bold" data-testid="home-mic-note" role="note">
      <p>🎤 ホームがめんの アイコンから ひらくと、マイクで きけない ことが あるよ。おうちの ひとに みせてね。</p>
      <a href="/guide#home" className="btn btn-primary mt-2 inline-block px-4 py-2">なおしかたを みる</a>
    </div>
  );
}
