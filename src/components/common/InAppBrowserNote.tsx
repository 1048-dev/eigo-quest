"use client";
/**
 * 改善ループ 23: LINE の トークの リンクから ひらいた とき（アプリの 中の ブラウザ）の おしらせ。
 * マイクや こえが つかえない・いつもの ブラウザと ログインが べつに なるので、入口の 画面でだけ 1つ 出す（レッスン中は 出さない）。
 */
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { externalBrowserUrl, inAppBrowser, type InApp } from "@/lib/device/inApp";

/** おしらせを 出す 画面（入口 だけ） */
const ENTRY = new Set(["/", "/welcome", "/login", "/register", "/who", "/map"]);

export function InAppBrowserNote() {
  const path = usePathname() ?? "/";
  const [kind, setKind] = useState<InApp>(null);
  const [href, setHref] = useState("");
  useEffect(() => {
    setKind(inAppBrowser(navigator.userAgent));
    setHref(externalBrowserUrl(`${window.location.pathname}${window.location.search}`));
  }, [path]);
  if (!kind || !ENTRY.has(path)) return null;
  return (
    <div className="card mb-3 p-3 text-center text-sm font-bold" data-testid="in-app-note" role="note">
      <p>📱 {kind === "line" ? "LINE の なかで ひらいて いるよ。" : "ほかの アプリの なかで ひらいて いるよ。"}マイクや こえが つかえない ことが あるので、いつもの ブラウザ（Safari・Chrome）で ひらいてね。</p>
      {kind === "line" && <a href={href} className="btn btn-primary mt-2 inline-block px-4 py-2">いつもの ブラウザで ひらく</a>}
    </div>
  );
}
