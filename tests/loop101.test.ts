import { describe, expect, it } from "vitest";
import { LESSONS } from "@/lib/curriculum";
import { speechUnits } from "@/lib/teacher/timeline";

// 改善ループ 101: 先生の 声（ElevenLabs）は say を そのまま よむ。
//  - 「/s/, /s/」は スラッシュを とると「s, s」＝ もじの なまえ（エス）。「c, a, t. cat!」「s-a-t, sat!」も シー・エイ・ティー。
//    おとを つなげる ところ（ワールド1〜2・L1〜L60）は、その レッスンで ならう かなの おと（スー・クッ・ア…）で よむ。
//  - クイズの えらびの あとの「.?」「!?」「.？」、こたえの あとに すぐ ちがう えらびが つづく 文、英語の 中の「〜」（声は なにも いわない）。
const say = (n: number) => LESSONS.find((l) => l.lessonNo === n)!.teacher!.segments!.map((s) => s.say);
const enSpoken = (n: number) =>
  LESSONS.find((l) => l.lessonNo === n)!.teacher!.segments!.flatMap((s) => speechUnits(s.say, s.lang)).filter((u) => u.lang === "en").map((u) => u.speak);

describe("ワールド1〜2: 声が もじの なまえで おとを つなげない（ループ 101）", () => {
  const range = Array.from({ length: 60 }, (_, i) => i + 1);
  it.each(range)("L%i: /s/ の しるしが のこらない", (n) => {
    for (const s of say(n)) expect(s).not.toMatch(/\/[a-zæɪ]{1,2}\//);
  });
  it.each(range)("L%i: 英語の 声に「c, a, t」「s-a-t」の ような 1もじずつの つづりが ない（つぎの ことばの つづり）", (n) => {
    for (const t of enSpoken(n)) {
      const m = t.match(/(?<![A-Za-z'])((?:[a-z]{1,2}(?:, |-)){1,5}[a-z]{1,2}(?![a-z]))[.,!]? ?([A-Za-z]+)/);
      if (m) expect(m[1].split(/, |-/).join("")).not.toBe(m[2].toLowerCase());
    }
  });
  it("L1・L5・L15・L31・L51 は かなの おと", () => {
    expect(say(1)[7]).toContain("スー、スー、sun, sock.");
    expect(say(5)[7]).toContain("ス、ア、トゥ、sat!");
    expect(say(15)[7]).toContain("ク、ア、プ、cup.");
    expect(say(31)[6]).toContain("ク、ア、トゥ、cat!");
    expect(say(51)[7]).toContain("ア、ア。ス、ア、ン、sun!");
  });
});

describe("1年の クイズ・こたえの 声（ループ 101）", () => {
  it.each([7, 24, 25, 27, 29, 30, 31, 32, 35, 37, 38, 39, 40])("L%i: えらびの あとに「.?」「!?」が ない", (n) => {
    for (const s of say(n)) expect(s).not.toMatch(/それとも [^。]*[.!][?？]/);
  });
  it.each([3, 7, 20, 32, 35, 38, 40, 48, 50])("L%i: こたえの あとは だよ。で くぎる", (n) => {
    expect(say(n).some((s) => /こたえは [^。]+ だよ。/.test(s))).toBe(true);
  });
  it("英語の 中の 〜 と 大文字 NA が ない", () => {
    expect(say(18)[18]).toContain("Do you like bananas?");
    expect(say(29)[1]).toContain("A cookie, please.");
    expect(say(137)[8]).toContain("It's lunch time.");
    expect(say(18)[2]).not.toContain(" NA ");
  });
});
