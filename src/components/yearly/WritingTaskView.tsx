"use client";
/**
 * 力だめしの「書く」: ステージ1 は 絵を みて ことばを 3 つ、ステージ2 以上は 文・メールの 返事・意見文。
 */
import { hasJapanese, KEYBOARD_HINT_JA } from "@/lib/grading/localGrader";
import { englishWords } from "@/lib/yearly/scoring";
import { speakItem } from "@/lib/speech/tts";
import type { WritingTask } from "@/lib/yearly/types";
import { useK, useKanaMode } from "@/lib/kana/KanaMode";
import { contentJaForChild } from "@/lib/kana/gradeKanji";
import { useGradeJa } from "@/lib/kana/useGradeJa";

/** ステージ1 の ことばの 選択肢: 3つの 絵の こたえ ぜんぶ（絵ごとに ならびを ずらす。きまった じゅんばん） */
export function wordOptions(task: WritingTask, i: number): string[] {
  const all = [...new Set((task.items ?? []).map((x) => x.answer))];
  const shift = all.length ? (i + 1) % all.length : 0;
  return [...all.slice(shift), ...all.slice(0, shift)];
}

/** 改善ループ 51: 力だめしは 1年に 1回。日本語の キーボードの まま 書くと、しらせが なく 0点に なって いた */
export function KeyboardHint({ text }: { text: string }) {
  return hasJapanese(text) ? <span className="mt-1 block text-sm font-bold text-[var(--ng)]" role="status" data-testid="yearly-kana-hint">⌨️ {KEYBOARD_HINT_JA}</span> : null;
}

/** loop131: とばした 絵が あっても あな（JSON で null）の ない 配列に する */
export function withWord(words: string[], i: number, w: string, n: number): string[] {
  const next = Array.from({ length: Math.max(n, i + 1, words.length) }, (_, j) => words[j] ?? "");
  next[i] = w;
  return next;
}

export function WritingTaskView({ task, text, words, onText, onWords, stage }: {
  task: WritingTask;
  text: string;
  words: string[];
  onText: (t: string) => void;
  onWords: (w: string[]) => void;
  /** run19: ステージ1 は タイプしない（🔊で えらぶ） */
  stage?: number;
}) {
  const k = useK();
  // loop142: 1・2年（かなモード）の 子には 漢字の 問題文を 出さない
  // loop147: 小3〜6 は まだ ならって いない 漢字の ある ことばを よみに（見せる 文だけ・声は 英語）
  const gradeJa = useGradeJa();
  const promptJa = gradeJa(contentJaForChild(task.promptJa, useKanaMode()) ?? "");
  const count = englishWords(text).length;
  const soundPick = stage === 1 && task.kind === "words" && (task.items ?? []).length >= 2;
  return (
    <div className="space-y-3">
      <div className="rounded-2xl bg-[var(--surface)] p-3">
        <p lang="en" className="font-black leading-snug">{task.promptEn}</p>
        <p className="mt-1 text-sm text-[var(--ink-2)]">{soundPick ? "えを みて、🔊で きいて あう ことばを えらぼう。" : promptJa}</p>
      </div>

      {task.email && (
        <article lang="en" className="rounded-xl border border-[var(--gold)]/40 bg-black/25 p-3 text-sm leading-relaxed" aria-label="メール">
          {task.email.map((l, i) => <p key={i}>{l}</p>)}
        </article>
      )}

      {task.kind === "words" && soundPick ? (
        // run19 P1: ステージ1（1・2年）は タイプしない。絵を みて、🔊で きいて あう ことばを えらぶ（えらんだ ことばで 採点は おなじ）
        <div className="grid gap-2" data-testid="yearly-word-pick">
          {(task.items ?? []).map((it, i) => (
            <div key={i} className="rounded-xl bg-black/25 p-2">
              <div className="flex items-center gap-3">
                <span className="text-4xl" aria-hidden>{it.emoji}</span>
                <span className="text-xs text-[var(--ink-2)]">{gradeJa(it.hintJa)}</span>
              </div>
              <div className="mt-2 grid grid-cols-3 gap-2" role="radiogroup" aria-label={`${i + 1}つめの ことば`}>
                {wordOptions(task, i).map((w, k) => (
                  <div key={w} className="flex flex-col gap-1">
                    <button type="button" className="btn bg-[var(--surface)] px-2 py-1 text-base" onClick={() => void speakItem(w)} aria-label={`${k + 1}ばんを きく`}>🔊 {k + 1}</button>
                    <button type="button" role="radio" aria-checked={words[i] === w} className={`btn px-2 py-1 text-sm ${words[i] === w ? "!bg-[var(--volt)] !text-black" : ""}`}
                      onClick={() => { onWords(withWord(words, i, w, task.items?.length ?? 0)); }}>これ！</button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : task.kind === "words" ? (
        <div className="grid gap-2">
          {(task.items ?? []).map((it, i) => (
            <label key={i} className="flex items-center gap-3 rounded-xl bg-black/25 p-2">
              <span className="text-4xl" aria-hidden>{it.emoji}</span>
              <span className="flex-1">
                <span className="block text-xs text-[var(--ink-2)]">{gradeJa(it.hintJa)}</span>
                <input
                  lang="en"
                  autoCapitalize="none"
                  autoCorrect="off"
                  spellCheck={false}
                  value={words[i] ?? ""}
                  onChange={(e) => { onWords(withWord(words, i, e.target.value.slice(0, 20), task.items?.length ?? 0)); }}
                  className="mt-1 w-full rounded-lg border border-[var(--gold)]/40 bg-black/30 p-2 text-xl font-black tracking-wider"
                  aria-label={`${i + 1}つめの ことば`}
                />
                <KeyboardHint text={words[i] ?? ""} />
              </span>
            </label>
          ))}
        </div>
      ) : (
        <label className="block">
          <textarea
            lang="en"
            value={text}
            onChange={(e) => onText(e.target.value.slice(0, 1200))}
            rows={task.kind === "opinion" ? 8 : 5}
            // 改善ループ 15: iPhone の 自動修正が 子どもの つづりを かってに なおさない ように（ちからだめしの 採点が ふくらむ・かわる）
            autoCorrect="off"
            autoComplete="off"
            spellCheck={false}
            className="w-full rounded-xl border border-[var(--gold)]/40 bg-black/30 p-2 text-base leading-relaxed"
            aria-label={k("英語で 書こう", "えいごで かこう")}
          />
          <KeyboardHint text={text} />
          <span className="mt-1 block text-right text-xs font-bold text-[var(--ink-2)] tabular-nums">
            {/* 改善ループ 128: 「語」も 学年の 漢字（1・2年は「ご」） */}
            {count} {k("語", "ご")}{task.minWords ? `（めやす ${task.minWords}〜${task.maxWords} ${k("語", "ご")}）` : ""}
          </span>
        </label>
      )}
    </div>
  );
}
