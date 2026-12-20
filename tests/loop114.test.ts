/**
 * 改善ループ 114: おなじ つづりで よみが ちがう ことば（heteronym）が おなじ mp3 に なって いないか。
 *  - L690 present（はっぴょうする）・L665 record（きろくする）・本の record（ろくおんする）が 名詞の present／record と
 *    おなじ 声（ttsHash）だった → "to present"／"to record"
 *  - 1語だけの bow（おじぎ）・tear（なみだ）は 声だけ bough／tier（おなじ 音）で よむ
 */
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { LESSONS } from "@/lib/curriculum";
import { cleanForSpeech } from "@/lib/speech/voice";
import { itemTtsText, ttsHash } from "@/lib/speech/ttsKey";

const lesson = (n: number) => LESSONS.find((l) => l.lessonNo === n)!;
const vocab = (n: number, ja: string) => lesson(n).vocab.find((v) => v.ja === ja)!;

describe("ループ 114: 動詞の present／record は 名詞と べつの 声", () => {
  it("L690・L665", () => {
    expect(vocab(690, "はっぴょうする").en).toBe("to present");
    expect(vocab(665, "きろくする").en).toBe("to record");
    expect(ttsHash(itemTtsText(vocab(690, "はっぴょうする").en))).not.toBe(ttsHash(itemTtsText(vocab(28, "プレゼント").en)));
    expect(ttsHash(itemTtsText(vocab(665, "きろくする").en))).not.toBe(ttsHash(itemTtsText(vocab(515, "きろく").en)));
    // スライドの ことばも vocab と おなじ
    expect(JSON.stringify(lesson(690).teacher)).toContain('"to present"');
    expect(JSON.stringify(lesson(665).teacher)).toContain('"to record"');
  });

  it("本の ろくおんする", () => {
    const lib = readFileSync("content/library/stories-3.json", "utf8");
    expect(lib).toContain('{ "en": "to record", "ja": "ろくおんする" }');
  });

  it("名詞の vocab で 動詞の いみの もの は もう ない（present・record）", () => {
    for (const l of LESSONS) for (const v of l.vocab) {
      if (v.en === "present") expect(v.ja).toBe("プレゼント");
      if (v.en === "record") expect(v.ja).toBe("きろく");
    }
  });
});

describe("ループ 114: 1語だけの bow／tear", () => {
  it("声だけ おなじ 音の つづり", () => {
    expect(cleanForSpeech("bow")).toBe("bough");
    expect(cleanForSpeech("Bow.")).toBe("Bough.");
    expect(cleanForSpeech("tear")).toBe("tier");
    expect(itemTtsText("bow")).toBe("bough");
  });

  it("文の なかは そのまま", () => {
    expect(cleanForSpeech("Take a bow.")).toBe("Take a bow.");
    expect(cleanForSpeech("A tear fell.")).toBe("A tear fell.");
    expect(cleanForSpeech("rainbow")).toBe("rainbow");
  });

  it("教材の 1語だけの bow・tear は おじぎ・なみだ だけ", () => {
    for (const l of LESSONS) for (const v of [...l.vocab, ...l.tpr]) {
      const w = v.en.toLowerCase().replace(/[.!?]$/, "");
      if (w === "bow") expect(v.ja).toMatch(/おじぎ/);
      if (w === "tear") expect(v.ja).toMatch(/なみだ/);
    }
    for (const l of LESSONS) expect(l.phonics.words.map((w) => w.toLowerCase())).not.toContain("bow");
  });
});
