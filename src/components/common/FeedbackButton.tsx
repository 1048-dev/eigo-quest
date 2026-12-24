"use client";
/**
 * 保護者の「ご意見」ボタン（run16 B）。おうちの方のページと レッスンの おわりの 画面（おうちの方へ）に おく。
 * おすと 自由記述 + 5だんかいの 評価（どちらか だけでも よい）を 書く まどが ひらく。
 * 画面・レッスン番号・端末の 種類は 自動で そえる（名前・連絡先・音声は 送らない）。
 * 送れなかったら 入力は そのまま のこり、もう一度 送れる（おなじ clientId なので 2件に ならない）。
 */
import { useState } from "react";
import { apiPost, SAVE_TIMEOUT_MS } from "@/lib/api/client";
import { FEEDBACK_MESSAGE_MAX, FeedbackResponseSchema, type FEEDBACK_PAGES } from "@/lib/api/contracts";
import { detectDevice } from "@/lib/feedback/device";
import { useK } from "@/lib/kana/KanaMode";

type Phase = "idle" | "open" | "sending" | "done";
export const FEEDBACK_URL = "/api/feedback";

export function newClientId(): string {
  try {
    if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") return crypto.randomUUID();
  } catch {
    /* つかえない ブラウザ */
  }
  return `fb-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`;
}

export interface FeedbackButtonProps {
  page: (typeof FEEDBACK_PAGES)[number];
  lessonNo?: number;
  /** "card": おうちの方のページの 1つの 区切り ／ "inline": レッスンの おわりの 小さな ボタン */
  variant?: "card" | "inline";
  /** テスト・画面の たしかめ用（ふだんは わたさない） */
  initialPhase?: Phase;
}

export function FeedbackButton({ page, lessonNo, variant = "inline", initialPhase = "idle" }: FeedbackButtonProps) {
  const [phase, setPhase] = useState<Phase>(initialPhase);
  const [message, setMessage] = useState("");
  const [rating, setRating] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [thanks, setThanks] = useState("");
  // run20 D: とじている ときの ボタンは 子どもの 画面に 出るので、小1・小2 には かなで（ひらいた 中は おうちの方 向け）
  const k = useK();
  const [clientId, setClientId] = useState(newClientId);

  const canSend = rating !== null || message.trim().length > 0;

  const send = async () => {
    if (!canSend) {
      setError("ご意見の内容か評価のどちらかを入力してください。");
      return;
    }
    setPhase("sending");
    setError(null);
    const path = typeof window !== "undefined" ? window.location.pathname : undefined;
    // ループ 215: 本番で あまり つかわれない 関数は さいしょ（コールドスタート）に 8 秒を こえ、「通信がうまくいきませんでした」に なって いた
    // （verify:prod で 2 ループ つづけて）→ きろくを のこす POST と おなじ 20 秒 ＋ とどかなければ 1かい だけ もう いちど（おなじ clientId なので 2件に ならない）
    const r = await apiPost(FEEDBACK_URL, FeedbackResponseSchema, {
      clientId, page, path, lessonNo, rating: rating ?? undefined, message: message.trim() || undefined, device: detectDevice(),
    }, { timeoutMs: SAVE_TIMEOUT_MS, retries: 1 });
    if (r.ok && r.data.saved) {
      setThanks(r.data.messageJa || "ご意見をお送りいただき、ありがとうございます。");
      setMessage("");
      setRating(null);
      setClientId(newClientId());
      setPhase("done");
      return;
    }
    setError(r.ok ? r.data.messageJa || "ただいま送信できませんでした。しばらくしてからもう一度お試しください。" : r.error ?? "送信できませんでした。");
    setPhase("open");
  };

  const openButton = (
    <button
      type="button"
      className={variant === "card" ? "btn btn-primary mt-3 w-full" : "mt-4 inline-flex min-h-10 items-center text-sm font-bold text-[var(--ink-2)] underline decoration-dotted underline-offset-4 hover:text-[var(--ink)]"}
      onClick={() => { setPhase("open"); setError(null); }}
      data-testid="feedback-open"
    >
      {variant === "card" ? k("✉️ ご意見を送る", "✉️ ごいけんを おくる") : k("✉️ おうちの方へ：ご意見・ご感想をお聞かせください", "✉️ おうちの かたへ：ごいけん・ごかんそうを おきかせください")}
    </button>
  );

  let body;
  if (phase === "idle") body = openButton;
  else if (phase === "done") {
    body = (
      <div className={variant === "inline" ? "mt-4" : "mt-3"}>
        {/* loop155: おくった あとの 2行も レッスンの おわりの 画面（子の 画面）に のこる ので 1・2年は かな（保護者の ページは そのまま） */}
        <p className="text-sm font-bold text-[var(--ink-2)]" role="status" data-testid="feedback-done">{k(thanks, "おくったよ。ありがとう！")}</p>
        <button type="button" className="mt-1 text-xs font-bold text-[var(--ink-2)] underline underline-offset-2" onClick={() => setPhase("open")}>{k("続けて送る", "もう いちど おくる")}</button>
      </div>
    );
  } else {
    body = (
      <form
        className="mt-3 rounded-xl border-2 border-[var(--ink-2)]/30 bg-white p-3 text-left text-[var(--ink)]"
        onSubmit={(e) => { e.preventDefault(); void send(); }}
        data-testid="feedback-form"
        aria-label="ご意見の入力"
      >
        {variant === "inline" && <p className="text-sm font-black">おうちの方へ：ご意見をお聞かせください</p>}
        {/* loop151: レッスンの おわりで 子が ひらいた とき、だれに わたすか・とじかたを 子の 字で（中は おうちの方 向けの まま） */}
        {variant === "inline" && <p className="mt-1 text-sm font-black text-[#2f7de1]" data-testid="feedback-handoff">{k("ここからは おうちの人に わたしてね", "ここからは おうちの ひとに わたしてね")}</p>}
        <fieldset className="mt-1">
          <legend className="text-xs font-bold text-[var(--ink-2)]">満足度（任意）</legend>
          <div className="mt-1 flex gap-1" role="group" aria-label="満足度">
            {[1, 2, 3, 4, 5].map((n) => (
              <button
                key={n}
                type="button"
                className={`h-10 min-w-10 flex-1 rounded-lg border-2 text-lg ${rating !== null && n <= rating ? "border-[#b07a1c] bg-[#fff3c4]" : "border-[var(--ink-2)]/30 bg-white"}`}
                aria-pressed={rating === n}
                aria-label={`${n}（5段階）`}
                onClick={() => setRating(rating === n ? null : n)}
                data-testid={`feedback-rating-${n}`}
              >
                {rating !== null && n <= rating ? "★" : "☆"}
              </button>
            ))}
          </div>
          <p className="mt-0.5 flex justify-between text-xs text-[var(--ink-2)]"><span>1：不満</span><span>5：満足</span></p>
        </fieldset>
        <label className="mt-2 block text-xs font-bold text-[var(--ink-2)]">
          ご意見・ご感想（任意）
          <textarea
            className="mt-1 w-full rounded-lg border border-[var(--ink-2)]/40 p-2 text-base font-normal text-[var(--ink)]"
            rows={4}
            maxLength={FEEDBACK_MESSAGE_MAX}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="使いにくかったところ、お子さまの反応、うれしかったことなど、なんでもお聞かせください。"
            data-testid="feedback-message"
          />
        </label>
        <p className="mt-1 text-[11px] leading-relaxed text-[var(--ink-2)]">
          お名前・連絡先などの個人情報は書かないでください。画面の場所{lessonNo ? `（レッスン ${lessonNo}）` : ""}と端末の種類（スマートフォン・タブレット・パソコン）を一緒にお送りします。
        </p>
        {error && <p className="mt-2 text-sm font-bold text-[#c0392b]" role="alert" data-testid="feedback-error">{error}</p>}
        <div className="mt-2 flex justify-end gap-2">
          <button type="button" className="rounded-lg border border-[var(--ink-2)]/40 px-4 py-2 text-sm font-bold" onClick={() => { setPhase("idle"); setError(null); }} disabled={phase === "sending"} data-testid="feedback-close">{variant === "inline" ? "とじる" : "閉じる"}</button>
          <button type="submit" className="rounded-lg bg-[#2f7de1] px-4 py-2 text-sm font-black text-white disabled:opacity-60" disabled={phase === "sending" || !canSend} data-testid="feedback-send">
            {phase === "sending" ? "送信しています…" : "送信する"}
          </button>
        </div>
      </form>
    );
  }

  return <div className={variant === "inline" ? "text-center" : ""} data-testid={`feedback-${page}`}>{body}</div>;
}
