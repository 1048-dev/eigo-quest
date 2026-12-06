/** FINAL 8: 課金の API の 共通（エラーの 文言・もどり先の URL） */
import { authFail } from "@/lib/auth/api";
import type { BillingConfig } from "./config";
import { BillingError } from "./service";
import { StripeApiError } from "./stripe";

export const BILLING_DISABLED_JA = "現在、お申し込みの受付は準備中です。";

/** もどり先: APP_BASE_URL（本番）→ リクエストの オリジン（開発） */
export function billingBaseUrl(req: Request, cfg: Pick<BillingConfig, "appBaseUrl">): string {
  return cfg.appBaseUrl ?? new URL(req.url).origin;
}

export function billingErrorResponse(e: unknown): Response | null {
  if (e instanceof BillingError) {
    switch (e.code) {
      case "DISABLED":
        return authFail(BILLING_DISABLED_JA, 503, "BILLING_DISABLED");
      case "ALREADY_SUBSCRIBED":
        return authFail("すでにお申し込みずみです。「お支払いの管理・解約」から確認できます。", 409, "ALREADY_SUBSCRIBED");
      case "NO_CUSTOMER":
        return authFail("お支払いの登録がまだありません。", 409, "NO_CUSTOMER");
      case "NOT_FOUND":
        return authFail("アカウントが見つかりません。", 404, "NOT_FOUND");
    }
  }
  if (e instanceof StripeApiError) {
    console.error(`[billing] ${e.message}`);
    return authFail("お支払いサービスにつながりませんでした。時間をおいてもう一度お試しください。", 502, "STRIPE_ERROR");
  }
  if ((e as { name?: string } | null)?.name === "AbortError") {
    return authFail("お支払いサービスにつながりませんでした。時間をおいてもう一度お試しください。", 504, "STRIPE_TIMEOUT");
  }
  return null;
}
