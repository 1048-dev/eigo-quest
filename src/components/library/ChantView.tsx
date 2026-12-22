"use client";
/**
 * としょかんの うた・チャンツの 画面（/library/chant/[id] が データを 読んだ あとに 描く）:
 * 🎵 きく（ぜんぶ 読み上げ）／📣 まねっこ（1行 きいたら「きみの ばん」で まねする）。さいごまで やったら 1日1回 スタンプ（＋ コイン）。
 * run10 P3: ページから 分けた（npm run check:render が チャンツ ぜんぶを サーバーで 描いて たしかめる）。
 */
import { useRef, useState } from "react";
import Link from "next/link";
import { ReadAlongText, useReadAloud } from "@/components/library/ReadAlong";
import { OfflineNote } from "@/components/common/OfflineNote";
import { ReportEnglishButton } from "@/components/common/ReportEnglishButton";
import { Portrait } from "@/components/characters/CharacterArt";
import { finishActivity, type FinishResult, type LibraryState } from "@/lib/library/client";
import { isUnlocked } from "@/lib/library/rules";
import type { Chant } from "@/lib/library/types";
import { childRate } from "@/lib/speech/voice";

/** initial: はじめの 状態（npm run check:render が まねっこ・おわりの 画面を サーバーで 描くため。ふだんは わたさない） */
export interface ChantViewInitial {
  mode?: "listen" | "echo" | null;
  showJa?: boolean;
  slow?: boolean;
  result?: FinishResult;
}

export function ChantView({ chant, state, initial }: { chant: Chant; state: LibraryState; initial?: ChantViewInitial }) {
  const [slow, setSlow] = useState(initial?.slow ?? false);
  const [showJa, setShowJa] = useState(initial?.showJa ?? true);
  const [mode, setMode] = useState<"listen" | "echo" | null>(initial?.mode ?? null);
  const [result, setResult] = useState<FinishResult | null>(initial?.result ?? null);
  const reader = useReadAloud(chant.lines, childRate(slow ? 0.75 : 1)); // loop133: その 子の 声の 速さ × 🐢
  /** なん回めの「きく・まねっこ」か */
  const turn = useRef(0);

  if (!isUnlocked(chant, state.reachedLesson)) {
    return (
      <div className="card p-6 text-center">
        <p className="text-4xl" aria-hidden>🔒</p>
        <p className="font-black">この チャンツは Lesson {chant.unlockLesson} を クリアすると ひらくよ。</p>
        <Link href="/library" className="btn btn-primary mt-4">としょかんへ もどる</Link>
      </div>
    );
  }

  const start = async (m: "listen" | "echo") => {
    // 改善ループ 55:「きみの ばん」の 間に とめて すぐ もういちど おすと、まえの ぶんが あとから おわって「きみの ばん！」の あんないが きえた
    const id = ++turn.current;
    setMode(m);
    setResult(null);
    const completed = await reader.play(0, { echo: m === "echo" });
    if (turn.current !== id) return;
    setMode(null);
    if (!completed) return;
    const r = await finishActivity({ kind: "chant", id: chant.id, finished: true }, null, state.offline, state.learnerRef);
    if (turn.current === id) setResult(r);
  };

  return (
    <div className="space-y-4">
      <OfflineNote show={state.offline} note="コインは きろくされないよ" />
      <Link href="/library" className="-my-2 inline-flex min-h-10 items-center text-sm font-bold text-[var(--on-dark-2)] underline" onClick={() => reader.stop()}>◀ としょかん</Link>

      <header className="card rpg-rivets p-4 text-center">
        <p className={`text-5xl ${reader.playing ? "bob" : ""}`} aria-hidden>{chant.emoji}</p>
        <h1 lang="en" className="font-title text-2xl">{chant.title}</h1>
        <p className="text-sm text-[var(--ink-2)]">{chant.titleJa}・{chant.focusJa}</p>
      </header>

      <div className="lt-col-grid card grid grid-cols-2 gap-2 p-3">
        {reader.playing ? (
          <button className="btn btn-berry col-span-2 whitespace-nowrap" onClick={() => { reader.stop(); setMode(null); }}>⏸ とめる</button>
        ) : (
          <>
            <button className="btn btn-coin whitespace-nowrap" onClick={() => void start("listen")}>🎵 きく</button>
            <button className="btn btn-primary whitespace-nowrap" onClick={() => void start("echo")}>📣 まねっこ</button>
          </>
        )}
        <button className="btn btn-ghost px-2 text-sm leading-tight" onClick={() => { reader.stop(); setSlow((s) => !s); }} aria-pressed={slow}>{slow ? "🐢 ゆっくり" : "🐇 ふつう"}</button>
        <button className="btn btn-ghost px-2 text-sm leading-tight" onClick={() => setShowJa((v) => !v)} aria-pressed={showJa}>{showJa ? "💬 やくを かくす" : "💬 やくを みる"}</button>
      </div>

      {mode === "echo" && (
        <div className={`card flex items-center gap-3 p-3 ${reader.yourTurn ? "bg-[#2fd08a] text-white" : ""}`} aria-live="polite">
          <Portrait id="riko" size={44} />
          <p className="text-lg font-black">{reader.yourTurn ? "📣 きみの ばん！ おおきな こえで まねしてね" : "👂 よく きいてね…"}</p>
        </div>
      )}

      <div className="card p-3">
        <ReadAlongText lines={chant.lines} reader={reader} showJa={showJa} big />
        <div className="mt-2 text-right">
          <ReportEnglishButton page="library" segmentId={`chant:${chant.id}:${reader.lineIdx >= 0 ? reader.lineIdx : "all"}`} text={chant.lines[reader.lineIdx]?.en} onOpenChange={(open) => { if (open) reader.stop(); }} />
        </div>
      </div>

      {result && (
        <div className="card p-5 text-center">
          <p className="text-4xl" aria-hidden>🎉</p>
          <p className="font-black">さいごまで できたね！</p>
          <p className="mt-1 font-bold">{result.messageJa}</p>
          <Link href="/library" className="btn btn-primary mt-4 w-full">としょかんへ もどる</Link>
        </div>
      )}
    </div>
  );
}
