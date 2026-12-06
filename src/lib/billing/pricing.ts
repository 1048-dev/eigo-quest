/**
 * FINAL 8: 料金ページ（/pricing）の 中身。設定から きまる（テストしやすい ように 画面と わけた）。
 * 価格は まだ 決まって いないので BILLING_PRICE_JPY が 空なら「○○円【準備中】」（うそを 書かない）。
 * 定期購入の 申込みで はっきり 示す こと（特定商取引法 第12条の6）: 価格・支払い時期・契約期間・解約の 方法 を ここと 申込み ボタンの そばに 書く。
 */
import { AUTH_LIMITS } from "@/lib/api/contracts";
import type { BillingConfig } from "./config";

export const PLAN_NAME_JA = "月額プラン";

export function priceTextJa(priceJpy: number | null): string {
  return priceJpy == null ? "月額 ○○円（税込）【価格は準備中】" : `月額 ${priceJpy.toLocaleString("ja-JP")}円（税込）`;
}

export const PLAN_FEATURES_JA = [
  "1,200レッスン（40ワールド）を Lesson 1 から順番に。小学1年生〜6年生まで",
  "聞く・話す・フォニックス中心。学校のテストで出る単元に合わせた内容",
  "アメリカ英語のネイティブ音声と、エマ先生の解説",
  "毎月の学習レポート（PDF）と1か月ワークブック（LINE・おうちの方のページ）",
  `お子さまは${AUTH_LIMITS.maxChildren}人まで同じ料金（きょうだいで使えます）`,
] as const;

export interface PricingRow {
  label: string;
  value: string;
}

export function pricingRows(cfg: Pick<BillingConfig, "priceJpy" | "trialDays">): PricingRow[] {
  const trial = cfg.trialDays > 0;
  return [
    { label: "料金", value: priceTextJa(cfg.priceJpy) },
    {
      label: "無料体験",
      value: trial
        ? `登録した日から${cfg.trialDays}日間は無料です。カードの登録はいりません。続けるときだけ、おうちの方のページからお申し込みください。`
        : "無料体験はありません。",
    },
    { label: "支払い方法", value: "クレジットカード（決済サービス Stripe の画面で入力します。カード番号はこのアプリには保存されません）" },
    {
      label: "支払い時期",
      value: trial
        ? "無料体験中にお申し込みいただいた場合は、無料体験の終わった日に初回分を請求し、その後は毎月同じ日に自動で請求します。無料体験のあとにお申し込みいただいた場合は、お申し込みの日に初回分を請求します。"
        : "お申し込みの日に初回分を請求し、その後は毎月同じ日に自動で請求します。",
    },
    { label: "契約期間", value: "1か月ごとの自動更新です（最低利用期間はありません）。" },
    {
      label: "解約",
      value: "おうちの方のページ「ご利用プラン」の「お支払いの管理・解約」から、いつでも手続きできます。次の更新日より前に解約すると、次の請求は行いません。解約しても、いまの期間の終わりまでお使いいただけます。",
    },
    { label: "返金", value: "日割りでの返金はありません。退会（アカウントの削除）をすると、月額プランもその場で停止します。" },
  ];
}

export const PRICING_FAQ_JA: ReadonlyArray<{ q: string; a: string }> = [
  { q: "無料体験のあと、自動で請求されますか？", a: "いいえ。お申し込みをしないかぎり請求されません。無料体験が終わると、新しいレッスンに進めなくなります（それまでの記録は残ります）。" },
  { q: "無料体験中に申し込むと、すぐに請求されますか？", a: "いいえ。無料体験の終わる日まで請求されません。" },
  { q: "途中でやめたら、学習の記録はどうなりますか？", a: "解約しても記録は残ります。もう一度お申し込みいただくと、続きから学習できます。記録をすべて消したいときは「退会」を選んでください。" },
  { q: "きょうだいで使えますか？", a: `はい。1つのアカウントにお子さまを${AUTH_LIMITS.maxChildren}人まで追加でき、料金は変わりません。` },
];
