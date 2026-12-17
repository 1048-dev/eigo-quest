/**
 * 改善ループ 44: エマ先生の 声（mp3）が よわい 電波で とどかない とき・はじまる まえに 一時停止した とき。
 * ほんとうの <audio> は つかわない（音は 出ない）。にせの <audio> で playTtsUrl の うごきだけ 見る。
 */
import { readFileSync } from "node:fs";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

class FakeAudio {
  static last: FakeAudio;
  src = ""; muted = false; preload = ""; playbackRate = 1; defaultPlaybackRate = 1; currentTime = 0; duration = NaN; paused = true;
  onended: (() => void) | null = null; onerror: (() => void) | null = null; onloadedmetadata: (() => void) | null = null;
  private waiting: { ok: () => void; ng: (e: unknown) => void }[] = [];
  constructor() { FakeAudio.last = this; }
  play() { this.paused = false; return new Promise<void>((ok, ng) => { this.waiting.push({ ok, ng }); }); }
  /** ブラウザと おなじ: はじまる まえに とめると play() は AbortError */
  pause() { this.paused = true; for (const w of this.waiting.splice(0)) w.ng(Object.assign(new Error("interrupted"), { name: "AbortError" })); }
  /** mp3 が とどいて 音が はじまる */
  arrive(sec: number) { this.duration = sec; this.onloadedmetadata?.(); for (const w of this.waiting.splice(0)) w.ok(); }
}

async function load(hasVoice = true) {
  vi.resetModules();
  vi.stubGlobal("window", { addEventListener() {}, ...(hasVoice ? { speechSynthesis: {} } : {}) });
  vi.stubGlobal("Audio", FakeAudio);
  return import("@/lib/speech/ttsAudio");
}
const state = (p: Promise<boolean>) => { const s: { v?: boolean } = {}; void p.then((v) => { s.v = v; }); return s; };

describe("playTtsUrl", () => {
  beforeEach(() => { vi.useFakeTimers(); });
  afterEach(() => { vi.useRealTimers(); vi.unstubAllGlobals(); });

  it("mp3 が とどかない → 10秒で ブラウザの 声へ。<audio> は とめる（あとから とどいても 2つ いっしょに ならない）", async () => {
    const { playTtsUrl } = await load();
    const s = state(playTtsUrl("/tts/a.mp3").done);
    await vi.advanceTimersByTimeAsync(9_900);
    expect(s.v).toBeUndefined();
    expect(FakeAudio.last.paused).toBe(false);
    await vi.advanceTimersByTimeAsync(200);
    expect(s.v).toBe(false);
    expect(FakeAudio.last.paused).toBe(true);
  });

  it("いちど とどかなかったら つぎは 6秒。とどいたら もとの 10秒に もどる", async () => {
    const { playTtsUrl } = await load();
    void playTtsUrl("/tts/a.mp3");
    await vi.advanceTimersByTimeAsync(10_100);
    const b = state(playTtsUrl("/tts/b.mp3").done);
    await vi.advanceTimersByTimeAsync(6_100);
    expect(b.v).toBe(false);
    const c = state(playTtsUrl("/tts/c.mp3").done);
    FakeAudio.last.arrive(2);
    FakeAudio.last.onended?.();
    await vi.advanceTimersByTimeAsync(0);
    expect(c.v).toBe(true);
    FakeAudio.last.duration = NaN;
    const d = state(playTtsUrl("/tts/d.mp3").done);
    await vi.advanceTimersByTimeAsync(9_900);
    expect(d.v).toBeUndefined();
    await vi.advanceTimersByTimeAsync(200);
    expect(d.v).toBe(false);
  });

  it("ブラウザの 声が ない 端末では いままでどおり 20秒 まつ", async () => {
    const { playTtsUrl } = await load(false);
    const s = state(playTtsUrl("/tts/a.mp3").done);
    await vi.advanceTimersByTimeAsync(19_900);
    expect(s.v).toBeUndefined();
    await vi.advanceTimersByTimeAsync(200);
    expect(s.v).toBe(false);
  });

  it("とちゅうで 電波が とまった（音は はじまって いた）→ おわりに して <audio> も とめる", async () => {
    const { playTtsUrl } = await load();
    const s = state(playTtsUrl("/tts/a.mp3").done);
    FakeAudio.last.arrive(5);
    await vi.advanceTimersByTimeAsync(5 * 1600 + 4_100);
    expect(s.v).toBe(true);
    expect(FakeAudio.last.paused).toBe(true);
  });

  it("音が はじまる まえに 一時停止 → しっぱいに しない。さいかいで エマ先生の 声の まま つづく", async () => {
    const { playTtsUrl } = await load();
    const pb = playTtsUrl("/tts/a.mp3");
    const s = state(pb.done);
    pb.pause();
    await vi.advanceTimersByTimeAsync(60_000); // 一時停止の あいだは 時間ぎれに ならない
    expect(s.v).toBeUndefined();
    pb.resume();
    FakeAudio.last.arrive(2);
    await vi.advanceTimersByTimeAsync(0);
    FakeAudio.last.onended?.();
    await vi.advanceTimersByTimeAsync(0);
    expect(s.v).toBe(true);
  });

  it("一時停止の あいだに mp3 が とどいても、時間ぎれの タイマーは うごかない", async () => {
    const { playTtsUrl } = await load();
    const pb = playTtsUrl("/tts/a.mp3");
    const s = state(pb.done);
    pb.pause();
    FakeAudio.last.arrive(1);
    await vi.advanceTimersByTimeAsync(60_000);
    expect(s.v).toBeUndefined();
  });

  it("ほんとうに ならせない（404 など）ときは すぐ ブラウザの 声へ", async () => {
    const { playTtsUrl } = await load();
    const s = state(playTtsUrl("/tts/none.mp3").done);
    FakeAudio.last.onerror?.();
    await vi.advanceTimersByTimeAsync(0);
    expect(s.v).toBe(false);
  });
});

describe("「この えいご、へん？」", () => {
  // うごきは ブラウザで 見る。ここでは 声が すすむ 画面で とめる しるしを わすれて いないかだけ
  it.each(["src/components/teacher/VirtualClassroom.tsx", "src/components/library/StoryView.tsx", "src/components/library/ChantView.tsx"])("%s は ひらいて いる あいだ 声を とめる", (file) => {
    expect(readFileSync(file, "utf8")).toMatch(/<ReportEnglishButton [^\n]*onOpenChange=/);
  });
});
