"use client";
/**
 * 改善ループ 26: サーバーや データに とどかなかった ときの カード（「よみこみちゅう…」の ままに しない）。
 * 電波が もどったら 自分で もういちど。practice は ログインした 子が「きろくの のこらない」あそびを 自分で えらぶ とき だけ。
 * どの 学年も 読める かなで 書く。
 */
import Link from "next/link";
import { StandingFigure } from "@/components/characters/StandingArt";
import { OnlineRetry } from "./OnlineRetry";

export function AwayCard({ testId, note, retryLabel = "もういちど", onRetry, practice, back }: {
  testId: string;
  note: string;
  retryLabel?: string;
  /** なければ 画面を 読みなおす */
  onRetry?: () => void;
  practice?: { label: string; onClick: () => void };
  back?: { href: string; label: string };
}) {
  const retry = () => (onRetry ? onRetry() : window.location.reload());
  return (
    <div className="card rpg-rivets mt-6 p-6 text-center" role="alert" data-testid={testId}>
      <OnlineRetry onOnline={retry} />
      <div className="flex justify-center" aria-hidden><StandingFigure id="birimo" mood="worried" height={100} /></div>
      <h1 className="font-title mt-2 text-xl text-[var(--gold-dark)]">でんぱが とどかないみたい</h1>
      <p className="mt-2 font-bold">{note}</p>
      <button type="button" className="btn btn-coin mt-4 w-full" onClick={retry}>{retryLabel}</button>
      {back && <Link href={back.href} className="btn btn-primary mt-3 block w-full">{back.label}</Link>}
      {practice && (
        <button type="button" className="mt-3 min-h-10 text-sm font-bold text-[var(--ink-2)] underline underline-offset-4" onClick={practice.onClick}>{practice.label}</button>
      )}
    </div>
  );
}
