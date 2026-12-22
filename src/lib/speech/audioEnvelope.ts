/**
 * 改善ループ 117（PLAN「Update Dec 20 Emma motion」C）: エマ先生の 声の 大きさ（口を どれだけ あけるか）。
 *
 * ならして いる <audio> を Web Audio に つなぎかえる と iPhone で 音が でなく なる おそれが ある ので、
 * おなじ mp3 を もういちど よんで（ブラウザの キャッシュから）OfflineAudioContext で ほどき、20 ms ごとの 大きさ（0〜1）の 表を つくる。
 * ほどく だけ なので 音は でない（SILENT）。ならす 位置（currentTime）で 表を ひく。
 * ほどけない ブラウザ・よめない とき は null（口は 文字の 口だけ で うごく）。
 */

import { prefetchedSrc } from "./ttsAudio";

export const ENVELOPE_FRAME_MS = 20;

/** サンプル → 20 ms ごとの 大きさ（RMS を 95 パーセンタイルで 1 に そろえる・0〜1） */
export function envelopeFromSamples(samples: Float32Array, sampleRate: number, frameMs = ENVELOPE_FRAME_MS): Float32Array {
  const step = Math.max(1, Math.round((sampleRate * frameMs) / 1000));
  const n = Math.ceil(samples.length / step);
  const out = new Float32Array(n);
  for (let f = 0; f < n; f++) {
    let sum = 0;
    const a = f * step, b = Math.min(samples.length, a + step);
    for (let i = a; i < b; i++) sum += samples[i] * samples[i];
    out[f] = Math.sqrt(sum / Math.max(1, b - a));
  }
  const loud = Array.from(out).filter((v) => v > 1e-4).sort((x, y) => x - y);
  const ref = loud.length ? loud[Math.min(loud.length - 1, Math.floor(loud.length * 0.95))] : 0;
  if (ref <= 0) return out.fill(0);
  for (let f = 0; f < n; f++) out[f] = Math.min(1, out[f] / ref);
  return out;
}

/** t 秒の 大きさ（となりの 2 コマの 大きい ほう・はみだしは 0） */
export function levelAt(env: Float32Array, sec: number, frameMs = ENVELOPE_FRAME_MS): number {
  if (!env.length || !(sec >= 0)) return 0;
  const f = Math.floor((sec * 1000) / frameMs);
  if (f >= env.length) return 0;
  return Math.max(env[f], env[Math.min(env.length - 1, f + 1)]);
}

const cache = new Map<string, Promise<Float32Array | null>>();
const MAX_CACHE = 6;

/** mp3 の 大きさの 表（おなじ URL は 1 回だけ ほどく・さいきんの 6 つ だけ のこす） */
export function loadEnvelope(url: string): Promise<Float32Array | null> {
  const hit = cache.get(url);
  if (hit) { cache.delete(url); cache.set(url, hit); return hit; }
  const p = decodeEnvelope(url);
  cache.set(url, p);
  while (cache.size > MAX_CACHE) cache.delete(cache.keys().next().value as string);
  return p;
}

async function decodeEnvelope(url: string): Promise<Float32Array | null> {
  try {
    if (typeof window === "undefined" || typeof fetch !== "function") return null;
    const Ctx = (window as unknown as { OfflineAudioContext?: typeof OfflineAudioContext }).OfflineAudioContext;
    if (!Ctx) return null;
    // loop143: さきに とって ある 音（blob:）が あれば それを よむ（まえは おなじ mp3 を もう 1回 とって いた）。
    // blob: は 120 秒で すてる ので、よめなければ ふつうの URL
    const local = prefetchedSrc(url).replace(/#.*$/, "");
    let res: Response | null = local !== url ? await fetch(local).catch(() => null) : null;
    if (!res?.ok) res = await fetch(url);
    if (!res.ok) return null;
    const buf = await res.arrayBuffer();
    // 22.05 kHz・モノラルに ほどく（メモリを へらす）。音は ならさない
    const ctx = new Ctx(1, 1, 22050);
    const audio = await new Promise<AudioBuffer>((resolve, reject) => {
      const r = ctx.decodeAudioData(buf, resolve, reject);
      if (r && typeof (r as Promise<AudioBuffer>).then === "function") (r as Promise<AudioBuffer>).then(resolve, reject);
    });
    return envelopeFromSamples(audio.getChannelData(0), audio.sampleRate);
  } catch {
    return null;
  }
}
