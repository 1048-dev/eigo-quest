"use client";
/**
 * run15 D: 前もって つくった エマ先生の 声（ElevenLabs の mp3）を ブラウザで ならす。
 *  - /tts/index.bin（改善ループ 31。なければ index.txt・manifest.json）で ある 音声を 1 回 よむ。とれない・オフライン → からっぽ（ブラウザの 読み上げ）
 *  - 音声は 1 つの <audio> を つかいまわす（iPhone は さいしょの タップで 1 回 ならすと あとは ならせる）
 *  - 速さは playbackRate（ピッチは かえない）。ならせない ときは false → よぶ ほうが 読み上げに もどる
 */
import { TTS_INDEX_BIN_URL, TTS_INDEX_URL, TTS_MANIFEST_URL, parseTtsIndex, ttsAudioUrl, ttsIndexId, unpackTtsIndex } from "./ttsConfig";
import { sameSoundTexts, ttsHash } from "./ttsKey";

let hashes: Set<string> | null = null;
let loading: Promise<Set<string>> | null = null;
let failedAt = 0;
/** 改善ループ 19: 目じるしを よむ 待ち（よわい 電波でも おわる まで）・しっぱいの あと もういちど よむ まで */
export const LOAD_TIMEOUT_MS = 90_000;
export const RETRY_AFTER_MS = 20_000;

const hasWindow = () => typeof window !== "undefined" && typeof Audio !== "undefined";

/** manifest を よむ（1 回だけ。しっぱい したら RETRY_AFTER_MS たつまで よまない） */
export function loadTtsManifest(): Promise<Set<string>> {
  if (hashes) return Promise.resolve(hashes);
  if (!hasWindow() || typeof fetch === "undefined") return Promise.resolve(new Set());
  if (loading) return loading;
  if (failedAt && Date.now() - failedAt < RETRY_AFTER_MS) return Promise.resolve(new Set());
  loading = (async () => {
    try {
      // 改善ループ 13: ちいさい 目じるし（index.txt）を さきに。ない とき（古い デプロイ）は manifest.json。
      // 改善ループ 19: 待ちは 15 → 90 秒。よわい 電波（3G）の マップでは 絵と いっしょに よむので 15秒で おわらず、とちゅうで
      // すてて「2分 よまない」に なり、さいしょの レッスンが ぜんぶ ブラウザの 声だった（loop19-slownet）。
      // よぶ ほうは それぞれ 自分の 待ち時間で あきらめる（ttsUrlFor の waitMs）ので、ここを ながく しても 子どもは またない。
      const ctrl = new AbortController();
      const t = setTimeout(() => ctrl.abort(), LOAD_TIMEOUT_MS);
      try {
        // 改善ループ 31: つめた 形（index.bin・約 175 KB）を さきに。なければ（古い デプロイ）index.txt
        const rb = await fetch(TTS_INDEX_BIN_URL, { signal: ctrl.signal, credentials: "same-origin", priority: "high" } as RequestInit);
        if (rb.ok) {
          const ids = unpackTtsIndex(new Uint8Array(await rb.arrayBuffer()));
          if (ids?.size) { hashes = ids; return hashes; }
        }
        const ri = await fetch(TTS_INDEX_URL, { signal: ctrl.signal, credentials: "same-origin", priority: "high" } as RequestInit);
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
  // 改善ループ 30: ちょうどの 文が なければ、おわりの ピリオド・はじめの 大文字だけ ちがう 文の 声（まえは「canada」「Water.」が ブラウザの 声）
  for (const t of [text, ...sameSoundTexts(text)]) {
    const h = ttsHash(t);
    if (h && hashes.has(ttsIndexId(h))) return ttsAudioUrl(h);
  }
  return null;
}

/** manifest を すこし まって（さいしょ だけ）、その 文の 音声の URL */
export async function ttsUrlFor(text: string, waitMs = 1500): Promise<string | null> {
  if (!hashes) {
    await Promise.race([loadTtsManifest(), new Promise((r) => setTimeout(r, waitMs))]);
  }
  // 改善ループ 19: まだ 目じるしが ない（よわい 電波で よみかけ・よめなかった）→ その 文の mp3 を ためしに ならす。
  // L1〜L1098 の 授業・ことばは ぜんぶ ある。ない 文（かいわ・数の 読みかた）・オフラインは <audio> の エラーで すぐ ブラウザの 声に もどる（よぶ ほうが もどす）
  return hashes ? ttsUrlNow(text) : ttsGuessUrl(text);
}

/** 改善ループ 19: 目じるしを 見ずに その 文の mp3 の URL（ある か どうかは わからない） */
export function ttsGuessUrl(text: string): string | null {
  const h = ttsHash(text);
  return h ? ttsAudioUrl(h) : null;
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
    if (p && typeof p.then === "function") p.then(() => { if (!current) { a.pause(); a.muted = false; } }, () => { if (!current) a.muted = false; unlocked = false; });
  } catch {
    a.muted = false;
    unlocked = false;
  }
}

if (hasWindow()) {
  const once = () => { unlockTtsAudio(); void loadTtsManifest(); };
  window.addEventListener("pointerdown", once, { once: true, capture: true });
  window.addEventListener("keydown", once, { once: true, capture: true });
  // 改善ループ 52: 指の pointerdown は ブラウザの「タップ」に ならない（HTML の きまりでは 指を はなした とき）。音を けした ままの
  // 再生は それでも せいこう するので「もう ゆるされた」と おもい、つぎの 声が とめられる おそれが ある → さいしょの click で もういちど
  const onClick = () => {
    if (!current) { unlocked = false; unlockTtsAudio(); }
    window.removeEventListener("click", onClick, true);
  };
  window.addEventListener("click", onClick, true);
}

/** いま ならして いる 声を とめる */
export function stopTtsAudio(): void {
  current?.stop();
  current = null;
}

/**
 * 改善ループ 44: 電波は あるのに mp3 が とどかない とき、ブラウザの 声に かわるまで だまって いる 時間。
 * まえは いつも 20秒（先生の 30 パートが ぜんぶ 20秒ずつ だまる）。いちど とどかなかったら、つぎに とどくまでは みじかく まつ。
 * ブラウザの 声が ない（LINE の 中の ブラウザ など）ときは かわりが ないので、いままでどおり 20秒
 */
let stalled = false;
export function noDataMs(hasBrowserVoice: boolean, stalledBefore: boolean): number {
  if (!hasBrowserVoice) return 20_000;
  return stalledBefore ? 6_000 : 10_000;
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
  /** いちじ停止した（音が はじまる まえに とめると play() が AbortError に なる。それは「ならせない」では ない） */
  let held = false;
  const pausedError = (e: unknown) => held && (e as { name?: string } | null)?.name === "AbortError";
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
    const ms = d ? ((d - (a.currentTime || 0)) / Math.max(0.5, rate)) * 1000 * 1.6 + 4000 : noDataMs(typeof window !== "undefined" && !!window.speechSynthesis, stalled);
    safety = setTimeout(() => {
      if (finished) return;
      if (!d) stalled = true;
      // 改善ループ 44: <audio> も とめる。まえは あとから mp3 が とどくと、ブラウザの 声と 2つ いっしょに なり、マイクにも 入った
      try { a.pause(); } catch { /* */ }
      finish(started);
    }, ms);
  };
  const me = {
    stop: () => { stopped = true; try { a.pause(); } catch { /* */ } finish(true); },
  };
  current = me;
  a.muted = false;
  const first = prefetchedSrc(url);
  /** 改善ループ 92: blob: で ならせなかったら、ふつうの URL で 1回 だけ もういちど */
  let viaBlob = first.startsWith("blob:");
  let attempt = 0;
  let fellBackAt = 0;
  a.playbackRate = rate;
  a.defaultPlaybackRate = rate;
  (a as HTMLAudioElement & { preservesPitch?: boolean }).preservesPitch = true;
  const fallBack = (): boolean => {
    if (!viaBlob || started || finished || stopped) return false;
    viaBlob = false;
    blobBroken = true;
    fellBackAt = Date.now();
    pinned.delete(url);
    prefetched.delete(url);
    begin(url);
    return true;
  };
  const begin = (src: string) => {
    const n = ++attempt;
    a.src = src;
    a.playbackRate = rate;
    arm();
    // blob: は この 端末の 中の データ。2.5秒 たっても なにも よめない（readyState 0）なら ならせない ブラウザ
    // （Windows の WebKit は エラーも 出さず 10秒 だまって いた）
    if (viaBlob) setTimeout(() => { if (n === attempt && !held && a.readyState === 0) fallBack(); }, BLOB_STALL_MS);
    try {
      const p = a.play();
      if (p && typeof p.then === "function") {
        p.then(() => { if (n === attempt) started = true; }, (e: unknown) => {
          if (n !== attempt || pausedError(e)) return;
          // 改善ループ 93: NotAllowedError は「まだ タップで ゆるされて いない」（iPhone の きまり）で、blob: の せいでは ない。
          // ここで blobBroken に すると、その あと ずっと さきに とった 声を つかわず 3G で また だまる → もういちどは しない
          if ((e as { name?: string } | null)?.name === "NotAllowedError") { finish(false); return; }
          if (!fallBack()) finish(false);
        });
      } else started = true;
    } catch {
      if (!fallBack()) finish(false);
    }
  };
  a.onended = () => finish(true);
  a.onerror = () => {
    // ふつうの URL で もういちど した あと、はじまる まえの しっぱいは play() の 返事で わかる。
    // まえの blob: の エラーが あとから とどく ことも ある → ここでは おわりに しない
    // （とまった ままに なっても 保険の タイマーが おわらせる）
    if (attempt > 1 && (!started || Date.now() - fellBackAt < 1000)) return;
    if (fallBack()) return;
    finish(started && a.currentTime > 0.3);
  };
  a.onloadedmetadata = () => { stalled = false; a.playbackRate = rate; if (!held) arm(); };
  begin(first);
  return {
    done,
    stop: me.stop,
    pause: () => { held = true; clearTimeout(safety); if (current === me) try { a.pause(); } catch { /* */ } },
    resume: () => {
      if (finished || current !== me) return;
      held = false;
      arm();
      a.play().then(() => { started = true; }, (e: unknown) => { if (!pausedError(e)) finish(started); });
    },
    position: () => (current === me ? { t: a.currentTime || 0, d: Number.isFinite(a.duration) ? a.duration : 0 } : { t: 0, d: 0 }),
    wasStopped: () => stopped,
  };
}

/**
 * つぎに つかう 音声を さきに とって おく。
 * 改善ループ 19: HTTP の キャッシュに のせる だけ では <audio> が もういちど ダウンロードして いた（3G で セグメントごとに 1〜3秒
 * だまる・loop19-slownet）→ とった mp3 を blob: の URL に して もって おき、playTtsUrl は それを ならす（さいきんの 6 こ）。
 */
const prefetched = new Map<string, string>();
const prefetching = new Set<string>();
/**
 * 改善ループ 92: blob: の 音を ならせない ブラウザが ある（Windows の WebKit は ふつうの URL の mp3 は ならせるが、おなじ mp3 の
 * blob: は NotSupportedError。エマ先生が ずっと だまり、保険の タイマーで すすんで いた）。いちど だめだったら、その あとは ふつうの URL。
 * さきに とる のは つづける（HTTP の キャッシュに のる）
 */
let blobBroken = false;
export const BLOB_STALL_MS = 2500;
/** テスト用 */
export const ttsBlobBroken = () => blobBroken;
// 改善ループ 20: ことばの 音も さきに とる（1 こ 10〜30 KB）ので 6 → 16
const KEEP_PREFETCHED = 16;
/**
 * 改善ループ 22: つぎの ステップの さいしょの ことば（先生の じゅぎょうの あいだに とる）は、先生の セグメント（30 こ ぐらい）に
 * おしだされない ように べつに もつ（さいきんの 8 こ）。いままでは ステップの 1つめの カード・めいれいは 出てから とりに いき、
 * 3G で だまって いた（scripts/loop22-wordaudio.ts）。
 */
const pinned = new Map<string, string>();
const KEEP_PINNED = 8;
/** とりに いって いる とちゅうで「おしだされない ほうへ」と たのまれた もの */
const wantPin = new Set<string>();
const dropOld = (m: Map<string, string>, keep: number) => {
  for (const [k, v] of m) {
    if (m.size <= keep) break;
    m.delete(k);
    // ならして いる 途中かも しれない ので すこし あとで すてる
    setTimeout(() => URL.revokeObjectURL(v.replace(/#.*$/, "")), 120_000);
  }
};
export function prefetchTts(url: string | null, opts: { keep?: boolean } = {}): void {
  if (!url || typeof fetch === "undefined") return;
  if (opts.keep && prefetched.has(url)) {
    // もう とって ある → おしだされない ほうへ うつす
    pinned.set(url, prefetched.get(url)!);
    prefetched.delete(url);
    dropOld(pinned, KEEP_PINNED);
    return;
  }
  if (opts.keep && prefetching.has(url)) wantPin.add(url);
  if (pinned.has(url) || prefetched.has(url) || prefetching.has(url)) return;
  const canBlob = typeof URL !== "undefined" && typeof URL.createObjectURL === "function";
  prefetching.add(url);
  void fetch(url, { credentials: "same-origin" })
    .then(async (r) => {
      if (!canBlob || blobBroken || !r.ok || !/audio|mpeg/.test(r.headers.get("content-type") ?? "")) return;
      // #<もとの パス>: blob: の URL を よむ ときは # の あとを 見ない。どの 文か（.mp3）が src で わかる ように のこす（確認の 道具も つかう）
      const src = `${URL.createObjectURL(await r.blob())}#${url}`;
      if (opts.keep || wantPin.has(url)) { pinned.set(url, src); dropOld(pinned, KEEP_PINNED); }
      else { prefetched.set(url, src); dropOld(prefetched, KEEP_PREFETCHED); }
    })
    .catch(() => undefined)
    .finally(() => { prefetching.delete(url); wantPin.delete(url); });
}

/** さきに とって ある なら その blob: の URL（なければ そのまま） */
export const prefetchedSrc = (url: string): string => (blobBroken ? url : pinned.get(url) ?? prefetched.get(url) ?? url);
