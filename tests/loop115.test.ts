/**
 * 改善ループ 115: 文の なかでも よみが きまらない heteronym。
 *  - 「Nice bow!」「Bow! Like this!」「Hero pose! Wave! Bow!」は 声だけ bough（おじぎの 音）
 *  - ロールプレイの「Close! It's an owl!」など（ちかい の /kloʊs/）→「Almost!」
 *  - L841 phonics の suspect（動詞の いみ）が L742 suspect（ようぎしゃ）と おなじ mp3 → L841 も 名詞の いみに そろえる
 */
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { LESSONS } from "@/lib/curriculum";
import { cleanForSpeech } from "@/lib/speech/voice";

const lesson = (n: number) => LESSONS.find((l) => l.lessonNo === n)!;

describe("ループ 115: 文の なかの bow", () => {
  it("ほめる ことばの あと・1語の 文は bough", () => {
    expect(cleanForSpeech("Nice bow!")).toBe("Nice bough!");
    expect(cleanForSpeech("That's right! Nice bow!")).toBe("That's right! Nice bough!");
    expect(cleanForSpeech("Bow! Like this!")).toBe("Bough! Like this!");
    expect(cleanForSpeech("Hero pose! Wave! Bow!")).toBe("Hero pose! Wave! Bough!");
    expect(cleanForSpeech("Perfect! Bow, too!")).toBe("Perfect! Bough, too!");
  });

  it("うしろに ことばが ある bow・rainbow は そのまま", () => {
    for (const s of ["Bow to the audience.", "Take a bow.", "In Japan, people bow.", "Let's bow.", "Rainbow!", "A rainbow! Nice!"]) {
      expect(cleanForSpeech(s)).toBe(s);
    }
  });

  it("bow tie（ちょうネクタイ /boʊ/）は かえない", () => {
    expect(cleanForSpeech("The waiter is Birimo, in a little bow tie!")).toBe("The waiter is Birimo, in a little bow tie!");
    const all = readFileSync("content/curriculum/worlds/world-14.json", "utf8");
    expect(all).toContain("bow tie");
    // おじぎ いがいの bow が「Nice bow!」の かたちで でて こない
    expect(LESSONS.map((l) => JSON.stringify(l)).join("")).not.toMatch(/\b(?:Nice|Great|Good|Perfect|Beautiful|Lovely) bow tie[.!?,]/);
  });
});

describe("ループ 115: Close! → Almost!", () => {
  it("ロールプレイの おしい！", () => {
    const rp = (n: number) => JSON.stringify(lesson(n).conversation);
    expect(rp(114)).toContain("Almost! It's an owl!");
    expect(rp(413)).toContain("Almost! There are thirty!");
    expect(rp(680)).toContain("Almost! It's pudding!");
    for (const l of LESSONS) expect(JSON.stringify(l.conversation)).not.toMatch(/"Close! /);
  });
});

describe("ループ 115: suspect は 名詞（ようぎしゃ）に そろえる", () => {
  it("L841 の 先生・tipJa", () => {
    const l = lesson(841);
    expect(l.phonics.words).toContain("suspect");
    expect(JSON.stringify(l)).not.toContain("You think someone did something wrong");
    expect(JSON.stringify(l.teacher)).toContain("Suspect. A person who maybe did something wrong.");
    expect(l.phonics.tipJa).toContain("ようぎしゃ");
    expect(lesson(742).vocab.find((v) => v.en === "suspect")!.ja).toMatch(/ようぎしゃ/);
  });
});
