/**
 * 改善ループ 13: 音声が ある 文の ちいさい 目じるし（/tts/index.txt）。manifest.json（725 KB）の かわりに ブラウザが よむ。
 */
import { describe, expect, it } from "vitest";
import { TTS_INDEX_ID_LEN, buildTtsIndex, packTtsIndex, parseTtsIndex, ttsIndexId, unpackTtsIndex } from "@/lib/speech/ttsConfig";
import { ttsHash } from "@/lib/speech/ttsKey";

describe("ttsIndex", () => {
  const texts = Array.from({ length: 3000 }, (_, i) => `Sentence number ${i}. Hello!`);
  const hashes = texts.map(ttsHash);

  it("目じるしは 6 文字・ハッシュの 2 つの 半分の さいご 3 文字ずつ", () => {
    const h = hashes[0];
    expect(ttsIndexId(h)).toHaveLength(TTS_INDEX_ID_LEN);
    expect(ttsIndexId(h)).toBe(h.slice(8, 11) + h.slice(19, 22));
  });

  it("つくって よむと ぜんぶ ある・ない 文は ほぼ ない", () => {
    const text = buildTtsIndex(hashes);
    expect(text.length % TTS_INDEX_ID_LEN).toBe(0);
    const ids = parseTtsIndex(text);
    for (const h of hashes) expect(ids.has(ttsIndexId(h))).toBe(true);
    const others = Array.from({ length: 3000 }, (_, i) => ttsHash(`Other words ${i}.`));
    expect(others.filter((h) => ids.has(ttsIndexId(h))).length).toBeLessThanOrEqual(1);
  });

  it("index.bin: index.txt と おなじ 中身・半分より 小さい・こわれた ものは null（index.txt に もどる）", () => {
    for (const n of [1, 2, 3000]) {
      const list = hashes.slice(0, n);
      expect([...unpackTtsIndex(packTtsIndex(list))!].sort()).toEqual([...parseTtsIndex(buildTtsIndex(list))].sort());
    }
    const bin = packTtsIndex(hashes);
    expect(bin.length).toBeLessThan(buildTtsIndex(hashes).length / 2);
    expect(unpackTtsIndex(bin.slice(0, -50))).toBeNull();
    expect(unpackTtsIndex(new TextEncoder().encode("<html>not found</html>"))).toBeNull();
    expect(unpackTtsIndex(new Uint8Array())).toBeNull();
    expect(unpackTtsIndex(packTtsIndex([]))!.size).toBe(0);
  });

  it("おかしな ハッシュは 入れない・こわれた 文字は からっぽ（ブラウザの 声に もどる）", () => {
    expect(buildTtsIndex(["bad", "", hashes[1]])).toBe(ttsIndexId(hashes[1]));
    expect(parseTtsIndex("abc").size).toBe(0);
    expect(parseTtsIndex("<html>not found</html>").size).toBe(0);
    expect(parseTtsIndex("").size).toBe(0);
  });

  it("manifest.json の 4 わりくらいの 大きさ", () => {
    const manifest = JSON.stringify({ hashes });
    expect(buildTtsIndex(hashes).length).toBeLessThan(manifest.length * 0.3);
  });
});
