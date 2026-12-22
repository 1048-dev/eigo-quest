import { requireParentArea } from "@/lib/auth";
import { authFail, CHILD_NOT_FOUND_JA, tooManyAttempts, withAuthApi } from "@/lib/auth/api";
import { parentReportLimiter } from "@/lib/auth/rateLimit";
import { isValidMonth, monthOf, reportAsOf, withSavedSummary } from "@/lib/report/monthlyReport";
import { renderReportPdf } from "@/lib/report/pdf";
import { reportContentDisposition } from "@/lib/report/fileName";
import { buildReportForChild, savedReportNumbers } from "@/lib/services/monthlyDeliveryService";
import { getOwnedChild } from "@/lib/services/parentService";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
/** 日本語フォントの 埋め込みで 数秒 かかる ことが ある */
export const maxDuration = 30;

/**
 * GET /api/parent/report?child=<id>&month=YYYY-MM — FINAL 7: 保護者ページから 学習レポート（A4 1ページ）を その場で 作って ひらく。
 *  - ログイン ＋ 暗証番号（おうちの方の ページ）が 必要。ほかの 家の 子・知らない id → 404
 *  - 月は 今月 まで（先の 月は 400）。どこにも 置かない（LINE の /d/<token> と おなじ 作り方）
 *  - 同じ 保護者で 10分に 20回まで
 *  - 改善ループ 6: リンクから タブで ひらいて だめだった とき（暗証番号の 時間ぎれ など）は、JSON では なく /parent?pdf=retry へ
 */
export const GET = async (req: Request, ctx: unknown) => {
  const res = await reportPdf(req, ctx);
  if (res.ok || !req.headers.get("accept")?.includes("text/html")) return res;
  return new Response(null, { status: 303, headers: { location: `/parent?pdf=${res.status === 429 ? "many" : "retry"}`, "cache-control": "no-store" } });
};

const reportPdf = withAuthApi("parent-report", async (req) => {
  const ctx = await requireParentArea();
  const url = new URL(req.url);
  const childId = url.searchParams.get("child") ?? "";
  const month = url.searchParams.get("month") ?? "";
  const now = new Date();
  if (!isValidMonth(month) || month > monthOf(now)) return authFail("月の指定が正しくありません。", 400, "INVALID");
  const child = childId ? await getOwnedChild(ctx.parent.id, childId) : null;
  if (!child) return authFail(CHILD_NOT_FOUND_JA, 404, "NOT_FOUND");
  const limit = await parentReportLimiter.hit(ctx.parent.id);
  if (!limit.ok) return tooManyAttempts(limit.retryAfterSec);
  // 改善ループ 129: すぎた 月は その 月の おわり までの きろく（LINE で とどいた レポートと おなじ 数に ちかづける）
  const report = await buildReportForChild(child.id, month, reportAsOf(month, now), now);
  if (!report) return authFail(CHILD_NOT_FOUND_JA, 404, "NOT_FOUND");
  // loop143: すぎた 月は おくった ときの 数（力の バー・思い出せる 割合・連続）を つかう（LINE の PDF と おなじ）
  const saved = month < monthOf(now) ? await savedReportNumbers(child.id, month) : {};
  const { bytes } = await renderReportPdf(withSavedSummary(report, saved));
  return new Response(new Uint8Array(bytes), {
    headers: {
      "cache-control": "private, no-store",
      "x-robots-tag": "noindex, nofollow",
      "x-content-type-options": "nosniff",
      "content-type": "application/pdf",
      "content-length": String(bytes.length),
      // loop139: きょうだいの レポートが おなじ 名前に ならない ように 子の 名前を 入れる
      "content-disposition": reportContentDisposition(month, child.nickname, child.id),
    },
  });
});
