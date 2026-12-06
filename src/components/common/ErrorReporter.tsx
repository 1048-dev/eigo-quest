"use client";
/**
 * FINAL 8: ブラウザで おきた エラーを /api/client-error に 知らせる（運営の /admin の エラー一覧）。
 * 1つの ページで 5件まで・同じ 文は 1回だけ。拡張機能・ネットワークの ゆれは 送らない。画面には 何も 出さない。
 */
import { useEffect } from "react";
import { CLIENT_ERROR_ENDPOINT, CLIENT_ERROR_MAX_PER_PAGE, isNoiseError, type ClientErrorReport } from "@/lib/ops/clientError";

const sent = new Set<string>();

export function reportClientError(kind: ClientErrorReport["kind"], err: unknown, digest?: string): void {
  try {
    if (typeof window === "undefined" || process.env.E2E === "1") return;
    const e = (err && typeof err === "object" ? err : { message: String(err) }) as { name?: unknown; message?: unknown };
    const name = typeof e.name === "string" ? e.name.slice(0, 60) : "Error";
    const message = typeof e.message === "string" ? e.message.slice(0, 500) : "";
    if (isNoiseError(message, name)) return;
    const key = `${kind}|${name}|${message}`;
    if (sent.has(key) || sent.size >= CLIENT_ERROR_MAX_PER_PAGE) return;
    sent.add(key);
    const body: ClientErrorReport = { kind, name, message, path: window.location.pathname, ...(digest ? { digest: digest.slice(0, 40) } : {}) };
    void fetch(CLIENT_ERROR_ENDPOINT, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body), keepalive: true, credentials: "same-origin" }).catch(() => {});
  } catch {
    /* むし */
  }
}

export function ErrorReporter() {
  useEffect(() => {
    const onError = (ev: ErrorEvent) => reportClientError("error", ev.error ?? { name: "Error", message: ev.message });
    const onRejection = (ev: PromiseRejectionEvent) => reportClientError("unhandledrejection", ev.reason);
    window.addEventListener("error", onError);
    window.addEventListener("unhandledrejection", onRejection);
    return () => {
      window.removeEventListener("error", onError);
      window.removeEventListener("unhandledrejection", onRejection);
    };
  }, []);
  return null;
}
