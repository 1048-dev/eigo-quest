import { requireParentArea } from "@/lib/auth";
import { authFail, authOk, withAuthApi } from "@/lib/auth/api";
import { planLabelJa } from "@/lib/billing/access";
import { billingConfig } from "@/lib/billing/config";
import { getPlanState } from "@/lib/billing/service";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** GET /api/billing/status — FINAL 8: おうちの方の ページの「ご利用プラン」（ログイン ＋ 暗証番号） */
export const GET = withAuthApi("billing-status", async () => {
  const ctx = await requireParentArea();
  const cfg = billingConfig();
  const r = await getPlanState(ctx.parent.id, { cfg });
  if (!r) return authFail("アカウントが見つかりません。", 404, "NOT_FOUND");
  const s = r.state;
  return authOk({
    billing: {
      enabled: cfg.enabled,
      kind: s.kind,
      labelJa: planLabelJa(s),
      endsAt: s.kind === "trial" ? s.endsAt.toISOString() : null,
      daysLeft: s.kind === "trial" ? s.daysLeft : null,
      subscribed: s.kind === "active" || s.kind === "past_due" || (s.kind === "trial" && s.subscribed),
      canCheckout: r.canCheckout,
      canManage: cfg.enabled && r.hasCustomer,
      trialDays: cfg.trialDays,
      priceJpy: cfg.priceJpy,
      testMode: cfg.keyMode === "test",
    },
  });
});
