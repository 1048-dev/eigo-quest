import { afterEach, describe, expect, it, vi } from "vitest";

/**
 * 改善ループ 92: Windows の WebKit（scripts/loop92-screens.ts の 52）で、さきに とった mp3（blob: の URL）が NotSupportedError →
 * エマ先生が だまった まま、保険の タイマーで すすんで いた（おなじ mp3 も ふつうの URL なら ならせた）。
 * → blob: で ならせなかったら ふつうの URL で もういちど。その あとは ふつうの URL だけ。
 */
class FakeAudio {
  static all: FakeAudio[] = [];
  static plays: string[] = [];
  /** blob: を ことわる ブラウザ */
  static rejectBlob = true;
  src = ""; muted = false; preload = ""; playbackRate = 1; defaultPlaybackRate = 1; currentTime = 0; duration = NaN; paused = true;
  onerror: (() => void) | null = null;
  onended: (() => void) | null = null;
  onloadedmetadata: (() => void) | null = null;
  constructor() { FakeAudio.all.push(this); }
  play() {
    this.paused = false;
    FakeAudio.plays.push(this.src.startsWith("blob:") ? "blob" : this.src);
    if (this.src.startsWith("blob:") && FakeAudio.rejectBlob) {
      const err = Object.assign(new Error("not supported"), { name: "NotSupportedError" });
      // ほんものの ブラウザと おなじく error の できごとも あとから とどく
      setTimeout(() => this.onerror?.(), 5);
      return Promise.reject(err);
    }
    return Promise.resolve();
  }
  pause() { this.paused = true; }
}

const load = async () => {
  vi.resetModules();
  FakeAudio.all = []; FakeAudio.plays = [];
  vi.stubGlobal("window", { speechSynthesis: {}, addEventListener() {}, removeEventListener() {} });
  vi.stubGlobal("Audio", FakeAudio);
  vi.stubGlobal("fetch", async () => new Response(new Uint8Array([1, 2, 3]), { headers: { "content-type": "audio/mpeg" } }));
  return import("@/lib/speech/ttsAudio");
};
const wait = (ms = 30) => new Promise((r) => setTimeout(r, ms));

afterEach(() => { vi.unstubAllGlobals(); FakeAudio.rejectBlob = true; });

describe("改善ループ 92: blob: の 音を ならせない ブラウザ", () => {
  it("blob: が NotSupportedError → おなじ 声を ふつうの URL で ならす（だまらない・1回 だけ）", async () => {
    const t = await load();
    t.prefetchTts("/tts/audio/a.mp3");
    await wait();
    expect(t.prefetchedSrc("/tts/audio/a.mp3")).toMatch(/^blob:/);
    const p = t.playTtsUrl("/tts/audio/a.mp3");
    await wait();
    expect(FakeAudio.plays).toEqual(["blob", "/tts/audio/a.mp3"]);
    expect(FakeAudio.all[0].src).toBe("/tts/audio/a.mp3");
    expect(FakeAudio.all[0].paused).toBe(false);
    expect(t.ttsBlobBroken()).toBe(true);
    // あとから とどいた blob: の error で おわりに しない
    let settled: boolean | null = null;
    void p.done.then((ok) => { settled = ok; });
    await wait();
    expect(settled).toBeNull();
    FakeAudio.all[0].onended?.();
    await wait(0);
    expect(settled).toBe(true);
  });

  it("いちど だめだった あとは、さきに とった 声も ふつうの URL で ならす", async () => {
    const t = await load();
    t.prefetchTts("/tts/audio/a.mp3");
    t.prefetchTts("/tts/audio/b.mp3");
    await wait();
    t.playTtsUrl("/tts/audio/a.mp3");
    await wait();
    t.prefetchTts("/tts/audio/c.mp3");
    await wait();
    expect(t.prefetchedSrc("/tts/audio/b.mp3")).toBe("/tts/audio/b.mp3");
    expect(t.prefetchedSrc("/tts/audio/c.mp3")).toBe("/tts/audio/c.mp3");
    FakeAudio.plays = [];
    t.playTtsUrl("/tts/audio/b.mp3");
    await wait();
    expect(FakeAudio.plays).toEqual(["/tts/audio/b.mp3"]);
  });

  it("ふつうの ブラウザ（blob: が ならせる）は いままで どおり blob: だけ", async () => {
    FakeAudio.rejectBlob = false;
    const t = await load();
    t.prefetchTts("/tts/audio/a.mp3");
    await wait();
    t.playTtsUrl("/tts/audio/a.mp3");
    await wait();
    expect(FakeAudio.plays).toEqual(["blob"]);
    expect(t.ttsBlobBroken()).toBe(false);
  });

  it("blob: が エラーも 出さず なにも よめない（readyState 0）→ 2.5秒で ふつうの URL", async () => {
    const t = await load();
    const orig = FakeAudio.prototype.play;
    FakeAudio.prototype.play = function (this: FakeAudio & { readyState?: number }) {
      FakeAudio.plays.push(this.src.startsWith("blob:") ? "blob" : this.src);
      this.readyState = this.src.startsWith("blob:") ? 0 : 4;
      return this.src.startsWith("blob:") ? new Promise<void>(() => {}) : Promise.resolve();
    };
    try {
      t.prefetchTts("/tts/audio/s.mp3");
      await wait();
      t.playTtsUrl("/tts/audio/s.mp3");
      await wait(t.BLOB_STALL_MS - 500);
      expect(FakeAudio.plays).toEqual(["blob"]);
      await wait(800);
      expect(FakeAudio.plays).toEqual(["blob", "/tts/audio/s.mp3"]);
      expect(t.ttsBlobBroken()).toBe(true);
    } finally { FakeAudio.prototype.play = orig; }
  });

  it("改善ループ 93: blob: が NotAllowedError（まだ タップで ゆるされて いない）→ blob: は こわれて いない あつかい", async () => {
    const t = await load();
    const orig = FakeAudio.prototype.play;
    let allow = false;
    FakeAudio.prototype.play = function (this: FakeAudio) {
      FakeAudio.plays.push(this.src.startsWith("blob:") ? "blob" : this.src);
      return allow ? Promise.resolve() : Promise.reject(Object.assign(new Error("x"), { name: "NotAllowedError" }));
    };
    try {
      t.prefetchTts("/tts/audio/n.mp3");
      await wait();
      const p = t.playTtsUrl("/tts/audio/n.mp3");
      expect(await p.done).toBe(false);
      expect(FakeAudio.plays).toEqual(["blob"]);
      expect(t.ttsBlobBroken()).toBe(false);
      // タップの あとは さきに とった blob: の まま ならせる
      allow = true;
      FakeAudio.plays = [];
      t.playTtsUrl("/tts/audio/n.mp3");
      await wait();
      expect(FakeAudio.plays).toEqual(["blob"]);
    } finally { FakeAudio.prototype.play = orig; }
  });

  it("ふつうの URL でも ならせない ときは おわりに する（もういちどは しない）", async () => {
    const t = await load();
    const orig = FakeAudio.prototype.play;
    FakeAudio.prototype.play = function (this: FakeAudio) { FakeAudio.plays.push(this.src); return Promise.reject(Object.assign(new Error("x"), { name: "NotAllowedError" })); };
    try {
      const p = t.playTtsUrl("/tts/audio/z.mp3");
      expect(await p.done).toBe(false);
      expect(FakeAudio.plays).toEqual(["/tts/audio/z.mp3"]);
    } finally { FakeAudio.prototype.play = orig; }
  });
});
