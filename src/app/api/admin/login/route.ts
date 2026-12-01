/**
 * POST /api/admin/login（run16 B）— 運営の ページ /admin の パスワードを 受けとる。
 *  - フォーム（password）でも JSON でも よい
 *  - 合えば 署名つきの httpOnly cookie（12時間）を つけて /admin へ 303
 *  - ちがえば /admin?e=wrong、多すぎれば /admin?e=many（同じ IP から 15分に 5回まで）
 *  - ADMIN_PASSWORD が 空なら 404
 * パスワードは ログにも 答えにも 出さない。
 */
import { NextResponse } from "next/server";
import { adminIpLimiter, clientIp } from "@/lib/auth/rateLimit";
import { ADMIN_COOKIE, adminCookieOptions, adminPassword, adminPasswordMatches, signAdminCookie } from "@/lib/admin/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_BODY_BYTES = 4096;

async function readPassword(req: Request): Promise<unknown> {
  const text = await req.text().catch(() => "");
  if (text.length > MAX_BODY_BYTES) return null;
  if ((req.headers.get("content-type") ?? "").includes("application/json")) {
    try {
      return (JSON.parse(text) as { password?: unknown })?.password;
    } catch {
      return null;
    }
  }
  return new URLSearchParams(text).get("password");
}

const redirect = (location: string) => new NextResponse(null, { status: 303, headers: { location, "cache-control": "no-store" } });

export async function POST(req: Request) {
  const password = adminPassword();
  if (!password) return new NextResponse("Not Found", { status: 404 });
  const ip = clientIp(req);
  const limit = await adminIpLimiter.hit(ip);
  if (!limit.ok) return redirect("/admin?e=many");
  if (!(await adminPasswordMatches(await readPassword(req), password))) return redirect("/admin?e=wrong");
  await adminIpLimiter.reset(ip);
  const cookie = await signAdminCookie(password);
  const res = redirect("/admin");
  res.cookies.set(ADMIN_COOKIE, cookie.value, adminCookieOptions(cookie.expiresAt));
  return res;
}
