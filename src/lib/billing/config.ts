/**
 * FINAL 8: 課金（Stripe）の 設定。サーバー だけで 読む（キーは ブラウザに 出さない）。
 *
 * 課金が うごくのは つぎが そろった ときだけ（それ以外は いままでどおり「料金なし」で ぜんぶ つかえる）:
 *   BILLING_ENABLED=1 ・ STRIPE_SECRET_KEY（sk_test_… / rk_test_…）・ STRIPE_WEBHOOK_SECRET（whsec_…）・ STRIPE_PRICE_ID（price_…）
 * 本番の キー（sk_live_ / rk_live_）は STRIPE_ALLOW_LIVE=1 が ない かぎり つかわない（テストモードで たしかめてから 切りかえる）。
 *
 * webhook と 退会の ときの サブスク停止は BILLING_ENABLED が 0 でも キーが あれば うごく
 * （スイッチを 切っても、すでに 申し込んだ 家族の 状態は 正しく のこし、退会した 人に 請求しない ため）。
 */

export const DEFAULT_TRIAL_DAYS = 14;
export const MAX_TRIAL_DAYS = 60;

export type StripeKeyMode = "test" | "live" | "invalid" | "missing";

export interface BillingConfig {
  /** 申し込み画面・ポータル・プランの 制限を つかうか */
  enabled: boolean;
  /** なぜ 無効か（運営の 画面・ログ 用。秘密は 入れない） */
  disabledReason: string | null;
  /** Stripe の API を よべるか（webhook・退会の ときの 停止） */
  apiReady: boolean;
  keyMode: StripeKeyMode;
  secretKey: string | null;
  webhookSecret: string | null;
  priceId: string | null;
  trialDays: number;
  /** 課金を はじめた 日。これより 前に 登録した 家族の おためしは この日から 数える */
  startsAt: Date | null;
  /** 料金ページに 出す 月額（税込・円）。空なら「準備中」 */
  priceJpy: number | null;
  /** FINAL 9: 申し込み画面に プロモーションコードの 入力らんを 出すか（BILLING_PROMO_CODES=1。はじめの 家族むけの 割引など。コードは ダッシュボードで 作る） */
  promotionCodes: boolean;
  appBaseUrl: string | null;
}

export function stripeKeyMode(key: string | undefined | null, allowLive: boolean): StripeKeyMode {
  const k = (key ?? "").trim();
  if (!k) return "missing";
  if (/^(sk|rk)_test_[A-Za-z0-9]+$/.test(k)) return "test";
  if (/^(sk|rk)_live_[A-Za-z0-9]+$/.test(k)) return allowLive ? "live" : "invalid";
  return "invalid";
}

function parseIntOrNull(v: string | undefined): number | null {
  const s = (v ?? "").trim();
  if (!/^\d{1,7}$/.test(s)) return null;
  return Number(s);
}

function parseDateOrNull(v: string | undefined): Date | null {
  const s = (v ?? "").trim();
  if (!s) return null;
  const d = new Date(s);
  return Number.isNaN(d.getTime()) ? null : d;
}

export function billingConfig(env: Record<string, string | undefined> = process.env): BillingConfig {
  const allowLive = env.STRIPE_ALLOW_LIVE === "1";
  const keyMode = stripeKeyMode(env.STRIPE_SECRET_KEY, allowLive);
  const secretKey = keyMode === "test" || keyMode === "live" ? env.STRIPE_SECRET_KEY!.trim() : null;
  const webhookSecret = /^whsec_[A-Za-z0-9+/=_-]+$/.test((env.STRIPE_WEBHOOK_SECRET ?? "").trim()) ? env.STRIPE_WEBHOOK_SECRET!.trim() : null;
  const priceId = /^price_[A-Za-z0-9]+$/.test((env.STRIPE_PRICE_ID ?? "").trim()) ? env.STRIPE_PRICE_ID!.trim() : null;
  const days = parseIntOrNull(env.BILLING_TRIAL_DAYS);
  const trialDays = days == null ? DEFAULT_TRIAL_DAYS : Math.min(MAX_TRIAL_DAYS, days);
  const flag = env.BILLING_ENABLED === "1";

  let disabledReason: string | null = null;
  if (!flag) disabledReason = "BILLING_ENABLED が 1 では ありません";
  else if (keyMode === "missing") disabledReason = "STRIPE_SECRET_KEY が ありません";
  else if (keyMode === "invalid") disabledReason = "STRIPE_SECRET_KEY の 形が ちがうか、本番キーです（本番は STRIPE_ALLOW_LIVE=1 が 必要）";
  else if (!webhookSecret) disabledReason = "STRIPE_WEBHOOK_SECRET が ありません";
  else if (!priceId) disabledReason = "STRIPE_PRICE_ID が ありません";

  const base = (env.APP_BASE_URL ?? "").trim().replace(/\/+$/, "");
  return {
    enabled: disabledReason === null,
    disabledReason,
    apiReady: secretKey !== null,
    keyMode,
    secretKey,
    webhookSecret,
    priceId,
    trialDays,
    startsAt: parseDateOrNull(env.BILLING_STARTS_AT),
    priceJpy: parseIntOrNull(env.BILLING_PRICE_JPY),
    promotionCodes: env.BILLING_PROMO_CODES === "1",
    appBaseUrl: /^https?:\/\/[^\s/]+$/.test(base) ? base : null,
  };
}
