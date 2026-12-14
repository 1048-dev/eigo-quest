import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it, vi } from "vitest";

const src = (f: string) => readFileSync(path.join(__dirname, "..", f), "utf8");

describe("改善ループ 20: ことばの 音を さきに とる", () => {
  it("目じるしに ある ことばだけ mp3 を とる（ない ことばは 404 に しない）・目じるしが まだ なら とどいてから", async () => {
    // テストは node（window が ない）→ ブラウザの ふりを する
    vi.stubGlobal("window", { addEventListener() {} });
    vi.stubGlobal("Audio", class {});
    const { ttsHash, speakTtsText } = await import("@/lib/speech/ttsKey");
    const { buildTtsIndex, ttsAudioUrl } = await import("@/lib/speech/ttsConfig");
    const { prefetchSpeech } = await import("@/lib/speech/tts");
    const { prefetchedSrc } = await import("@/lib/speech/ttsAudio");
    const cat = ttsHash(speakTtsText("cat", "en"))!;
    const dog = ttsHash(speakTtsText("dog", "en"))!;
    const asked: string[] = [];
    const real = globalThis.fetch;
    globalThis.fetch = (async (u: string) => {
      asked.push(String(u));
      if (String(u).endsWith("/tts/index.txt")) return new Response(buildTtsIndex([cat]), { headers: { "content-type": "text/plain" } });
      return new Response(new Uint8Array([1, 2, 3]), { headers: { "content-type": "audio/mpeg" } });
    }) as typeof fetch;
    try {
      prefetchSpeech(["cat", "dog"]);
      await new Promise((r) => setTimeout(r, 50));
      expect(asked).toContain("/tts/index.txt");
      expect(asked).toContain(ttsAudioUrl(cat));
      expect(asked).not.toContain(ttsAudioUrl(dog));
      expect(prefetchedSrc(ttsAudioUrl(cat))).toMatch(/^blob:/);
    } finally {
      globalThis.fetch = real;
      vi.unstubAllGlobals();
    }
  });

  it("カード・TPR・はつおん・きいて えらぶ・なんの ことば・エマせんせいが いったら は つぎの ことばを さきに とる", () => {
    const steps = src("src/components/lesson/LessonSteps.tsx");
    expect(steps.match(/prefetchSpeech\(/g)?.length).toBeGreaterThanOrEqual(5);
    const games = src("src/components/lesson/LessonGames.tsx");
    expect(games.match(/prefetchSpeech\(/g)?.length).toBeGreaterThanOrEqual(3);
  });
});
