"use client";
/**
 * 改善ループ 4: はじめた 子と ちがう 子が えらばれて いる（べつの タブ・きょうだいで おなじ 端末）。
 * きろくは おくって いない。「だれが あそぶ？」で じぶんを えらびなおすと「つづきから」で おくれる。
 */
import Link from "next/link";
import { StandingFigure } from "@/components/characters/StandingArt";

export function OtherChildCard() {
  return (
    <div className="card rpg-rivets p-6 text-center" data-testid="other-child" role="status">
      <div className="flex justify-center" aria-hidden><StandingFigure id="birimo" mood="worried" height={100} /></div>
      <h2 className="font-title mt-2 text-xl text-[var(--gold-dark)]">いまは べつの こが えらばれているよ</h2>
      <p className="mt-2 text-[var(--ink-2)]">がんばった ぶんは この たんまつに のこっているよ。じぶんを えらんでから、もういちど ひらいて「つづきから」を おしてね。</p>
      <Link href="/who" className="btn btn-coin mt-4 w-full" data-testid="other-child-who">だれが あそぶ？</Link>
    </div>
  );
}
