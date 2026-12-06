import { requireParentArea } from "@/lib/auth";
import { authOk, tooManyAttempts, withAuthApi } from "@/lib/auth/api";
import { billingLimiter } from "@/lib/auth/rateLimit";
import { billingConfig } from "@/lib/billing/config";
import { billingBaseUrl, billingErrorResponse } from "@/lib/billing/http";
import { createCheckout } from "@/lib/billing/service";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * POST /api/billing/checkout — FINAL 8: 月額プランの 申し込み画面（Stripe Checkout）の URL を かえす。
 *  - ログイン ＋ 暗証番号（おうちの方の ページ）。課金が 無効なら 503
 *  - おためしが のこって いれば その日まで 請求しない（trial_end）。すでに 申し込みずみなら 409
 *  - 同じ 保護者で 10分に 10回まで
 */
export const POST = withAuthApi("billing-checkout", async (req) => {
  const ctx = await requireParentArea();
  const limit = await billingLimiter.hit(ctx.parent.id);
  if (!limit.ok) return tooManyAttempts(limit.retryAfterSec);
  const cfg = billingConfig();
  try {
    const url = await createCheckout(ctx.parent.id, billingBaseUrl(req, cfg), { cfg });
    return authOk({ url });
  } catch (e) {
    const r = billingErrorResponse(e);
    if (r) return r;
    throw e;
  }
});
