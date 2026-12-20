"use client";
/**
 * バーチャル先生の 再生エンジン（run8 P8）。
 *  - セグメントを じゅんばんに: 話す（言語ごとに en-US / ja-JP の 声）→ まち時間（カウントダウン）→ きりかえ
 *  - 音なし・声が ない ブラウザ・ミュートでも、timeline の 見つもり時間で 字幕と 口が すすむ
 *  - 一時停止 / もういちど（セグメント）/ とばす / ゆっくり 0.85・ふつう 1.0・はやい 1.15（端末に おぼえる）/ セグメントへ ジャンプ
 *  - run15 C: 声は いちばん しぜんな もの（voice.ts）。きりかえ・まち時間は 見つもりより みじかく（timing.ts）
 *  - 口の 形は speechSynthesis の boundary（ことばの 位置）で あわせる。来ない ときは 時間で ループ
 */
import { useCallback, useEffect, useRef, useState } from "react";
import { PLAYER_SEGMENT_GAP_MS, playerPauseMs } from "@/lib/teacher/timing";
import { browserSynth, loadSpeechRate, pickNaturalVoice, saveSpeechRate, type SpeechRate } from "@/lib/speech/voice";
import { visemeAt, type SpeechUnit, type TeacherTimeline, type TimelineSegment, type Viseme } from "@/lib/teacher/timeline";
import { waitForGate } from "@/lib/teacher/speakGate";
import { loadTtsManifest, playTtsUrl, prefetchTts, stopTtsAudio, ttsGuessUrl, ttsManifestReady, ttsUrlFor, ttsUrlNow, unlockTtsAudio } from "@/lib/speech/ttsAudio";
import { segmentTtsText } from "@/lib/speech/ttsKey";
import { levelAt, loadEnvelope } from "@/lib/speech/audioEnvelope";
import { onAway } from "@/lib/device/away";

/** run15 D: その セグメントの 音声（ElevenLabs）の じゅんばん。声の 単位の 見つもりの わりあいで 字幕と 口を すすめる */
export function unitAtFraction(units: Pick<SpeechUnit, "ms">[], frac: number): { index: number; start: number; share: number } {
  const total = units.reduce((a, u) => a + u.ms, 0) || 1;
  let acc = 0;
  for (let k = 0; k < units.length; k++) {
    const share = units[k].ms / total;
    if (frac < acc + share || k === units.length - 1) return { index: k, start: acc, share };
    acc += share;
  }
  return { index: 0, start: 0, share: 1 };
}

/** listening = run15 B: 子どもが いうのを まって いる（いえる / いえたよ！ / つぎへ まで すすまない） */
export type PlayerPhase = "ready" | "speaking" | "pausing" | "listening" | "gap" | "done";

export interface PlayerState {
  index: number;
  unit: number;
  phase: PlayerPhase;
  paused: boolean;
  rate: SpeechRate;
  muted: boolean;
  /** 声が つかえない（speechSynthesis が ない / 声が 見つからない）→ 時間で すすむ */
  silentMode: boolean;
  /** まち時間の のこり（ミリ秒）と 長さ */
  pauseLeft: number;
  pauseTotal: number;
  /** いまの セグメントの 中で すぎた 時間（シークバー用。1 倍換算ではなく 実時間） */
  segElapsed: number;
}

interface Run { cancelled: boolean }

/** いま 話している 文（口の 形の 計算に つかう。毎フレーム state を かえないよう ref で もつ） */
interface MouthClock {
  text: string;
  /** 1 文字 あたりの ミリ秒 */
  msPerChar: number;
  /** この 時刻に この 文字位置（boundary で 上書き） */
  baseAt: number;
  baseChar: number;
  /** boundary が 来た つぎの ことばの おわり（そこで 口を とめる） */
  limitChar: number;
  active: boolean;
  /** boundary が 来たか（来ない ときは 文を くりかえし ループ） */
  boundary: boolean;
  /** 改善ループ 117: エマ先生の 声の 大きさの 表（ない ときは 文字の 口だけ） */
  env?: Float32Array | null;
  /** 音の 位置（秒）を この 時刻に はかった（あいだは rate で のばす） */
  audioT?: number;
  audioAt?: number;
  audioRate?: number;
  /** よみこみの 番号（おそく とどいた まえの 声の 表を すてる） */
  envSeq?: number;
}

const now = () => (typeof performance !== "undefined" ? performance.now() : Date.now());
const synthOf = browserSynth;

/** その 言語で いちばん しぜんな 声（Natural / Neural / Online … ・女性を 優先）。run15 C */
export function pickVoice(voices: SpeechSynthesisVoice[], lang: "en" | "ja"): SpeechSynthesisVoice | null {
  return pickNaturalVoice(voices, lang);
}

/**
 * initial: はじめの 状態（npm run check:render が とちゅうの 画面を サーバーで 描くため）。
 * 改善ループ 39: ふだんの 画面は index だけ わたす（「つづきから」。phase は ready の まま → 「はじめる」で その パートから）
 */
export function useTeacherPlayer(timeline: TeacherTimeline, initial?: Partial<PlayerState>) {
  const [state, setState] = useState<PlayerState>({
    index: 0, unit: 0, phase: "ready", paused: false, rate: 1, muted: false, silentMode: false, pauseLeft: 0, pauseTotal: 0, segElapsed: 0,
    ...initial,
  });
  const st = useRef(state);
  st.current = state;
  const patch = useCallback((p: Partial<PlayerState>) => setState((s) => ({ ...s, ...p })), []);

  const runRef = useRef<Run | null>(null);
  const pausedRef = useRef(false);
  const rateRef = useRef<SpeechRate>(initial?.rate ?? 1);
  const mutedRef = useRef(false);
  const voicesRef = useRef<SpeechSynthesisVoice[]>([]);
  const mouth = useRef<MouthClock>({ text: "", msPerChar: 80, baseAt: 0, baseChar: 0, limitChar: 0, active: false, boundary: false });
  const segStart = useRef(0);
  /** run15 B: 「いってみよう」の 門が あいた セグメント（-1 = まだ） */
  const gateRef = useRef(-1);

  // run15 C: この 端末で えらんだ 速さ（サーバーの 描画と ずれない よう マウントの あとで よむ）
  useEffect(() => {
    if (initial?.rate) return;
    const r = loadSpeechRate();
    rateRef.current = r;
    patch({ rate: r });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [patch]);

  // 声の 一覧は あとから とどく ブラウザが ある
  useEffect(() => {
    const synth = synthOf();
    if (!synth) { patch({ silentMode: true }); return; }
    const load = () => { voicesRef.current = synth.getVoices(); };
    load();
    synth.addEventListener?.("voiceschanged", load);
    return () => { synth.removeEventListener?.("voiceschanged", load); synth.cancel(); };
  }, [patch]);

  // run15 D: エマ先生の 声（前もって つくった 音声）の 一覧を さきに よむ
  // 改善ループ 19: 目じるしが とどいたら、さいしょの セグメントの mp3 も さきに とって おく（「はじめる」の あと すぐ ながれる。
  // まえは おしてから よみはじめ、3G で 1.5秒 だまって いた）
  const firstSeg = timeline.segments[initial?.index ?? 0];
  // 4秒 たっても 目じるしが まだ なら（3G で よみかけ）その mp3 を ためしに とる（L1〜L1098 の 授業は ぜんぶ ある。
  // すぐ ためすと ふつうの 電波でも 声の まだ ない レッスンで 404 が でる）
  useEffect(() => {
    let alive = true;
    const t = setTimeout(() => { if (alive && firstSeg && !ttsManifestReady() && !mutedRef.current) prefetchTts(ttsGuessUrl(segmentTtsText(firstSeg))); }, 4000);
    void loadTtsManifest().then(() => { if (alive && firstSeg && !mutedRef.current) prefetchTts(ttsUrlNow(segmentTtsText(firstSeg))); });
    return () => { alive = false; clearTimeout(t); };
  }, [firstSeg]);

  /** ms だけ まつ（一時停止中は 時計を とめる）。onTick で のこりを しらせる */
  const wait = useCallback(async (ms: number, run: Run, onTick?: (left: number) => void) => {
    let left = ms;
    let last = now();
    while (left > 0) {
      await new Promise((r) => setTimeout(r, 50));
      if (run.cancelled) return false;
      const t = now();
      if (!pausedRef.current) left -= t - last;
      last = t;
      onTick?.(Math.max(0, left));
    }
    return !run.cancelled;
  }, []);

  const waitWhilePaused = useCallback(async (run: Run) => {
    while (pausedRef.current && !run.cancelled) await new Promise((r) => setTimeout(r, 80));
    return !run.cancelled;
  }, []);

  /** 1 つの 文を 話す（声が なければ 見つもり時間だけ 口を うごかす） */
  const speakUnit = useCallback(async (u: SpeechUnit, run: Run): Promise<boolean> => {
    for (;;) {
      if (!(await waitWhilePaused(run))) return false;
      const rate = rateRef.current;
      const est = u.ms / rate;
      const m = mouth.current;
      m.text = u.text; m.msPerChar = est / Math.max(1, u.text.length); m.baseAt = now(); m.baseChar = 0; m.limitChar = u.text.length; m.boundary = false; m.active = true;
      const synth = synthOf();
      const voice = synth ? pickVoice(voicesRef.current.length ? voicesRef.current : synth.getVoices(), u.lang) : null;
      const silent = !synth || mutedRef.current || !voice;
      if (st.current.silentMode !== (!synth || !voice)) patch({ silentMode: !synth || !voice });

      let interrupted = false;
      if (silent) {
        const ok = await wait(est, run);
        if (!ok) { m.active = false; return false; }
        // 一時停止しても 時計が とまるだけなので そのまま つづける
      } else {
        await new Promise<void>((resolve) => {
          let settled = false;
          const done = () => { if (!settled) { settled = true; clearInterval(watch); clearTimeout(safety); resolve(); } };
          const spoken = u.voice ?? u.speak;
          const ut = new SpeechSynthesisUtterance(spoken);
          ut.lang = u.lang === "en" ? "en-US" : "ja-JP";
          ut.voice = voice;
          ut.rate = rate;
          ut.onstart = () => { m.baseAt = now(); m.baseChar = 0; };
          ut.onboundary = (e) => {
            if (e.name && e.name !== "word") return;
            // speak は 読み上げ用に 文字を かえているので、もとの 文の 位置へ わりあいで もどす
            const ratio = u.text.length / Math.max(1, spoken.length);
            const at = Math.floor(e.charIndex * ratio);
            const len = Math.max(1, Math.floor((e.charLength || spoken.slice(e.charIndex).search(/\s|$/) || 4) * ratio));
            m.boundary = true; m.baseChar = at; m.baseAt = now(); m.limitChar = at + len + 1;
          };
          ut.onend = done;
          // 改善ループ 7: 一時停止で とめた 声は「おわった」では ない（まえは 再開すると その 文が とんだ）
          ut.onerror = () => { if (pausedRef.current || run.cancelled) interrupted = true; done(); };
          // 一時停止 / とばす → 声を とめる
          const watch = setInterval(() => {
            if (run.cancelled || pausedRef.current) { interrupted = true; synth!.cancel(); done(); }
          }, 80);
          // onend が 来ない ブラウザの 保険
          const safety = setTimeout(done, est * 2.2 + 3000);
          synth!.cancel();
          synth!.speak(ut);
        });
      }
      m.active = false;
      if (run.cancelled) return false;
      if (interrupted && pausedRef.current) continue; // 再開したら この 文を もういちど
      return true;
    }
  }, [patch, wait, waitWhilePaused]);

  /**
   * run15 D: セグメントを まるごと 1 つの 音声（エマ先生の 声）で ならす。
   * 一時停止で とめて、再開で つづきから。字幕と 口は 音声の 位置から。ならせない → "fail"（ブラウザの 読み上げに もどる）
   */
  const playSegmentAudio = useCallback(async (seg: TimelineSegment, url: string, run: Run): Promise<"ok" | "fail" | "cancel"> => {
    for (;;) {
      const r = await playSegmentOnce(seg, url, run);
      // 一時停止中に ほかの 声（黒板の ことばを タップ）に とめられた → 再開したら この セグメントを もういちど
      if (r === "interrupted") continue;
      return r;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const playSegmentOnce = async (seg: TimelineSegment, url: string, run: Run): Promise<"ok" | "fail" | "cancel" | "interrupted"> => {
    if (!(await waitWhilePaused(run))) return "cancel";
    const rate = rateRef.current;
    const m = mouth.current;
    const pb = playTtsUrl(url, rate);
    // 改善ループ 117: 声の 大きさの 表（ほどくだけ・音は でない）。まにあわなければ 文字の 口だけ
    m.env = null; m.audioT = undefined;
    const envFor = (m.envSeq = (m.envSeq ?? 0) + 1);
    void loadEnvelope(url).then((env) => { if (m.envSeq === envFor && !run.cancelled) m.env = env; });
    let cur = -1;
    let held = false;
    const result = await new Promise<"ok" | "fail" | "cancel" | "interrupted">((resolve) => {
      let settled = false;
      const fin = (r: "ok" | "fail" | "cancel" | "interrupted") => { if (!settled) { settled = true; clearInterval(watch); resolve(r); } };
      const watch = setInterval(() => {
        if (run.cancelled) { pb.stop(); fin("cancel"); return; }
        if (pausedRef.current && !held) { held = true; pb.pause(); m.active = false; return; }
        if (!pausedRef.current && held) { held = false; pb.resume(); }
        if (held) return;
        const { t, d } = pb.position();
        if (d <= 0) return;
        m.audioT = t; m.audioAt = now(); m.audioRate = rate;
        const u = unitAtFraction(seg.units, t / d);
        const unit = seg.units[u.index];
        if (!unit) return;
        if (u.index !== cur) { cur = u.index; patch({ unit: u.index }); }
        const unitSec = d * u.share;
        m.text = unit.text;
        m.msPerChar = (unitSec * 1000) / rate / Math.max(1, unit.text.length);
        m.baseAt = now() - ((t - d * u.start) * 1000) / rate;
        m.baseChar = 0; m.limitChar = unit.text.length; m.boundary = false; m.active = true;
      }, 80);
      void pb.done.then((ok) => fin(run.cancelled ? "cancel" : pb.wasStopped() && pausedRef.current ? "interrupted" : ok ? "ok" : "fail"));
    });
    m.active = false; m.env = null; m.audioT = undefined; m.envSeq = (m.envSeq ?? 0) + 1;
    return result;
  };

  const runFrom = useCallback(async (start: number) => {
    if (runRef.current) runRef.current.cancelled = true;
    synthOf()?.cancel();
    stopTtsAudio();
    const run: Run = { cancelled: false };
    runRef.current = run;
    for (let i = start; i < timeline.segments.length; i++) {
      const seg = timeline.segments[i];
      segStart.current = now();
      patch({ index: i, unit: 0, phase: "speaking", pauseLeft: 0, pauseTotal: 0, segElapsed: 0 });
      // run15 D: エマ先生の 声が あれば セグメントを まるごと その 音声で（なければ・ならせなければ ブラウザの 読み上げ）
      // 改善ループ 15: さいしょの セグメント（「はじめる」の すぐ あと）だけ 目じるしを 4秒 まつ。1.5秒 では 本番の よわい 電波・
      // さめた CDN で まにあわず、さいしょの ことばが 機械の 声に なり、つぎから エマ先生の 声に かわって いた（本番で 22秒 機械の 声）
      const url = mutedRef.current ? null : await ttsUrlFor(segmentTtsText(seg), i === start && !ttsManifestReady() ? 4000 : 1500);
      if (run.cancelled) return;
      const nextSeg = timeline.segments[i + 1];
      if (nextSeg) { const tx = segmentTtsText(nextSeg); prefetchTts(ttsUrlNow(tx) ?? (ttsManifestReady() ? null : ttsGuessUrl(tx))); }
      let spoken = false;
      if (url) {
        if (st.current.silentMode) patch({ silentMode: false });
        const r = await playSegmentAudio(seg, url, run);
        if (r === "cancel") return;
        spoken = r === "ok";
      }
      if (!spoken) {
        for (let k = 0; k < seg.units.length; k++) {
          patch({ unit: k });
          if (!(await speakUnit(seg.units[k], run))) return;
        }
      }
      if (seg.speakTarget) {
        // run15 B: まち時間の かわりに、子どもが いうのを まつ（タイマーで すすまない）
        gateRef.current = -1;
        patch({ phase: "listening", pauseLeft: 0, pauseTotal: 0 });
        if (!(await waitForGate(() => gateRef.current === i, () => run.cancelled))) return;
      } else if (seg.pauseMs > 0) {
        const p = playerPauseMs(seg.pauseMs);
        patch({ phase: "pausing", pauseLeft: p, pauseTotal: p });
        if (!(await wait(p, run, (left) => patch({ pauseLeft: left })))) return;
      }
      patch({ phase: "gap", pauseLeft: 0 });
      if (!(await wait(PLAYER_SEGMENT_GAP_MS, run))) return;
    }
    if (!run.cancelled) patch({ phase: "done" });
  }, [timeline, patch, speakUnit, wait, playSegmentAudio]);

  // セグメントの 中の 経過（シークバー）
  useEffect(() => {
    if (state.phase === "ready" || state.phase === "done") return;
    const id = setInterval(() => { if (!pausedRef.current) setState((s) => ({ ...s, segElapsed: now() - segStart.current })); }, 250);
    return () => clearInterval(id);
  }, [state.phase, state.index]);

  // 改善ループ 7: 画面が かくれた（電話・ロック・ほかの アプリ）→ 一時停止。もどったら 自分から つづける（子どもが じぶんで とめて いた ときは そのまま）
  useEffect(() => {
    let held = false;
    return onAway((away) => {
      const { phase } = st.current;
      if (away) {
        if (phase === "ready" || phase === "done" || pausedRef.current) return;
        held = true;
        pausedRef.current = true;
        synthOf()?.cancel();
        patch({ paused: true });
      } else if (held) {
        held = false;
        pausedRef.current = false;
        patch({ paused: false });
      }
    });
  }, [patch]);

  // おわる とき（ステップを はなれる）は かならず 声を とめる
  useEffect(() => () => { if (runRef.current) runRef.current.cancelled = true; synthOf()?.cancel(); stopTtsAudio(); }, []);

  const controls = {
    start: () => { unlockTtsAudio(); pausedRef.current = false; patch({ paused: false }); void runFrom(st.current.phase === "ready" ? st.current.index : 0); },
    togglePause: () => {
      const p = !pausedRef.current;
      pausedRef.current = p;
      if (p) synthOf()?.cancel(); // 音声（エマ先生の 声）は playSegmentAudio が とめて、再開で つづきから
      patch({ paused: p });
    },
    replay: () => { pausedRef.current = false; patch({ paused: false }); void runFrom(st.current.index); },
    skip: () => {
      pausedRef.current = false;
      const n = st.current.index + 1;
      if (n >= timeline.segments.length) { if (runRef.current) runRef.current.cancelled = true; synthOf()?.cancel(); stopTtsAudio(); patch({ phase: "done", paused: false }); return; }
      patch({ paused: false });
      void runFrom(n);
    },
    back: () => { pausedRef.current = false; patch({ paused: false }); void runFrom(Math.max(0, st.current.index - 1)); },
    jump: (i: number) => { pausedRef.current = false; patch({ paused: false }); void runFrom(Math.min(Math.max(0, i), timeline.segments.length - 1)); },
    setRate: (r: number) => { const v = saveSpeechRate(r); rateRef.current = v; patch({ rate: v }); },
    toggleMute: () => {
      mutedRef.current = !mutedRef.current;
      patch({ muted: mutedRef.current });
      // いま 話している 文から 声あり / 声なしで やりなおす
      if (st.current.phase === "speaking") void runFrom(st.current.index);
    },
    stop: () => { if (runRef.current) runRef.current.cancelled = true; synthOf()?.cancel(); stopTtsAudio(); },
    /** run15 B: index の セグメントで 子どもが いえた / いえたよ！ / つぎへ → つぎへ すすむ */
    speakDone: (index: number) => { if (st.current.index === index) gateRef.current = index; },
  };

  /** 口の 形（毎フレーム よぶ） */
  const getViseme = useCallback((): Viseme => {
    const m = mouth.current;
    if (!m.active || pausedRef.current) return "rest";
    const t = now() - m.baseAt;
    let pos = m.baseChar + t / Math.max(20, m.msPerChar);
    if (m.boundary) {
      if (pos >= m.limitChar) return "rest";
    } else if (m.text.length > 0) {
      pos = pos % m.text.length; // boundary が 来ない 声: 文を くりかえし ループ
    }
    return visemeAt(m.text, pos);
  }, []);

  /** 改善ループ 117: いまの 声の 大きさ（0〜1）。表が ない（ブラウザの 読み上げ・よみこみ中）ときは null */
  const getLevel = useCallback((): number | null => {
    const m = mouth.current;
    if (!m.active || pausedRef.current || !m.env || m.audioT === undefined || m.audioAt === undefined) return null;
    const t = m.audioT + ((now() - m.audioAt) / 1000) * (m.audioRate ?? 1);
    return levelAt(m.env, t);
  }, []);

  return { state, controls, getViseme, getLevel };
}
