/**
 * FINAL 8: 課金の DB 処理（申し込み画面・ポータル・webhook・退会の ときの 停止）。
 * Stripe に わたすのは 保護者の id（metadata）と メールアドレス だけ。お子さまの 名前・学年・学習記録は わたさない。
 */
import { prisma } from "@/lib/db";
import { billingConfig, type BillingConfig } from "./config";
import { appTrialEnd, canStartCheckout, checkoutTrialEnd, hasAccess, mapStripeStatus, planState, type BillingParent, type PlanState } from "./access";
import { stripeClient, subscriptionFields, type StripeClient, type StripeSubscription } from "./stripe";

export const BILLING_SELECT = {
  id: true,
  email: true,
  createdAt: true,
  subscriptionStatus: true,
  stripeCustomerId: true,
  stripeSubscriptionId: true,
  trialEndsAt: true,
  currentPeriodEnd: true,
  cancelAtPeriodEnd: true,
} as const;

export class BillingError extends Error {
  constructor(public readonly code: "DISABLED" | "ALREADY_SUBSCRIBED" | "NO_CUSTOMER" | "NOT_FOUND", public readonly status: number) {
    super(code);
    this.name = "BillingError";
  }
}

export interface BillingDeps {
  cfg?: BillingConfig;
  client?: StripeClient;
  now?: Date;
}

function deps(d: BillingDeps = {}) {
  const cfg = d.cfg ?? billingConfig();
  const client = d.client ?? (cfg.secretKey ? stripeClient({ secretKey: cfg.secretKey }) : null);
  return { cfg, client, now: d.now ?? new Date() };
}

export async function getPlanState(parentId: string, d: BillingDeps = {}): Promise<{ state: PlanState; canCheckout: boolean; hasCustomer: boolean } | null> {
  const { cfg, now } = deps(d);
  const p = await prisma.parent.findUnique({ where: { id: parentId }, select: BILLING_SELECT });
  if (!p) return null;
  return { state: planState(p, cfg, now), canCheckout: cfg.enabled && canStartCheckout(p), hasCustomer: !!p.stripeCustomerId };
}

/** 子どもが あそべるか（課金が 無効なら いつも true）。DB が よめない ときも true（学習を 止めない） */
export async function parentHasAccess(parentId: string, d: BillingDeps = {}): Promise<boolean> {
  const { cfg, now } = deps(d);
  if (!cfg.enabled) return true;
  try {
    const p = await prisma.parent.findUnique({ where: { id: parentId }, select: BILLING_SELECT });
    return !p || hasAccess(planState(p, cfg, now));
  } catch {
    return true;
  }
}

/** 子ども（User.id）の 保護者が プランを もっているか。保護者の いない おためし学習者は 対象外（true） */
export async function learnerHasAccess(userId: string, d: BillingDeps = {}): Promise<boolean> {
  const { cfg } = deps(d);
  if (!cfg.enabled) return true;
  try {
    const u = await prisma.user.findUnique({ where: { id: userId }, select: { parentId: true } });
    return !u?.parentId || (await parentHasAccess(u.parentId, d));
  } catch {
    return true;
  }
}

async function ensureCustomer(p: { id: string; email: string | null; stripeCustomerId: string | null }, client: StripeClient): Promise<string> {
  if (p.stripeCustomerId) return p.stripeCustomerId;
  const c = await client.createCustomer({ parentId: p.id, email: p.email });
  // 2つの タブで 同時に おしても 1人の 顧客（Idempotency-Key ＋ まだ 空の ときだけ 書く）
  await prisma.parent.updateMany({ where: { id: p.id, stripeCustomerId: null }, data: { stripeCustomerId: c.id } });
  const again = await prisma.parent.findUnique({ where: { id: p.id }, select: { stripeCustomerId: true } });
  return again?.stripeCustomerId ?? c.id;
}

/** 申し込み画面（Stripe Checkout）の URL */
export async function createCheckout(parentId: string, baseUrl: string, d: BillingDeps = {}): Promise<string> {
  const { cfg, client, now } = deps(d);
  if (!cfg.enabled || !client || !cfg.priceId) throw new BillingError("DISABLED", 503);
  const p = await prisma.parent.findUnique({ where: { id: parentId }, select: BILLING_SELECT });
  if (!p) throw new BillingError("NOT_FOUND", 404);
  if (!canStartCheckout(p)) throw new BillingError("ALREADY_SUBSCRIBED", 409);
  const customerId = await ensureCustomer(p, client);
  // 無料体験の のこりまで 請求しない。のこりが なければ（解約の あとの 申し込みなおし など）すぐ 請求。
  // trialEndsAt は 1回目の サブスクで 決まり、前に もどらないので、無料体験が 2回 もらえる ことは ない
  const trialEnd = checkoutTrialEnd(p, cfg, now);
  const session = await client.createCheckoutSession({
    parentId,
    customerId,
    priceId: cfg.priceId,
    trialEnd,
    allowPromotionCodes: cfg.promotionCodes,
    successUrl: `${baseUrl}/parent?billing=success#cancel`,
    cancelUrl: `${baseUrl}/parent?billing=cancel#cancel`,
  });
  return session.url;
}

/** カードの 変更・領収書・解約（Stripe の カスタマーポータル）の URL */
export async function createPortal(parentId: string, baseUrl: string, d: BillingDeps = {}): Promise<string> {
  const { cfg, client } = deps(d);
  if (!cfg.enabled || !client) throw new BillingError("DISABLED", 503);
  const p = await prisma.parent.findUnique({ where: { id: parentId }, select: { stripeCustomerId: true } });
  if (!p) throw new BillingError("NOT_FOUND", 404);
  if (!p.stripeCustomerId) throw new BillingError("NO_CUSTOMER", 409);
  const s = await client.createPortalSession({ customerId: p.stripeCustomerId, returnUrl: `${baseUrl}/parent#cancel` });
  return s.url;
}

// ---------------------------------------------------------------------------
// webhook
// ---------------------------------------------------------------------------

export interface StripeEventLike {
  id: string;
  type: string;
  data: { object: Record<string, unknown> };
}

const SUBSCRIPTION_EVENTS = new Set([
  "customer.subscription.created",
  "customer.subscription.updated",
  "customer.subscription.deleted",
  "customer.subscription.paused",
  "customer.subscription.resumed",
  "customer.subscription.trial_will_end",
]);
const INVOICE_EVENTS = new Set(["invoice.paid", "invoice.payment_failed", "invoice.payment_succeeded"]);

function str(v: unknown): string | null {
  if (typeof v === "string" && v) return v;
  if (v && typeof v === "object" && typeof (v as { id?: unknown }).id === "string") return (v as { id: string }).id;
  return null;
}

/** イベントから サブスクの id を とりだす（API の 版で 場所が ちがう invoice も 見る） */
export function subscriptionIdOf(e: StripeEventLike): string | null {
  const o = e.data.object;
  if (SUBSCRIPTION_EVENTS.has(e.type)) return str(o.id);
  if (e.type === "checkout.session.completed") return str(o.subscription);
  if (INVOICE_EVENTS.has(e.type)) {
    const parent = o.parent as { subscription_details?: { subscription?: unknown } } | undefined;
    return str(o.subscription) ?? str(parent?.subscription_details?.subscription);
  }
  return null;
}

/**
 * Stripe から サブスクを 取りなおして 保護者に 書く（イベントの じゅんばんが 入れかわっても 最新の 状態に なる）。
 * どの 保護者か: stripeSubscriptionId → stripeCustomerId → metadata.parentId（顧客が 空か おなじ ときだけ）
 */
export async function syncSubscription(sub: StripeSubscription, now = new Date(), hintParentId: string | null = null, cfg: Pick<BillingConfig, "trialDays" | "startsAt"> = billingConfig()): Promise<number> {
  const f = subscriptionFields(sub);
  const status = mapStripeStatus(sub.status);
  if (!status) return 0;
  const parent =
    (await prisma.parent.findUnique({ where: { stripeSubscriptionId: sub.id }, select: BILLING_SELECT })) ??
    (f.customerId ? await prisma.parent.findUnique({ where: { stripeCustomerId: f.customerId }, select: BILLING_SELECT }) : null) ??
    (await (async () => {
      const id = f.parentId ?? hintParentId;
      if (!id) return null;
      const p = await prisma.parent.findUnique({ where: { id }, select: BILLING_SELECT });
      return p && (!p.stripeCustomerId || p.stripeCustomerId === f.customerId) ? p : null;
    })());
  if (!parent) return 0;
  // べつの 有効な サブスクを もっている 保護者に、古い（止まった）サブスクの 知らせが きても 上書きしない
  if (parent.stripeSubscriptionId && parent.stripeSubscriptionId !== sub.id && parent.subscriptionStatus !== "CANCELED" && status === "CANCELED") return 0;
  await prisma.parent.update({
    where: { id: parent.id },
    data: {
      stripeCustomerId: parent.stripeCustomerId ?? f.customerId,
      stripeSubscriptionId: sub.id,
      subscriptionStatus: status,
      planId: f.priceId,
      currentPeriodEnd: f.currentPeriodEnd,
      // おためしの おわりは 1回 決まったら かえない（解約の あとで おためしが ふえない）。
      // loop137: Stripe の trial_end は のこりが 49時間 より みじかいと 49時間ご（checkoutTrialEnd）→ まえは それで 上書きし、
      // 申し込んで すぐ 解約 → また 申し込む で 49時間ずつ のびた。アプリの おためしの おわりで きめる（Stripe の 日は currentPeriodEnd）
      trialEndsAt: parent.trialEndsAt ?? appTrialEnd(parent, cfg),
      cancelAtPeriodEnd: f.cancelAtPeriodEnd,
      billingUpdatedAt: now,
    },
  });
  return 1;
}

export type WebhookResult = { handled: number; duplicate?: boolean; ignored?: boolean };

export async function handleStripeEvent(e: StripeEventLike, d: BillingDeps = {}): Promise<WebhookResult> {
  const { cfg, client, now } = deps(d);
  if (await prisma.stripeEvent.findUnique({ where: { id: e.id }, select: { id: true } })) return { handled: 0, duplicate: true };
  const subId = subscriptionIdOf(e);
  if (!subId || !client) return { handled: 0, ignored: true };
  const hint = e.type === "checkout.session.completed" ? str(e.data.object.client_reference_id) : null;
  const sub = await client.getSubscription(subId);
  const handled = await syncSubscription(sub, now, hint, cfg);
  // 処理の あとで 記録する（とちゅうで 失敗したら Stripe が 送りなおす。syncSubscription は 何回 よんでも おなじ 結果）
  await prisma.stripeEvent.create({ data: { id: e.id, type: e.type.slice(0, 80) } }).catch(() => {});
  return { handled };
}

/**
 * 退会の まえに よぶ: 有効な サブスクが あれば すぐ 止める（退会した 人に 請求しない）。
 * 止められなかった（Stripe に つながらない・キーが ない）ときは false → 退会を 中止して もう一度 ためしてもらう。
 * Stripe の 顧客（請求の 記録）は 経理の ため 消さない。
 */
export async function cancelSubscriptionForDeletion(parentId: string, d: BillingDeps = {}): Promise<boolean> {
  const { client } = deps(d);
  const p = await prisma.parent.findUnique({ where: { id: parentId }, select: { stripeSubscriptionId: true, subscriptionStatus: true } });
  if (!p?.stripeSubscriptionId || p.subscriptionStatus === "CANCELED") return true;
  if (!client) return false;
  try {
    await client.cancelSubscription(p.stripeSubscriptionId);
    return true;
  } catch (e) {
    // もう 止まっている（404 / すでに canceled）なら よい
    const status = (e as { status?: number }).status;
    if (status === 404) return true;
    console.error(`[billing] cancel failed ${(e as Error).name}${status ? ` ${status}` : ""}`);
    return false;
  }
}

export type { BillingParent };
