"use client";
/**
 * FINAL 8: いちばん そとがわ（レイアウト）で エラーが おきた ときの 画面。CSS が よめない ことも ある ので スタイルは 中に 書く。
 */
import { useEffect } from "react";
import { reportClientError } from "@/components/common/ErrorReporter";
import { isChunkError, reloadOnce } from "@/lib/device/freshPage";

export default function GlobalError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    reportClientError("boundary", error, error.digest);
    reloadOnce(error);
  }, [error]);
  return (
    <html lang="ja">
      <body style={{ fontFamily: "sans-serif", background: "#fdf6e3", color: "#2b2b2b", margin: 0 }}>
        <div role="alert" style={{ maxWidth: 420, margin: "64px auto", padding: 24, textAlign: "center", background: "#fff", borderRadius: 16 }}>
          <h1 style={{ fontSize: 20 }}>うまく ひらけなかったよ</h1>
          <p>もう いちど ためしてね。</p>
          <button type="button" onClick={() => (isChunkError(error) ? window.location.reload() : reset())} style={{ fontSize: 16, padding: "8px 20px", borderRadius: 12, border: "2px solid #2b2b2b", background: "#ffd54a" }}>もう いちど</button>
        </div>
      </body>
    </html>
  );
}
