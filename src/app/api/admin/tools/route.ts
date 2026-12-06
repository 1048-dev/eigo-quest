/**
 * POST /api/admin/tools（FINAL 8）— 運営ページの 道具（フォーム）。運営の cookie が ないと 404。
 *  - action=lookup  q=<メール | F-xxxxxx>         → /admin?family=<id>#family（なければ ?t=notfound）
 *  - action=extend  family=<id> days=<1〜60>      → 無料体験を のばす → /admin?family=<id>&t=extended
 *  - action=testmail to=<メール>                  → テストメールを 送る → /admin?t=mail-ok | mail-ng
 * URL に メールアドレスを 入れない（保護者の id だけ）。同じ IP から 15分に 60回まで。
 */
import { NextResponse } from "next/server";
import { ADMIN_COOKIE, adminPassword, verifyAdminCookie } from "@/lib/admin/auth";
import { extendTrial, findParentId } from "@/lib/admin/tools";
import { adminToolLimiter, clientIp } from "@/lib/auth/rateLimit";
import { sendMail } from "@/lib/mail";
import { adminTestMail } from "@/lib/mail/templates";
import { logServerError } from "@/lib/ops/errorLog";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const redirect = (location: string) => new NextResponse(null, { status: 303, headers: { location, "cache-control": "no-store" } });
const notFound = () => new NextResponse("Not Found", { status: 404 });

function readCookie(req: Request, name: string): string | undefined {
  const raw = req.headers.get("cookie") ?? "";
  for (const part of raw.split(";")) {
    const [k, ...v] = part.trim().split("=");
    if (k === name) return decodeURIComponent(v.join("="));
  }
  return undefined;
}

export async function POST(req: Request) {
  const password = adminPassword();
  if (!password || !(await verifyAdminCookie(readCookie(req, ADMIN_COOKIE), password))) return notFound();
  if (!(await adminToolLimiter.hit(clientIp(req))).ok) return redirect("/admin?t=many");
  const text = await req.text().catch(() => "");
  if (text.length > 4096) return redirect("/admin?t=bad");
  const form = new URLSearchParams(text);
  const action = form.get("action");
  try {
    if (action === "lookup") {
      const id = await findParentId(form.get("q") ?? "");
      return redirect(id ? `/admin?family=${encodeURIComponent(id)}#family` : "/admin?t=notfound#family");
    }
    if (action === "extend") {
      const id = form.get("family") ?? "";
      if (!/^c[a-z0-9]{20,30}$/.test(id)) return redirect("/admin?t=bad#family");
      const r = await extendTrial(id, Number(form.get("days")));
      return redirect(`/admin?family=${encodeURIComponent(id)}&t=${r.ok ? "extended" : r.reason}#family`);
    }
    if (action === "testmail") {
      const to = (form.get("to") ?? "").trim();
      if (!/^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,}$/.test(to)) return redirect("/admin?t=bad#tools");
      const sentAt = new Intl.DateTimeFormat("ja-JP", { timeZone: "Asia/Tokyo", dateStyle: "medium", timeStyle: "short" }).format(new Date());
      try {
        await sendMail(adminTestMail(to, sentAt));
        return redirect("/admin?t=mail-ok#tools");
      } catch (e) {
        logServerError("admin:testmail", e);
        return redirect("/admin?t=mail-ng#tools");
      }
    }
    return redirect("/admin?t=bad");
  } catch (e) {
    logServerError("admin:tools", e);
    return redirect("/admin?t=error");
  }
}
