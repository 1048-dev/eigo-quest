"use client";
/**
 * FINAL 8: 画面の とちゅうで エラーが おきた ときの 画面（Next.js の error boundary）。
 * こどもにも よめる かなで「もう いちど」。エラーは /api/client-error に 知らせる（運営の /admin）。
 */
import { useEffect, useState } from "react";
import Link from "next/link";
import { reportClientError } from "@/components/common/ErrorReporter";
import { isChunkError, reloadOnce } from "@/lib/device/freshPage";

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  // 改善ループ 26: スクリプトが とどかない（あそんで いる あいだに アプリが あたらしく なった など）→ 1回だけ 自分で 読みなおす
  // （はじめから「よみこみちゅう」に して、エラーの 画面を ちらっと 見せない）
  const [going, setGoing] = useState(() => isChunkError(error));
  useEffect(() => {
    reportClientError("boundary", error, error.digest);
    setGoing(reloadOnce(error));
  }, [error]);
  if (going) return <p className="rpg-title p-8 text-center text-xl" role="status">あたらしい がめんを よみこみちゅう…</p>;
  return (
    <div className="card mx-auto mt-8 max-w-md space-y-4 p-6 text-center" role="alert">
      <p className="text-4xl" aria-hidden>🛠️</p>
      <h1 className="text-xl font-black">うまく ひらけなかったよ</h1>
      <p className="text-[var(--ink-2)]">もう いちど ためしてね。なおらない ときは すこし まってから ひらいてね。</p>
      <div className="flex flex-wrap justify-center gap-2">
        <button type="button" className="btn btn-coin px-4 py-2" onClick={() => (isChunkError(error) ? window.location.reload() : reset())}>もう いちど</button>
        <Link href="/map" className="btn bg-[var(--surface)] px-4 py-2">マップへ</Link>
      </div>
    </div>
  );
}
