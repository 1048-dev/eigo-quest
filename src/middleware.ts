/**
 * 1. すべての API の「状態を変えるリクエスト」（POST/PUT/PATCH/DELETE）で Origin を確認する（CSRF 対策）。
 *    ログイン中の子どもの学習記録（コイン・進捗）も守るため、保護者 API だけでなくゲームの API にもかける。
 * 2. run13 Phase 3: SITE_ACCESS_PASSWORD が あるときは、合い言葉の cookie が ない リクエストを 止める
 *    （画面は 合い言葉の ページ、API は 401 の JSON）。/api/health・LINE の webhook・cron は 止めない。
 *    SITE_ACCESS_PASSWORD が 空なら 何も かわらない。
 */
import { NextResponse, type NextRequest } from "next/server";
import { ACCOUNT_MARK_COOKIE, isChildPage, safeAfterWho } from "@/lib/auth/accountMark";
import { isSameOrigin } from "@/lib/auth/origin";
import { cookieSecure } from "@/lib/cookieSecure";
import { canonicalRedirect } from "@/lib/canonicalHost";
import {
  GATE_COOKIE, GATE_PAGE_HEADERS, gateCookieNeedsRenewal, gateCookieOptions, gatePageHtml, isGateExempt, signGateCookie, siteAccessPassword, verifyGateCookie,
} from "@/lib/siteGate";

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
    return new NextResponse(gatePageHtml(`${pathname}${search}`, null, req.headers.get("user-agent")), { status: 401, headers: GATE_PAGE_HEADERS });
  }
  const res = childPage(req) ?? NextResponse.next();
  // 改善ループ 25: 合い言葉の cookie は 入れた 日から 30日で かならず きれて いた（まいにち つかって いても。家族の 1か月の おためしの おわりに
  // 子どもが 1人で ひらくと 合い言葉の 画面で とまる）→ 画面を ひらいた とき、のこりが 少なければ のばす（ファイル・API では しない）
  if (password && !isApi && !isGateExempt(pathname) && req.method === "GET" && !pathname.startsWith("/_next/") && !/\.[a-z0-9]+$/i.test(pathname) && gateCookieNeedsRenewal(req.cookies.get(GATE_COOKIE)?.value)) {
    const fresh = await signGateCookie(password);
    res.cookies.set(GATE_COOKIE, fresh.value, gateCookieOptions(fresh.expiresAt));
  }
  return res;
}

/**
 * 改善ループ 5: ログインして いない 端末で 子どもの 画面を ひらいた。
 *  - ログインした ことが ある（eq_account）→ ログインが きれた。おためしを はじめずに /who で ログインを おねがいする
 *  - はじめての 端末 → おためしの cookie を ここで 1つ 入れる。まえは 画面の いくつもの API が cookie なしで 同時に とどき、
 *    それぞれが おためし学習者を つくった（DB の 行は これまでどおり API が つくる・おなじ cookie なら 1人）
 */
function childPage(req: NextRequest): NextResponse | null {
  if (req.method !== "GET" || !isChildPage(req.nextUrl.pathname) || req.cookies.get("eq_session")?.value) return null;
  if (req.cookies.get(ACCOUNT_MARK_COOKIE)?.value) {
    const to = req.nextUrl.clone();
    to.pathname = "/who";
    // loop133: ログインの あと ひらこうと した 画面に もどれる ように（まえは いつも マップ）
    const next = safeAfterWho(req.nextUrl.pathname);
    to.search = next ? `?next=${encodeURIComponent(next)}` : "";
    return NextResponse.redirect(to, 307);
  }
  if (req.cookies.get("eq_trial_learner")?.value) return null;
  const bytes = crypto.getRandomValues(new Uint8Array(32));
  const token = btoa(String.fromCharCode(...bytes)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  const res = NextResponse.next();
  res.cookies.set("eq_trial_learner", token, { httpOnly: true, secure: cookieSecure(), sameSite: "lax", path: "/", maxAge: 60 * 60 * 24 * 400 });
  return res;
}

// 合い言葉が 入って いるときは 画面・JS・画像も 守るので すべての パスで 動かす
export const config = { matcher: "/:path*" };
