"use client";
/**
 * run15 D: 前もって つくった エマ先生の 声（ElevenLabs の mp3）を ブラウザで ならす。
 *  - /tts/index.txt（改善ループ 13。なければ /tts/manifest.json）で ある 音声を 1 回 よむ。とれない・オフライン → からっぽ（ブラウザの 読み上げ）
 *  - 音声は 1 つの <audio> を つかいまわす（iPhone は さいしょの タップで 1 回 ならすと あとは ならせる）
 *  - 速さは playbackRate（ピッチは かえない）。ならせない ときは false → よぶ ほうが 読み上げに もどる
 */
import { TTS_INDEX_URL, TTS_MANIFEST_URL, parseTtsIndex, ttsAudioUrl, ttsIndexId } from "./ttsConfig";
import { ttsHash } from "./ttsKey";

let hashes: Set<string> | null = null;
let loading: Promise<Set<string>> | null = null;
let failedAt = 0;

const hasWindow = () => typeof window !== "undefined" && typeof Audio !== "undefined";

/** manifest を よむ（1 回だけ。しっぱい したら 2 分 たつまで よまない） */
export function loadTtsManifest(): Promise<Set<string>> {
  if (hashes) return Promise.resolve(hashes);
  if (!hasWindow() || typeof fetch === "undefined") return Promise.resolve(new Set());
  if (loading) return loading;
  if (failedAt && Date.now() - failedAt < 120_000) return Promise.resolve(new Set());
  loading = (async () => {
    try {
      // 改善ループ 13: ちいさい 目じるし（index.txt）を さきに。ない とき（古い デプロイ）は manifest.json。
      // 待ちは 6 → 15 秒（よわい 電波でも とれる ように。その あいだの 文は ブラウザの 声）
      const ctrl = new AbortController();
      const t = setTimeout(() => ctrl.abort(), 15_000);
      try {
        const ri = await fetch(TTS_INDEX_URL, { signal: ctrl.signal, credentials: "same-origin" });
        if (ri.ok) {
          const ids = parseTtsIndex(await ri.text());
          if (ids.size > 0) { hashes = ids; return hashes; }
        }
        const r = await fetch(TTS_MANIFEST_URL, { signal: ctrl.signal, credentials: "same-origin" });
        if (!r.ok) throw new Error(String(r.status));
        const j = (await r.json()) as { hashes?: string[] };
        hashes = new Set((Array.isArray(j.hashes) ? j.hashes : []).map(ttsIndexId));
        return hashes;
      } finally {
        clearTimeout(t);
      }
    } catch {
      failedAt = Date.now();
      return new Set<string>();
    } finally {
      loading = null;
    }
  })();
  return loading;
}

/** manifest を もう よんだか */
export const ttsManifestReady = () => hashes !== null;

/** manifest が もう ある ときだけ、その 文の 音声の URL（なければ null）。まだ なら よみはじめる */
export function ttsUrlNow(text: string): string | null {
  if (!hashes) { void loadTtsManifest(); return null; }
  const h = ttsHash(text);
  return h && hashes.has(ttsIndexId(h)) ? ttsAudioUrl(h) : null;
}

/** manifest を すこし まって（さいしょ だけ）、その 文の 音声の URL */
export async function ttsUrlFor(text: string, waitMs = 1500): Promise<string | null> {
  if (!hashes) {
    await Promise.race([loadTtsManifest(), new Promise((r) => setTimeout(r, waitMs))]);
  }
  return ttsUrlNow(text);
}

// ---------------------------------------------------------------------------
// ならす
// ---------------------------------------------------------------------------

let el: HTMLAudioElement | null = null;
/** いま ならして いる もの（とめる ときに おわらせる） */
let current: { stop: () => void } | null = null;
/** 0.05 秒の 無音の WAV（data: URL） */
function silentWav(): string {
  const n = 400; // 8 kHz・8 ビット・モノラル
  const b = new Uint8Array(44 + n);
  const dv = new DataView(b.buffer);
  const str = (o: number, s: string) => { for (let i = 0; i < s.length; i++) b[o + i] = s.charCodeAt(i); };
  str(0, "RIFF"); dv.setUint32(4, 36 + n, true); str(8, "WAVEfmt "); dv.setUint32(16, 16, true);
  dv.setUint16(20, 1, true); dv.setUint16(22, 1, true); dv.setUint32(24, 8000, true); dv.setUint32(28, 8000, true);
  dv.setUint16(32, 1, true); dv.setUint16(34, 8, true); str(36, "data"); dv.setUint32(40, n, true);
  b.fill(128, 44);
  let s = "";
  for (const x of b) s += String.fromCharCode(x);
  return `data:audio/wav;base64,${btoa(s)}`;
}

function audioEl(): HTMLAudioElement | null {
  if (!hasWindow()) return null;
  if (!el) {
    el = new Audio();
    el.preload = "auto";
  }
  return el;
}

/** 子どもの さいしょの タップで 1 回 ならして おく（iPhone の きまり）。何回 よんでも よい */
let unlocked = false;
export function unlockTtsAudio(): void {
  const a = audioEl();
  if (!a || unlocked || current) return;
  unlocked = true;
  try {
    a.muted = true;
    a.src = silentWav();
    const p = a.play();
    if (p && typeof p.then === "function") p.then(() => { a.pause(); a.muted = false; }, () => { a.muted = false; unlocked = false; });
  } catch {
    a.muted = false;
    unlocked = false;
  }
}

if (hasWindow()) {
  const once = () => { unlockTtsAudio(); void loadTtsManifest(); };
  window.addEventListener("pointerdown", once, { once: true, capture: true });
  window.addEventListener("keydown", once, { once: true, capture: true });
}

/** いま ならして いる 声を とめる */
export function stopTtsAudio(): void {
  current?.stop();
  current = null;
}

export interface TtsPlayback {
  /** さいごまで ならせたら true。とめられた → true（読み上げに もどさない）。ならせない → false */
  done: Promise<boolean>;
  stop: () => void;
  pause: () => void;
  resume: () => void;
  /** いまの 位置 / 長さ（秒。わからなければ 0） */
  position: () => { t: number; d: number };
  /** さいごまで いかずに とめられたか（ほかの 声に とめられた など） */
  wasStopped: () => boolean;
}

/** URL の 音声を ならす */
export function playTtsUrl(url: string, rate = 1): TtsPlayback {
  const a = audioEl();
  if (!a) return { done: Promise.resolve(false), stop() {}, pause() {}, resume() {}, position: () => ({ t: 0, d: 0 }), wasStopped: () => false };
  stopTtsAudio();
  let settle: (ok: boolean) => void = () => {};
  const done = new Promise<boolean>((r) => { settle = r; });
  let finished = false;
  let stopped = false;
  let started = false;
  let safety: ReturnType<typeof setTimeout> | undefined;
  const finish = (ok: boolean) => {
    if (finished) return;
    finished = true;
    clearTimeout(safety);
    if (current === me) {
      current = null;
      a.onended = null; a.onerror = null; a.onloadedmetadata = null;
    }
    settle(ok);
  };
  /** おわらない ときの 保険（一時停止中は とめる。のこりの 長さから はりなおす） */
  const arm = () => {
    clearTimeout(safety);
    const d = Number.isFinite(a.duration) && a.duration > 0 ? a.duration : 0;
    const ms = d ? ((d - (a.currentTime || 0)) / Math.max(0.5, rate)) * 1000 * 1.6 + 4000 : 20_000;
    safety = setTimeout(() => finish(started), ms);
  };
  const me = {
    stop: () => { stopped = true; try { a.pause(); } catch { /* */ } finish(true); },
  };
  current = me;
  a.muted = false;
  a.src = url;
  a.playbackRate = rate;
  a.defaultPlaybackRate = rate;
  (a as HTMLAudioElement & { preservesPitch?: boolean }).preservesPitch = true;
  a.onended = () => finish(true);
  a.onerror = () => finish(started && a.currentTime > 0.3);
  a.onloadedmetadata = () => { a.playbackRate = rate; arm(); };
  arm();
  try {
    const p = a.play();
    if (p && typeof p.then === "function") p.then(() => { started = true; }, () => finish(false));
    else started = true;
  } catch {
    finish(false);
  }
  return {
    done,
    stop: me.stop,
    pause: () => { clearTimeout(safety); if (current === me) try { a.pause(); } catch { /* */ } },
    resume: () => { if (!finished && current === me) { arm(); a.play().catch(() => finish(true)); } },
    position: () => (current === me ? { t: a.currentTime || 0, d: Number.isFinite(a.duration) ? a.duration : 0 } : { t: 0, d: 0 }),
    wasStopped: () => stopped,
  };
}

/** つぎに つかう 音声を さきに とって おく（HTTP の キャッシュに のせる） */
export function prefetchTts(url: string | null): void {
  if (!url || typeof fetch === "undefined") return;
  void fetch(url, { credentials: "same-origin" }).catch(() => undefined);
}
