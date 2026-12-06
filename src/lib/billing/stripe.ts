/**
 * FINAL 8: Stripe の REST API を fetch で よぶ 小さな クライアント（SDK を 入れない: 関数の サイズを ふやさない・つかう 所は 少ない）。
 *  - リクエストは application/x-www-form-urlencoded（Stripe の 形）。キーは Authorization ヘッダーだけ。ログに 出さない
 *  - webhook の 署名（Stripe-Signature: t=…,v1=…）を HMAC-SHA256 で たしかめる（5分より 古い ものは うけつけない）
 *  - Stripe の API の 版が ちがっても うごく ように、current_period_end は subscription と items の どちらからでも よむ
 */
import { createHmac, timingSafeEqual } from "node:crypto";

const API = "https://api.stripe.com/v1";
export const SIGNATURE_TOLERANCE_SEC = 300;

export class StripeApiError extends Error {
  constructor(public readonly status: number, public readonly stripeCode: string | null, public readonly stripeType: string | null) {
    super(`stripe ${status}${stripeType ? ` ${stripeType}` : ""}${stripeCode ? ` ${stripeCode}` : ""}`);
    this.name = "StripeApiError";
  }
}

type ParamValue = string | number | boolean | null | undefined | Params | Array<string | Params>;
interface Params { [key: string]: ParamValue }

/** { a: { b: 1 }, c: [ { d: 2 } ] } → a[b]=1&c[0][d]=2 */
export function encodeForm(params: Params, prefix = ""): string {
  const out: string[] = [];
  const add = (key: string, v: unknown) => {
    if (v === undefined || v === null) return;
    if (Array.isArray(v)) v.forEach((x, i) => add(`${key}[${i}]`, x));
    else if (typeof v === "object") for (const [k, x] of Object.entries(v as Params)) add(`${key}[${k}]`, x);
    else out.push(`${encodeURIComponent(key)}=${encodeURIComponent(String(v))}`);
  };
  for (const [k, v] of Object.entries(params)) add(prefix ? `${prefix}[${k}]` : k, v);
  return out.join("&");
}

export type FetchLike = (url: string, init: RequestInit) => Promise<Response>;

export interface StripeClientOptions {
  secretKey: string;
  fetchImpl?: FetchLike;
  timeoutMs?: number;
}

/** 申し込みボタンの 下に 出す 文（Stripe の 上限 1,200 文字。会社名は 入れない） */
export const CHECKOUT_SUBMIT_MESSAGE =
  "月額プランは、解約するまで毎月自動で更新されます。無料体験中に申し込んだ場合、無料体験が終わるまで請求はありません。" +
  "解約は「おうちの方」のページの「お支払いの管理・解約」からいつでもでき、その時点の契約期間の終わりで終了します（日割りの返金はありません）。";

export function stripeClient({ secretKey, fetchImpl = fetch, timeoutMs = 15_000 }: StripeClientOptions) {
  async function call<T>(method: "GET" | "POST" | "DELETE", path: string, params: Params = {}, opts: { idempotencyKey?: string } = {}): Promise<T> {
    const body = encodeForm(params);
    const url = method === "GET" && body ? `${API}${path}?${body}` : `${API}${path}`;
    const headers: Record<string, string> = { authorization: `Bearer ${secretKey}` };
    if (method !== "GET") headers["content-type"] = "application/x-www-form-urlencoded";
    if (opts.idempotencyKey) headers["idempotency-key"] = opts.idempotencyKey;
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), timeoutMs);
    try {
      const res = await fetchImpl(url, { method, headers, body: method === "GET" ? undefined : body, signal: ctrl.signal });
      const json = (await res.json().catch(() => null)) as { error?: { code?: string; type?: string } } | null;
      if (!res.ok) throw new StripeApiError(res.status, json?.error?.code ?? null, json?.error?.type ?? null);
      return json as T;
    } finally {
      clearTimeout(timer);
    }
  }

  return {
    createCustomer: (p: { parentId: string; email: string | null }) =>
      call<{ id: string }>("POST", "/customers", { email: p.email ?? undefined, metadata: { parentId: p.parentId } }, { idempotencyKey: `customer-${p.parentId}` }),
    createCheckoutSession: (p: { parentId: string; customerId: string; priceId: string; trialEnd: number | null; allowPromotionCodes?: boolean; successUrl: string; cancelUrl: string }) =>
      call<{ id: string; url: string }>("POST", "/checkout/sessions", {
        mode: "subscription",
        customer: p.customerId,
        client_reference_id: p.parentId,
        line_items: [{ price: p.priceId, quantity: "1" }],
        locale: "ja",
        // おためし中でも カードを 登録してもらう（おためしの あと 自動で つづく。解約は いつでも ポータルから）
        payment_method_collection: "always",
        subscription_data: { metadata: { parentId: p.parentId }, trial_end: p.trialEnd ?? undefined },
        // FINAL 9: 特商法の「最終確認画面」（申し込みボタンの ある 画面）にも 自動更新・解約・返金を 出す（docs/final/research.md の 5）
        custom_text: { submit: { message: CHECKOUT_SUBMIT_MESSAGE } },
        allow_promotion_codes: p.allowPromotionCodes ? "true" : undefined,
        metadata: { parentId: p.parentId },
        success_url: p.successUrl,
        cancel_url: p.cancelUrl,
      }),
    createPortalSession: (p: { customerId: string; returnUrl: string }) =>
      call<{ id: string; url: string }>("POST", "/billing_portal/sessions", { customer: p.customerId, return_url: p.returnUrl }),
    getSubscription: (id: string) => call<StripeSubscription>("GET", `/subscriptions/${encodeURIComponent(id)}`),
    /** すぐに 止める（退会の とき）。日割りの 返金は しない */
    cancelSubscription: (id: string) => call<StripeSubscription>("DELETE", `/subscriptions/${encodeURIComponent(id)}`),
  };
}

export type StripeClient = ReturnType<typeof stripeClient>;

export interface StripeSubscription {
  id: string;
  object: "subscription";
  customer: string | { id: string };
  status: string;
  cancel_at_period_end?: boolean;
  current_period_end?: number | null;
  trial_end?: number | null;
  metadata?: Record<string, string>;
  items?: { data?: Array<{ price?: { id?: string } | null; current_period_end?: number | null }> };
}

export function subscriptionFields(sub: StripeSubscription) {
  const item = sub.items?.data?.[0];
  const periodEnd = sub.current_period_end ?? item?.current_period_end ?? null;
  return {
    customerId: typeof sub.customer === "string" ? sub.customer : sub.customer?.id ?? null,
    priceId: item?.price?.id ?? null,
    currentPeriodEnd: periodEnd ? new Date(periodEnd * 1000) : null,
    trialEnd: sub.trial_end ? new Date(sub.trial_end * 1000) : null,
    cancelAtPeriodEnd: !!sub.cancel_at_period_end,
    parentId: sub.metadata?.parentId ?? null,
  };
}

/** Stripe-Signature を たしかめる。raw は 受けとった バイト列 そのもの（JSON に してから 文字列に もどさない） */
export function verifyStripeSignature(raw: Buffer | string, header: string | null, secret: string, nowSec = Math.floor(Date.now() / 1000)): boolean {
  if (!header || !secret) return false;
  let t: number | null = null;
  const v1: string[] = [];
  for (const part of header.split(",")) {
    const i = part.indexOf("=");
    if (i < 0) continue;
    const k = part.slice(0, i).trim();
    const v = part.slice(i + 1).trim();
    if (k === "t" && /^\d{1,12}$/.test(v)) t = Number(v);
    else if (k === "v1" && /^[0-9a-f]{64}$/.test(v)) v1.push(v);
  }
  if (t === null || v1.length === 0) return false;
  if (Math.abs(nowSec - t) > SIGNATURE_TOLERANCE_SEC) return false;
  const payload = Buffer.concat([Buffer.from(`${t}.`, "utf8"), Buffer.isBuffer(raw) ? raw : Buffer.from(raw, "utf8")]);
  const expected = createHmac("sha256", secret).update(payload).digest();
  return v1.some((sig) => {
    const got = Buffer.from(sig, "hex");
    return got.length === expected.length && timingSafeEqual(got, expected);
  });
}

/** テスト用: 正しい 署名ヘッダーを 作る */
export function signStripePayload(raw: string, secret: string, t = Math.floor(Date.now() / 1000)): string {
  return `t=${t},v1=${createHmac("sha256", secret).update(`${t}.${raw}`).digest("hex")}`;
}
