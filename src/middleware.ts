/**
 * 1. すべての API の「状態を変えるリクエスト」（POST/PUT/PATCH/DELETE）で Origin を確認する（CSRF 対策）。
 *    ログイン中の子どもの学習記録（コイン・進捗）も守るため、保護者 API だけでなくゲームの API にもかける。
 * 2. run13 Phase 3: SITE_ACCESS_PASSWORD が あるときは、合い言葉の cookie が ない リクエストを 止める
 *    （画面は 合い言葉の ページ、API は 401 の JSON）。/api/health・LINE の webhook・cron は 止めない。
 *    SITE_ACCESS_PASSWORD が 空なら 何も かわらない。
 */
import { NextResponse, type NextRequest } from "next/server";
import { isSameOrigin } from "@/lib/auth/origin";
import { canonicalRedirect } from "@/lib/canonicalHost";
import { GATE_COOKIE, GATE_PAGE_HEADERS, gatePageHtml, isGateExempt, siteAccessPassword, verifyGateCookie } from "@/lib/siteGate";

export async function middleware(req: NextRequest) {
  const { pathname, search } = req.nextUrl;
  const isApi = pathname === "/api" || pathname.startsWith("/api/");

  // FINAL 8: CANONICAL_HOST が ある とき、古い ドメインの 画面を 独自ドメインへ（src/lib/canonicalHost.ts）
  const canonical = canonicalRedirect(req.headers.get("host"), pathname, req.method);
  if (canonical) return NextResponse.redirect(`${canonical}${pathname}${search}`, 308);

  if (isApi && !isSameOrigin(req)) {
    const messageJa = "このリクエストは受け付けられません。ページを開き直してください。";
    return NextResponse.json({ success: false, ok: false, error: messageJa, messageJa, code: "BAD_ORIGIN" }, { status: 403 });
  }

  const password = siteAccessPassword();
  if (password && !isGateExempt(pathname) && !(await verifyGateCookie(req.cookies.get(GATE_COOKIE)?.value, password))) {
    if (isApi) {
      const messageJa = "試験公開中です。合い言葉を入力してください。";
      return NextResponse.json(
        { success: false, ok: false, error: messageJa, messageJa, code: "SITE_LOCKED" },
        { status: 401, headers: { "cache-control": "no-store" } },
      );
    }
    return new NextResponse(gatePageHtml(`${pathname}${search}`), { status: 401, headers: GATE_PAGE_HEADERS });
  }
  return NextResponse.next();
}

// 合い言葉が 入って いるときは 画面・JS・画像も 守るので すべての パスで 動かす
export const config = { matcher: "/:path*" };
