"use client";
/**
 * FINAL 8: おうちの方の ページの「ご利用プラン」。
 *  - 課金が 無効（いまの 試験公開）→ 「料金は かかって いません」（FINAL 7 と おなじ 文）
 *  - 有効 → いまの 状態（おためし の のこり日数・更新日・解約の 予約・カードの 失敗）と
 *    「月額プランに申し込む」（Stripe Checkout）／「お支払いの管理・解約」（Stripe の ポータル）
 * Stripe の 画面へは 同じ タブで うつる（もどると この ページの #cancel）。
 */
import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { FormMessage } from "@/components/account/Form";
import { apiGet, apiPost } from "@/lib/api/client";
import { BillingStatusResponseSchema, BillingUrlResponseSchema, type BillingInfo } from "@/lib/api/contracts";
import { formatDateTimeJa } from "@/lib/billing/access";
import { priceTextJa } from "@/lib/billing/pricing";
import type { Guard } from "./ChildCard";

export const FREE_PLAN_TEXT_JA = "現在はお支払いの登録がないため、料金はかかっていません。有料プランが始まるときは、事前にお知らせし、このページから解約の手続きができるようにします。";

function returnedFromCheckout(): "success" | "cancel" | null {
  if (typeof window === "undefined") return null;
  const v = new URLSearchParams(window.location.search).get("billing");
  return v === "success" || v === "cancel" ? v : null;
}

/** initial: はじめの 状態（テストが サーバーで 描くため。ふだんは わたさない） */
export function BillingPanel({ guard, onLoaded, initial }: { guard: Guard; onLoaded?: (b: BillingInfo | null) => void; initial?: BillingInfo | null | "failed" }) {
  const [info, setInfo] = useState<BillingInfo | null>(initial && initial !== "failed" ? initial : null);
  const [loaded, setLoaded] = useState(initial !== undefined);
  /** 改善ループ 56: プランが 読めなかった（まえは「料金はかかっていません」と 出た。課金を はじめた あとに、はらって いる 方にも そう 見える） */
  const [failed, setFailed] = useState(initial === "failed");
  const [busy, setBusy] = useState<"checkout" | "portal" | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [returned] = useState(returnedFromCheckout);

  const load = useCallback(async () => {
    const r = await apiGet("/api/billing/status", BillingStatusResponseSchema);
    const b = r.ok ? r.data.billing : null;
    setInfo(b);
    setFailed(!r.ok);
    setLoaded(true);
    onLoaded?.(b);
  }, [onLoaded]);

  useEffect(() => {
    void load();
    // 申し込みの あと: webhook が とどくまで 数秒 かかる ことが あるので 少し あとで もう一度
    if (returned === "success") {
      const t = setTimeout(() => void load(), 4000);
      return () => clearTimeout(t);
    }
  }, [load, returned]);

  const go = async (kind: "checkout" | "portal") => {
    setError(null);
    setBusy(kind);
    const r = await apiPost(`/api/billing/${kind}`, BillingUrlResponseSchema, {}, { timeoutMs: 20_000 });
    if (!guard(r)) { setBusy(null); return; }
    if (r.ok && r.data.url.startsWith("https://")) {
      window.location.assign(r.data.url);
      return;
    }
    setBusy(null);
    setError(r.error ?? "お支払いサービスにつながりませんでした。時間をおいてもう一度お試しください。");
  };

  const enabled = !!info?.enabled;
  const warn = info?.kind === "past_due" || info?.kind === "ended";

  return (
    <div id="plan" className={`rounded-xl border bg-black/25 p-3 text-sm ${warn ? "border-[var(--berry)]" : "border-[var(--gold)]/50"}`}>
      <p className="font-black">
        ご利用プラン
        {info?.testMode && enabled && <span className="ml-2 rounded bg-[var(--sky)]/25 px-1.5 py-0.5 text-xs font-bold">テストモード（実際の請求はありません）</span>}
      </p>
      {!loaded ? (
        <p className="mt-1 text-xs text-[var(--ink-2)]">読み込んでいます…</p>
      ) : failed ? (
        <p className="mt-1 text-xs text-[var(--ink-2)]">
          ご利用プランを読み込めませんでした。
          <button type="button" className="ml-1 min-h-10 font-bold underline underline-offset-4" onClick={() => { setLoaded(false); void load(); }}>もう一度読み込む</button>
        </p>
      ) : !enabled ? (
        <p className="mt-1 text-xs text-[var(--ink-2)]">{FREE_PLAN_TEXT_JA}</p>
      ) : (
        <>
          {returned === "success" && <p className="mt-1 rounded bg-[var(--sky)]/15 p-2 text-xs font-bold" role="status">お申し込みありがとうございます。反映まで数秒かかることがあります。</p>}
          {returned === "cancel" && <p className="mt-1 rounded bg-black/30 p-2 text-xs" role="status">お申し込みは完了していません（料金はかかっていません）。</p>}
          <p className="mt-1 text-xs" data-testid="plan-label">{info.labelJa}</p>
          <FormMessage error={error} />
          <div className="mt-2 flex flex-col gap-2">
            {info.canCheckout && (
              <button type="button" className="btn btn-coin w-full !py-2 text-sm" disabled={busy !== null} onClick={() => void go("checkout")}>
                {busy === "checkout" ? "お申し込み画面を開いています…" : "月額プランに申し込む"}
              </button>
            )}
            {/* 定期購入の 申込みの まえに 価格・支払い時期・契約期間・解約の 方法（特定商取引法 第12条の6） */}
            {info.canCheckout && (
              <p className="text-[11px] leading-relaxed text-[var(--ink-2)]" data-testid="checkout-terms">
                {priceTextJa(info.priceJpy)}・1か月ごとの自動更新。
                {info.kind === "trial" && info.endsAt ? `無料体験中にお申し込みいただいても、${formatDateTimeJa(new Date(info.endsAt))}までは請求されません。` : "お申し込みの日に初回分を請求します。"}
                解約はこのページからいつでもできます。
              </p>
            )}
            {info.canManage && (
              <button type="button" className="btn btn-ghost w-full !py-2 text-sm" disabled={busy !== null} onClick={() => void go("portal")}>
                {busy === "portal" ? "開いています…" : "お支払いの管理・解約"}
              </button>
            )}
            {info.canManage && <p className="text-[11px] text-[var(--ink-2)]">カードの変更・領収書・解約は、決済代行サービスの画面で行えます。</p>}
          </div>
          <p className="mt-2 text-[11px] text-[var(--ink-2)]">
            お支払いは決済代行サービスの画面で行います。カード番号はこのアプリには保存されません。<Link href="/pricing" className="underline">料金について</Link>
          </p>
        </>
      )}
    </div>
  );
}
