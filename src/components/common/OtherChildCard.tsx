"use client";
/**
 * 改善ループ 4: はじめた 子と ちがう 子が えらばれて いる（べつの タブ・きょうだいで おなじ 端末）。
 * きろくは おくって いない。「だれが あそぶ？」で じぶんを えらびなおすと「つづきから」で おくれる。
 * loop133: loginGone = ログインが きれた・ログアウトした（だれも えらばれて いない）。まえは「べつの こが えらばれているよ」と 出て、
 * きょうだいが いない 家でも まよった
 */
import Link from "next/link";
import { StandingFigure } from "@/components/characters/StandingArt";

export function OtherChildCard({ loginGone = false, plan = false }: { loginGone?: boolean; plan?: boolean }) {
  // loop135: plan = 無料体験が おわった（課金 ON の とき・402 PLAN_REQUIRED）。まえは「でんぱが とどかない」→「ログインが きれた」
  if (plan) return (
    <div className="card rpg-rivets p-6 text-center" data-testid="plan-ended" role="status">
      <div className="flex justify-center" aria-hidden><StandingFigure id="birimo" mood="worried" height={100} /></div>
      <h2 className="font-title mt-2 text-xl text-[var(--gold-dark)]">むりょうの きかんが おわったよ</h2>
      <p className="mt-2 text-[var(--ink-2)]">がんばった きろくは ちゃんと のこっているよ。おうちの ひとに みてもらってね。</p>
      <Link href="/who" className="btn btn-coin mt-4 w-full" data-testid="other-child-who">だれが あそぶ？</Link>
    </div>
  );
  return (
    <div className="card rpg-rivets p-6 text-center" data-testid={loginGone ? "login-gone" : "other-child"} role="status">
      <div className="flex justify-center" aria-hidden><StandingFigure id="birimo" mood="worried" height={100} /></div>
      <h2 className="font-title mt-2 text-xl text-[var(--gold-dark)]">{loginGone ? "ログインが きれたみたい" : "いまは べつの こが えらばれているよ"}</h2>
      <p className="mt-2 text-[var(--ink-2)]">
        {loginGone
          ? "がんばった ぶんは この たんまつに のこっているよ。おうちの ひとに ログインして もらって、じぶんを えらんでから、もういちど ひらいて「つづきから」を おしてね。"
          : "がんばった ぶんは この たんまつに のこっているよ。じぶんを えらんでから、もういちど ひらいて「つづきから」を おしてね。"}
      </p>
      <Link href="/who" className="btn btn-coin mt-4 w-full" data-testid="other-child-who">だれが あそぶ？</Link>
    </div>
  );
}
