/**
 * FINAL 8: ブラウザの エラーの 知らせ（ブラウザ・サーバー 両方で つかう 純粋な 関数）。
 * パスは 数字・トークンを まとめて（/lesson/12 → /lesson/[n]、/d/<token>/report → /d/[token]/report）、クエリは のこさない。
 */
import { z } from "zod";

export const CLIENT_ERROR_ENDPOINT = "/api/client-error";
/** 1つの ページで 送るのは 5件まで */
export const CLIENT_ERROR_MAX_PER_PAGE = 5;

export const ClientErrorSchema = z.object({
  kind: z.enum(["error", "unhandledrejection", "boundary"]),
  name: z.string().max(60).default("Error"),
  message: z.string().max(500).default(""),
  path: z.string().max(200).default("/"),
  digest: z.string().max(40).optional(),
});
export type ClientErrorReport = z.infer<typeof ClientErrorSchema>;

export function normalizeClientPath(raw: string): string {
  let p = raw.split(/[?#]/)[0] || "/";
  if (!p.startsWith("/")) p = "/";
  p = p.replace(/^\/d\/[^/]+/, "/d/[token]");
  p = p
    .split("/")
    .map((seg) => (/^\d+$/.test(seg) ? "[n]" : /^[A-Za-z0-9_-]{20,}$/.test(seg) ? "[id]" : seg))
    .join("/");
  return p.slice(0, 80);
}

/** 拡張機能・ネットワークの ゆれ など、アプリの せいでは ない エラー（数えない） */
export function isNoiseError(message: string, name = ""): boolean {
  const m = `${name} ${message}`;
  return /ResizeObserver loop|chrome-extension:|moz-extension:|safari-extension:|Script error\.?$|NotAllowedError|AbortError|Load failed|Failed to fetch|NetworkError|ChunkLoadError/i.test(m);
}
