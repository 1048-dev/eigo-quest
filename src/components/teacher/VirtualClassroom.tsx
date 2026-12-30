"use client";
/**
 * バーチャル教室（run8 P8）: うごく エマ先生 ＋ 黒板（スライド）＋ 字幕 ＋ コントロール。
 * 台本（lesson.teacher）が あれば それで、まだ なければ レッスンの ことばから つくった 授業で 教える。
 * 音が 出なくても（声が ない・ミュート）字幕と 時間で すすむ。DB が なくても うごく（レッスンの データだけ つかう）。
 * videoUrl が ある レッスンは 本物の 動画を 再生する（となりに .vtt が あれば 字幕つき）。
 */
import { SPEECH_RATES, rateLabelJa } from "@/lib/speech/voice";
import { useEffect, useMemo, useRef, useState } from "react";
import { buildTeacherTimeline, KIND_LABEL_JA, pausePrompt, segmentDurationMs, type TeacherTimeline, type TimelineLesson, type TimelineSegment } from "@/lib/teacher/timeline";
import { vttUrlFor } from "@/lib/teacher/media";
import type { TeacherSegmentKind } from "@/lib/domain/types";
import { EmmaAnimated, EmmaPhoto, type EmmaGesture } from "./EmmaAnimated";
import { backgroundSrc, hasEmmaArt } from "@/lib/art/renderedArt";
import { EMMA_REACTION_MS, emmaPosePool, emmaReactionPool, reactionPoolWhile, type EmmaPhotoPose } from "@/lib/teacher/emmaPose";
import { useTeacherPlayer, type PlayerState } from "./useTeacherPlayer";
import { ReportEnglishButton } from "@/components/common/ReportEnglishButton";
import { speakItem } from "@/lib/speech/tts";
import { SpeakCheck } from "@/components/speech/SpeakCheck";
import { speakLog, type SpeakState } from "@/lib/speech/speakCheck";
import { normKey } from "@/lib/teacher/listenFirst";
import type { LearningItemDef } from "@/lib/domain/types";
import type { AnswerLog } from "@/lib/services/progressService";
import { useKanaModeValue } from "@/lib/kana/KanaMode";
import { contentJaForChild } from "@/lib/kana/gradeKanji";

const KIND_COLOR: Record<TeacherSegmentKind, string> = {
  greet: "#f2c14e", goal: "#ff9f43", words: "#4fc3f7", expressions: "#7e8cff", phonics: "#c77dff",
  tpr: "#2fd08a", repeat: "#ff6b9a", check: "#ffd23a", wrap: "#f2c14e",
};

export type SubMode = "both" | "ja" | "en" | "off";
const SUB_LABEL: Record<SubMode, string> = { both: "りょうほう", ja: "にほんご", en: "えいご", off: "なし" };
const SUB_NEXT: Record<SubMode, SubMode> = { both: "ja", ja: "en", en: "off", off: "both" };

function gestureFor(seg: TimelineSegment | undefined, s: PlayerState): EmmaGesture {
  if (!seg || s.phase === "ready") return "rest";
  if (s.phase === "done") return s.segElapsed < 2500 ? "clap" : "rest";
  if (s.paused) return "rest";
  if (s.phase === "pausing" || s.phase === "listening") return seg.kind === "tpr" ? "mime" : seg.kind === "check" ? "think" : "open_hands";
  if (s.phase === "gap") return "talk";
  const g = seg.gesture;
  // 手を ふる・はくしゅ などは さいしょの 3.5 秒だけ。そのあとは 話す ときの 手に もどす
  if ((g === "wave" || g === "clap" || g === "nod" || g === "open_hands") && s.segElapsed > 3500) return "talk";
  return g;
}

const lc = (s: string) => s.toLowerCase().replace(/[.!?。！？]+$/g, "").trim();

type SayFn = (text: string) => void;

/** 黒板の ことば（タップで もういちど きける） */
function WordButton({ text, emoji, size, on, onSay, testId }: { text: string; emoji?: string; size: "focus" | "big" | "small"; on: boolean; onSay: SayFn; testId?: string }) {
  const long = text.length > 22;
  const textCls = size === "small" ? "text-base sm:text-lg" : long ? "text-lg sm:text-xl" : "text-2xl sm:text-3xl";
  const emojiCls = size === "small" ? "text-2xl" : size === "big" ? "text-6xl sm:text-7xl" : "text-7xl sm:text-8xl";
  return (
    <button type="button" onClick={() => onSay(text)} data-testid={testId} aria-label={`${text}（タップで きく）`}
      className={`font-chalk group inline-flex max-w-full items-center gap-2 rounded-xl px-2 py-1 font-black leading-tight transition-colors duration-200 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#ffe066] ${size === "small" ? "" : "flex-col"} ${on ? "text-[#ffe066]" : "text-white"}`}>
      {emoji && <span aria-hidden className={emojiCls}>{emoji}</span>}
      <span lang="en" className={`break-words ${textCls} ${on ? "underline decoration-[#ffe066]/60 decoration-4 underline-offset-4" : ""}`}>{text}<span aria-hidden className="ml-1 align-middle text-xs opacity-60 group-hover:opacity-100">🔊</span></span>
    </button>
  );
}

/** run15 B: 黒板の 上の「いってみよう」（マイクで きいて たしかめる。一時停止中は きかない） */
function ListenPanel({ seg, state, speak, compact }: { seg: TimelineSegment; state: PlayerState; speak: SpeakApi; compact?: boolean }) {
  if (!seg.speakTarget) return null;
  const box = compact
    // run15 C: スマホでも 大きな 絵が かくれない よう、絵の 下に ならべる（上に かさねない）
    ? "ring-pop mt-2 rounded-xl bg-[#0f2a20]/90 px-3 py-2 backdrop-blur-[2px]"
    : "ring-pop absolute inset-0 flex flex-col items-center justify-center rounded-xl bg-[#0f2a20]/85 p-3 backdrop-blur-[2px]";
  return (
    <div className={box} data-testid="teacher-listen">
      {state.paused
        ? <p className="font-chalk text-center text-lg font-black text-[#ffe066]">⏸ ていし ちゅう（▶ で つづき）</p>
        : <SpeakCheck key={seg.index} target={seg.speakTarget} alts={seg.speakAlts} autoStart tone="dark" muted={state.muted} hear={speak.hear} model={() => speak.model(seg.speakTarget!)} onFinish={(r) => speak.finish(seg, r)} />}
    </div>
  );
}

interface SpeakApi {
  model: (text: string) => Promise<void>;
  finish: (seg: TimelineSegment, r: SpeakState) => void;
  /** いう ばんに 黒板の ことばを タップした */
  hear?: { n: number; play: () => Promise<void> };
}

function Board({ seg, state, onStart, total, mic, onSay, speak }: { seg?: TimelineSegment; state: PlayerState; onStart: () => void; total: number; mic: MicApi; onSay: SayFn; speak: SpeakApi }) {
  const unitText = seg?.units[state.unit]?.text.toLowerCase() ?? "";
  if (state.phase === "ready" || !seg) {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-3 p-4 text-center">
        <p className="text-sm font-bold text-[#cfe8d8]">エマせんせいの じゅぎょう <span className="whitespace-nowrap">（{state.index > 0 ? "のこり " : ""}やく {Math.max(1, Math.round(total / 60000))} ぷん）</span></p>
        <button type="button" className="btn btn-coin px-6 py-3 text-lg" onClick={onStart} data-testid="teacher-start">{state.index > 0 ? "▶ つづきを はじめる" : "▶ じゅぎょうを はじめる"}</button>
        <p className="text-xs text-[#a9cdb8]">おとが でなくても じまくで すすむよ</p>
      </div>
    );
  }
  if (state.phase === "done") {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-2 p-4 text-center">
        <p className="text-5xl" aria-hidden>🌟</p>
        <p className="font-chalk text-2xl font-black text-[#fff6c8]">よく できました！</p>
        <p className="text-sm text-[#cfe8d8]">したの「つぎへ」で れんしゅうに すすもう</p>
      </div>
    );
  }
  const items = seg.slide.items;
  const focus = seg.focus;
  // listen-first: 大きな 絵が 主役。W1〜2 は きいた あとで つづりを 見せる
  if (focus) {
    const hidden = focus.revealAfter && state.phase === "speaking";
    return (
      <div className="relative flex h-full flex-col p-3 sm:p-4" data-testid="teacher-focus">
        <div className="flex items-center justify-between gap-2">
          <p className="font-chalk truncate text-base font-black text-[#fff6c8] sm:text-lg">👂 よく きいてね</p>
          <span className="shrink-0 rounded-full px-2 py-0.5 text-[11px] font-black text-[#14231c]" style={{ background: KIND_COLOR[seg.kind] }}>{KIND_LABEL_JA[seg.kind]}</span>
        </div>
        <div className={`flex flex-1 flex-col items-center justify-center gap-1 text-center ${state.phase === "pausing" ? "pb-14" : ""}`}>
          {hidden ? (
            <>
              {focus.emoji && <p aria-hidden className="text-7xl sm:text-8xl">{focus.emoji}</p>}
              <p className="font-chalk text-2xl font-black tracking-[.4em] text-white/70" aria-label="きいてね">👂 ・・・</p>
            </>
          ) : (
            <WordButton text={focus.en} emoji={focus.emoji} size="focus" on={state.phase === "speaking"} onSay={onSay} testId="teacher-word" />
          )}
        </div>
        {state.phase === "pausing" && <Countdown key={seg.index} left={state.pauseLeft} total={state.pauseTotal} prompt={pausePrompt(seg.kind)} mic={mic} compact />}
        {state.phase === "listening" && <ListenPanel seg={seg} state={state} speak={speak} compact />}
      </div>
    );
  }
  const big = items.length <= 2;
  const anyItemEmoji = seg.itemEmoji.some(Boolean);
  return (
    <div className="relative flex h-full flex-col p-3 sm:p-4">
      <div className="flex items-center justify-between gap-2">
        <p className="font-chalk truncate text-base font-black text-[#fff6c8] sm:text-lg">{seg.slide.emoji && !big ? `${seg.slide.emoji} ` : ""}{seg.slide.title}</p>
        {seg.slide.title !== KIND_LABEL_JA[seg.kind] && <span className="shrink-0 rounded-full px-2 py-0.5 text-[11px] font-black text-[#14231c]" style={{ background: KIND_COLOR[seg.kind] }}>{KIND_LABEL_JA[seg.kind]}</span>}
      </div>
      <div className={`flex flex-1 flex-col justify-center gap-1 py-2 ${big ? "items-center text-center" : ""}`}>
        {/* 絵が 主役: ことばに 絵が ない ときは 黒板の 絵を 大きく */}
        {big && !anyItemEmoji && seg.slide.emoji && <p className="text-center text-6xl sm:text-7xl" aria-hidden>{seg.slide.emoji}</p>}
        <div className={big ? "flex flex-wrap items-start justify-center gap-x-4 gap-y-1" : "flex flex-col items-start gap-0.5"}>
          {items.map((it, i) => (
            <WordButton key={`${seg.index}-${i}`} text={it} emoji={seg.itemEmoji[i]} size={big ? "big" : "small"} on={unitText.includes(lc(it)) && state.phase === "speaking"} onSay={onSay} />
          ))}
        </div>
      </div>
      {state.phase === "pausing" && <Countdown key={seg.index} left={state.pauseLeft} total={state.pauseTotal} prompt={pausePrompt(seg.kind)} mic={mic} />}
      {state.phase === "listening" && <ListenPanel seg={seg} state={state} speak={speak} />}
    </div>
  );
}

function Countdown({ left, total, prompt, mic, compact }: { left: number; total: number; prompt: string; mic: MicApi; compact?: boolean }) {
  const r = 34;
  const c = 2 * Math.PI * r;
  const frac = total > 0 ? Math.max(0, Math.min(1, left / total)) : 0;
  // ループ 244: きまった めあての ない ばん（じぶんの こたえ・～ の わく）は 声を きいても なにも かわらなかった →
  // マイクの メーターが 2 かい 0.3 いじょう（こえが きこえた）なら「いえたね！」（ばんが かわると key で もどる）
  const loud = useRef(0);
  const [heard, setHeard] = useState(false);
  useEffect(() => {
    if (heard || !mic.on || mic.level < 0.3) return;
    loud.current++;
    if (loud.current >= 2) setHeard(true);
  }, [mic.on, mic.level, heard]);
  const text = heard && prompt === "いってみよう！" ? "いえたね！👏" : prompt;
  const box = compact
    ? "ring-pop absolute inset-x-2 bottom-2 flex items-center justify-center gap-3 rounded-xl bg-[#0f2a20]/85 px-3 py-1 backdrop-blur-[2px]"
    : "ring-pop absolute inset-0 flex flex-col items-center justify-center gap-1 rounded-xl bg-[#0f2a20]/80 backdrop-blur-[2px]";
  return (
    <div className={box} role="status" aria-live="polite">
      <p className={`font-chalk font-black text-[#ffe066] ${compact ? "text-lg sm:text-xl" : "text-xl sm:text-2xl"}`}>{compact ? `🎤 ${text}` : text}</p>
      <svg viewBox="0 0 80 80" className={compact ? "h-11 w-11" : "h-20 w-20 sm:h-24 sm:w-24"} aria-hidden>
        <circle cx={40} cy={40} r={r} fill="none" stroke="#ffffff22" strokeWidth={7} />
        <circle cx={40} cy={40} r={r} fill="none" stroke="#ffe066" strokeWidth={7} strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - frac)} transform="rotate(-90 40 40)" style={{ transition: "stroke-dashoffset 80ms linear" }} />
        <text x={40} y={47} textAnchor="middle" fontSize={22} fontWeight={900} fill="#fff">{Math.ceil(left / 1000)}</text>
      </svg>
      {mic.on && <MicBar level={mic.level} />}
    </div>
  );
}

// ---------------------------------------------------------------------------
// マイクの 音量メーター（任意。ゆるされなくても 授業は すすむ）
// ---------------------------------------------------------------------------
interface MicApi { on: boolean; level: number; error: string; toggle: () => void }

/**
 * loop142: マイクを つかうのは メーターが 見える とき（active ＝ こどもの ばん）だけ。まえは 1回 ON に すると レッスンの あいだ ずっと
 * マイクが ひらき（iPhone は 録音モードに なり エマ先生の 声が 小さく／受話口から 出る ことが ある）、1秒に 15回 教室 ぜんぶを 描きなおし、
 * 画面を かくしても とまらなかった。いまは ON の まま でも こどもの ばんが おわれば マイクを はなし、つぎの ばんで また つける。
 * メーターは 10だん の だんが かわった ときだけ 描く。AudioContext は resume（iPhone で 0 の まま に ならない）
 */
function useMicMeter(active: boolean): MicApi {
  const [on, setOn] = useState(false);
  const [level, setLevel] = useState(0);
  const [error, setError] = useState("");
  const stopRef = useRef<() => void>(() => {});
  /** 改善ループ 44: マイクを まって いる あいだに 画面を はなれた → とどいた マイクは すぐ はなす（まえは つきっぱなし） */
  const gone = useRef(false);
  const asking = useRef(false);
  /** loop143: まって いる あいだに また start が よばれた（こどもの ばんが はじまった・画面が もどった）→ おわったら もういちど */
  const again = useRef(false);
  const want = useRef(false);
  const activeRef = useRef(active);
  activeRef.current = active;
  /** release の たびに ふえる（まって いる あいだに はなした マイクは とどいても すぐ とじる） */
  const gen = useRef(0);
  const release = () => { gen.current++; stopRef.current(); stopRef.current = () => {}; setLevel(0); };
  useEffect(() => { gone.current = false; return () => { gone.current = true; stopRef.current(); }; }, []);
  const start = async (): Promise<boolean> => {
    if (asking.current) { again.current = true; return true; } // つづけて おしても マイクは 1つ
    asking.current = true;
    again.current = false;
    const myGen = gen.current;
    let attached = false;
    let failed = false;
    try {
      if (!navigator.mediaDevices?.getUserMedia) throw new Error("no mic");
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (gone.current || !want.current || !activeRef.current || myGen !== gen.current) { stream.getTracks().forEach((tr) => tr.stop()); return true; }
      const Ctx = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!Ctx) { stream.getTracks().forEach((tr) => tr.stop()); throw new Error("no audio"); }
      const ctx = new Ctx();
      void ctx.resume?.().catch(() => {});
      const an = ctx.createAnalyser();
      an.fftSize = 512;
      ctx.createMediaStreamSource(stream).connect(an);
      const buf = new Uint8Array(an.fftSize);
      let raf = 0;
      let last = 0;
      let shown = -1;
      const loop = (t: number) => {
        if (t - last > 66) {
          an.getByteTimeDomainData(buf);
          let sum = 0;
          for (const b of buf) sum += ((b - 128) / 128) ** 2;
          const v = Math.round(Math.min(1, Math.sqrt(sum / buf.length) * 4) * 10) / 10;
          if (v !== shown) { shown = v; setLevel(v); }
          last = t;
        }
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
      stopRef.current = () => { cancelAnimationFrame(raf); stream.getTracks().forEach((tr) => tr.stop()); void ctx.close().catch(() => {}); };
      attached = true;
      return true;
    } catch {
      failed = true;
      return false;
    } finally {
      asking.current = false;
      // loop143: きょかを まって いる あいだに こどもの ばんが はじまった → とどいた マイクは ふるい ばんの もの として すてた ので、もういちど とる
      // （まえは その ばん ずっと メーターが 0）
      if (again.current && !attached && !failed) {
        again.current = false;
        if (want.current && activeRef.current && !gone.current && !document.hidden) void start();
      }
    }
  };
  // こどもの ばんの あいだ だけ マイクを ひらく・画面を かくしたら はなす
  useEffect(() => {
    if (!on || !active) { release(); return; }
    const vis = () => { if (document.hidden) release(); else if (want.current) void start(); };
    void start().then((ok) => { if (!ok && !gone.current) { want.current = false; setOn(false); setError("マイクは つかわなくても だいじょうぶ！"); } });
    document.addEventListener("visibilitychange", vis);
    return () => { document.removeEventListener("visibilitychange", vis); release(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [on, active]);
  const toggle = () => {
    if (on) { want.current = false; setOn(false); return; }
    setError("");
    want.current = true;
    setOn(true);
    // ボタンを おした しゅんかんに マイクの きょかを きく（iPhone は ユーザーの そうさの なかで ないと だめな ことが ある）。メーターは こどもの ばんだけ
    // （いまが こどもの ばん でなければ、とどいた マイクは start が すぐ とじる）
    void start().then((ok) => { if (!ok) { want.current = false; setOn(false); setError("マイクは つかわなくても だいじょうぶ！"); } });
  };
  return { on, level, error, toggle };
}

function MicBar({ level }: { level: number }) {
  const n = 10;
  const lit = Math.round(level * n);
  return (
    <div className="flex items-end gap-0.5" aria-label="こえの おおきさ">
      {Array.from({ length: n }, (_, i) => (
        <span key={i} className="w-2 rounded-sm transition-colors" style={{ height: 6 + i * 2, background: i < lit ? (i > 7 ? "#ff6b6b" : "#2fd08a") : "#ffffff33" }} />
      ))}
    </div>
  );
}

// ---------------------------------------------------------------------------
// 本体
// ---------------------------------------------------------------------------
const SPEED_ICON: Record<string, string> = { "0.85": "🐢", "1": "🚶", "1.15": "🐇" };

/** run15 C: 話す 速さ（ゆっくり 0.85 / ふつう 1.0 / はやい 1.15）。えらんだ 速さは この 端末に おぼえる */
function SpeedPicker({ rate, onPick }: { rate: number; onPick: (r: number) => void }) {
  return (
    <div className="grid grid-cols-[auto_repeat(3,minmax(0,1fr))] items-center gap-1.5" role="radiogroup" aria-label="はなす はやさ" data-testid="teacher-speed">
      <span className="whitespace-nowrap text-[11px] font-black text-[var(--ink-2)]">はやさ</span>
      {SPEECH_RATES.map((r) => (
        <button key={r} type="button" role="radio" aria-checked={rate === r} onClick={() => onPick(r)} data-testid={`teacher-speed-${r}`}
          className={`flex min-h-11 items-center justify-center gap-1 whitespace-nowrap rounded-full border-2 px-1.5 text-xs font-black transition ${rate === r ? "border-[#7a4e0c] bg-[radial-gradient(120%_90%_at_50%_0%,#fff8cf,#f2c14e_45%,#b07a1c)] text-[#2a1a03]" : "border-[#7a4e0c]/40 bg-[var(--surface)] text-[var(--ink)]"}`}>
          <span aria-hidden>{SPEED_ICON[String(r)]}</span>{rateLabelJa(r)}
        </button>
      ))}
    </div>
  );
}

function CtrlBtn({ onClick, label, icon, active, disabled, testId }: { onClick: () => void; label: string; icon: string; active?: boolean; disabled?: boolean; testId?: string }) {
  return (
    <button type="button" onClick={onClick} disabled={disabled} data-testid={testId} aria-label={label}
      className={`flex min-h-11 flex-col items-center justify-center rounded-xl border-2 px-1 py-1 text-[11px] font-black leading-tight transition disabled:opacity-40 ${active ? "border-[#7a4e0c] bg-[radial-gradient(120%_90%_at_50%_0%,#fff8cf,#f2c14e_45%,#b07a1c)] text-[#2a1a03]" : "border-[#7a4e0c]/50 bg-[var(--surface)] text-[var(--ink)]"}`}>
      <span className="text-base leading-none" aria-hidden>{icon}</span>
      <span className="mt-0.5 whitespace-nowrap">{label}</span>
    </button>
  );
}

function Timeline({ tl, state, rate, onJump }: { tl: TeacherTimeline; state: PlayerState; rate: number; onJump: (i: number) => void }) {
  return (
    // FINAL 10: おせる 高さを 24px に（見た目の バーは 12px の まま。こどもの 指でも ねらいやすく・WCAG 2.5.8）
    <div className="flex h-6 w-full gap-[2px]" role="group" aria-label="じゅぎょうの すすみぐあい" data-tap-ok="seek">
      {tl.segments.map((s) => {
        const d = segmentDurationMs(s, rate);
        const fill = s.index < state.index || state.phase === "done" ? 1 : s.index === state.index && state.phase !== "ready" ? Math.min(1, state.segElapsed / d) : 0;
        return (
          <button key={s.index} type="button" onClick={() => onJump(s.index)} aria-label={`${s.index + 1}: ${KIND_LABEL_JA[s.kind]}`} title={KIND_LABEL_JA[s.kind]}
            className="relative flex h-full items-center" style={{ flexGrow: d, flexBasis: 0 }}>
            <span className={`relative block h-3 w-full overflow-hidden rounded-sm bg-white/15 ${s.index === state.index && state.phase !== "ready" && state.phase !== "done" ? "outline outline-2 outline-[#ffe066]" : ""}`}>
              <span className="absolute inset-y-0 left-0" style={{ width: `${fill * 100}%`, background: KIND_COLOR[s.kind] }} />
            </span>
          </button>
        );
      })}
    </div>
  );
}

export interface TeacherPlace { seg: number; logs: AnswerLog[] }

/** initial: はじめの 状態（npm run check:render が とちゅうの 画面を サーバーで 描くため。ふだんは わたさない） */
export function VirtualClassroom({ lesson, partner, teacherName, onDone, items, initial, resume, onProgress }: {
  lesson: TimelineLesson; partner?: string; teacherName: string;
  /** logs = run15 B: 「いってみよう」の 結果（ためした 回数・いえたか。習熟度に つかう） */
  onDone: (logs?: AnswerLog[]) => void;
  /** レッスンの 項目（「いってみよう」の 結果を 項目の ID で きろくする。なければ きろく しない） */
  items?: LearningItemDef[];
  initial?: Partial<PlayerState> & { sub?: SubMode };
  /** 改善ループ 39: とちゅうから（パートの 番号と、そこまでの「いってみよう」の 結果） */
  resume?: TeacherPlace;
  /** 改善ループ 39: パートが かわる たびに（「つづきから」に おぼえる） */
  onProgress?: (p: TeacherPlace) => void;
}) {
  const timeline = useMemo(() => buildTeacherTimeline(lesson, { partner }), [lesson, partner]);
  const photoTeacher = hasEmmaArt();
  const classroomBg = backgroundSrc("classroom", true);
  const { state, controls, getViseme, getLevel } = useTeacherPlayer(timeline, initial ?? (resume && { index: Math.min(Math.max(0, resume.seg), timeline.segments.length - 1) }));
  // run15 B: 「いってみよう」の 結果（1 項目 1 つ。さいしょの 結果を のこす）
  const speakLogs = useRef(new Map<string, AnswerLog>((resume?.logs ?? []).map((l) => [l.itemId, l])));
  const progress = useRef(onProgress);
  progress.current = onProgress;
  useEffect(() => {
    if (state.phase !== "ready") progress.current?.({ seg: state.index, logs: [...speakLogs.current.values()] });
    // パートが かわった とき だけ（phase は おなじ パートの 中でも かわる）
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.index, state.phase === "ready"]);
  const [hear, setHear] = useState<SpeakApi["hear"]>(undefined);
  const [reaction, setReaction] = useState<{ pool: readonly EmmaPhotoPose[]; seed: number; n: number } | null>(null);
  useEffect(() => {
    if (!reaction) return;
    const t = setTimeout(() => setReaction(null), EMMA_REACTION_MS);
    return () => clearTimeout(t);
  }, [reaction]);
  const speak: SpeakApi = {
    hear,
    model: (text) => (state.muted ? Promise.resolve() : speakItem(text, state.rate)),
    finish: (s, r) => {
      // 改善ループ 116: いえた → ほめる ポーズ・いえなかった → おしい！ を すこしの あいだ
      setReaction({ pool: emmaReactionPool(!!r.success), seed: s.index, n: (reaction?.n ?? 0) + 1 });
      const en = s.focus?.en ?? (s.slide.items.length === 1 ? s.slide.items[0] : s.speakTarget ?? "");
      const item = items?.find((it) => normKey(it.text) === normKey(en));
      const lg = item && !speakLogs.current.has(item.id) ? speakLog(item.id, r) : null;
      if (item && lg) speakLogs.current.set(item.id, lg);
      controls.speakDone(s.index);
    },
  };
  // 改善ループ 44:「この えいご、へん？」を 書いて いる あいだは 先生を とめる（まえは 数秒で つぎの パートに うつり、書いた ことが きえた）。おわったら つづき
  const heldForReport = useRef(false);
  const pausedNow = useRef(state.paused); // おくって いる あいだに ▶ を おす ことが あるので、いまの 値を 見る
  pausedNow.current = state.paused;
  const onReport = (open: boolean) => {
    if (open) {
      heldForReport.current = !pausedNow.current;
      if (heldForReport.current) controls.togglePause();
      return;
    }
    if (heldForReport.current && pausedNow.current) controls.togglePause();
    heldForReport.current = false;
  };
  const [sub, setSub] = useState<SubMode>(initial?.sub ?? "both");
  const mic = useMicMeter(state.phase === "pausing" && !state.paused);
  const kanaMode = useKanaModeValue().kana;
  const seg = timeline.segments[state.index];
  const gesture = gestureFor(seg, state);
  const posePhase = state.paused ? "ready" : state.phase;
  // loop142: ほめる ポーズの まま 話しはじめたら 口の ある ポーズに
  const posePool = (reaction && reactionPoolWhile(reaction.pool, posePhase)) ?? emmaPosePool({ gesture, kind: seg?.kind, phase: posePhase });
  // おなじ パートの なかでも ばめん（話す → こどもの ばん）が かわれば ちがう ポーズに
  const poseSeed = reaction ? reaction.seed : state.index * 3 + (state.phase === "speaking" ? 0 : 1);
  const rate = state.rate;
  const started = state.phase !== "ready";
  const showEn = (sub === "both" || sub === "en") && !!seg?.subtitleEn;
  // loop138: 1・2年（かなモード）の 子には 漢字の ある 字幕を 出さない（L401〜 の 台本・ことばの いみから つくった 字幕。英語の 字幕は そのまま）
  const showJa = (sub === "both" || sub === "ja") && !!contentJaForChild(seg?.subtitleJa, kanaMode);
  // 黒板の ことばを タップ → もういちど きく。先生が 話して いる ときは 一時停止してから（さいかいは ▶）
  const sayItem = (text: string) => {
    if (state.phase === "speaking" && !state.paused) {
      controls.togglePause();
      // プレイヤーが 声を とめ おわってから 話す（すぐ 話すと とめられて しまう）
      setTimeout(() => void speakItem(text, rate), 160);
      return;
    }
    // 改善ループ 7: いう ばんの ときは マイクを とめてから（まえは マイクが アプリの 声を きいて「いえた」に なった）
    // 改善ループ 45: 「ていし」の あいだも おなじ（「いってみよう」の マイクは ていしでは とまらない）
    if (state.phase === "listening") { setHear((h) => ({ n: (h?.n ?? 0) + 1, play: () => speakItem(text, rate) })); return; }
    void speakItem(text, rate);
  };

  return (
    <div className="card overflow-hidden" data-testid="virtual-classroom" data-source={timeline.source}>
      <div
        className="grid bg-[radial-gradient(120%_90%_at_30%_0%,#f2c46a_0%,#1d4a52_55%,#0b1f2e_100%)] bg-cover bg-left sm:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]"
        style={classroomBg ? { backgroundImage: `linear-gradient(180deg, rgba(6,18,26,.05), rgba(6,18,26,.35)), url(${classroomBg})` } : undefined}
      >
        {/* エマ先生（run17: 3DCG 風の 絵が そろって いれば それ。なければ SVG の うごく 先生） */}
        <div className="relative mx-auto h-[220px] w-[220px] sm:h-auto sm:w-full sm:max-w-none sm:aspect-square">
          {photoTeacher
            ? <EmmaPhoto gesture={gesture} pool={posePool} seed={poseSeed} talking={state.phase === "speaking" && !state.paused} getViseme={getViseme} getLevel={getLevel} label={teacherName} />
            : <EmmaAnimated gesture={gesture} getViseme={state.phase === "speaking" && !state.paused ? getViseme : undefined} label={teacherName} />}
          <span className="absolute left-2 top-2 rounded-full bg-black/55 px-2 py-0.5 text-[11px] font-black text-white backdrop-blur">👩‍🏫 {teacherName}</span>
        </div>
        {/* 黒板 */}
        <div className="p-2 sm:p-3">
          <div className="h-full min-h-[180px] rounded-2xl border-[6px] border-[#8a5a2b] bg-[radial-gradient(130%_100%_at_50%_0%,#2f5a48_0%,#1d3d31_60%,#15302a_100%)] shadow-[inset_0_0_24px_rgba(0,0,0,.45)]">
            <Board seg={seg} state={state} onStart={controls.start} total={timeline.segments.slice(state.index).reduce((a, s) => a + segmentDurationMs(s, 1), 0)} mic={mic} onSay={sayItem} speak={speak} />
          </div>
        </div>
      </div>

      {/* 字幕 */}
      <div className="min-h-[76px] bg-[#0b1720] px-3 py-2 text-center" aria-live="polite">
        {started && state.phase !== "done" && seg && (showEn || showJa) ? (
          <>
            {showEn && <p className="text-base font-bold leading-snug text-white sm:text-lg" lang="en">{seg.subtitleEn}</p>}
            {showJa && <p className="mt-0.5 text-sm leading-snug text-[#ffe9b0]" lang="ja">{seg.subtitleJa}</p>}
            <ReportEnglishButton page="teacher" lessonNo={lesson.lessonNo} segmentId={`teacher:${state.index}:${seg.kind}`} text={seg.subtitleEn || undefined} tone="dark" className="mt-1" onOpenChange={onReport} />
          </>
        ) : (
          <p className="pt-4 text-xs text-white/50">{sub === "off" && started ? "じまく なし" : "じまく"}</p>
        )}
      </div>

      <div className="space-y-3 p-3">
        <Timeline tl={timeline} state={state} rate={rate} onJump={controls.jump} />
        <div className="grid grid-cols-4 gap-1.5 sm:grid-cols-7">
          <CtrlBtn icon="⏮" label="もどる" onClick={controls.back} disabled={!started} />
          {state.paused
            ? <CtrlBtn icon="▶" label="さいかい" onClick={controls.togglePause} active testId="teacher-pause" />
            : <CtrlBtn icon="⏸" label="ていし" onClick={controls.togglePause} disabled={!started || state.phase === "done"} testId="teacher-pause" />}
          <CtrlBtn icon="↺" label="もういちど" onClick={state.phase === "done" ? controls.start : controls.replay} disabled={!started} testId="teacher-replay" />
          <CtrlBtn icon="⏭" label="とばす" onClick={controls.skip} disabled={!started || state.phase === "done"} testId="teacher-skip" />
          <CtrlBtn icon={state.muted ? "🔇" : "🔊"} label={state.muted ? "おと なし" : "おと あり"} onClick={controls.toggleMute} active={state.muted} />
          <CtrlBtn icon="💬" label={SUB_LABEL[sub]} onClick={() => setSub(SUB_NEXT[sub])} />
          <CtrlBtn icon="🎤" label={mic.on ? "マイク ON" : "マイク"} onClick={mic.toggle} active={mic.on} />
        </div>
        <SpeedPicker rate={rate} onPick={controls.setRate} />
        {mic.error && <p className="text-center text-xs font-bold text-[var(--ink-2)]">{mic.error}</p>}
        {started && state.silentMode && !state.muted && <p className="text-center text-xs text-[var(--ink-2)]">🔇 こえが でない ときは じまくで すすむよ</p>}
        <p className="text-center text-xs font-bold text-[var(--ink-2)]">{started && seg ? `${state.index + 1} / ${timeline.segments.length}　${KIND_LABEL_JA[seg.kind]}` : `${timeline.segments.length} パート`}</p>
        <button type="button" className={`btn mt-1 w-full ${state.phase === "done" ? "btn-coin" : "btn-primary"}`} onClick={() => { controls.stop(); onDone([...speakLogs.current.values()]); }} data-testid="teacher-next">
          {state.phase === "done" ? "つぎへ ▶ れんしゅう しよう" : "つぎへ ▶"}
        </button>
      </div>
    </div>
  );
}

/** 本物の アバター動画（となりに 同じ 名前の .vtt が あれば 字幕を つける） */
export function TeacherVideoPlayer({ videoUrl, teacherName, onDone }: { videoUrl: string; teacherName: string; onDone: () => void }) {
  const vtt = vttUrlFor(videoUrl);
  const [hasVtt, setHasVtt] = useState(false);
  useEffect(() => {
    let alive = true;
    if (!vtt) return;
    fetch(vtt, { method: "HEAD" }).then((r) => { if (alive) setHasVtt(r.ok); }).catch(() => {});
    return () => { alive = false; };
  }, [vtt]);
  return (
    <div className="card overflow-hidden" data-testid="teacher-video">
      <video src={videoUrl} controls playsInline preload="metadata" crossOrigin="anonymous" className="aspect-video w-full bg-black" onEnded={onDone}>
        {hasVtt && vtt && <track kind="subtitles" src={vtt} srcLang="ja" label="にほんご" default />}
      </video>
      <div className="p-4">
        <p className="font-black">👩‍🏫 {teacherName}</p>
        <button type="button" className="btn btn-primary mt-4 w-full" onClick={onDone}>つぎへ ▶</button>
      </div>
    </div>
  );
}
