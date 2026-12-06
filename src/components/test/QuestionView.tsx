"use client";
/**
 * 1問の表示（選択式 / 反射クイズ / スペル入力 / 発音）。レッスン内クイズ・テスト・アリーナで共通。
 */
import { useEffect, useRef, useState } from "react";
import type { PublicQuestion } from "@/lib/curriculum/questions";
import { playItemAudio, speakItem } from "@/lib/speech/tts";
import { BrowserPronunciationScorer, type PronunciationResult } from "@/lib/speech/pronunciation";

export interface AnswerEvent {
  value: string;
  responseMs: number;
  /** 発音問題のときのみ */
  pronunciation?: PronunciationResult;
}

/** いちばん ながい ことばの はば（かな 1もじ = 1） */
const longestWord = (s: string) => Math.max(...s.split(/\s+/).map((w) => [...w].reduce((a, ch) => a + (/[\x00-\x7F]/.test(ch) ? 0.6 : 1), 0)));

/** 問題の 大きな ことば。360px の スマホ（中は 約 270px）で ことばが 切れない 大きさ（まえは「Storytellin／g Night」） */
export function displayTextClass(text: string): string {
  const longest = longestWord(text);
  if (longest > 9) return "text-2xl sm:text-4xl";
  if (longest > 7.5 || text.length > 24) return "text-3xl sm:text-4xl";
  if (longest > 5.5 || text.length > 14) return "text-4xl sm:text-5xl";
  return "text-5xl";
}

const PICTURE_ONLY = /^(?:[0-9#*]\uFE0F?\u20E3|[\p{Extended_Pictographic}\u{1F1E6}-\u{1F1FF}\u{1F3FB}-\u{1F3FF}\u200D\uFE0F\s])+$/u;

/**
 * 改善ループ 2: 選択肢の 文字の 大きさ。360px の スマホでは ボタンの 中が 約 110px なので、いちばん ながい ことば（スペースで 区切る）が
 * 1行に 入る 大きさに する（まえは「はくしゅ／。」「ともだち／に」「ピクニッ／クを」と 切れて いた）。ひろい 画面は いままでどおり 大きく
 */
export function choiceTextClass(label: string): string {
  // 絵だけの 選択肢（えを えらんでね）は 大きく（まえは 24px で、小さい 子には 見にくい）
  if (PICTURE_ONLY.test(label)) return "text-4xl sm:text-5xl";
  const longest = longestWord(label);
  const wide = label.length > 14 ? "sm:text-lg" : "sm:text-2xl";
  if (longest > 6.8) return `text-sm ${wide}`;
  if (longest > 5.8) return `text-base ${wide}`;
  if (longest > 4.5 || label.length > 14) return `text-lg ${wide}`;
  return "text-2xl";
}

/** e2eAnswer: 正解（E2E=1 の ビルドの ロボット用。ふつうの ビルドでは 画面に 出ない。src/lib/e2e.ts） */
export function QuestionView({ q, onAnswer, disabled, e2eAnswer }: { q: PublicQuestion; onAnswer: (a: AnswerEvent) => void; disabled?: boolean; e2eAnswer?: string }) {
  const shownAt = useRef(performance.now());
  const [text, setText] = useState("");
  const [left, setLeft] = useState(q.timeLimitMs ?? 0);
  /** 時間切れに なった（E2E の ロボットが「おそかった」と わかる ため。data-e2e-timedout） */
  const [timedOut, setTimedOut] = useState(false);
  const elapsed = () => Math.round(performance.now() - shownAt.current);

  // 出題時に自動で音声を再生（スピードリスニングは playbackRate 付き）
  useEffect(() => {
    shownAt.current = performance.now();
    setText("");
    setTimedOut(false);
    if (q.audioText && q.type !== "speak") playItemAudio(q.audioKey, q.audioText, q.playbackRate ?? 1).then(() => (shownAt.current = performance.now()));
  }, [q]);

  // 反射クイズのタイマー（時間切れ＝不正解）
  useEffect(() => {
    if (!q.timeLimitMs || disabled) return;
    setLeft(q.timeLimitMs);
    const t0 = performance.now();
    const id = setInterval(() => {
      const rest = q.timeLimitMs! - (performance.now() - t0);
      setLeft(rest);
      if (rest <= 0) {
        clearInterval(id);
        setTimedOut(true);
        onAnswer({ value: "__timeout__", responseMs: q.timeLimitMs! });
      }
    }, 100);
    return () => clearInterval(id);
  }, [q, disabled, onAnswer]);

  // E2E=1 の ビルドだけ（src/lib/e2e.ts）。ふつうの ビルドでは "0" === "1" に なって 属性ごと 消える
  const robot = process.env.E2E === "1" && e2eAnswer !== undefined ? { "data-e2e-answer": e2eAnswer, "data-e2e-type": q.type, "data-e2e-timedout": timedOut ? "1" : "0" } : undefined;
  return (
    <div className="card p-5" {...robot}>
      <p className="text-center font-bold text-[var(--ink-2)]">{q.promptJa}</p>
      {q.playbackRate && <p className="mt-1 text-center text-xs font-black text-[var(--accent)]">⚡ {q.playbackRate}ばいそく</p>}
      {q.timeLimitMs ? (
        <div className="mx-auto mt-2 h-2 w-full max-w-xs overflow-hidden rounded-full bg-[var(--locked)]">
          <div className="h-full bg-[var(--coin)] transition-[width]" style={{ width: `${Math.max(0, (left / q.timeLimitMs) * 100)}%` }} />
        </div>
      ) : null}

      {q.display && <p className={`my-4 text-center font-black ${displayTextClass(q.display)}`}>{q.display}</p>}
      {q.audioText && q.type !== "speak" && (
        <div className="text-center">
          <button className="btn bg-[var(--surface)]" onClick={() => playItemAudio(q.audioKey, q.audioText!, q.playbackRate ?? 1)} aria-label="もういちど きく">🔊 もういちど</button>
        </div>
      )}

      {q.choices && (
        <div className="mt-4 grid grid-cols-2 gap-3">
          {q.choices.map((c) => {
            const pick = (
              <button key={c.id} disabled={disabled} onClick={() => onAnswer({ value: c.id, responseMs: elapsed() })} {...(process.env.E2E === "1" && c.id === e2eAnswer ? { "data-e2e-correct": "1" } : {})}
                className={`card min-h-20 w-full border-2 border-transparent px-2 py-3 font-black hover:border-[var(--accent)] disabled:opacity-60 ${choiceTextClass(c.label)} ${c.audio ? "pb-12" : ""}`}>
                {c.label}
              </button>
            );
            if (!c.audio) return pick;
            // run19 P1: 字が よめなくても 🔊で きいて えらべる（えらぶ ボタンとは べつ）
            return (
              <div key={c.id} className="relative" data-testid="choice-with-audio">
                {pick}
                <button type="button" className="btn absolute bottom-1 left-1/2 -translate-x-1/2 bg-[var(--surface)] px-4 py-1 text-base" onClick={() => void speakItem(c.audio!)} aria-label={`${c.label} を きく`}>🔊</button>
              </div>
            );
          })}
        </div>
      )}

      {q.type === "spell" && (
        <form className="mt-4 flex flex-col gap-3" onSubmit={(e) => { e.preventDefault(); onAnswer({ value: text, responseMs: elapsed() }); }}>
          {/* 英語4線風の入力欄 */}
          <input value={text} onChange={(e) => setText(e.target.value)} disabled={disabled} autoCapitalize="off" autoCorrect="off" spellCheck={false}
            className="rounded-xl border-y-4 border-double border-[var(--ink-2)]/40 bg-[var(--bg)] px-4 py-3 text-center text-3xl tracking-wider" aria-label="えいごで かいてね" />
          <button className="btn btn-primary" disabled={disabled || !text.trim()}>こたえる</button>
        </form>
      )}

      {q.type === "speak" && <SpeakButton target={q.display ?? q.audioText ?? ""} itemId={q.audioKey} disabled={disabled} onDone={(r) => onAnswer({ value: String(r.score), responseMs: elapsed(), pronunciation: r })} />}
    </div>
  );
}

/** initial: はじめの 状態（npm run check:render が 結果の 画面を サーバーで 描くため。ふだんは わたさない） */
export function SpeakButton({ target, itemId, onDone, disabled, initial }: {
  target: string; itemId: string; onDone: (r: PronunciationResult) => void; disabled?: boolean;
  initial?: { state?: "idle" | "listening" | "unsupported"; last?: PronunciationResult };
}) {
  const [state, setState] = useState<"idle" | "listening" | "unsupported">(initial?.state ?? "idle");
  const [last, setLast] = useState<PronunciationResult | null>(initial?.last ?? null);

  const start = async () => {
    if (!BrowserPronunciationScorer.isSupported()) return setState("unsupported");
    setState("listening");
    try {
      const r = await new BrowserPronunciationScorer().assess(target);
      setLast(r);
      onDone(r);
    } finally {
      setState("idle");
    }
  };

  return (
    <div className="mt-4 flex flex-col items-center gap-3" {...(process.env.E2E === "1" ? { "data-e2e-say": target } : {})}>
      <div className="flex gap-2">
        <button className="btn bg-[var(--surface)]" onClick={() => playItemAudio(itemId, target)}>🔊 おてほん</button>
        <button className="btn btn-primary" onClick={start} disabled={disabled || state === "listening"}>{state === "listening" ? "🎙️ きいてるよ…" : "🎤 いってみる"}</button>
      </div>
      {state === "unsupported" && (
        <div className="text-center">
          <p className="text-sm text-[var(--ng)]">この ブラウザでは マイクが つかえないよ。おてほんを きいて、こえに だして いってみよう。</p>
          {/* run19: マイクが なくても すすめる（SpeakCheck の「いえたよ！」と おなじ） */}
          <button className="btn btn-primary mt-2" disabled={disabled} onClick={() => onDone({ transcript: "", confidence: 0, score: 0.7, stars: 1, wordResults: [] })}>いえたよ！</button>
        </div>
      )}
      {last && (
        <div className="text-center">
          <p className="text-3xl">{"⭐".repeat(last.stars)}{"☆".repeat(3 - last.stars)}</p>
          <p className="text-sm">
            {/* run10 P3: おなじ ことばが 2回 ある 文（Bye, bye.・I'm …, I'm …）が あるので key は 順番で */}
            {last.wordResults.map((w, i) => <span key={i} className={`mx-1 font-bold ${w.ok ? "text-[var(--ok)]" : "text-[var(--ng)] underline"}`}>{w.word}</span>)}
          </p>
          <p className="text-xs text-[var(--ink-2)]">きこえたことば: “{last.transcript || "…"}”</p>
        </div>
      )}
    </div>
  );
}
