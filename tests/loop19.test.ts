import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { LOAD_TIMEOUT_MS, RETRY_AFTER_MS } from "@/lib/speech/ttsAudio";

const src = (f: string) => readFileSync(path.join(__dirname, "..", f), "utf8");

describe("改善ループ 19: よわい 電波の エマ先生の 声", () => {
  it("目じるし（index.txt）は 3G でも とちゅうで すてない（90秒）・しっぱい しても すぐ もういちど", () => {
    // slow 3G の マップで 15秒で すてて 2分 よまず、さいしょの レッスンが ぜんぶ ブラウザの 声だった
    expect(LOAD_TIMEOUT_MS).toBeGreaterThanOrEqual(60_000);
    expect(RETRY_AFTER_MS).toBeLessThanOrEqual(30_000);
  });

  it("先生の じゅぎょうは さいしょの セグメントの mp3 を「はじめる」の 前に とって おく", () => {
    const s = src("src/components/teacher/useTeacherPlayer.ts");
    expect(s).toMatch(/prefetchTts\(ttsUrlNow\(segmentTtsText\(firstSeg\)\)\)/);
  });

  it("目じるしが まだ ない ときは その 文の mp3 を ためす（ない とき は よぶ ほうが ブラウザの 声に もどす）", async () => {
    const { ttsGuessUrl, ttsManifestReady, ttsUrlFor } = await import("@/lib/speech/ttsAudio");
    const { ttsHash } = await import("@/lib/speech/ttsKey");
    expect(ttsManifestReady()).toBe(false);
    const h = ttsHash("Hello! I'm Emma.");
    expect(ttsGuessUrl("Hello! I'm Emma.")).toBe(`/tts/audio/${h}.mp3`);
    expect(await ttsUrlFor("Hello! I'm Emma.", 10)).toBe(`/tts/audio/${h}.mp3`);
  });

  it("さきに とった mp3 は blob: の URL で ならす（<audio> が もういちど ダウンロード しない）・mp3 で ない 返事は つかわない", async () => {
    const { prefetchTts, prefetchedSrc } = await import("@/lib/speech/ttsAudio");
    const real = globalThis.fetch;
    globalThis.fetch = (async (u: string) => (String(u).includes("ok")
      ? new Response(new Uint8Array([1, 2, 3]), { headers: { "content-type": "audio/mpeg" } })
      : new Response("<html>404</html>", { status: 404, headers: { "content-type": "text/html" } }))) as typeof fetch;
    try {
      prefetchTts("/tts/audio/ok1.mp3");
      prefetchTts("/tts/audio/missing.mp3");
      await new Promise((r) => setTimeout(r, 50));
      expect(prefetchedSrc("/tts/audio/ok1.mp3")).toMatch(/^blob:.*#\/tts\/audio\/ok1\.mp3$/);
      expect(prefetchedSrc("/tts/audio/missing.mp3")).toBe("/tts/audio/missing.mp3");
    } finally {
      globalThis.fetch = real;
    }
  });

  it("qa-play は 確認用 DB が とまったら まって やりなおす", () => {
    const s = src("scripts/qa-play.ts");
    expect(s).toMatch(/dbDown\(r\)/);
    expect(s).toMatch(/P1001/);
  });
});
