/**
 * FINAL 8: Stripe の 月額課金（テストモード・フラグで 無効）。
 *  - 設定: スイッチ・キーの 形（本番キーは ことわる）・無料体験の 日数
 *  - プランの 状態（無料体験 → 申し込み → active / past_due / 解約）と 子どもが あそべるか
 *  - webhook の 署名・同じ イベントは 1回・Stripe から 取りなおして 書く
 *  - API: 申し込み（無料体験の のこりまで 請求しない・2回目は 無料体験なし）・ポータル・状態・退会で サブスク停止
 * Stripe には つながない（fetch の モック）。
 */
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { CookieJar, FakeDb } from "./helpers/fakePrisma";

const db = new FakeDb();
const jar = new CookieJar();
vi.mock("next/headers", () => ({ cookies: async () => jar }));
vi.mock("@/lib/db", () => ({ prisma: db.client(), isDbUp: async () => true, markDbDown: () => {} }));

const C = await import("@/lib/billing/config");
const A = await import("@/lib/billing/access");
const S = await import("@/lib/billing/stripe");
const P = await import("@/lib/billing/pricing");
const svc = await import("@/lib/billing/service");
const register = await import("@/app/api/auth/register/route");
const children = await import("@/app/api/children/route");
const select = await import("@/app/api/children/[id]/select/route");
const checkout = await import("@/app/api/billing/checkout/route");
const portal = await import("@/app/api/billing/portal/route");
const status = await import("@/app/api/billing/status/route");
const webhook = await import("@/app/api/stripe/webhook/route");
const account = await import("@/app/api/parent/account/route");
const { resetAllLimiters } = await import("@/lib/auth/rateLimit");
const { isGateExempt } = await import("@/lib/siteGate");

const KEY = "sk_test_notarealkey123";
const WHSEC = "whsec_notarealsecret";
const PRICE = "price_test123";
const DAY = 86_400_000;

function enable(on = true) {
  vi.stubEnv("BILLING_ENABLED", on ? "1" : "");
  vi.stubEnv("STRIPE_SECRET_KEY", KEY);
  vi.stubEnv("STRIPE_WEBHOOK_SECRET", WHSEC);
  vi.stubEnv("STRIPE_PRICE_ID", PRICE);
  vi.stubEnv("APP_BASE_URL", "https://app.example.test");
  vi.stubEnv("BILLING_TRIAL_DAYS", "");
  vi.stubEnv("BILLING_STARTS_AT", "");
}

// ---- にせの Stripe ----------------------------------------------------------
type Sub = { id: string; customer: string; status: string; cancel_at_period_end: boolean; trial_end: number | null; metadata: Record<string, string>; items: { data: { price: { id: string }; current_period_end: number }[] } };
const stripe = {
  subs: new Map<string, Sub>(),
  calls: [] as { method: string; path: string; body: URLSearchParams; headers: Record<string, string> }[],
  customerSeq: 0,
  failNext: false,
};
const fetchMock = vi.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
  const url = new URL(String(input));
  const method = init?.method ?? "GET";
  const body = new URLSearchParams(typeof init?.body === "string" ? init.body : url.search.slice(1));
  stripe.calls.push({ method, path: url.pathname, body, headers: (init?.headers ?? {}) as Record<string, string> });
  if (stripe.failNext) { stripe.failNext = false; return Response.json({ error: { type: "api_error" } }, { status: 500 }); }
  if (method === "POST" && url.pathname === "/v1/customers") return Response.json({ id: `cus_test${++stripe.customerSeq}` });
  if (method === "POST" && url.pathname === "/v1/checkout/sessions") return Response.json({ id: "cs_test_1", url: "https://checkout.stripe.com/c/pay/cs_test_1" });
  if (method === "POST" && url.pathname === "/v1/billing_portal/sessions") return Response.json({ id: "bps_1", url: "https://billing.stripe.com/p/session/test_1" });
  const m = url.pathname.match(/^\/v1\/subscriptions\/(.+)$/);
  if (m) {
    const sub = stripe.subs.get(decodeURIComponent(m[1]!));
    if (!sub) return Response.json({ error: { type: "invalid_request_error", code: "resource_missing" } }, { status: 404 });
    if (method === "DELETE") sub.status = "canceled";
    return Response.json({ object: "subscription", ...sub });
  }
  return Response.json({ error: { type: "invalid_request_error" } }, { status: 400 });
});

function makeSub(id: string, customer: string, parentId: string, over: Partial<Sub> = {}): Sub {
  const sub: Sub = {
    id, customer, status: "trialing", cancel_at_period_end: false, trial_end: Math.floor((Date.now() + 10 * DAY) / 1000), metadata: { parentId },
    items: { data: [{ price: { id: PRICE }, current_period_end: Math.floor((Date.now() + 10 * DAY) / 1000) }] }, ...over,
  };
  stripe.subs.set(id, sub);
  return sub;
}

beforeEach(() => {
  db.reset();
  jar.clear();
  resetAllLimiters();
  stripe.subs.clear();
  stripe.calls = [];
  stripe.customerSeq = 0;
  stripe.failNext = false;
  fetchMock.mockClear();
  vi.stubGlobal("fetch", fetchMock);
  vi.spyOn(console, "error").mockImplementation(() => {});
});
afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

type AnyHandler = (req: Request, ctx: never) => Promise<Response>;
async function call(handler: AnyHandler, method: string, body?: unknown, params: Record<string, string> = {}) {
  const req = new Request("http://localhost:3000/api/x", { method, headers: { "content-type": "application/json" }, body: body === undefined ? undefined : JSON.stringify(body) });
  const res = await handler(req, { params: Promise.resolve(params) } as never);
  const text = await res.text();
  return { status: res.status, body: text ? JSON.parse(text) : {} };
}
async function setup() {
  const r = await call(register.POST as AnyHandler, "POST", { email: "mama@example.com", password: "passw0rd-x", pin: "1234" });
  expect(r.status).toBe(201);
  const c = await call(children.POST as AnyHandler, "POST", { nickname: "はる", schoolGrade: 2 });
  expect(c.status).toBe(201);
  const parent = db.table("parent")[0]!;
  return { parent, parentId: parent.id as string, childId: c.body.child.id as string };
}
async function postWebhook(event: unknown, sig?: string | null) {
  const raw = JSON.stringify(event);
  const header = sig === undefined ? S.signStripePayload(raw, WHSEC) : sig;
  const res = await webhook.POST(new Request("http://localhost:3000/api/stripe/webhook", { method: "POST", body: raw, headers: { "content-type": "application/json", ...(header ? { "stripe-signature": header } : {}) } }));
  return { status: res.status, body: await res.json() };
}

// ---------------------------------------------------------------------------
describe("設定（BILLING_ENABLED と キー）", () => {
  it("なにも ない → 無効（いまの 試験公開と おなじ）", () => {
    const cfg = C.billingConfig({});
    expect(cfg.enabled).toBe(false);
    expect(cfg.apiReady).toBe(false);
    expect(cfg.trialDays).toBe(14);
    expect(cfg.priceJpy).toBeNull();
  });
  it("ぜんぶ そろうと 有効。どれかが 欠けると 無効で 理由が わかる", () => {
    const env = { BILLING_ENABLED: "1", STRIPE_SECRET_KEY: KEY, STRIPE_WEBHOOK_SECRET: WHSEC, STRIPE_PRICE_ID: PRICE };
    expect(C.billingConfig(env).enabled).toBe(true);
    expect(C.billingConfig(env).keyMode).toBe("test");
    expect(C.billingConfig({ ...env, BILLING_ENABLED: "" }).enabled).toBe(false);
    expect(C.billingConfig({ ...env, BILLING_ENABLED: "" }).apiReady).toBe(true); // webhook・退会の 停止は うごく
    expect(C.billingConfig({ ...env, STRIPE_PRICE_ID: "" }).disabledReason).toContain("STRIPE_PRICE_ID");
    expect(C.billingConfig({ ...env, STRIPE_WEBHOOK_SECRET: "nope" }).enabled).toBe(false);
  });
  it("本番キーは STRIPE_ALLOW_LIVE=1 が ないと つかわない", () => {
    const env = { BILLING_ENABLED: "1", STRIPE_SECRET_KEY: "sk_live_abc123", STRIPE_WEBHOOK_SECRET: WHSEC, STRIPE_PRICE_ID: PRICE };
    expect(C.billingConfig(env).enabled).toBe(false);
    expect(C.billingConfig(env).secretKey).toBeNull();
    expect(C.billingConfig({ ...env, STRIPE_ALLOW_LIVE: "1" }).enabled).toBe(true);
    expect(C.stripeKeyMode("pk_test_abc", false)).toBe("invalid"); // 公開キーは まちがい
    expect(C.stripeKeyMode("rk_test_abc", false)).toBe("test");
  });
  it("無料体験の 日数・価格・開始日", () => {
    expect(C.billingConfig({ BILLING_TRIAL_DAYS: "7" }).trialDays).toBe(7);
    expect(C.billingConfig({ BILLING_TRIAL_DAYS: "0" }).trialDays).toBe(0);
    expect(C.billingConfig({ BILLING_TRIAL_DAYS: "999" }).trialDays).toBe(60);
    expect(C.billingConfig({ BILLING_TRIAL_DAYS: "abc" }).trialDays).toBe(14);
    expect(C.billingConfig({ BILLING_PRICE_JPY: "1980" }).priceJpy).toBe(1980);
    expect(C.billingConfig({ BILLING_PRICE_JPY: "1,980" }).priceJpy).toBeNull();
    expect(C.billingConfig({}).promotionCodes).toBe(false);
    expect(C.billingConfig({ BILLING_PROMO_CODES: "1" }).promotionCodes).toBe(true);
    expect(C.billingConfig({ BILLING_STARTS_AT: "2027-01-15T00:00:00+09:00" }).startsAt?.toISOString()).toBe("2027-01-14T15:00:00.000Z");
  });
});

describe("プランの 状態", () => {
  const cfg = { enabled: true, trialDays: 14, startsAt: null };
  const now = new Date("2027-01-20T00:00:00Z");
  const base = { createdAt: new Date("2027-01-10T00:00:00Z"), subscriptionStatus: "TRIALING" as const, stripeSubscriptionId: null, trialEndsAt: null, currentPeriodEnd: null, cancelAtPeriodEnd: false };

  it("課金が 無効なら free（だれでも あそべる）", () => {
    expect(A.planState({ ...base, createdAt: new Date("2020-01-01") }, { ...cfg, enabled: false }, now)).toEqual({ kind: "free" });
  });
  it("申し込み前: 登録日 ＋ 14日 までは 無料体験、すぎたら ended", () => {
    const s = A.planState(base, cfg, now);
    expect(s).toMatchObject({ kind: "trial", subscribed: false, daysLeft: 4 });
    expect(A.hasAccess(s)).toBe(true);
    const late = A.planState(base, cfg, new Date("2027-01-25T00:00:00Z"));
    expect(late).toEqual({ kind: "ended", reason: "trial" });
    expect(A.hasAccess(late)).toBe(false);
  });
  it("BILLING_STARTS_AT より 前に 登録した 家族は その日から 数える", () => {
    const old = { ...base, createdAt: new Date("2026-06-01T00:00:00Z") };
    expect(A.planState(old, cfg, now).kind).toBe("ended");
    expect(A.planState(old, { ...cfg, startsAt: new Date("2027-01-15T00:00:00Z") }, now)).toMatchObject({ kind: "trial", daysLeft: 9 });
  });
  it("Stripe の 状態ごと", () => {
    const sub = { ...base, stripeSubscriptionId: "sub_1", currentPeriodEnd: new Date("2027-02-24T00:00:00Z") };
    // Stripe の おためし中は current_period_end ＝ trial_end（はじめての 請求の 日）。loop138: その 日を 出す
    expect(A.planState({ ...sub, subscriptionStatus: "TRIALING", trialEndsAt: new Date("2027-01-24T00:00:00Z"), currentPeriodEnd: new Date("2027-01-24T00:00:00Z") }, cfg, now)).toMatchObject({ kind: "trial", subscribed: true, daysLeft: 4 });
    expect(A.planState({ ...sub, subscriptionStatus: "ACTIVE" }, cfg, now)).toMatchObject({ kind: "active", cancelAtPeriodEnd: false });
    const pd = A.planState({ ...sub, subscriptionStatus: "PAST_DUE" }, cfg, now);
    expect(pd.kind).toBe("past_due");
    expect(A.hasAccess(pd)).toBe(true); // カードの 失敗中も 学習は 止めない
    // 無料体験中に 申し込んで すぐ 解約 → 無料体験の おわりまでは つかえる
    expect(A.planState({ ...sub, subscriptionStatus: "CANCELED" }, cfg, now)).toMatchObject({ kind: "trial", subscribed: false });
    expect(A.planState({ ...sub, subscriptionStatus: "CANCELED" }, cfg, new Date("2027-03-01T00:00:00Z"))).toEqual({ kind: "ended", reason: "canceled" });
  });
  it("申し込み画面の trial_end: のこりの 日まで。49時間より 短ければ 49時間後。おわって いれば なし", () => {
    expect(A.checkoutTrialEnd(base, cfg, now)).toBe(Date.parse("2027-01-24T00:00:00Z") / 1000);
    const almost = new Date("2027-01-23T12:00:00Z");
    expect(A.checkoutTrialEnd(base, cfg, almost)).toBe(Math.ceil((almost.getTime() + A.MIN_STRIPE_TRIAL_MS) / 1000));
    expect(A.checkoutTrialEnd(base, cfg, new Date("2027-01-25T00:00:00Z"))).toBeNull();
  });
  it("Stripe の status の 対応", () => {
    expect(A.mapStripeStatus("trialing")).toBe("TRIALING");
    expect(A.mapStripeStatus("active")).toBe("ACTIVE");
    expect(A.mapStripeStatus("past_due")).toBe("PAST_DUE");
    expect(A.mapStripeStatus("unpaid")).toBe("PAST_DUE");
    expect(A.mapStripeStatus("canceled")).toBe("CANCELED");
    expect(A.mapStripeStatus("incomplete")).toBeNull();
    expect(A.mapStripeStatus("whatever")).toBeNull();
  });
  it("文言は 日本時間の 日付", () => {
    expect(A.formatDateJa(new Date("2027-01-23T16:00:00Z"))).toBe("2027年1月24日");
    expect(A.planLabelJa({ kind: "trial", endsAt: new Date("2027-01-23T16:00:00Z"), daysLeft: 4, subscribed: false })).toContain("2027年1月24日 01:00まで"); // loop135: 時刻まで
    expect(A.planLabelJa({ kind: "free" })).toContain("料金はかかっていません");
  });
});

describe("Stripe の 部品", () => {
  it("フォームの 形（入れ子・配列）", () => {
    expect(S.encodeForm({ a: "1", b: { c: "x y" }, d: [{ e: "2" }], n: undefined })).toBe("a=1&b%5Bc%5D=x%20y&d%5B0%5D%5Be%5D=2");
  });
  it("webhook の 署名: 正しい・書きかえ・古い・ちがう 秘密", () => {
    const raw = JSON.stringify({ id: "evt_1" });
    const now = 1_800_000_000;
    const sig = S.signStripePayload(raw, WHSEC, now);
    expect(S.verifyStripeSignature(Buffer.from(raw), sig, WHSEC, now)).toBe(true);
    expect(S.verifyStripeSignature(Buffer.from(raw + " "), sig, WHSEC, now)).toBe(false);
    expect(S.verifyStripeSignature(Buffer.from(raw), sig, WHSEC, now + 301)).toBe(false);
    expect(S.verifyStripeSignature(Buffer.from(raw), sig, "whsec_other", now)).toBe(false);
    expect(S.verifyStripeSignature(Buffer.from(raw), null, WHSEC, now)).toBe(false);
    expect(S.verifyStripeSignature(Buffer.from(raw), "t=abc,v1=zz", WHSEC, now)).toBe(false);
    // ローテーション中は v1 が 2つ（どちらかが 合えば よい）
    expect(S.verifyStripeSignature(Buffer.from(raw), `${sig},v1=${"0".repeat(64)}`, WHSEC, now)).toBe(true);
  });
  it("API の 版が ちがっても current_period_end を よむ", () => {
    const f = S.subscriptionFields({ id: "sub_1", object: "subscription", customer: { id: "cus_1" }, status: "active", current_period_end: 1_800_000_000 });
    expect(f.customerId).toBe("cus_1");
    expect(f.currentPeriodEnd?.getTime()).toBe(1_800_000_000_000);
    const g = S.subscriptionFields({ id: "sub_1", object: "subscription", customer: "cus_1", status: "active", items: { data: [{ price: { id: PRICE }, current_period_end: 1_900_000_000 }] } });
    expect(g.priceId).toBe(PRICE);
    expect(g.currentPeriodEnd?.getTime()).toBe(1_900_000_000_000);
  });
  it("invoice の サブスク id（古い 版と basil の 版）", () => {
    expect(svc.subscriptionIdOf({ id: "e", type: "invoice.payment_failed", data: { object: { subscription: "sub_a" } } })).toBe("sub_a");
    expect(svc.subscriptionIdOf({ id: "e", type: "invoice.paid", data: { object: { parent: { subscription_details: { subscription: "sub_b" } } } } })).toBe("sub_b");
    expect(svc.subscriptionIdOf({ id: "e", type: "customer.created", data: { object: { id: "cus_1" } } })).toBeNull();
  });
});

describe("料金ページの 中身", () => {
  it("価格が 決まるまでは 準備中・特商法の 項目が そろう", () => {
    expect(P.priceTextJa(null)).toContain("準備中");
    expect(P.priceTextJa(1980)).toBe("月額 1,980円（税込）");
    const labels = P.pricingRows({ priceJpy: null, trialDays: 14 }).map((r) => r.label);
    for (const l of ["料金", "無料体験", "支払い方法", "支払い時期", "契約期間", "解約", "返金"]) expect(labels).toContain(l);
    expect(P.pricingRows({ priceJpy: null, trialDays: 14 }).find((r) => r.label === "無料体験")!.value).toContain("14日間");
    expect(P.pricingRows({ priceJpy: null, trialDays: 0 }).find((r) => r.label === "無料体験")!.value).toContain("ありません");
  });
});

// ---------------------------------------------------------------------------
describe("API（課金が 無効なとき＝いまの 本番）", () => {
  it("状態は free・申し込みは 503・子どもは えらべる・Stripe を よばない", async () => {
    const { childId } = await setup();
    const s = await call(status.GET as AnyHandler, "GET");
    expect(s.status).toBe(200);
    expect(s.body.billing).toMatchObject({ enabled: false, kind: "free", canCheckout: false, canManage: false });
    expect((await call(checkout.POST as AnyHandler, "POST")).status).toBe(503);
    expect((await call(portal.POST as AnyHandler, "POST")).status).toBe(503);
    expect((await call(select.POST as AnyHandler, "POST", undefined, { id: childId })).status).toBe(200);
    expect(fetchMock).not.toHaveBeenCalled();
  });
  it("webhook は キーが なければ 503", async () => {
    expect((await postWebhook({ id: "evt_1", type: "x", data: { object: {} } }, "t=1,v1=" + "0".repeat(64))).status).toBe(503);
  });
  it("webhook は 合い言葉の ゲートの 対象外", () => {
    expect(isGateExempt("/api/stripe/webhook")).toBe(true);
    expect(isGateExempt("/api/stripe/webhook2")).toBe(false);
  });
});

describe("API（テストモードで 有効）", () => {
  beforeEach(() => enable());

  it("申し込み: 顧客を 1回だけ 作り、無料体験の おわりまで 請求しない Checkout を ひらく", async () => {
    const { parentId } = await setup();
    const r = await call(checkout.POST as AnyHandler, "POST");
    expect(r.status).toBe(200);
    expect(r.body.url).toBe("https://checkout.stripe.com/c/pay/cs_test_1");
    const cs = stripe.calls.find((c) => c.path === "/v1/checkout/sessions")!;
    expect(cs.headers.authorization).toBe(`Bearer ${KEY}`);
    expect(cs.body.get("mode")).toBe("subscription");
    expect(cs.body.get("customer")).toBe("cus_test1");
    expect(cs.body.get("client_reference_id")).toBe(parentId);
    expect(cs.body.get("line_items[0][price]")).toBe(PRICE);
    expect(cs.body.get("success_url")).toBe("https://app.example.test/parent?billing=success#cancel");
    const trialEnd = Number(cs.body.get("subscription_data[trial_end]"));
    expect(trialEnd * 1000).toBeGreaterThan(Date.now() + 13 * DAY);
    expect(trialEnd * 1000).toBeLessThanOrEqual(Date.now() + 14 * DAY + 1000);
    // 最終確認画面に 自動更新・解約・返金（特商法・FINAL 9）
    const submitMsg = cs.body.get("custom_text[submit][message]") ?? "";
    expect(submitMsg).toContain("自動で更新");
    expect(submitMsg).toContain("解約");
    expect(submitMsg).toContain("返金");
    expect(submitMsg.length).toBeLessThanOrEqual(1200);
    expect(submitMsg).not.toMatch(/stripe/i);
    // プロモーションコードの らんは BILLING_PROMO_CODES=1 の ときだけ
    expect(cs.body.has("allow_promotion_codes")).toBe(false);
    // お子さまの 情報は わたさない
    expect([...cs.body.values()].join(" ")).not.toContain("はる");
    expect(db.table("parent")[0]!.stripeCustomerId).toBe("cus_test1");
    // もう一度 → 顧客は ふやさない
    await call(checkout.POST as AnyHandler, "POST");
    expect(stripe.calls.filter((c) => c.path === "/v1/customers")).toHaveLength(1);
    const cust = stripe.calls.find((c) => c.path === "/v1/customers")!;
    expect(cust.headers["idempotency-key"]).toBe(`customer-${parentId}`);
  });

  it("webhook: checkout.session.completed → trialing、更新 → active、同じ イベントは 1回", async () => {
    const { parentId } = await setup();
    await call(checkout.POST as AnyHandler, "POST");
    makeSub("sub_1", "cus_test1", parentId);
    const ev = { id: "evt_1", type: "checkout.session.completed", data: { object: { id: "cs_test_1", client_reference_id: parentId, customer: "cus_test1", subscription: "sub_1" } } };
    const r = await postWebhook(ev);
    expect(r).toMatchObject({ status: 200, body: { ok: true, handled: 1 } });
    let p = db.table("parent")[0]!;
    expect(p).toMatchObject({ stripeSubscriptionId: "sub_1", subscriptionStatus: "TRIALING", planId: PRICE, cancelAtPeriodEnd: false });
    expect(p.trialEndsAt).toBeInstanceOf(Date);
    expect((await postWebhook(ev)).body).toMatchObject({ duplicate: true });

    // 無料体験が おわって 請求できた（イベントの 中身は 古くても Stripe から 取りなおす）
    stripe.subs.get("sub_1")!.status = "active";
    await postWebhook({ id: "evt_2", type: "customer.subscription.updated", data: { object: { id: "sub_1", status: "trialing" } } });
    p = db.table("parent")[0]!;
    expect(p.subscriptionStatus).toBe("ACTIVE");
    const s = await call(status.GET as AnyHandler, "GET");
    expect(s.body.billing).toMatchObject({ enabled: true, kind: "active", subscribed: true, canCheckout: false, canManage: true, testMode: true });

    // すでに 申し込みずみ → 申し込み画面は 409
    expect((await call(checkout.POST as AnyHandler, "POST")).status).toBe(409);

    // 解約の 予約 → 期間の おわりまで active
    stripe.subs.get("sub_1")!.cancel_at_period_end = true;
    await postWebhook({ id: "evt_3", type: "customer.subscription.updated", data: { object: { id: "sub_1" } } });
    expect(db.table("parent")[0]!.cancelAtPeriodEnd).toBe(true);
    expect((await call(status.GET as AnyHandler, "GET")).body.billing.labelJa).toContain("解約の手続きずみ");

    // カードの 失敗
    stripe.subs.get("sub_1")!.status = "past_due";
    await postWebhook({ id: "evt_4", type: "invoice.payment_failed", data: { object: { subscription: "sub_1" } } });
    expect(db.table("parent")[0]!.subscriptionStatus).toBe("PAST_DUE");
    expect(db.table("stripeEvent").map((e) => e.id)).toEqual(["evt_1", "evt_2", "evt_3", "evt_4"]);
  });

  it("webhook: 署名が ちがう・中身が こわれている → 何も しない", async () => {
    await setup();
    expect((await postWebhook({ id: "evt_x", type: "customer.subscription.updated", data: { object: { id: "sub_1" } } }, "t=1,v1=" + "a".repeat(64))).status).toBe(400);
    expect((await postWebhook({ id: "evt_x", type: "customer.subscription.updated", data: { object: { id: "sub_1" } } }, null)).status).toBe(400);
    expect((await postWebhook({ nope: true })).status).toBe(400);
    expect(fetchMock).not.toHaveBeenCalled();
    // 関係の ない イベントは 200（Stripe が 送りなおさない ように）
    expect((await postWebhook({ id: "evt_y", type: "customer.created", data: { object: { id: "cus_1" } } })).body).toMatchObject({ ok: true, ignored: true });
  });

  it("webhook: Stripe に つながらない → 502（あとで 送りなおし）・記録しない", async () => {
    const { parentId } = await setup();
    db.table("parent")[0]!.stripeCustomerId = "cus_test1";
    makeSub("sub_1", "cus_test1", parentId);
    stripe.failNext = true;
    expect((await postWebhook({ id: "evt_f", type: "customer.subscription.created", data: { object: { id: "sub_1" } } })).status).toBe(502);
    expect(db.table("stripeEvent")).toHaveLength(0);
    expect((await postWebhook({ id: "evt_f", type: "customer.subscription.created", data: { object: { id: "sub_1" } } })).body.handled).toBe(1);
  });

  it("webhook: ほかの 家の 顧客の サブスクを metadata だけで 横どり できない", async () => {
    const { parentId } = await setup();
    db.table("parent")[0]!.stripeCustomerId = "cus_mine";
    makeSub("sub_evil", "cus_other", parentId);
    const r = await postWebhook({ id: "evt_e", type: "customer.subscription.created", data: { object: { id: "sub_evil" } } });
    expect(r.body.handled).toBe(0);
    expect(db.table("parent")[0]!.stripeSubscriptionId).toBeNull();
  });

  it("無料体験が おわって 申し込みが ない → 子どもは えらべない（402）・申し込めば もどる。2回目の 申し込みは 無料体験なし", async () => {
    const { parent, parentId, childId } = await setup();
    parent.createdAt = new Date(Date.now() - 20 * DAY);
    const sel = await call(select.POST as AnyHandler, "POST", undefined, { id: childId });
    expect(sel.status).toBe(402);
    expect(sel.body.code).toBe("PLAN_REQUIRED");
    expect(await svc.learnerHasAccess(childId)).toBe(false);
    expect((await call(status.GET as AnyHandler, "GET")).body.billing).toMatchObject({ kind: "ended", canCheckout: true });

    // 無料体験が おわった あとの 申し込みは trial_end なし（すぐ 請求）
    await call(checkout.POST as AnyHandler, "POST");
    expect(stripe.calls.find((c) => c.path === "/v1/checkout/sessions")!.body.has("subscription_data[trial_end]")).toBe(false);
    makeSub("sub_2", "cus_test1", parentId, { status: "active", trial_end: null });
    await postWebhook({ id: "evt_a", type: "customer.subscription.created", data: { object: { id: "sub_2" } } });
    expect((await call(select.POST as AnyHandler, "POST", undefined, { id: childId })).status).toBe(200);
    expect(await svc.learnerHasAccess(childId)).toBe(true);

    // 解約して 期間が おわった → 申し込みなおし（trial なし）
    stripe.subs.get("sub_2")!.status = "canceled";
    await postWebhook({ id: "evt_b", type: "customer.subscription.deleted", data: { object: { id: "sub_2" } } });
    expect(db.table("parent")[0]!.subscriptionStatus).toBe("CANCELED");
    expect((await call(select.POST as AnyHandler, "POST", undefined, { id: childId })).status).toBe(402);
    stripe.calls = [];
    // 改善ループ 6: 子どもを えらんだ あとは「おうちの方」が しまる → 申し込みの 画面も 暗証番号が いる
    expect((await call(checkout.POST as AnyHandler, "POST")).status).toBe(403);
    db.table("session")[0]!.pinVerifiedAt = new Date();
    expect((await call(checkout.POST as AnyHandler, "POST")).status).toBe(200);
    expect(stripe.calls.find((c) => c.path === "/v1/checkout/sessions")!.body.has("subscription_data[trial_end]")).toBe(false);
  });

  it("無料体験中に 申し込んで すぐ 解約 → 申し込みなおしは 無料体験の のこりまで 請求しない（画面の 説明と おなじ）", async () => {
    const { parentId } = await setup();
    await call(checkout.POST as AnyHandler, "POST");
    makeSub("sub_t", "cus_test1", parentId, { status: "canceled" });
    await postWebhook({ id: "evt_t", type: "customer.subscription.deleted", data: { object: { id: "sub_t" } } });
    const st = (await call(status.GET as AnyHandler, "GET")).body.billing;
    expect(st).toMatchObject({ kind: "trial", canCheckout: true });
    stripe.calls = [];
    await call(checkout.POST as AnyHandler, "POST");
    const te = Number(stripe.calls.find((c) => c.path === "/v1/checkout/sessions")!.body.get("subscription_data[trial_end]"));
    expect(te * 1000).toBeGreaterThan(Date.now() + 9 * DAY);
  });

  it("ポータル: 顧客が なければ 409、あれば URL", async () => {
    await setup();
    expect((await call(portal.POST as AnyHandler, "POST")).status).toBe(409);
    await call(checkout.POST as AnyHandler, "POST");
    const r = await call(portal.POST as AnyHandler, "POST");
    expect(r.status).toBe(200);
    expect(r.body.url).toMatch(/^https:\/\/billing\.stripe\.com\//);
    expect(stripe.calls.find((c) => c.path === "/v1/billing_portal/sessions")!.body.get("return_url")).toBe("https://app.example.test/parent#cancel");
  });

  it("Stripe の エラーは 502（キーや 中身は 出さない）", async () => {
    await setup();
    stripe.failNext = true;
    const r = await call(checkout.POST as AnyHandler, "POST");
    expect(r.status).toBe(502);
    expect(JSON.stringify(r.body)).not.toContain(KEY);
  });

  it("10分に 10回まで", async () => {
    await setup();
    for (let i = 0; i < 10; i++) await call(checkout.POST as AnyHandler, "POST");
    expect((await call(checkout.POST as AnyHandler, "POST")).status).toBe(429);
  });

  it("退会: 有効な サブスクを すぐ 止めてから 消す。止められなければ 退会しない", async () => {
    const { parentId } = await setup();
    await call(checkout.POST as AnyHandler, "POST");
    makeSub("sub_1", "cus_test1", parentId, { status: "active" });
    await postWebhook({ id: "evt_1", type: "customer.subscription.created", data: { object: { id: "sub_1" } } });

    stripe.failNext = true;
    const fail = await call(account.DELETE as AnyHandler, "DELETE", { password: "passw0rd-x" });
    expect(fail.status).toBe(502);
    expect(fail.body.code).toBe("BILLING_CANCEL_FAILED");
    expect(db.table("parent")).toHaveLength(1);

    const ok = await call(account.DELETE as AnyHandler, "DELETE", { password: "passw0rd-x" });
    expect(ok.status).toBe(200);
    expect(stripe.calls.some((c) => c.method === "DELETE" && c.path === "/v1/subscriptions/sub_1")).toBe(true);
    expect(stripe.subs.get("sub_1")!.status).toBe("canceled");
    expect(db.table("parent")).toHaveLength(0);
  });

  it("退会: サブスクが ない・もう 止まっている なら Stripe を よばずに 消せる", async () => {
    await setup();
    const ok = await call(account.DELETE as AnyHandler, "DELETE", { password: "passw0rd-x" });
    expect(ok.status).toBe(200);
    expect(stripe.calls.filter((c) => c.method === "DELETE")).toHaveLength(0);
  });
});
