"use client";
/**
 * FINAL 7: 「おうちの方」ページの「ご利用プラン・解約・退会」。
 *  1. いまの プラン（お支払いの 登録は まだ ない ＝ 料金は かかって いない）
 *  2. やめる 前に: お休み（記録は のこる）・1日の 回数・LINE の 配信を とめる・お子さま 1人だけ 消す
 *  3. 退会の 理由（任意・ご意見として 送る。答えずに すすめる）
 *  4. 退会（DeleteAccountPanel: 2段階の 確認 ＋ パスワード／暗証番号）
 * FINAL 8: 1 は BillingPanel（課金が 有効なら Stripe の 申し込み・ポータル）。退会すると 月額プランも すぐ 止まる（/api/parent/account）。
 */
import { useState } from "react";
import { FormMessage } from "@/components/account/Form";
import { FEEDBACK_URL, newClientId } from "@/components/common/FeedbackButton";
import { apiPost } from "@/lib/api/client";
import { FeedbackResponseSchema } from "@/lib/api/contracts";
import { detectDevice } from "@/lib/feedback/device";
import { DeleteAccountPanel } from "./SettingsPanels";
import { BillingPanel } from "./BillingPanel";
import type { BillingInfo } from "@/lib/api/contracts";
import type { Guard } from "./ChildCard";

export const CANCEL_REASONS_JA = [
  "子どもが使わなくなった",
  "内容がむずかしい",
  "内容がやさしすぎる",
  "時間がとれない",
  "使い方がわかりにくい",
  "ほかの教材・教室にする",
  "その他",
] as const;

type Step = "intro" | "reason" | "delete";

/** lineLinked: LINE と 連携ずみ（改善ループ 87: まえは LINE の ない 家にも「LINE の配信は…で止められます」と 出て いた） */
export function CancelFlow({ guard, usePin, onDeleted, lineLinked = false }: { guard: Guard; usePin: boolean; onDeleted: () => void; lineLinked?: boolean }) {
  const [step, setStep] = useState<Step>("intro");
  const [reason, setReason] = useState<string>("");
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [clientId] = useState(newClientId);
  const [billing, setBilling] = useState<BillingInfo | null>(null);
  const subscribed = !!billing?.enabled && billing.subscribed;

  const sendReason = async () => {
    setError(null);
    const message = [reason && `理由: ${reason}`, note.trim()].filter(Boolean).join("\n");
    if (!message) { setStep("delete"); return; }
    setBusy(true);
    // 送れなくても 退会は できる（理由は 任意）
    await apiPost(FEEDBACK_URL, FeedbackResponseSchema, { clientId, page: "cancel", path: "/parent", message, device: detectDevice() }).catch(() => null);
    setBusy(false);
    setStep("delete");
  };

  return (
    <div className="space-y-3">
      <BillingPanel guard={guard} onLoaded={setBilling} />

      {step === "intro" && (
        <>
          <div className="rounded-xl border border-[var(--sky)]/40 bg-[var(--sky)]/10 p-3 text-sm">
            <p className="font-black">やめる前に（記録を残したまま できること）</p>
            <ul className="mt-1 list-disc space-y-0.5 pl-5 text-xs">
              {subscribed && <li>月額プランだけをやめる（記録は残す）ときは、上の「お支払いの管理・解約」から解約できます。期間の終わりまでお使いいただけます。</li>}
              <li>しばらくお休みしても、レッスンの記録やコインは消えません。いつでも続きから再開できます。</li>
              <li>1日のレッスン回数は、お子さまのカードの「1日のレッスン回数」で制限できます。</li>
              {lineLinked && <li>毎月の LINE の配信は「LINE で学習レポート」で止められます。</li>}
              <li>お子さま1人だけの記録を消すときは、そのお子さまのカードの「削除」を使ってください。</li>
            </ul>
          </div>
          <button type="button" className="btn btn-ghost btn-danger-text w-full" onClick={() => setStep("reason")}>退会の手続きにすすむ</button>
        </>
      )}

      {step === "reason" && (
        <div className="space-y-3 rounded-xl border border-[var(--gold)]/50 bg-black/25 p-3" role="group" aria-label="退会の理由">
          <FormMessage error={error} />
          <fieldset>
            <legend className="text-sm font-black">よろしければ、退会の理由を教えてください（任意）</legend>
            <div className="mt-2 space-y-1">
              {CANCEL_REASONS_JA.map((r) => (
                <label key={r} className="flex items-center gap-2 text-sm">
                  <input type="radio" name="cancel-reason" value={r} checked={reason === r} onChange={() => setReason(r)} className="h-4 w-4" />
                  {r}
                </label>
              ))}
            </div>
          </fieldset>
          <label className="block text-sm font-bold">
            ご意見（任意）
            <textarea value={note} maxLength={500} rows={3} onChange={(e) => setNote(e.target.value)}
              className="mt-1 w-full rounded-lg border border-[var(--gold)]/50 bg-black/30 p-2 text-sm text-[var(--on-dark)]" />
          </label>
          <div className="flex gap-2">
            <button type="button" className="btn btn-coin flex-1 !py-2 text-sm" disabled={busy} onClick={() => void sendReason()}>{busy ? "送信しています…" : "次へ"}</button>
            <button type="button" className="btn btn-ghost flex-1 !py-2 text-sm" onClick={() => { setStep("intro"); setReason(""); setNote(""); }}>やめる</button>
          </div>
        </div>
      )}

      {step === "delete" && subscribed && (
        <p className="rounded-xl border border-[var(--berry)] bg-black/25 p-3 text-xs">退会すると、月額プランもその場で停止します（日割りの返金はありません）。</p>
      )}

      {step === "delete" && (
        <DeleteAccountPanel guard={guard} usePin={usePin} startAtConfirm onCancel={() => { setStep("intro"); setReason(""); setNote(""); }} onDeleted={onDeleted} />
      )}
    </div>
  );
}
