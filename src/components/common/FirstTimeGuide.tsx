"use client";
/**
 * FINAL 5: はじめての 子どもむけ チュートリアル（マップの 上・5まいの カード）。
 * まだ 1つも クリアして いない 子に だけ 出す。とじると この 端末の その子には もう 出ない（改善ループ 6: まえは 端末ごとで、2人めの きょうだいに 出なかった。「？ つかいかた」で いつでも ひらける）。
 * 画面を おおわない（ボタンや マップを ふさがない）。ことばは ぜんぶ かな（小1 が よめなくても おうちの 人が よめる）。
 * 🔊 で エマせんせいの ことばを きける（ブラウザの こえ）。
 */
import { useEffect, useState } from "react";
import { EmmaFace } from "@/components/lesson/EmmaFace";
import { speak, stopSpeech } from "@/lib/speech/tts";

export const GUIDE_STORE = "eq-first-guide-v1";

export const GUIDE_SLIDES: { icon: string; text: string }[] = [
  { icon: "👋", text: "ようこそ！ わたしは エマせんせい。いっしょに えいごの ぼうけんに でかけよう！" },
  { icon: "🔊", text: "🔊 の ボタンを おすと、えいごが なんども きけるよ。よめなくても だいじょうぶ。" },
  { icon: "🎤", text: "🎤 を おして、まねして いってみよう。マイクが なくても「いえたよ！」で すすめるよ。" },
  { icon: "🪙", text: "レッスンを クリアすると コインと シールが もらえるよ。コインで なかまを よぼう！" },
  { icon: "🗺️", text: "まずは Lesson 1 から。「しゅっぱつ！」か、マップの ひかって いる ところを タップしてね。" },
];

/** お子さま（c…）は 子どもごと。おためし・オフラインは いままでどおり 端末で 1つ */
const guideKey = (learnerRef?: string) => (learnerRef?.startsWith("c") ? `${GUIDE_STORE}:${learnerRef}` : GUIDE_STORE);

export function FirstTimeGuide({ lessonsCleared, learnerRef }: { lessonsCleared: number; learnerRef?: string }) {
  const store = guideKey(learnerRef);
  const [open, setOpen] = useState(false);
  const [i, setI] = useState(0);
  useEffect(() => {
    try {
      setOpen(lessonsCleared === 0 && !localStorage.getItem(store));
    } catch { /* ストレージが つかえない ときは 出さない */ }
  }, [lessonsCleared, store]);
  // 改善ループ 43: つぎの カード・レッスンへ うつっても まえの カードを よみつづけ、🔊 を なんども おすと 順番まちに なって いた
  useEffect(() => () => stopSpeech(), [i, open]);
  const close = () => {
    setOpen(false);
    try { localStorage.setItem(store, "1"); } catch { /* なにも しない */ }
  };
  if (!open) {
    return (
      <div className="text-right">
        <button type="button" className="-my-2 inline-flex min-h-10 items-center px-1 text-sm font-bold text-[var(--on-dark-2)] underline" onClick={() => { setI(0); setOpen(true); }} data-testid="guide-open">？ つかいかた</button>
      </div>
    );
  }
  const s = GUIDE_SLIDES[i];
  const last = i + 1 >= GUIDE_SLIDES.length;
  return (
    <section className="card rpg-rivets p-4" aria-label="はじめての きみへ" data-testid="first-guide">
      <div className="flex items-start gap-3">
        <EmmaFace size={64} />
        <div className="min-w-0 flex-1">
          <p className="text-xs font-black text-[var(--gold-dark)]">はじめての きみへ（{i + 1}/{GUIDE_SLIDES.length}）</p>
          <p className="mt-1 text-base font-bold leading-relaxed"><span aria-hidden className="mr-1 text-2xl">{s.icon}</span>{s.text}</p>
        </div>
      </div>
      {/* FINAL 10: 文字が 大きい スマホでは 2だんに（はみ出さない） */}
      <div className="mt-3 flex flex-wrap gap-2">
        <button type="button" className="btn bg-[var(--surface)] px-3" onClick={() => { stopSpeech(); void speak(s.text.replace(/[🔊🎤]/gu, ""), 1, "ja-JP"); }} aria-label="エマせんせいの ことばを きく">🔊</button>
        {i > 0 && <button type="button" className="btn bg-[var(--surface)] px-3" onClick={() => setI(i - 1)}>◀ もどる</button>}
        {last
          ? <button type="button" className="btn btn-primary flex-1" onClick={close}>はじめよう！</button>
          : <button type="button" className="btn btn-primary flex-1" onClick={() => setI(i + 1)}>すすむ ▶</button>}
        {!last && <button type="button" className="btn bg-[var(--surface)] px-3 text-sm" onClick={close}>とじる</button>}
      </div>
    </section>
  );
}
