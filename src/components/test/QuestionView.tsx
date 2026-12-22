"use client";
/**
 * 1問の表示（選択式 / 反射クイズ / スペル入力 / 発音）。レッスン内クイズ・テスト・アリーナで共通。
 */
import { useEffect, useRef, useState } from "react";
import type { PublicQuestion } from "@/lib/curriculum/questions";
import { playItemAudio, speakItem, stopSpeech } from "@/lib/speech/tts";
import { SELF_SPOKEN_SCORE, spokenResult, spokenValue, type PronunciationResult } from "@/lib/speech/pronunciation";
import { isSpeechRecognitionSupported, listenForTarget } from "@/lib/speech/recognition";
import { matchSpeech } from "@/lib/speech/speechMatch";
import { isAway, onAway } from "@/lib/device/away";
import { hasJapanese, KEYBOARD_HINT_JA } from "@/lib/grading/localGrader";
import { ANSWER_MAX } from "@/lib/domain/clipAnswer";
import { tidyNestedParens } from "@/lib/curriculum/tidyJa";
import { speedLabel } from "@/lib/curriculum/speedLabel";
import { useKanaMode, useKanaModeValue } from "@/lib/kana/KanaMode";
import { choiceLabelForChild, promptJaForChild } from "@/lib/kana/gradeKanji";
import { labelsForGrade, useGradeJa } from "@/lib/kana/useGradeJa";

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

const SIZES = ["text-sm", "text-base", "text-lg", "text-2xl"];
/** 1列に なる（max-[380px]:grid-cols-1）ときは ボタンの 中が 約 260px */
const oneColumn = (labels: readonly string[]) => labels.some((l) => l.length > 10);

/**
 * 改善ループ 124: 1つの 問題の 文字の 選択肢は ぜんぶ おなじ 大きさ（いちばん 小さい ものに そろえる）。まえは 1つずつ きめて いたので
 * 「これ なあに？」だけ 24px・「はい、どうぞ。」は 14px の ように ばらばらで、みじかい こたえだけ 目だって いた。
 * 1列に なる 小さい スマホでは はばが あるので 18px（14px は 小さすぎる）。絵だけの 選択肢は いままでどおり
 */
export function choiceSetClass(labels: readonly string[]): (label: string) => string {
  const words = labels.filter((l) => !PICTURE_ONLY.test(l));
  const classes = words.map(choiceTextClass);
  const size = SIZES.find((s) => classes.some((c) => c.split(" ")[0] === s)) ?? "text-2xl";
  const wide = size === "text-2xl" ? "" : words.some((l) => l.length > 14) ? " sm:text-lg" : " sm:text-2xl";
  const roomy = oneColumn(labels) && size !== "text-2xl" && words.every((l) => longestWord(l) <= 13) ? " max-[380px]:text-lg" : "";
  return (label) => (PICTURE_ONLY.test(label) ? choiceTextClass(label) : `${size}${wide}${roomy}`);
}

/** e2eAnswer: 正解（E2E=1 の ビルドの ロボット用。ふつうの ビルドでは 画面に 出ない。src/lib/e2e.ts） */
/** 2回 つづけて おした 子の 2回めが つぎの 問題の こたえに ならない ように、出て すぐは おせない */
const DOUBLE_TAP_MS = 350;
const MAX_LISTEN_MS = 7000;

/** reveal: 正しい 選択肢の id（まちがえた あとに みどりの わくで 見せる。レッスンの クイズだけ） */
export function QuestionView({ q, onAnswer, disabled, e2eAnswer, reveal }: { q: PublicQuestion; onAnswer: (a: AnswerEvent) => void; disabled?: boolean; e2eAnswer?: string; reveal?: string }) {
  const shownAt = useRef(performance.now());
  const kana = useKanaMode();
  const schoolGrade = useKanaModeValue().schoolGrade;
  const [armed, setArmed] = useState(false);
  const [heard, setHeard] = useState(false);
  const [text, setText] = useState("");
  const [left, setLeft] = useState(q.timeLimitMs ?? 0);
  /** 時間切れに なった（E2E の ロボットが「おそかった」と わかる ため。data-e2e-timedout） */
  const [timedOut, setTimedOut] = useState(false);
  // loop139: かなモードの 子には 漢字の ある うごきの 選択肢を 絵だけ・問題文を かなで（見せる 文字だけ。こたえの id は おなじ）
  // loop147: 小3〜6 は まだ ならって いない 漢字の ある ことばを よみに（問題文・選択肢・画面の ことば。こたえの id は おなじ）
  const gradeJa = useGradeJa();
  const gradeLabels = labelsForGrade((q.choices ?? []).map((c) => c.label), gradeJa);
  const shown = (label: string) => {
    const i = (q.choices ?? []).findIndex((c) => c.label === label);
    return choiceLabelForChild(i >= 0 ? gradeLabels[i] : gradeJa(label), q.type, kana);
  };
  const sizeOf = choiceSetClass((q.choices ?? []).map((c) => shown(c.label)));
  const promptShown = gradeJa(promptJaForChild(q.promptJa, kana) ?? "");
  const displayShown = q.display ? gradeJa(tidyNestedParens(q.display)) : "";
  const elapsed = () => Math.round(performance.now() - shownAt.current);
  const [kanaHint, setKanaHint] = useState(false);
  // 改善ループ 7: 電話・ほかの アプリで 画面が かくれた あいだは 時計も 声も とめ、もどったら 声から やりなおす
  // （まえは はなれて いる あいだに 時間切れの ❌ が つづき、スピードリスニングが かってに おわった）
  const awayRef = useRef(false);
  const [away, setAway] = useState(false);
  const [visit, setVisit] = useState(0);
  const answered = useRef(!!disabled);
  answered.current = !!disabled;
  useEffect(() => {
    awayRef.current = isAway();
    setAway(awayRef.current);
    return onAway((a) => {
      awayRef.current = a;
      setAway(a);
      if (a) stopSpeech();
      else if (!answered.current) setVisit((v) => v + 1);
    });
  }, []);

  // 出題時に自動で音声を再生（スピードリスニングは playbackRate 付き）
  // 改善ループ 3: まえの 問題の 声は とめてから（とめないと ブラウザの 読み上げは 順番まちに なり、つぎの 問題に かさなる）
  useEffect(() => {
    setText("");
    setKanaHint(false);
    setTimedOut(false);
    setArmed(false);
    const arm = setTimeout(() => setArmed(true), DOUBLE_TAP_MS);
    return () => clearTimeout(arm);
  }, [q]);
  useEffect(() => {
    let alive = true;
    shownAt.current = performance.now();
    stopSpeech();
    const heardAll = () => { if (alive && !awayRef.current) { shownAt.current = performance.now(); setHeard(true); } };
    // 改善ループ 30: 声が こたえを いう 問題（5・6年の「文に あう ことばは？」など）は じどうで ならさない（「🔊 ヒント」を おせば きける）
    const audio = !!q.audioText && q.type !== "speak" && !q.hintAudio;
    setHeard(!audio);
    // 声の おわりが わからない 端末でも タイマーは はじまる
    const cap = audio ? setTimeout(heardAll, MAX_LISTEN_MS) : undefined;
    if (audio && !isAway()) void playItemAudio(q.audioKey, q.audioText!, q.playbackRate ?? 1).then(heardAll);
    return () => { alive = false; clearTimeout(cap); stopSpeech(); };
  }, [q, visit]);

  // 反射クイズのタイマー（時間切れ＝不正解）
  // 改善ループ 3: 声を きき おわってから はじめる（まえは 出た しゅんかんから。声が 1.5秒 あると こたえる 時間は 2秒 ほどだった）
  useEffect(() => {
    if (!q.timeLimitMs || disabled || !heard || away) return;
    setLeft(q.timeLimitMs);
    const t0 = performance.now();
    const id = setInterval(() => {
      if (awayRef.current) return;
      const rest = q.timeLimitMs! - (performance.now() - t0);
      setLeft(rest);
      if (rest <= 0) {
        clearInterval(id);
        setTimedOut(true);
        onAnswer({ value: "__timeout__", responseMs: q.timeLimitMs! });
      }
    }, 100);
    return () => clearInterval(id);
  }, [q, disabled, heard, away, onAnswer]);

  // E2E=1 の ビルドだけ（src/lib/e2e.ts）。ふつうの ビルドでは "0" === "1" に なって 属性ごと 消える
  const robot = process.env.E2E === "1" && e2eAnswer !== undefined ? { "data-e2e-answer": e2eAnswer, "data-e2e-type": q.type, "data-e2e-timedout": timedOut ? "1" : "0" } : undefined;
  return (
    <div className="card p-5" {...robot}>
      <p className="text-center font-bold text-[var(--ink-2)]">{promptShown}</p>
      {q.playbackRate && <p className="mt-1 text-center text-xs font-black text-[var(--accent)]">⚡ {speedLabel(q.playbackRate, kana, schoolGrade)}</p>}
      {q.timeLimitMs ? (
        <div className="mx-auto mt-2 h-2 w-full max-w-xs overflow-hidden rounded-full bg-[var(--locked)]">
          <div className="h-full bg-[var(--coin)] transition-[width]" style={{ width: `${Math.max(0, (left / q.timeLimitMs) * 100)}%` }} />
        </div>
      ) : null}

      {q.display && <p className={`my-4 text-center font-black ${displayTextClass(displayShown)}`}>{displayShown}</p>}
      {q.audioText && q.type !== "speak" && (
        <div className="text-center">
          <button className="btn bg-[var(--surface)]" onClick={() => playItemAudio(q.audioKey, q.audioText!, q.playbackRate ?? 1)} aria-label={q.hintAudio && !disabled ? "ヒントを きく" : "もういちど きく"}>🔊 {q.hintAudio && !disabled ? "ヒント" : "もういちど"}</button>
        </div>
      )}

      {q.choices && (
        // 改善ループ 17: 字を 大きく した スマホ（globals.css の max-width: 18em）では、ながい 選択肢（めいれい・文）を 1列に。
        // 2列だと 1行 3〜4文字の 6〜7行（「で」「を」だけの 行）に なって いた。はば 380px 以下の スマホも（ふつうの 字で 90px・5行）。
        // それより ひろい 画面・みじかい 選択肢は いままでどおり 2列（grid-cols-2 は ロボットも つかう ので のこす）
        <div className={`mt-4 grid grid-cols-2 gap-3 ${q.choices.some((c) => shown(c.label).length > 10) ? "lt-col-grid max-[380px]:grid-cols-1" : ""} ${armed ? "" : "pointer-events-none"}`}>
          {q.choices.map((c) => {
            const pick = (
              <button key={c.id} disabled={disabled} onClick={() => onAnswer({ value: c.id, responseMs: elapsed() })} {...(process.env.E2E === "1" && c.id === e2eAnswer ? { "data-e2e-correct": "1" } : {})}
                className={`card min-h-20 w-full border-2 border-transparent px-2 py-3 font-black hover:border-[var(--accent)] ${c.id === reveal ? "outline outline-4 outline-[var(--ok)]" : "disabled:opacity-60"} ${sizeOf(shown(c.label))} ${c.audio ? "h-full pb-14" : ""}`}>
                {shown(c.label)}
              </button>
            );
            if (!c.audio) return pick;
            // run19 P1: 字が よめなくても 🔊で きいて えらべる（えらぶ ボタンとは べつ）
            return (
              <div key={c.id} className="relative" data-testid="choice-with-audio">
                {pick}
                {/* .btn は position: relative（レイヤーの 外）で absolute が きかず、ボタンの 外（下）に 出て いた → つつむ */}
                <span className="absolute bottom-1.5 left-1/2 -translate-x-1/2"><button type="button" className="btn !px-5 !py-1 text-base" onClick={() => void speakItem(c.audio!)} aria-label={`${c.label} を きく`}>🔊</button></span>
              </div>
            );
          })}
        </div>
      )}

      {q.type === "spell" && (
        <form className="mt-4 flex flex-col gap-3" onSubmit={(e) => {
          e.preventDefault();
          // 改善ループ 7: キーボードが 日本語の まま「こたえる」→ まちがいに せず、かえかたを しらせる
          if (hasJapanese(text)) { setKanaHint(true); return; }
          onAnswer({ value: text, responseMs: elapsed() });
        }}>
          {/* 英語4線風の入力欄 */}
          <input value={text} maxLength={ANSWER_MAX} onChange={(e) => { setText(e.target.value); if (kanaHint && !hasJapanese(e.target.value)) setKanaHint(false); }} disabled={disabled} autoCapitalize="off" autoCorrect="off" autoComplete="off" spellCheck={false} lang="en" enterKeyHint="done"
            className="rounded-xl border-y-4 border-double border-[var(--ink-2)]/40 bg-[var(--bg)] px-4 py-3 text-center text-3xl tracking-wider" aria-label="えいごで かいてね" />
          {kanaHint && <p className="text-center text-sm font-bold text-[var(--ng)]" role="alert">⌨️ {KEYBOARD_HINT_JA}</p>}
          <button className="btn btn-primary" disabled={disabled || !text.trim()}>こたえる</button>
          {/* 改善ループ 53: キーボードを かえられない 子が、この もんだいで とまらない（まえは しらせが 出る だけで、テストを おわれなかった） */}
          {kanaHint && !disabled && <button type="button" className="min-h-10 text-sm font-bold text-[var(--ink-2)] underline" onClick={() => onAnswer({ value: "", responseMs: elapsed() })} data-testid="spell-skip">かえられない ときは こたえないで つぎへ ▶</button>}
        </form>
      )}

      {q.type === "speak" && <SpeakButton target={q.display ?? q.audioText ?? ""} itemId={q.audioKey} disabled={disabled} onDone={(r) => onAnswer({ value: spokenValue(r), responseMs: elapsed(), pronunciation: r })} />}
    </div>
  );
}

/**
 * 改善ループ 50: この ページで マイクが つかえないと わかったら、つぎの 問題からは はじめから「いえたよ！」を 出す
 * （まえは アリーナの 12問 ぜんぶで、まず「いってみる」を おして だめに なる まで 出なかった）。「いってみる」は のこるので、ゆるした あとは つかえる
 */
let micOff = false;

/** initial: はじめの 状態（npm run check:render が 結果の 画面を サーバーで 描くため。ふだんは わたさない） */
export function SpeakButton({ target, itemId, onDone, disabled, initial }: {
  target: string; itemId: string; onDone: (r: PronunciationResult) => void; disabled?: boolean;
  initial?: { state?: "idle" | "listening" | "unsupported"; last?: PronunciationResult };
}) {
  const [state, setState] = useState<"idle" | "listening" | "unsupported">(initial?.state ?? "idle");
  const [last, setLast] = useState<PronunciationResult | null>(initial?.last ?? null);

  /** だまって いた・きこえなかった 回数（まちがいには しない） */
  const [silent, setSilent] = useState(0);
  const listenRef = useRef<{ stop: () => void } | null>(null);
  const alive = useRef(true);
  useEffect(() => { alive.current = true; return () => { alive.current = false; listenRef.current?.stop(); }; }, []);
  useEffect(() => { if (micOff || !isSpeechRecognitionSupported()) setState("unsupported"); }, []);

  // 改善ループ 3: レッスンの「いってみよう」と おなじ きき方・やさしい くらべ方（listenForTarget ＋ matchSpeech）。
  // まえは マイクを ことわると なにも おきず さきへ すすめなかった・だまって いると 1回で まちがいに なった
  const start = async () => {
    if (!isSpeechRecognitionSupported()) return setState("unsupported");
    stopSpeech();
    setState("listening");
    const l = listenForTarget(target, matchSpeech, { timeoutMs: 7000 });
    listenRef.current = l;
    const o = await l.result;
    listenRef.current = null;
    if (!alive.current) return;
    if (o.kind === "denied" || o.kind === "unavailable") {
      // 電波の せいなら つぎの 問題で また ためす
      if (o.kind === "denied" || o.reason !== "network") micOff = true;
      return setState("unsupported");
    }
    if (o.kind === "heard") micOff = false;
    setState("idle");
    if (o.kind === "away") return; // 電話などで 画面が かくれた（だまって いた ことに しない）
    if (o.kind === "silence") return setSilent((n) => n + 1);
    const r = spokenResult(target, o);
    setLast(r);
    onDone(r);
  };

  return (
    <div className="mt-4 flex flex-col items-center gap-3" {...(process.env.E2E === "1" ? { "data-e2e-say": target } : {})}>
      <div className="flex gap-2">
        {/* 改善ループ 41: きいて いる あいだは おせない（アプリの 声を 子どもの 声と して 採点して いた） */}
        <button className="btn bg-[var(--surface)]" onClick={() => playItemAudio(itemId, target)} disabled={state === "listening"}>🔊 おてほん</button>
        <button className="btn btn-primary" onClick={start} disabled={disabled || state === "listening"}>{state === "listening" ? "🎙️ きいてるよ…" : "🎤 いってみる"}</button>
      </div>
      {silent > 0 && state === "idle" && !last && (
        <div className="text-center" role="status">
          <p className="text-sm font-bold text-[var(--ink-2)]">うまく きこえなかったよ。「いってみる」を おして もういちど いってみよう。</p>
          {/* loop144: 2回 きこえない（マイクが ひろわない）は まちがいに しない → マイクが ない ときと おなじ「いえたよ！」 */}
          {silent >= 2 && <button className="btn btn-primary mt-2" disabled={disabled} onClick={() => onDone({ transcript: "", confidence: 0, score: SELF_SPOKEN_SCORE, stars: 1, wordResults: [], self: true })}>いえたよ！</button>}
        </div>
      )}
      {state === "unsupported" && (
        <div className="text-center">
          <p className="text-sm text-[var(--ng)]">いまは マイクが つかえないよ。おてほんを きいて、こえに だして いってみよう。</p>
          {/* run19: マイクが なくても すすめる（SpeakCheck の「いえたよ！」と おなじ） */}
          <button className="btn btn-primary mt-2" disabled={disabled} onClick={() => onDone({ transcript: "", confidence: 0, score: SELF_SPOKEN_SCORE, stars: 1, wordResults: [], self: true })}>いえたよ！</button>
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
