import { requireParentArea } from "@/lib/auth";
import { authOk, tooManyAttempts, withAuthApi } from "@/lib/auth/api";
import { billingLimiter } from "@/lib/auth/rateLimit";
import { billingConfig } from "@/lib/billing/config";
import { billingBaseUrl, billingErrorResponse } from "@/lib/billing/http";
import { createPortal } from "@/lib/billing/service";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * POST /api/billing/portal — FINAL 8: お支払いの 管理（カードの 変更・領収書・解約）＝ Stripe の カスタマーポータルの URL。
 * ログイン ＋ 暗証番号。申し込んだ ことが ない（顧客が ない）なら 409。同じ 保護者で 10分に 10回まで。
 */
export const POST = withAuthApi("billing-portal", async (req) => {
  const ctx = await requireParentArea();
  const limit = await billingLimiter.hit(ctx.parent.id);
  if (!limit.ok) return tooManyAttempts(limit.retryAfterSec);
  const cfg = billingConfig();
  try {
    const url = await createPortal(ctx.parent.id, billingBaseUrl(req, cfg), { cfg });
    return authOk({ url });
  } catch (e) {
    const r = billingErrorResponse(e);
    if (r) return r;
    throw e;
  }
});
