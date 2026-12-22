/**
 * FINAL 8: プランの 状態（純粋な 関数。DB も Stripe も よばない → テストしやすい）。
 *
 *  - 課金が 無効（BILLING_ENABLED が ない・キーが ない）→ free: ぜんぶ つかえる（いまの 試験公開と おなじ）
 *  - 申し込み前 → 無料体験（カード不要）。おためしの おわり = trialEndsAt、なければ 登録日 か 課金開始日（BILLING_STARTS_AT）の おそいほう ＋ trialDays
 *  - 無料体験中に 申し込んだ → Stripe の trialing（おためしの おわりまで 請求しない）
 *  - active → つかえる（解約の 予約が あれば その日まで）
 *  - past_due（カードの 決済に 失敗・Stripe が 再請求中）→ つかえる。おうちの方の ページに カードの 更新を おねがいする
 *  - canceled ／ おためしが おわって 申し込みが ない → ended: 子どもは あたらしく あそべない（記録は 消さない）
 */
import type { BillingConfig } from "./config";

export type DbSubscriptionStatus = "TRIALING" | "ACTIVE" | "PAST_DUE" | "CANCELED";

export interface BillingParent {
  createdAt: Date;
  subscriptionStatus: DbSubscriptionStatus;
  stripeSubscriptionId: string | null;
  trialEndsAt: Date | null;
  currentPeriodEnd: Date | null;
  cancelAtPeriodEnd: boolean;
}

export type PlanState =
  | { kind: "free" }
  | { kind: "trial"; endsAt: Date; daysLeft: number; subscribed: boolean; /** loop139: 申し込んだ おためしを 解約の 手続きずみ（おためしの あと 請求なし） */ cancelAtPeriodEnd?: boolean }
  | { kind: "active"; renewsAt: Date | null; cancelAtPeriodEnd: boolean }
  | { kind: "past_due"; periodEnd: Date | null }
  | { kind: "ended"; reason: "trial" | "canceled" };

export type PlanKind = PlanState["kind"];

const DAY = 86_400_000;

/** 申し込み前の 無料体験の おわり */
export function appTrialEnd(p: Pick<BillingParent, "createdAt" | "trialEndsAt">, cfg: Pick<BillingConfig, "trialDays" | "startsAt">): Date {
  if (p.trialEndsAt) return p.trialEndsAt;
  const start = cfg.startsAt && cfg.startsAt.getTime() > p.createdAt.getTime() ? cfg.startsAt : p.createdAt;
  return new Date(start.getTime() + cfg.trialDays * DAY);
}

export function daysLeft(endsAt: Date, now: Date): number {
  return Math.max(0, Math.ceil((endsAt.getTime() - now.getTime()) / DAY));
}

export function planState(p: BillingParent, cfg: Pick<BillingConfig, "enabled" | "trialDays" | "startsAt">, now = new Date()): PlanState {
  if (!cfg.enabled) return { kind: "free" };
  const trialEnd = appTrialEnd(p, cfg);
  const inAppTrial = trialEnd.getTime() > now.getTime();
  if (p.stripeSubscriptionId) {
    switch (p.subscriptionStatus) {
      case "TRIALING": {
        // loop138: 申し込んだ おためしの おわり ＝ はじめての 請求の 日（Stripe の currentPeriodEnd）。loop137 から trialEndsAt は
        // アプリの おためしの おわり（のこり 49時間 より みじかいと Stripe は 49時間ご）→ まえは「のこり 0日」でも まだ 請求されて いなかった
        const endsAt = p.currentPeriodEnd ?? p.trialEndsAt ?? trialEnd;
        return { kind: "trial", endsAt, daysLeft: daysLeft(endsAt, now), subscribed: true, ...(p.cancelAtPeriodEnd ? { cancelAtPeriodEnd: true } : {}) };
      }
      case "ACTIVE":
        return { kind: "active", renewsAt: p.currentPeriodEnd, cancelAtPeriodEnd: p.cancelAtPeriodEnd };
      case "PAST_DUE":
        return { kind: "past_due", periodEnd: p.currentPeriodEnd };
      case "CANCELED":
        // 無料体験中に 申し込んで すぐ 解約した → おためしの おわりまでは つかえる
        if (inAppTrial) return { kind: "trial", endsAt: trialEnd, daysLeft: daysLeft(trialEnd, now), subscribed: false };
        return { kind: "ended", reason: "canceled" };
    }
  }
  if (inAppTrial) return { kind: "trial", endsAt: trialEnd, daysLeft: daysLeft(trialEnd, now), subscribed: false };
  return { kind: "ended", reason: "trial" };
}

export function hasAccess(s: PlanState): boolean {
  return s.kind !== "ended";
}

/** 申し込める（申し込み画面を ひらける）状態か。すでに 有効な サブスクが あれば ポータルへ */
export function canStartCheckout(p: Pick<BillingParent, "stripeSubscriptionId" | "subscriptionStatus">): boolean {
  return !p.stripeSubscriptionId || p.subscriptionStatus === "CANCELED";
}

/** Stripe は trial_end を 48時間より 先に しないと うけつけない。少しの ゆとりを とって 49時間 */
export const MIN_STRIPE_TRIAL_MS = 49 * 3_600_000;

/**
 * 申し込み画面に わたす trial_end（unix 秒）。おためしが のこって いれば その日まで 請求しない。
 * のこりが 49時間より 短いときは 49時間後（請求を はやめるより、おためしを 少し のばす ほうを えらぶ）。
 * おためしが もう おわって いれば null（すぐ 請求）。
 */
export function checkoutTrialEnd(p: Pick<BillingParent, "createdAt" | "trialEndsAt">, cfg: Pick<BillingConfig, "trialDays" | "startsAt">, now = new Date()): number | null {
  const end = appTrialEnd(p, cfg).getTime();
  if (end <= now.getTime()) return null;
  return Math.ceil(Math.max(end, now.getTime() + MIN_STRIPE_TRIAL_MS) / 1000);
}

/** Stripe の subscription.status → DB の SubscriptionStatus。わからない・途中（incomplete）は null（書きかえない） */
export function mapStripeStatus(status: string): DbSubscriptionStatus | null {
  switch (status) {
    case "trialing":
      return "TRIALING";
    case "active":
      return "ACTIVE";
    case "past_due":
    case "unpaid":
    case "paused": // おためしが カードなしで おわった（この アプリでは カード必須に するので ふつうは おきない）
      return "PAST_DUE";
    case "canceled":
    case "incomplete_expired":
      return "CANCELED";
    default:
      return null;
  }
}

/** 2026年12月20日（日本時間。サーバーが UTC でも ずれない） */
export function formatDateJa(x: Date, timeZone = "Asia/Tokyo"): string {
  const parts = new Intl.DateTimeFormat("ja-JP", { timeZone, year: "numeric", month: "numeric", day: "numeric" }).formatToParts(x);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  return `${get("year")}年${get("month")}月${get("day")}日`;
}

/**
 * loop135: 2026年12月29日 21:00（日本時間）。無料体験は 登録した 時刻に おわる ので、日づけ だけだと
 * 「29日まで」を その日 いっぱいと よんだ 家で、夜の とちゅうに 子どもが つかえなく なった
 */
export function formatDateTimeJa(x: Date, timeZone = "Asia/Tokyo"): string {
  const parts = new Intl.DateTimeFormat("ja-JP", { timeZone, hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(x);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  return `${formatDateJa(x, timeZone)} ${get("hour")}:${get("minute")}`;
}

/** 保護者ページ・料金ページに 出す ひとこと（おとなむけ） */
export function planLabelJa(s: PlanState): string {
  const d = formatDateJa;
  const dt = formatDateTimeJa;
  switch (s.kind) {
    case "free":
      return "現在はお支払いの登録がないため、料金はかかっていません。";
    case "trial":
      // loop139: おためし中に 解約の 手続きを した ときは「月額の お支払いが 始まります」に しない
      if (s.subscribed && s.cancelAtPeriodEnd) return `無料体験中（${dt(s.endsAt)}まで・あと${s.daysLeft}日）。解約の手続きずみのため、無料体験のあとの請求はありません。`;
      return s.subscribed
        ? `無料体験中（${dt(s.endsAt)}まで・あと${s.daysLeft}日）。お申し込みずみのため、無料体験のあとに月額のお支払いが始まります。`
        : `無料体験中（${dt(s.endsAt)}まで・あと${s.daysLeft}日）。続けて使うには、無料体験中にお申し込みください（無料体験の期間中は請求されません）。`;
    case "active":
      if (s.cancelAtPeriodEnd && s.renewsAt) return `解約の手続きずみです。${d(s.renewsAt)}までお使いいただけます（それ以降の請求はありません）。`;
      return s.renewsAt ? `月額プランをご利用中です（次回の更新日: ${d(s.renewsAt)}）。` : "月額プランをご利用中です。";
    case "past_due":
      return "お支払いを確認できませんでした。カード情報を更新してください（更新されるまでの間もご利用いただけます）。";
    case "ended":
      return s.reason === "trial"
        ? "無料体験期間が終わりました。お申し込みいただくと、続きから学習できます（これまでの記録は残っています）。"
        : "月額プランは解約されています。もう一度お申し込みいただくと、続きから学習できます（これまでの記録は残っています）。";
  }
}
