import { NextResponse } from "next/server";
import { clientErrorLimiter, clientIp } from "@/lib/auth/rateLimit";
import { readLimited } from "@/lib/api/readLimited";
import { ClientErrorSchema, isNoiseError, normalizeClientPath } from "@/lib/ops/clientError";
import { logError } from "@/lib/ops/errorLog";

/**
 * POST /api/client-error — ブラウザで おきた エラーの 知らせ（FINAL 8）。
 *  - 本文 4KB まで・同じ IP から 10分に 30件まで（こえたら だまって 204）
 *  - 保存するのは エラーの 名前・個人情報を ふせいだ 文・ページの 形（/lesson/[n]）だけ。IP・端末・学習者は 保存しない
 *  - 答えは いつも 204（画面は 何も しない）
 */
export async function POST(req: Request) {
  const done = new NextResponse(null, { status: 204, headers: { "cache-control": "no-store" } });
  try {
    const limit = await clientErrorLimiter.hit(clientIp(req));
    if (!limit.ok) return done;
    const buf = await readLimited(req, 4096);
    if (buf == null) return done;
    const text = buf.toString("utf8");
    const parsed = ClientErrorSchema.safeParse(JSON.parse(text || "{}"));
    if (!parsed.success) return done;
    const r = parsed.data;
    if (isNoiseError(r.message, r.name)) return done;
    logError("client", `client:${r.kind}:${normalizeClientPath(r.path)}`, { name: r.name || "Error", message: r.message, code: r.digest ?? undefined });
  } catch {
    /* むし */
  }
  return done;
}
