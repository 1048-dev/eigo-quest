"use client";
import { useK } from "@/lib/kana/KanaMode";

/**
 * 「内蔵データで表示中」の小さな目印。エラー表示ではなく、そのまま遊べることを伝えるだけ。
 * note を渡すと「記録はされません」などの補足を添える。
 */
export const OFFLINE_LABEL = ["いまは つながりにくいよ", "いまは つながりにくいよ"] as const;

export function OfflineNote({ show, note }: { show: boolean | null | undefined; note?: string }) {
  const k = useK();
  if (!show) return null;
  return (
    <p className="flex justify-center" aria-live="polite">
      <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--gold)]/60 bg-black/35 px-3 py-1 text-[11px] font-bold text-[var(--on-dark-2)] backdrop-blur">
        <span className="h-1.5 w-1.5 rounded-full bg-[var(--volt)]" aria-hidden />
        {/* 改善ループ 1: run19 から「おためしモード」は DB の おためし学習者の こと。ここは つながらない とき（内蔵データ）なので べつの ことばに。
            サーバーの DB が とまった ときにも 出るので、おうちの インターネットの せいに しない */}
        {k(OFFLINE_LABEL[0], OFFLINE_LABEL[1])}{note ? `・${note}` : ""}
      </span>
    </p>
  );
}
