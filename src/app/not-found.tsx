import Link from "next/link";
import { StandingFigure } from "@/components/characters/StandingArt";

/** 改善ループ 26: ない ページ（まえは Next.js の 英語の「404 This page could not be found.」だけで、もどる ボタンも なかった）。子どもも 読める かなで */
export default function NotFound() {
  return (
    <div className="card rpg-rivets mx-auto mt-8 max-w-md p-6 text-center">
      <div className="flex justify-center" aria-hidden><StandingFigure id="birimo" mood="worried" height={110} /></div>
      <h1 className="font-title mt-2 text-xl text-[var(--gold-dark)]">この ページは みつからないよ</h1>
      <p className="mt-2 text-[var(--ink-2)]">アドレスが まちがって いるか、もう ない ページだよ。</p>
      <Link href="/" className="btn btn-coin mt-4 block w-full">はじめの がめんへ</Link>
    </div>
  );
}
