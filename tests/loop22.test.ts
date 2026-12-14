import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it, vi } from "vitest";
import type { LearningItemDef } from "@/lib/domain/types";
import type { LessonStep } from "@/lib/curriculum/questions";
import { stepFirstWords } from "@/lib/speech/stepFirstWords";
import { emmaSaysRounds } from "@/lib/curriculum/variety";

const src = (f: string) => readFileSync(path.join(__dirname, "..", f), "utf8");
const item = (id: string, text: string) => ({ id, text, ja: text, kind: "WORD" }) as unknown as LearningItemDef;
const ITEMS = [item("a", "apple"), item("b", "bear"), item("c", "cat"), item("d", "dog"), item("e", "egg")];
const byIds = (ids: string[] | undefined) => (ids ?? []).flatMap((id) => ITEMS.filter((x) => x.id === id));

describe("改善ループ 22: つぎの ステップの さいしょの ことばを さきに とる", () => {
  it("カード・えさがし・めいれい・エマせんせいが いったら・はつおん は 画面と おなじ じゅんばんの 1〜3こ", () => {
    const ids = ["a", "b", "c", "d"];
    expect(stepFirstWords({ kind: "flashcards", minutes: 4, itemIds: ids } as LessonStep, byIds, 1)).toEqual(["apple", "bear", "cat"]);
    expect(stepFirstWords({ kind: "flashcards", minutes: 4, itemIds: ids, game: "mystery" } as LessonStep, byIds, 1)).toEqual(["apple", "bear", "cat"]);
    // えさがし: きく じゅんばんは 奇数ばんめ → 偶数ばんめ（FindPictures）
    expect(stepFirstWords({ kind: "flashcards", minutes: 4, itemIds: ids, game: "find", findIds: ["a", "b", "c", "d"] } as LessonStep, byIds, 1)).toEqual(["bear", "dog", "apple"]);
    expect(stepFirstWords({ kind: "tpr", minutes: 4, itemIds: ["c", "d"] } as LessonStep, byIds, 1)).toEqual(["cat", "dog"]);
    const es = stepFirstWords({ kind: "tpr", minutes: 4, itemIds: ids, game: "emma_says" } as LessonStep, byIds, 7);
    const want = [...new Set(emmaSaysRounds(ids, 7).map((r) => ITEMS.find((x) => x.id === r.id)!.text))].slice(0, 3);
    expect(es).toEqual(want);
    expect(stepFirstWords({ kind: "pronunciation", minutes: 3, itemIds: ["e"] } as LessonStep, byIds, 1)).toEqual(["egg"]);
    expect(stepFirstWords({ kind: "conversation", minutes: 3, character: "haru", maxTurns: 3 } as LessonStep, byIds, 1)).toEqual([]);
    expect(stepFirstWords(undefined, byIds, 1)).toEqual([]);
    const listen = [{ itemId: "a", answer: "x2", options: [{ id: "x1", text: "Good morning." }, { id: "x2", text: "Hello." }, { id: "x3", text: "Goodbye." }] }];
    expect(stepFirstWords({ kind: "school_expressions", minutes: 3, itemIds: [], testPoints: [], mode: "listen", listen } as unknown as LessonStep, byIds, 1)).toEqual(["Good morning.", "Hello.", "Goodbye."]);
    expect(stepFirstWords({ kind: "school_expressions", minutes: 3, itemIds: ["a"], testPoints: [], mode: "word" } as LessonStep, byIds, 1)).toEqual([]);
    expect(stepFirstWords({ kind: "phonics", minutes: 3, focus: ["a"], words: ["cat", "1600", "hat"], tipJa: "", spoken: ["", "sixteen hundred"] } as LessonStep, byIds, 1)).toEqual(["cat", "sixteen hundred"]);
  });

  it("さきに とった つぎの ステップの 音は、先生の セグメントを 16 こ いじょう とっても おしだされない", async () => {
    vi.stubGlobal("window", { addEventListener() {} });
    vi.stubGlobal("Audio", class {});
    const real = globalThis.fetch;
    globalThis.fetch = (async () => new Response(new Uint8Array([1, 2, 3]), { headers: { "content-type": "audio/mpeg" } })) as typeof fetch;
    try {
      const { prefetchTts, prefetchedSrc } = await import("@/lib/speech/ttsAudio");
      prefetchTts("/tts/audio/word-1.mp3", { keep: true });
      prefetchTts("/tts/audio/word-2.mp3");
      await new Promise((r) => setTimeout(r, 20));
      // ふつうに とった あとで「おしだされない ほうへ」と たのまれた
      prefetchTts("/tts/audio/word-2.mp3", { keep: true });
      for (let i = 0; i < 30; i++) prefetchTts(`/tts/audio/seg-${i}.mp3`);
      await new Promise((r) => setTimeout(r, 50));
      expect(prefetchedSrc("/tts/audio/word-1.mp3")).toMatch(/^blob:/);
      expect(prefetchedSrc("/tts/audio/word-2.mp3")).toMatch(/^blob:/);
      expect(prefetchedSrc("/tts/audio/seg-29.mp3")).toMatch(/^blob:/);
      // ふつうの ものは いままでどおり さいきんの 16 こ
      expect(prefetchedSrc("/tts/audio/seg-0.mp3")).toBe("/tts/audio/seg-0.mp3");
    } finally {
      globalThis.fetch = real;
      vi.unstubAllGlobals();
    }
  });

  it("LessonPlayer は つぎの ステップの ことばを keep で さきに とる・確認の DB は Docker の イメージが こわれて いても embedded に うつる", () => {
    const p = src("src/components/lesson/LessonPlayer.tsx");
    expect(p).toMatch(/stepFirstWords\(steps\[step \+ 1\]/);
    expect(p).toMatch(/prefetchSpeech\(aheadWords\.split\("\\n"\), \{ keep: true \}\)/);
    expect(src("scripts/lib/checkDb.ts")).toMatch(/return await startDocker\(\);[\s\S]*?startEmbedded\(\)/);
  });
});
