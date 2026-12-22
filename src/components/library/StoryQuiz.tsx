"use client";
/**
 * おはなしの あとの 3問クイズ。1問ずつ、えらぶと すぐ ⭕ / ❌ と 正解を 見せる。しつもんは 🔊 で 読み上げ できる。
 * 改善ループ 32: 選択肢にも 🔊（えらぶ まえに きける）。としょかんは レッスン 1 の 前から ひらくのに、選択肢は 英語だけで、
 * 英語を まだ 読めない 1・2年は あてずっぽう だった（run19 の「1・2年に 読まないと とけない 問題を 出さない」）
 */
import { useEffect, useState } from "react";
import { speak, stopSpeech } from "@/lib/speech/tts";
import type { StoryQuestion } from "@/lib/library/types";
import { useKanaMode } from "@/lib/kana/KanaMode";
import { contentJaForChild } from "@/lib/kana/gradeKanji";
import { useGradeJa } from "@/lib/kana/useGradeJa";

/** initial: はじめの 状態（npm run check:render が とちゅうの 画面を サーバーで 描くため。ふだんは わたさない） */
export function StoryQuiz({ questions, onDone, initial }: { questions: StoryQuestion[]; onDone: (answers: number[]) => void; initial?: { idx?: number; answers?: number[] } }) {
  const kana = useKanaMode();
  // loop147: 小3〜6 は まだ ならって いない 漢字の ある ことばを よみに
  const gradeJa = useGradeJa();
  const [idx, setIdx] = useState(initial?.idx ?? 0);
  const [answers, setAnswers] = useState<number[]>(initial?.answers ?? []);
  const picked = answers[idx];
  const q = questions[idx];
  // 改善ループ 7: まえの 声を とめてから（なんども おすと 順番まちに なり、つぎの しつもんで まえの しつもんが ながれて いた）
  const say = (en: string) => { stopSpeech(); void speak(en, undefined, "en-US", q ? { texts: [q.q, ...q.choices] } : undefined); };
  useEffect(() => () => stopSpeech(), [idx]);
  if (!q) return null;
  const answered = picked !== undefined;

  const pick = (i: number) => {
    if (answered) return;
    const next = [...answers];
    next[idx] = i;
    setAnswers(next);
    say(q.choices[i]);
  };

  const next = () => {
    if (idx + 1 < questions.length) setIdx(idx + 1);
    else onDone(answers);
  };

  return (
    <div className="card p-5">
      <p className="text-sm font-bold text-[var(--ink-2)]">クイズ {idx + 1} / {questions.length}</p>
      <button className="mt-2 block w-full rounded-xl bg-[var(--surface)] p-3 text-left" onClick={() => say(q.q)} aria-label={`${q.q}（もういちど きく）`}>
        <span lang="en" className="block text-xl font-black">{q.q} <span aria-hidden className="text-base">🔊</span></span>
        <span className="block text-sm text-[var(--ink-2)]">{gradeJa(contentJaForChild(q.qJa, kana) ?? "")}</span>
      </button>
      {!answered && <p className="mt-4 text-xs font-bold text-[var(--ink-2)]">🔊 で きいてから えらべるよ</p>}
      <div className="mt-2 grid gap-2">
        {q.choices.map((c, i) => {
          const isAnswer = i === q.answer;
          const style = !answered ? "" : isAnswer ? "bg-[#2fd08a] text-white" : picked === i ? "bg-[#e05656] text-white" : "opacity-60";
          return (
            <div key={c} className="flex items-stretch gap-2">
              <button type="button" data-hear className="min-h-11 min-w-11 shrink-0 rounded-xl border-2 border-[#7a4e0c]/40 bg-[var(--surface)] text-lg" onClick={() => say(c)} aria-label={`${c}（きく）`}>🔊</button>
              <button lang="en" className={`btn min-w-0 flex-1 justify-start text-left text-lg ${style}`} onClick={() => pick(i)} disabled={answered && !isAnswer && picked !== i}>
                {answered && isAnswer ? "⭕ " : answered && picked === i ? "❌ " : ""}{c}
              </button>
            </div>
          );
        })}
      </div>
      {answered && (
        <div className="mt-4 text-center">
          <p className="text-lg font-black">{picked === q.answer ? "せいかい！ 🎉" : "おしい！ こたえは みどりの ほうだよ。"}</p>
          <button className="btn btn-primary mt-3 w-full" onClick={next}>{idx + 1 < questions.length ? "つぎへ ▶" : "けっかを みる ▶"}</button>
        </div>
      )}
    </div>
  );
}
