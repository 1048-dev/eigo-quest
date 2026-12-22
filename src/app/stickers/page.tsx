"use client";
/**
 * FINAL 5: シールちょう。1〜4年（L1〜800）の レッスンを クリアすると、その回の ことばの シールが 1まい たまる。
 * クリアした レッスンは マップと おなじ /api/map から（とどかない ときは この 端末の きろく）。
 * シールを タップすると その ことばが きける（おさらい）。まだの ところは「？」。ことばは かな（小1〜2）。
 */
import { useEffect, useState } from "react";
import Link from "next/link";
import { HeroScene } from "@/components/scene/HeroScene";
import { OfflineNote } from "@/components/common/OfflineNote";
import { apiGet, isUnreachable } from "@/lib/api/client";
import { offlineMap } from "@/lib/offline";
import { AwayCard } from "@/components/common/AwayCard";
import { hasAccountMark } from "@/lib/auth/accountMark";
import { readLocalProgress } from "@/lib/offline/localProgress";
import { MapResponseSchema } from "@/lib/api/contracts";
import { useK, useKanaMode } from "@/lib/kana/KanaMode";
import { contentJaForChild } from "@/lib/kana/gradeKanji";
import { useGradeJa } from "@/lib/kana/useGradeJa";
import { worldNameFor } from "@/lib/game/worlds";
import { emojiFit, loadStickers, toSticker, type Sticker } from "@/lib/game/stickers";
import { speak, stopSpeech } from "@/lib/speech/tts";
import { childRate } from "@/lib/speech/voice";
import { VARIETY_LAST_LESSON } from "@/lib/curriculum/variety";

const PER_WORLD = 30;
/** はじめに ひらいて おく ワールドの 数（あたらしい じゅん） */
const SHOW_WORLDS = 3;

export default function StickersPage() {
  const k = useK();
  // loop141: 1・2年（かなモード）の 子には 漢字の いみを 出さない（レッスンの おわりの シールと おなじ）
  const kana = useKanaMode();
  // loop147: 小3〜6 は まだ ならって いない 漢字の ある ことばを よみに
  const gradeJa = useGradeJa();
  const [cleared, setCleared] = useState<Set<number> | null>(null);
  const [offline, setOffline] = useState(false);
  /** null = よみこみちゅう */
  const [stickers, setStickers] = useState<Sticker[] | null>(null);
  const [picked, setPicked] = useState<Sticker | null>(null);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    let alive = true;
    void loadStickers().then((rows) => { if (alive) setStickers(rows.map(toSticker)); });
    apiGet("/api/map", MapResponseSchema).then((r) => {
      if (!alive) return;
      const usable = r.ok && (r.data.nodes ?? []).length > 0;
      const d = usable && !r.data.offline ? r.data : usable || isUnreachable(r) || (r.data.nodes ?? []).length === 0 ? offlineMap(new Date(), readLocalProgress()) : r.data;
      setOffline(!!d.offline);
      setCleared(new Set((d.nodes ?? []).filter((n) => n.type === "LESSON" && n.status === "CLEARED").map((n) => n.lessonNo)));
    });
    return () => { alive = false; };
  }, []);

  useEffect(() => () => stopSpeech(), []); // はなれた あとに ことばが なりつづけない

  // 改善ループ 55: 一覧が マップより おそい・とどかない ときに「あつめた シール：0まい」と ぜんぶ「まだ」に 見えて いた
  if (!cleared || !stickers) return <p className="rpg-title p-8 text-center text-xl">シールちょうを ひらいているよ…</p>;

  // 改善ループ 26: ログインした 子に「0こ・🔒」の 画面を 見せない（きろくが きえた ように 見えた）
  if (offline && hasAccountMark()) return <AwayCard testId="page-away" note="いままでの きろくは ちゃんと のこって いるよ。" back={{ href: "/map", label: "マップへ" }} />;

  if (stickers.length === 0) return <AwayCard testId="load-failed" note="シールちょうを よみこめなかったよ。あつめた シールは ちゃんと のこって いるよ。" back={{ href: "/map", label: "マップへ" }} />;

  const got = stickers.filter((s) => cleared.has(s.lessonNo));
  // 改善ループ 121: シールは Lesson 800 まで。5・6年の 子に「クリアすると もらえるよ」と いわない（もらえない）
  const complete = got.length === stickers.length;
  const byLesson = new Map(stickers.map((s) => [s.lessonNo, s]));
  const top = Math.max(0, ...[...cleared].filter((n) => n <= VARIETY_LAST_LESSON));
  // いま いる ワールドまで（さきの ワールドは 1つだけ「？」で みせる）
  const lastWorld = Math.min(Math.ceil(VARIETY_LAST_LESSON / PER_WORLD), Math.max(1, Math.ceil((top + 1) / PER_WORLD)));
  const allWorlds = Array.from({ length: lastWorld }, (_, i) => lastWorld - i);
  // 改善ループ 16: 4年の おわりの 子は 27 ワールド・800まい ぜんぶ ひらいて 13,000px（スマホで ずっと スクロール）→ あたらしい 3つ ＋ ボタン
  const worlds = showAll ? allWorlds : allWorlds.slice(0, SHOW_WORLDS);
  const hidden = allWorlds.length - worlds.length;

  return (
    <div className="space-y-5">
      <HeroScene title="シールちょう" subtitle={complete ? "ぜんぶの シールを あつめたよ！ すごい！" : "レッスンを クリアすると シールが 1まい もらえるよ"} variant="dashboard" />
      <OfflineNote show={offline} />
      <div className="card rpg-rivets p-4 text-center">
        <p className="text-3xl" aria-hidden>📒</p>
        <p className="mt-1 text-lg font-black">あつめた シール：{got.length}まい</p>
        <p className="text-xs text-[var(--ink-2)]">シールを タップすると ことばが きけるよ</p>
      </div>
      {/* 改善ループ 16: えらんだ シールの ことばは 画面の 上に のこる（まえは いちばん 上の カードの 中＝下の ほうで タップすると 画面の 外） */}
      {picked && (
        <p className="sticky top-2 z-20 rounded-2xl border-2 border-[var(--gold-dark)] bg-[#fbe3b0] px-3 py-2 text-center font-black text-[#3b2a12] shadow-lg" aria-live="polite" data-testid="sticker-picked">
          <span aria-hidden>{picked.emoji}</span> <span lang="en">{picked.text}</span>{contentJaForChild(picked.ja, kana) ? ` ＝ ${gradeJa(picked.ja)}` : ""}（Lesson {picked.lessonNo}）
        </p>
      )}
      {worlds.map((w) => {
        const start = (w - 1) * PER_WORLD + 1;
        // 改善ループ 60: シールが ある レッスンまで（ワールド27 は 781〜800。まえは 801〜810 が クリアしても ずっと「まだ」で、数は 30/30）
        const slots = Array.from({ length: PER_WORLD }, (_, i) => start + i).filter((n) => n <= VARIETY_LAST_LESSON);
        const have = slots.filter((n) => cleared.has(n)).length;
        return (
          <section key={w} className="card p-4" aria-label={`ワールド${w} の シール`}>
            <h2 className="font-title text-base text-[var(--gold-dark)]">ワールド{w}：{worldNameFor(w, k)}<span className="ml-2 text-xs text-[var(--ink-2)]">{have}/{slots.length}</span></h2>
            <ul className="mt-3 grid grid-cols-5 gap-2 sm:grid-cols-6">
              {slots.map((n) => {
                const s = byLesson.get(n);
                const on = cleared.has(n) && s;
                return (
                  <li key={n}>
                    {on ? (
                      <button type="button" className="grid aspect-square w-full place-items-center rounded-full border-2 border-[var(--gold-dark)] bg-[#fbe3b0] text-3xl shadow"
                        onClick={() => { setPicked(s); stopSpeech(); void speak(s.text, childRate(0.85)); }} aria-label={`${s.text}（Lesson ${n}）`}>
                        {/* 改善ループ 121: ⚪（white）や ☁️ が クリーム色の シールで 見えない → うすい ふち */}
                        <span aria-hidden className={`${emojiFit(s.emoji)} [filter:drop-shadow(0_0_1.5px_rgba(70,45,10,0.75))]`}>{s.emoji}</span>
                      </button>
                    ) : (
                      <span className="grid aspect-square w-full place-items-center rounded-full border-2 border-dashed border-[var(--ink-2)]/40 bg-[var(--bg)] text-sm font-black text-[var(--ink-2)]" aria-label={`Lesson ${n}（まだ）`}>{n}</span>
                    )}
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}
      {hidden > 0 && (
        <button type="button" className="btn btn-coin block w-full text-center" onClick={() => setShowAll(true)} data-testid="stickers-more">
          まえの ワールドの シールも みる（{hidden}こ）
        </button>
      )}
      <Link href="/map" className="btn btn-primary block text-center">マップへ もどる</Link>
    </div>
  );
}
