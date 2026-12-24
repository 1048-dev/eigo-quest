import type { Metadata } from "next";
import Link from "next/link";
import { AccountHeader } from "@/components/account/Form";
import { billingConfig } from "@/lib/billing/config";
import { PLAN_FEATURES_JA, PLAN_NAME_JA, PRICING_FAQ_JA, priceTextJa, pricingRows } from "@/lib/billing/pricing";
import { LEGAL_DOCS } from "@/lib/legal/links";
import { workbookUrl } from "@/lib/report/workbooks";

// 設定（価格・無料体験の 日数・課金の スイッチ）を ひらいた ときに 読む
export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "料金プラン | 英語クエスト" };

/** FINAL 8: 料金ページ（おうちの方むけ）。価格が 決まるまでは「○○円【準備中】」 */
export default function PricingPage() {
  const cfg = billingConfig();
  const rows = pricingRows(cfg);
  // 改善ループ 12: おせる 高さ（まえは 16px）
  const link = "inline-block py-2.5 font-bold text-[var(--volt)] underline underline-offset-4";
  return (
    <div className="space-y-4 pb-6">
      <AccountHeader title="料金プラン" sub="おうちの方へ" back={{ href: "/welcome", label: "スタート画面へ" }} />

      {!cfg.enabled && (
        <p className="rounded-xl border border-[var(--sky)]/50 bg-[var(--sky)]/10 p-3 text-sm" role="note">
          現在は試験公開中のため、料金はかかりません（無料体験の日数の制限もありません）。下の料金・お支払いの内容は、有料での提供を始めたあとのものです。始めるときは、事前にお知らせします。
        </p>
      )}

      <section className="card rpg-rivets p-5" aria-labelledby="plan-title">
        <h2 id="plan-title" className="rpg-title text-lg">{PLAN_NAME_JA}</h2>
        <p className="mt-2 text-2xl font-black" data-testid="price">{priceTextJa(cfg.priceJpy)}</p>
        {cfg.trialDays > 0 && <p className="mt-1 text-sm font-bold text-[var(--volt)]">はじめの{cfg.trialDays}日間は無料（カード登録なし）</p>}
        {/* 改善ループ 13: 小さい スマホ（高さ 560px）で「無料ではじめる」が 681px（内容の 下）で 1まいめに なかった → 料金の すぐ 下に */}
        <div className="mt-3 flex flex-col gap-2 sm:flex-row">
          <Link href="/register" className="btn btn-coin flex-1 text-center">無料ではじめる</Link>
          <Link href="/parent#cancel" className="btn btn-ghost flex-1 text-center">登録ずみの方（ご利用プラン）</Link>
        </div>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-sm">
          {PLAN_FEATURES_JA.map((f) => <li key={f}>{f}</li>)}
        </ul>
      </section>

      {/* 改善ループ 9: 登録の まえに、毎月 とどく PDF の 見本を 見られる（サンプルは 架空の 子・scripts/sample-report.ts） */}
      <section className="card p-5" aria-labelledby="sample-title">
        <h2 id="sample-title" className="rpg-title text-lg">毎月お届けするもの（見本）</h2>
        <p className="mt-1 text-sm text-[var(--ink-2)]">お子さまの学習レポートと、これから進むレッスンに合わせた 1か月ワークブック（どちらも PDF・印刷できます）。</p>
        <div className="mt-3 flex flex-col gap-2 sm:flex-row">
          <a href="/samples/report-sample.pdf" target="_blank" rel="noopener" className="btn btn-ghost flex-1 text-center" data-testid="sample-report">📄 学習レポートの見本</a>
          <a href={workbookUrl(1)} target="_blank" rel="noopener" className="btn btn-ghost flex-1 text-center" data-testid="sample-workbook">📝 ワークブックの見本（No.1）</a>
        </div>
      </section>

      <section className="card p-5" aria-labelledby="terms-title">
        <h2 id="terms-title" className="rpg-title text-lg">お支払いと解約</h2>
        <dl className="mt-2 divide-y divide-[var(--gold)]/20 text-sm">
          {rows.map((r) => (
            <div key={r.label} className="grid gap-1 py-2 sm:grid-cols-[7rem_1fr]">
              <dt className="font-black">{r.label}</dt>
              <dd className="text-[var(--ink-2)]">{r.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="card p-5" aria-labelledby="faq-title">
        <h2 id="faq-title" className="rpg-title text-lg">よくあるご質問</h2>
        <div className="mt-2 space-y-3 text-sm">
          {PRICING_FAQ_JA.map((f) => (
            <div key={f.q}>
              <h3 className="font-black">Q. {f.q}</h3>
              <p className="mt-0.5 text-[var(--ink-2)]">A. {f.a}</p>
            </div>
          ))}
        </div>
      </section>

      <p className="flex flex-wrap justify-center gap-x-4 text-xs">
        <Link href={LEGAL_DOCS.tokushoho.href} className={link}>{LEGAL_DOCS.tokushoho.labelJa}</Link>
        <Link href={LEGAL_DOCS.terms.href} className={link}>{LEGAL_DOCS.terms.labelJa}</Link>
        <Link href={LEGAL_DOCS.privacy.href} className={link}>{LEGAL_DOCS.privacy.labelJa}</Link>
      </p>
    </div>
  );
}
