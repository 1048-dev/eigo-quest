"use client";
/**
 * だれが あそぶ？ — 子どもが自分のカードを えらぶ画面（暗証番号は いらない）。
 * こどもの ついか・おうちの方のページは 暗証番号を通る。
 * この端末に おためしの きろく（ブラウザ・DB の おためし学習者）が あれば、えらんだあと「ひきつぐ？」と きく（TrialCarryDialog）。
 */
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { ChildAvatar } from "@/components/account/ChildAvatar";
import { TrialCarryDialog } from "@/components/account/TrialCarryDialog";
import { PinDialog } from "@/components/account/PinPad";
import { StandingFigure } from "@/components/characters/StandingArt";
import { AUTH_LIMITS, ChildResponseSchema, type AuthMeResponse, type Child } from "@/lib/api/contracts";
import { shouldOfferCarryOver, type ServerTrialStatus } from "@/lib/offline/trialLog";
import { avatarFor, fetchMe, fetchTrialStatus, gradeLabel, lockParentArea, notifyAccountChanged, startTrial, sendJson } from "@/lib/auth/client";
import { hasAccountMark, rememberAfterWho, takeAfterWho } from "@/lib/auth/accountMark";
import { lastLearner, rememberLearner } from "@/lib/offline/lastLearner";
import { AwayCard } from "@/components/common/AwayCard";
import { useK } from "@/lib/kana/KanaMode";

export default function WhoPage() {
  const router = useRouter();
  const [me, setMe] = useState<AuthMeResponse | null>(null);
  const [offline, setOffline] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [pinFor, setPinFor] = useState<null | "add" | "parent">(null);
  const [carryFor, setCarryFor] = useState<{ child: Child; index: number; server: ServerTrialStatus | null } | null>(null);
  const k = useK();

  const load = useCallback(() => {
    void fetchMe().then((r) => {
      // LINE で登録して まだ暗証番号を決めていない保護者は、さきに暗証番号を決める
      if (r.ok && r.data.parent?.needsPin) { router.replace("/setup-pin"); return; }
      setOffline(!r.ok || !!r.data.offline);
      setMe(r.data);
      // おうちの方の ページから もどって きた → しめる（端末を 子どもに わたす）
      if (r.ok && r.data.pinUnlocked) void lockParentArea();
    });
  }, [router]);
  useEffect(load, [load]);
  // loop133: ログインが きれて まわされて きた（?next=/lesson/12 など）→ この タブに おぼえて、えらんだ あと そこへ
  // loop134: その とき この 端末で あそんで いた 子も おぼえる（えらんだ 子が ちがえば もどさない）
  useEffect(() => { rememberAfterWho(new URLSearchParams(window.location.search).get("next"), Date.now(), lastLearner()); }, []);
  const [chosenRef, setChosenRef] = useState<string | undefined>(undefined);

  const choose = async (id: string) => {
    setBusyId(id);
    setError(null);
    const r = await sendJson("POST", `/api/children/${encodeURIComponent(id)}/select`, ChildResponseSchema);
    if (r.ok && r.data.ok) {
      notifyAccountChanged();
      // loop134: えらんだ 子を すぐ おぼえる（まえは マップ・レッスンを ひらく まで わからず、?next= で としょかん・シールへ じかに いくと
      // その 子の 声の 速さ〈childRate〉で なく 端末の 速さ だった）。notifyAccountChanged の forgetLearner の あと
      const ref = r.data.learnerRef;
      rememberLearner(ref);
      setChosenRef(ref);
      const index = me?.children.findIndex((c) => c.id === id) ?? -1;
      // この端末で おためしで あそんでいたら、さきに「ひきつぐ？」を きく（端末ごとに1回）
      // （ブラウザの きろく ＋ この端末の おためし学習者の きろく。どちらかに あれば）
      if (index >= 0 && me) {
        const server = await fetchTrialStatus();
        if (shouldOfferCarryOver(server)) { setCarryFor({ child: me.children[index], index, server }); return; }
      }
      router.push(takeAfterWho(Date.now(), ref, me?.children.length) ?? "/map");
      return;
    }
    setBusyId(null);
    setError(r.error ?? k("うまく いかなかったよ。もう一回 ためしてね。", "うまく いかなかったよ。もう いっかい ためしてね。"));
    load();
  };

  const toParent = (target: "add" | "parent") => setPinFor(target);

  const trial = () => void startTrial().then(() => router.push("/map"));

  if (!me) return <p className="rpg-title p-8 text-center text-xl">よみこみちゅう…</p>;

  // ログインしていない（cookie 切れ・DB 停止）
  if (!me.loggedIn && !offline && hasAccountMark()) {
    // 改善ループ 5: 30日 ひらかなかった など。きろくが なくなったと 思わせない・おためしを 大きな ボタンに しない
    return (
      <div className="space-y-4 pt-6">
        <section className="card rpg-rivets p-5 text-center" data-testid="login-expired">
          <div className="flex justify-center" aria-hidden><StandingFigure id="birimo" mood="happy" height={110} /></div>
          <h1 className="rpg-title mt-2 text-xl">おかえり！ ログインが きれたよ</h1>
          <p className="mt-2 font-bold">いままでの きろくは ちゃんと のこって いるよ。</p>
          <p className="mt-1 text-sm text-[var(--ink-2)]">おうちの ひとに ログインして もらうと、つづきから あそべるよ。</p>
          <Link href="/login" className="btn btn-coin mt-4 block w-full">{k("おうちの方：ログイン", "おうちの かた：ログイン")}</Link>
          <button type="button" onClick={trial} className="mt-4 text-sm font-bold text-[var(--ink-2)] underline underline-offset-4">ログイン しないで、おためしで あそぶ（きろくは べつに なるよ）</button>
        </section>
      </div>
    );
  }
  // 改善ループ 26: つながらない だけ。まえは「おためしで あそぶ」が いちばん 大きく、おすと Lesson 1 からの べつの きろくに なった
  if (!me.loggedIn && hasAccountMark()) {
    return (
      <div className="pt-2">
        <AwayCard testId="who-away" note="いまは つながらないよ。いままでの きろくは ちゃんと のこって いるよ。" onRetry={() => { setMe(null); load(); }}
          practice={{ label: "ログイン しないで、おためしで あそぶ（きろくは べつに なるよ）", onClick: trial }} />
      </div>
    );
  }
  if (!me.loggedIn) {
    return (
      <div className="space-y-4 pt-6">
        <section className="card rpg-rivets p-5 text-center">
          <div className="flex justify-center" aria-hidden><StandingFigure id="birimo" mood="worried" height={110} /></div>
          <h1 className="rpg-title mt-2 text-xl">{offline ? "いまは アカウントに つながらないよ" : "ログインが ひつようだよ"}</h1>
          <p className="mt-2 text-sm text-[var(--ink-2)]">
            {offline ? "おためしモードなら このまま あそべるよ。" : k("おうちの方に ログインして もらってね。", "おうちの ひとに ログインして もらってね。")}
          </p>
          <div className="mt-4 grid gap-3">
            <button type="button" onClick={trial} className="btn btn-primary">おためしで あそぶ</button>
            {!offline && <Link href="/login" className="btn btn-coin">{k("おうちの方：ログイン", "おうちの かた：ログイン")}</Link>}
          </div>
        </section>
      </div>
    );
  }

  const full = me.children.length >= AUTH_LIMITS.maxChildren;

  return (
    <div className="space-y-5 pb-6 pt-2">
      <header className="text-center">
        <p className="title-metal text-sm">{k("英語クエスト", "えいごクエスト")}</p>
        <h1 className="rpg-title text-3xl">だれが あそぶ？</h1>
        <p className="mt-1 text-sm text-[var(--on-dark-2)]">じぶんの カードを タッチしてね</p>
      </header>

      {error && <p role="alert" className="speech px-3 py-2 text-center text-sm font-bold">{error}</p>}

      {me.children.length === 0 ? (
        <section className="card rpg-rivets p-5 text-center">
          <div className="flex justify-center" aria-hidden><StandingFigure id="haru" pose="wave" height={120} /></div>
          <p className="mt-2 font-black">まだ だれも いないよ。</p>
          <p className="mt-1 text-sm text-[var(--ink-2)]">{k("おうちの方に こどもを ついか して もらおう！", "おうちの ひとに こどもを ついか して もらおう！")}</p>
        </section>
      ) : (
        <ul className="grid grid-cols-2 gap-3" aria-label={k("あそぶ人", "あそぶ ひと")}>
          {me.children.map((c, i) => {
            const a = avatarFor(c.id, i, c.avatarCharacter);
            const selected = c.id === me.selectedChildId;
            return (
              <li key={c.id}>
                {/* run10: aria-label を つけない（見えている 文字と 読みあげの 名前を そろえる。axe label-content-name-mismatch）。
                    名前は「そらさん 小1（いま えらばれているよ）」。「いま」の 札と アバターは 読まない */}
                <button type="button" onClick={() => choose(c.id)} disabled={busyId !== null}
                  className={`card relative flex w-full flex-col items-center gap-2 px-2 pb-3 pt-4 transition hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline-3 focus-visible:outline-[var(--volt)] ${selected ? "shadow-[0_0_0_3px_var(--volt),0_0_24px_rgba(255,216,58,.5)]" : ""} ${busyId === c.id ? "animate-pulse" : ""}`}>
                  {selected && <span className="absolute right-2 top-2 rounded-full bg-[var(--volt)] px-2 text-[11px] font-black text-[#2a1a03]" aria-hidden>いま</span>}
                  <span className="bob" style={{ animationDelay: `${(c.id.charCodeAt(0) % 5) * 0.2}s` }}><ChildAvatar childId={c.id} index={i} avatar={c.avatarCharacter} size={76} /></span>
                  <span className="w-full truncate text-center text-lg font-black" style={{ textShadow: `0 0 12px ${a.ring}` }}>{c.nickname}<span className="sr-only">さん</span></span>
                  {c.schoolGrade && <span className="rounded-full border border-[var(--gold)]/60 bg-black/30 px-2 text-xs font-bold text-[var(--on-dark-2)]">{gradeLabel(c.schoolGrade)}</span>}
                  {selected && <span className="sr-only">（いま えらばれているよ）</span>}
                </button>
              </li>
            );
          })}
        </ul>
      )}

      {!full && (
        <button type="button" onClick={() => toParent("add")}
          className="flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-[var(--gold)]/70 bg-black/30 py-4 font-black text-[var(--gold-dark)] hover:bg-black/45"
          aria-label={k("こどもを ついか（おうちの方の暗証番号が必要）", "こどもを ついか（おうちの かたの あんしょうばんごうが ひつよう）")}>
          <span className="text-2xl leading-none" aria-hidden>＋</span> こどもを ついか
        </button>
      )}

      <div className="flex items-center justify-center gap-4 pt-2 text-xs">
        <button type="button" onClick={() => toParent("parent")} className="min-h-10 rounded-lg border border-[var(--gold)]/50 px-3 py-1.5 font-bold text-[var(--on-dark-2)] hover:text-[var(--volt)]">
          {k("おうちの方", "おうちの かた")}
        </button>
      </div>

      {carryFor && (
        <TrialCarryDialog child={carryFor.child} index={carryFor.index} server={carryFor.server} onDone={() => { setCarryFor(null); router.push(takeAfterWho(Date.now(), chosenRef, me.children.length) ?? "/map"); }} />
      )}

      <PinDialog open={pinFor !== null} onClose={() => setPinFor(null)}
        onUnlocked={() => { const t = pinFor; setPinFor(null); router.push(t === "add" ? "/parent?add=1" : "/parent"); }}
        onNotLoggedIn={() => { setPinFor(null); load(); }} />
    </div>
  );
}
