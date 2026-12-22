"use client";
/**
 * 「きょうのまとめ」プレイヤー。動画ファイルは使わず、台本（buildRecapScript）を順番に再生する。
 *  - 英語は speechSynthesis（en-US・この 端末で えらんだ 速さ。ふつう 1.0）で読み上げ →「いってみよう！」で約2.5秒まつ → つぎへ
 *  - run15 C: 行と 行の 間（gap）は 台本の 見つもりの はんぶん
 *  - 音が出ない環境（speechSynthesis なし・おとなしモード）でも、見積もり時間で文字だけ進む
 *  - 一時停止 / さいせい / さいしょから。最後まで見たら POST /api/recap/:n/watched（1日1回 5コイン）
 */
import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { StandingFigure } from "@/components/characters/StandingArt";
import { Portrait } from "@/components/characters/CharacterArt";
import type { Pose } from "@/components/characters/StandingArt";
import type { CharacterId } from "@/lib/game/characters";
import { apiPost, isUnreachable, SAVE_TIMEOUT_MS } from "@/lib/api/client";
import { LOGIN_GONE_KID_JA, PLAN_ENDED_KID_JA, RecapWatchedResponseSchema, type RecapWatchedResponse } from "@/lib/api/contracts";
import { emojiFit } from "@/lib/game/stickers";
import { focusLabel } from "@/lib/curriculum/phonicsButtons";
import { recapProgress, speakerLabelJa, recapBubbleFallback, type RecapScript, type RecapSegment } from "@/lib/recap/script";
import { prefetchSpeech, speakItem, speakSentences, stopSpeech as stopAllSpeech } from "@/lib/speech/tts";
import { browserSynth, speechSentences } from "@/lib/speech/voice";
import { onAway, useKeepAwake } from "@/lib/device/away";
import { useKanaMode } from "@/lib/kana/KanaMode";
import { contentJaForChild } from "@/lib/kana/gradeKanji";
import { useGradeJa } from "@/lib/kana/useGradeJa";

export type RecapPhase = "speak" | "repeat" | "gap";
type Phase = RecapPhase;

/** はじめの 状態（npm run check:render が とちゅう・おわりの 画面を サーバーで 描くため。ふだんは わたさない） */
export interface RecapInitial {
  index?: number;
  phase?: RecapPhase;
  playing?: boolean;
  finished?: boolean;
  muted?: boolean;
  soundSupported?: boolean;
  reward?: RecapWatchedResponse;
}

const sleep = (ms: number) => new Promise<void>((r) => setTimeout(r, Math.max(0, ms)));
/** onend が来ないブラウザがあるので、読み上げには上限時間をつける */
const withTimeout = (p: Promise<void>, ms: number) => Promise.race([p.then(() => true), sleep(ms).then(() => false)]);

/**
 * 改善ループ 48: 1行の 声を まつ 上限。まえは 4秒（みじかい ことば）で とめて いたので、よわい 電波では mp3 が とどく まえに きれ、
 * ブラウザの 声に かわる（ttsAudio の noDataMs・10秒）まえに つぎの 行へ → まとめが ずっと 無音だった。声の ほうが 自分で おわるので、これは 保険だけ。
 * ブラウザの 声が ない（LINE の 中の ブラウザ など）ときは かわりが ないので、8秒 ＋ 読む 時間で 字だけ すすむ
 */
export const recapVoiceCapMs = (speakMs: number, hasBrowserVoice: boolean): number => Math.round(hasBrowserVoice ? 25_000 + speakMs * 4 : 8_000 + speakMs * 2.5);

/** 改善ループ 48: つぎの 3つの 声を さきに とる（1つの 行に 文が いくつか あれば 文ごと。speakSentences と おなじ わけかた） */
export function recapAheadTexts(segs: readonly Pick<RecapSegment, "en">[], index: number): string[] {
  const next = segs.slice(index + 1).flatMap((s) => (s.en ? [s.en] : [])).slice(0, 3);
  return [...new Set(next.flatMap((en) => { const parts = speechSentences(en, "en"); return parts.length > 1 ? parts : [en]; }))];
}

/**
 * 改善ループ 90: さいせいが はじまって すぐの「とめる」は きかない。
 * ページを ひらいて 0.7秒で じどうで はじまる → その しゅんかんに「▶ さいせい」を おすと、おなじ 場所の ボタンが もう「⏸ とめる」で、
 * はじまった ばかりの まとめが 0:00 で とまって いた（3G で JS が とどく まえの「▶ さいせい」を おした 子も。scripts/loop90-screens.ts）
 */
export const RECAP_TAP_GUARD_MS = 600;

/** loop132: まとめを ひらいた 子と いま えらばれて いる 子が ちがう */
export const RECAP_OTHER_CHILD_JA = "さいごまで みたね！ いまは べつの こが えらばれているよ。「だれが あそぶ？」で じぶんを えらんでね。";
/** loop134: まとめを ひらいた あと ログインが きれた（「べつの こ」では ない） */
export const RECAP_LOGIN_GONE_JA = `さいごまで みたね！ ${LOGIN_GONE_KID_JA}`;
/** loop136: 無料体験が おわった（402 PLAN_REQUIRED・課金 ON の とき） */
export const RECAP_PLAN_ENDED_JA = `さいごまで みたね！ ${PLAN_ENDED_KID_JA}`;
export const ignoreStopTap = (startedAt: number, now: number): boolean => now - startedAt < RECAP_TAP_GUARD_MS;

const RECAP_AWAY_JA = "さいごまで みたね！ でんぱが とどかなくて コインは まだだよ。つながってから もういちど みてね。";

const SPEAKER_ID: Record<string, CharacterId> = { haru: "haru", riko: "riko", kiko: "kiko", birimo: "birimo" };
const speakerId = (name?: string): CharacterId | undefined => (name ? SPEAKER_ID[name.toLowerCase()] : undefined);

const fmt = (ms: number) => {
  const s = Math.max(0, Math.round(ms / 1000));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
};

function haruPose(s: RecapSegment): Pose {
  if (s.section === "outro") return "cheer";
  if (s.section === "intro") return "wave";
  return s.en ? "point" : "idle";
}

/** 改善ループ 56: もう おくった あとに もういちど みた とき。まえは 1回めの「🪙 +5」が また 出て、2回 もらえた ように 見えた */
export const recapAgain = (r: RecapWatchedResponse | null): RecapWatchedResponse | null =>
  r && r.coinsAwarded > 0 ? { ...r, coinsAwarded: 0, alreadyToday: true, messageJa: "きょうの まとめコインは もう もらったよ。また あしたね！" } : r;

export function RecapPlayer({ script, offline = false, initial, learnerRef }: { script: RecapScript; offline?: boolean; initial?: RecapInitial; learnerRef?: string }) {
  const segs = script.segments;
  const [index, setIndex] = useState(initial?.index ?? 0);
  const [phase, setPhase] = useState<Phase>(initial?.phase ?? "speak");
  const [playing, setPlaying] = useState(initial?.playing ?? false);
  const [finished, setFinished] = useState(initial?.finished ?? false);
  const [elapsed, setElapsed] = useState(0);
  const [phaseElapsed, setPhaseElapsed] = useState(0);
  const [soundSupported, setSoundSupported] = useState(initial?.soundSupported ?? true);
  const [muted, setMuted] = useState(initial?.muted ?? false);
  const [reward, setReward] = useState<RecapWatchedResponse | null>(initial?.reward ?? null);

  const runRef = useRef(0);
  const indexRef = useRef(0);
  const segStartRef = useRef(0);
  const phaseStartRef = useRef(0);
  const mutedRef = useRef(false);
  const soundRef = useRef(true);
  const synthRef = useRef(true);
  const reportedRef = useRef(false);
  /** さいごに さいせいを はじめた 時刻（すぐの「とめる」を きかない ため） */
  const runStartedRef = useRef(-Infinity);

  const stopSpeech = () => {
    stopAllSpeech();
  };

  const reportWatched = useCallback(async () => {
    if (reportedRef.current) { setReward(recapAgain); return; }
    reportedRef.current = true;
    const r = await apiPost(`/api/recap/${script.lessonNo}/watched`, RecapWatchedResponseSchema, learnerRef ? { learnerRef } : {}, { timeoutMs: SAVE_TIMEOUT_MS });
    // 通信に失敗しても「見たね！」は出す（まとめはおまけ・ゲートではない）
    // 改善ループ 41: とどかなかった ときは、もういちど みれば また おくる（まえは この 画面では 二度と おくらず、コインが 入らないことも 出なかった。サーバーは 1日1回なので 2回 おくっても だいじょうぶ）
    if (isUnreachable(r) && !offline) { reportedRef.current = false; setReward({ ...r.data, messageJa: RECAP_AWAY_JA }); return; }
    // 改善ループ 48: サーバーには とどいたが きろく できなかった（DB が いっしゅん とまった・こみあって いる）ときも、もういちど みれば おくる
    if (!r.ok || !r.data.saved) reportedRef.current = false;
    // loop132: べつの タブで きょうだいが えらばれて いた（コインは その 子に 入れて いない）
    if (r.status === 409) { setReward({ ...r.data, ok: true, coinsAwarded: 0, saved: false, messageJa: r.data.code === "LOGIN_GONE" ? RECAP_LOGIN_GONE_JA : RECAP_OTHER_CHILD_JA }); return; }
    // loop136: 402 を ふつうの ごほうびの ように 見せて いた
    if (r.status === 402) { setReward({ ...r.data, ok: true, coinsAwarded: 0, saved: false, messageJa: RECAP_PLAN_ENDED_JA }); return; }
    setReward(r.data);
  }, [script.lessonNo, offline, learnerRef]);

  const run = useCallback(async (from: number) => {
    const token = ++runRef.current;
    const alive = () => runRef.current === token;
    runStartedRef.current = performance.now();
    setPlaying(true);
    setFinished(false);
    for (let i = from; i < segs.length; i++) {
      if (!alive()) return;
      const s = segs[i];
      indexRef.current = i;
      segStartRef.current = phaseStartRef.current = performance.now();
      setIndex(i);
      setPhase("speak");
      setElapsed(0);
      setPhaseElapsed(0);

      const useVoice = !!s.en && soundRef.current && !mutedRef.current;
      if (useVoice) {
        // run15 C: この 端末で えらんだ 速さ（ふつう 1.0）
        // 改善ループ 23: 文ごとの エマ先生の 声（まえは さいごの「Great job! See you tomorrow!」が いつも 機械の 声）
        prefetchSpeech(recapAheadTexts(segs, i));
        const ended = await withTimeout(speakSentences(s.en!), recapVoiceCapMs(s.speakMs, synthRef.current));
        if (!alive()) return;
        if (!ended) stopAllSpeech(); // つぎの 行と かさならない ように
        // トークつきの行は、日本語を読む時間を少しだけ確保
        // ブラウザの 声が ない ときは、声が なかった 行でも 読む 時間を とる
        if (!s.repeat || !synthRef.current) await sleep(s.speakMs - (performance.now() - segStartRef.current));
      } else {
        await sleep(s.speakMs);
      }
      if (!alive()) return;

      phaseStartRef.current = performance.now();
      setPhaseElapsed(0);
      setPhase(s.repeat ? "repeat" : "gap");
      await sleep(s.repeat ? s.pauseMs : Math.round(s.pauseMs / 2));
    }
    if (!alive()) return;
    setPlaying(false);
    setFinished(true);
    void reportWatched();
  }, [segs, reportWatched]);

  const pause = () => {
    runRef.current++;
    stopSpeech();
    setPlaying(false);
  };
  /** 「⏸ とめる」の ボタン（はじまって すぐは きかない） */
  const tapStop = () => { if (!ignoreStopTap(runStartedRef.current, performance.now())) pause(); };
  const resume = () => void run(indexRef.current);
  // 改善ループ 7: 画面が かくれたら とめて、もどったら その 行から（まえは 見て いない あいだに さいごまで すすんだ）
  useKeepAwake(playing);
  // loop139: 1・2年（かなモード）の 子には 漢字の ある 題・ふきだし・いみを 出さない（声は そのまま。台本は レッスンを べつに よむ ので lessonForChild を とおって いない）
  const kana = useKanaMode();
  // loop147: 小3〜6 は まだ ならって いない 漢字の ある ことばを よみに（おさらいは lessonForChild を とおらない。声は en だけ）
  const gradeJa = useGradeJa();
  const titleJa = gradeJa(contentJaForChild(script.titleJa, kana) ?? "");
  const playingRef = useRef(false);
  playingRef.current = playing;
  useEffect(() => {
    let held = false;
    return onAway((away) => {
      if (away && playingRef.current) { held = true; pause(); } else if (!away && held) { held = false; resume(); }
    });
    // pause・resume は ref だけを つかう
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [run]);
  /** run15: ことばを タップして もういちど きく（再生中なら とめてから。つづきは ▶ さいせい） */
  const sayAgain = (text: string) => {
    if (playing) pause();
    void speakItem(text);
  };
  const replay = () => {
    runRef.current++;
    stopSpeech();
    void run(0);
  };
  const toggleMute = () => {
    mutedRef.current = !mutedRef.current;
    setMuted(mutedRef.current);
    if (mutedRef.current) stopSpeech();
  };

  // 自動再生（声のリストの読みこみを少しまつ）。ページを離れたら止める
  useEffect(() => {
    // 改善ループ 23: ブラウザの 声が なくても（Android の LINE の 中 など）エマ先生の mp3 は なる。まえは まとめが ぜんぶ 無音だった
    const synth = browserSynth();
    const ok = !!synth || typeof Audio !== "undefined";
    synthRef.current = !!synth;
    soundRef.current = ok;
    setSoundSupported(ok);
    synth?.getVoices();
    const t = setTimeout(() => void run(0), 700);
    return () => {
      clearTimeout(t);
      runRef.current++;
      stopSpeech();
    };
  }, [run]);

  // 進み具合の表示用タイマー
  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => {
      const now = performance.now();
      setElapsed(now - segStartRef.current);
      setPhaseElapsed(now - phaseStartRef.current);
    }, 150);
    return () => clearInterval(id);
  }, [playing]);

  const seg = segs[Math.min(index, segs.length - 1)];
  if (!seg) return <p className="card p-6 text-center font-bold">まとめを つくれなかったよ。</p>;

  const progress = finished ? 1 : recapProgress(script, index, elapsed);
  const chapterNow = [...script.chapters].reverse().find((c) => c.index <= index);
  // run19 P6: ふきだしの なまえは いつも 話して いる 人。リコ・キコ・エマせんせいの セリフでは ホストの ふたりは うごかない
  const sid = speakerId(seg.speaker);
  const guest = !!seg.speaker && !/^(haru|birimo)$/i.test(seg.speaker);
  const activeHost = guest ? null : seg.speaker ? (seg.speaker.toLowerCase() as RecapSegment["host"]) : seg.host;
  const label = speakerLabelJa(seg.speaker, seg.host);
  const repeatLeft = phase === "repeat" ? Math.max(0, 1 - phaseElapsed / seg.pauseMs) : 0;

  return (
    <div className="space-y-4">
      <header className="rpg-wood p-3">
        <p className="font-title text-xs text-[var(--volt)]">🎬 きょうの まとめ ・ Lesson {script.lessonNo}</p>
        <h1 className="text-xl font-black">{script.title} <span className="inline-block text-base text-[var(--on-dark-2)]">{titleJa}</span></h1>
        <ol className="mt-3 flex gap-1" aria-label="まとめの すすみぐあい">
          {script.chapters.map((c) => {
            const done = finished || (chapterNow && c.index < chapterNow.index);
            const now = !finished && chapterNow?.index === c.index;
            return (
              // 改善ループ 1: レッスンの タブと おなじ（スマホでは いまの 章だけ 名前。ほかは 読み上げ用に のこす）
              <li key={c.index} aria-current={now ? "step" : undefined} className={`flex min-h-[24px] items-center justify-center rounded-md border-2 py-1 text-center font-black ${now ? "flex-none whitespace-nowrap px-2 text-xs sm:flex-1 sm:px-0 sm:text-[11px] md:text-xs" : "min-w-0 flex-1 text-[10px] sm:text-[11px] md:text-xs"} ${done ? "border-[#0b5e37] bg-[#2fd08a] text-white" : now ? "border-[#7a4e0c] bg-[#f2c14e] text-[#2a1a03]" : "border-[#7a4e0c]/60 bg-black/40 text-[var(--on-dark-2)]"}`}>{now ? c.labelJa : <span className="sr-only sm:not-sr-only">{c.labelJa}</span>}</li>
            );
          })}
        </ol>
      </header>

      {/* そうさ —改善ループ 12: スマホでは ステージの 下（下の メニューの うら）で、はじめは「とめる」「さいしょから」「おと」が 見えなかった → ステージの 上に */}
      <div className="card space-y-2 p-3" data-testid="recap-controls">
        <div className="h-3 w-full overflow-hidden rounded-full bg-black/40" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress * 100)} aria-label="さいせいの すすみぐあい">
          <div className="h-full rounded-full bg-[linear-gradient(90deg,#8dffcb,#2fd08a)]" style={{ width: `${progress * 100}%`, transition: "width 150ms linear" }} />
        </div>
        {/* 改善ループ 17: 字を 大きく した スマホで「と/め/る」が たてに 1文字ずつ・時間が 2行に なった → 字は 1行の まま、入らなければ ボタンの 列が 下の 行へ */}
        <div className="flex flex-wrap items-center justify-between gap-2 whitespace-nowrap">
          <span className="text-xs font-bold text-[var(--on-dark-2)]">{fmt(progress * script.totalMs)} / {fmt(script.totalMs)}</span>
          <div className="ml-auto flex gap-2">
            {playing
              ? <button className="btn btn-primary px-4 py-2" onClick={tapStop} aria-label="とめる">⏸ とめる</button>
              : <button className="btn btn-coin px-4 py-2" onClick={finished ? replay : resume} aria-label="さいせい">▶ {finished ? "もういちど" : "さいせい"}</button>}
            <button className="btn btn-primary px-3 py-2" onClick={replay} aria-label="さいしょから">↺</button>
            {soundSupported && <button className="btn btn-primary px-3 py-2" onClick={toggleMute} aria-label={muted ? "おとを だす" : "おとを けす"}>{muted ? "🔇" : "🔊"}</button>}
          </div>
        </div>
        {!soundSupported && <p className="text-xs text-[var(--on-dark-2)]">このブラウザでは おとが でないので、もじだけで すすむよ。</p>}
        {offline && <p className="text-xs text-[var(--on-dark-2)]">いまは きろくに つながらないけど、まとめは みられるよ。</p>}
      </div>

      {/* ステージ */}
      <section className="card relative overflow-hidden p-0" aria-live="polite">
        <div className="relative min-h-[360px] bg-[radial-gradient(120%_90%_at_50%_10%,#f2c46a_0%,#1d4a52_55%,#0b1f2e_100%)] px-3 pb-4 pt-3">
          {/* ホストのふきだし */}
          <div className={`mx-auto max-w-md rounded-2xl border-2 border-[#7a4e0c] bg-[#fff8e6] px-4 py-2 text-center text-base font-black text-[#2a1a03] shadow-md ${activeHost === "birimo" ? "mr-2" : "ml-2"}`}>
            <span className="mr-1 text-xs text-[#7a4e0c]" data-testid="recap-speaker">{label}</span>
            {/* 改善ループ 125: 「ワールド6／そうふくしゅう」と 題の 中で 切れた →「…」は ひとかたまり */}
            {gradeJa(contentJaForChild(seg.sayJa, kana) || recapBubbleFallback(seg, script.lessonNo)).replace(/Lesson (\d)/g, "Lesson\u00a0$1").split(/(「[^「」]*」)/).filter(Boolean).map((p, i) => (p.startsWith("「") ? <span key={i} className="inline-block">{p}</span> : p))}
          </div>

          {/* まんなかのカード */}
          <div className="mx-auto mt-3 flex min-h-[150px] max-w-sm flex-col items-center justify-center rounded-2xl border-2 border-[var(--gold)] bg-black/45 px-4 py-3 text-center text-white">
            {seg.letters && seg.letters.length > 0 && (
              <div className="mb-1 flex gap-2" aria-label="フォニックスの もじ">
                {seg.letters.map((l) => (
                  <span key={l} className="font-title rounded-lg bg-[#f2c14e] px-3 py-1 text-3xl font-black text-[#2a1a03]">{focusLabel(l).main}</span>
                ))}
              </div>
            )}
            {seg.speaker && (
              <div className="mb-1 flex items-center gap-2 text-sm font-bold text-[var(--gold-dark)]">
                {sid ? <Portrait id={sid} size={36} /> : <span className="text-2xl" aria-hidden>👩‍🏫</span>}
                {label}
              </div>
            )}
            {seg.preview && seg.preview.length > 0 ? (
              <div className="w-full" data-testid="recap-preview">
                <p className="font-title text-lg text-[var(--gold)]">Lesson {script.lessonNo}</p>
                {titleJa && <p className="text-sm font-bold text-[var(--on-dark-2)]">{titleJa}</p>}
                <ul className="mt-2 flex flex-wrap justify-center gap-2" aria-label="きょうの ことば">
                  {seg.preview.map((p) => (
                    <li key={p.en} className="flex min-w-16 flex-col items-center rounded-xl bg-white/10 px-2 py-1">
                      <span className="grid min-h-9 place-items-center text-3xl" aria-hidden><span className={emojiFit(p.emoji)}>{p.emoji}</span></span>
                      <span className="text-xs font-bold" lang="en">{p.en}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : seg.emoji && !seg.speaker && <div className="text-5xl" aria-hidden>{seg.emoji}</div>}
            {seg.en && (
              <button type="button" onClick={() => sayAgain(seg.en!)} aria-label={`${seg.en}（タップで きく）`} data-testid="recap-word"
                className="mt-1 rounded-xl px-2 text-3xl font-black leading-tight tracking-wide hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#ffe066]" lang="en">
                {seg.en}<span aria-hidden className="ml-1 align-middle text-sm opacity-70">🔊</span>
              </button>
            )}
            {seg.en && seg.ja && seg.ja !== seg.sayJa && contentJaForChild(seg.ja, kana) && <p className="mt-1 text-sm text-[var(--on-dark-2)]">{gradeJa(seg.ja)}</p>}
            {phase === "repeat" && (
              <div className="mt-3 w-full">
                <p className="text-2xl font-black text-[#ffe066]">🎤 いってみよう！</p>
                <div className="mx-auto mt-1 h-2 w-3/4 overflow-hidden rounded-full bg-white/20">
                  <div className="h-full rounded-full bg-[#ffe066]" style={{ width: `${repeatLeft * 100}%`, transition: "width 150ms linear" }} />
                </div>
              </div>
            )}
          </div>

          {/* ホスト */}
          <div className="mt-2 flex items-end justify-between px-2" aria-hidden>
            <div className={`transition-transform ${activeHost === "haru" ? "bob scale-105" : "opacity-80"}`}>
              <StandingFigure id="haru" pose={haruPose(seg)} height={130} />
            </div>
            <div className={`transition-transform ${activeHost === "birimo" ? "bob scale-110" : "opacity-80"}`}>
              <StandingFigure id="birimo" mood={seg.section === "outro" ? "cheer" : activeHost === "birimo" ? "excited" : "happy"} height={96} flip />
            </div>
          </div>
        </div>

      </section>

      {finished && (
        <div className="card rpg-rivets p-5 text-center">
          <div className="flex items-end justify-center gap-1" aria-hidden>
            <StandingFigure id="haru" pose="cheer" height={100} />
            <StandingFigure id="birimo" mood="excited" height={80} />
          </div>
          <h2 className="font-title mt-2 text-2xl text-[var(--gold-dark)]">さいごまで みたね！</h2>
          {reward
            ? <>
                {reward.coinsAwarded > 0 && <p className="mt-2 text-xl font-black text-[var(--coin)]">🪙 +{reward.coinsAwarded}</p>}
                <p className="mt-2 text-[var(--ink-2)]">{reward.messageJa}</p>
              </>
            : <p className="mt-2 text-[var(--ink-2)]">きろくしています…</p>}
          <button className="btn btn-coin mt-4 block w-full" onClick={replay}>もういちど みる</button>
          <Link href="/map" className="btn btn-primary mt-3 block">マップへもどる</Link>
        </div>
      )}

      {/* 改善ループ 13: タブレットでは 1行に なり おせる 高さ 20px → 40px */}
      {!finished && <Link href="/map" className="flex min-h-10 items-center justify-center text-center text-sm font-bold text-[var(--on-dark-2)] underline">マップへもどる（とちゅうで やめても だいじょうぶ）</Link>}
    </div>
  );
}
