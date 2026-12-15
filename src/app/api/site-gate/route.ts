/**
 * POST /api/site-gate（run13 Phase 3）— 試験公開の 合い言葉を 受けとる。
 *  - フォーム（password・next）でも JSON でも よい
 *  - 合えば 署名つきの httpOnly cookie（30日）を つけて next へ 303
 *  - ちがえば 合い言葉の 画面（401）、多すぎれば 429。同じ IP から 15分に 10回まで（DB で 数える）
 *  - SITE_ACCESS_PASSWORD が 空なら 404（ゲートなし）
 * 合い言葉は ログにも 答えにも 出さない。
 */
import { NextResponse } from "next/server";
import { clientIp, siteGateLimiter } from "@/lib/auth/rateLimit";
import {
  GATE_COOKIE,
  GATE_PAGE_HEADERS,
  gateCookieOptions,
  gatePageHtml,
  passwordMatches,
  safeNextPath,
  signGateCookie,
  siteAccessPassword,
} from "@/lib/siteGate";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_BODY_BYTES = 4096;

async function readInput(req: Request): Promise<{ password: unknown; next: unknown }> {
  const text = await req.text().catch(() => "");
  if (text.length > MAX_BODY_BYTES) return { password: null, next: null };
  const type = req.headers.get("content-type") ?? "";
  if (type.includes("application/json")) {
    try {
      const j = JSON.parse(text) as { password?: unknown; next?: unknown };
      return { password: j?.password, next: j?.next };
    } catch {
      return { password: null, next: null };
    }
  }
  const form = new URLSearchParams(text);
  return { password: form.get("password"), next: form.get("next") };
}

export async function POST(req: Request) {
  const password = siteAccessPassword();
  if (!password) return new NextResponse("Not Found", { status: 404 });

  const { password: input, next } = await readInput(req);
  const nextPath = safeNextPath(next);
  const ip = clientIp(req);

  const limit = await siteGateLimiter.hit(ip);
  if (!limit.ok) {
    return new NextResponse(gatePageHtml(nextPath, "too-many", req.headers.get("user-agent")), {
      status: 429,
      headers: { ...GATE_PAGE_HEADERS, "retry-after": String(limit.retryAfterSec) },
    });
  }

  if (!(await passwordMatches(input, password))) {
    return new NextResponse(gatePageHtml(nextPath, "wrong", req.headers.get("user-agent")), { status: 401, headers: GATE_PAGE_HEADERS });
  }

  await siteGateLimiter.reset(ip);
  const cookie = await signGateCookie(password);
  const res = new NextResponse(null, { status: 303, headers: { location: nextPath, "cache-control": "no-store" } });
  res.cookies.set(GATE_COOKIE, cookie.value, gateCookieOptions(cookie.expiresAt));
  return res;
}
