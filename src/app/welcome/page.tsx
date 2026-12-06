"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { HeroScene } from "@/components/scene/HeroScene";
import { PeekCharacter } from "@/components/scene/Peek";
import { LineLoginButton } from "@/components/account/LineLoginButton";
import { LegalConsentNote } from "@/components/legal/LegalLinks";
import { fetchMe, startTrial } from "@/lib/auth/client";
import { useK } from "@/lib/kana/KanaMode";

/** スタート画面: おうちの方の とうろく・ログイン ／ おためしで あそぶ */
export default function WelcomePage() {
  const router = useRouter();
  const [loggedIn, setLoggedIn] = useState(false);
  const [lineAvailable, setLineAvailable] = useState(false);
  const k = useK();

  useEffect(() => {
    void fetchMe().then((r) => {
      setLoggedIn(r.ok && r.data.loggedIn);
      setLineAvailable(r.ok && r.data.lineLoginAvailable);
    });
  }, []);

  const [starting, setStarting] = useState(false);
  const trial = async () => {
    if (starting) return;
    setStarting(true);
    await startTrial();
    router.push("/map");
  };

  return (
    <div className="space-y-5 pb-6">
      <HeroScene title={k("英語クエスト", "えいごクエスト")} subtitle="ハルたちと まいにち えいごの だいぼうけん！" variant="welcome" />

      {loggedIn && (
        <Link href="/who" className="btn btn-primary block w-full text-center text-lg">つづきから あそぶ</Link>
      )}

      <section className="card rpg-rivets relative mt-12 p-5" aria-labelledby="parent-start">
        <PeekCharacter id="riko" pose="wave" place="top-right" />
        <h2 id="parent-start" className="rpg-title text-lg">{k("おうちの方へ", "おうちの かたへ")}</h2>
        <p className="mt-1 text-sm leading-relaxed text-[var(--ink-2)]">
          {k("保護者の方が登録すると、お子さまごとに学習の記録が残り、進みぐあいを確認できます（お子さまは6人まで登録できます）。",
            "おうちの かたが とうろく すると、こどもごとに べんきょうの きろくが のこり、すすみぐあいを みられます（こどもは 6にんまで とうろく できます）。")}
        </p>
        <div className="mt-4 grid gap-3">
          {lineAvailable && <LineLoginButton label="LINEで ログイン・とうろく" />}
          {lineAvailable && <LegalConsentNote action="LINEで ログイン・とうろく" />}
          <Link href="/register" className="btn btn-coin block text-center">{k("おうちの方：とうろく", "おうちの かた：とうろく")}</Link>
          <Link href="/login" className="btn btn-ghost block text-center">{k("おうちの方：ログイン", "おうちの かた：ログイン")}</Link>
        </div>
        {/* /guide は Next の ページでは なく 1 枚の HTML（route）なので ふつうの a で ひらく */}
        <p className="mt-3 text-center text-xs">
          <a href="/guide" className="font-black text-[var(--volt)] underline underline-offset-4">{k("はじめての方へ：ご利用ガイド（登録・マイク・音の設定など）", "はじめての かたへ：つかいかたの ガイド（とうろく・マイク・おとの せってい など）")}</a>
        </p>
      </section>

      <section className="card rpg-rivets relative mt-12 p-5" aria-labelledby="trial-start">
        <PeekCharacter id="haru" pose="point" place="top-left" />
        <h2 id="trial-start" className="rpg-title text-right text-lg">すぐに あそびたい？</h2>
        <p className="mt-1 text-sm leading-relaxed text-[var(--ink-2)]">
          とうろく しなくても、すぐに ぼうけんを はじめられるよ。
        </p>
        {/* run19 QA: JS が まだ 読めて いない ときに おしても フォームで すすむ（サーバーが おためし学習者を つくって /map へ） */}
        <form method="post" action="/api/trial" onSubmit={(e) => { e.preventDefault(); void trial(); }}>
          <button type="submit" disabled={starting} className="btn btn-primary mt-4 block w-full text-lg" aria-busy={starting}>おためしで あそぶ</button>
          {starting && <p className="mt-2 text-center text-sm text-[var(--ink-2)]" role="status">じゅんび しているよ…</p>}
        </form>
      </section>
    </div>
  );
}
