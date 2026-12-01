/** POST /api/admin/logout（run16 B）— 運営の cookie を けして /admin へ 303 */
import { NextResponse } from "next/server";
import { ADMIN_COOKIE, adminCookieOptions } from "@/lib/admin/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST() {
  const res = new NextResponse(null, { status: 303, headers: { location: "/admin", "cache-control": "no-store" } });
  res.cookies.set(ADMIN_COOKIE, "", { ...adminCookieOptions(new Date(0)), maxAge: 0 });
  return res;
}
