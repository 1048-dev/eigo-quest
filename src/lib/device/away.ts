"use client";
/**
 * 改善ループ 7: スマホ・タブレットの「画面が かくれた / きえた」。
 *  - はなれて いる あいだ（電話・ほかの アプリ・画面が きえた）は、時間切れに しない・先へ すすまない・声を 出さない。もどったら その ところから
 *  - useKeepAwake: レッスンは さわらずに きいて いる 時間が ながい（先生の 授業・まとめ・おはなし）。まえは スマホの 自動ロック
 *    （30秒〜1分）で とちゅうで 画面が きえ、声も とまった → その あいだだけ 画面を つけて おく（Screen Wake Lock。ない 端末では なにも しない）
 */
import { useEffect } from "react";

export const isAway = (): boolean => typeof document !== "undefined" && document.visibilityState === "hidden";

/** かくれた（true）・もどった（false）を しらせる。かえり値で やめる */
export function onAway(cb: (away: boolean) => void): () => void {
  if (typeof document === "undefined") return () => {};
  const h = () => cb(isAway());
  document.addEventListener("visibilitychange", h);
  return () => document.removeEventListener("visibilitychange", h);
}

/** 画面が 見えて いれば すぐ、かくれて いれば もどってから */
export function whenBack(): Promise<void> {
  if (!isAway()) return Promise.resolve();
  return new Promise((resolve) => {
    const off = onAway((away) => { if (!away) { off(); resolve(); } });
  });
}

/** 1つの 声を さいごまで。とちゅうで 画面が かくれたら とめて、もどってから もういちど はじめから */
export async function playUncut(play: () => Promise<void>, stop: () => void, alive: () => boolean): Promise<void> {
  for (;;) {
    // 見えて いる ときは すぐ ならす（タップの なかで はじめる。iPhone の きまり）
    if (isAway()) await whenBack();
    if (!alive()) return;
    let cut = false;
    const off = onAway((away) => { if (away) { cut = true; stop(); } });
    try { await play(); } finally { off(); }
    if (!cut) return;
  }
}

/** さいごに さわってから この 時間は 画面を つけて おく（おいた まま わすれた ときに 電池が なくならない ように） */
export const KEEP_AWAKE_MS = 15 * 60_000;

interface Lock { release: () => Promise<void>; released?: boolean; addEventListener?: (t: "release", cb: () => void) => void }

/** active の あいだ 画面を つけて おく */
export function useKeepAwake(active: boolean): void {
  useEffect(() => {
    const api = typeof navigator !== "undefined" ? (navigator as unknown as { wakeLock?: { request: (t: "screen") => Promise<Lock> } }).wakeLock : undefined;
    if (!active || !api) return;
    let lock: Lock | null = null;
    let asking = false;
    let over = false;
    let idle: ReturnType<typeof setTimeout> | undefined;
    const drop = () => { const l = lock; lock = null; void l?.release().catch(() => undefined); };
    const take = async () => {
      if (over || lock || asking || isAway()) return;
      asking = true;
      try {
        const l = await api.request("screen");
        if (over) { void l.release().catch(() => undefined); return; }
        lock = l;
        // 画面が かくれると ブラウザが 外す → もどった ときに とりなおす
        l.addEventListener?.("release", () => { if (lock === l) lock = null; });
      } catch { /* 電池が すくない・ゆるされない → つぎに さわった ときに */ } finally { asking = false; }
    };
    const touch = () => { clearTimeout(idle); idle = setTimeout(drop, KEEP_AWAKE_MS); void take(); };
    const off = onAway((away) => { if (!away) touch(); });
    window.addEventListener("pointerdown", touch, { passive: true });
    window.addEventListener("keydown", touch);
    touch();
    return () => {
      over = true;
      clearTimeout(idle);
      off();
      window.removeEventListener("pointerdown", touch);
      window.removeEventListener("keydown", touch);
      drop();
    };
  }, [active]);
}
