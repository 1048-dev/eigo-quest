/**
 * run15 B: 子どもの 発話の やさしい 判定（src/lib/speech/speechMatch.ts）
 *  - 大文字・記号・数字・ちぢめた 形を そろえる / 同じ 音の ことば / l・r b・v th・s / ことばの わかれ
 *  - ちがう ことば・だまって いる ときは いえた ことに しない
 */
import { describe, expect, it } from "vitest";
import { matchOne, matchSpeech, numberWords, soundKey, speechWords, wordSimilarity } from "@/lib/speech/speechMatch";

const ok = (target: string, said: string) => matchOne(target, said).ok;

describe("ことばを そろえる", () => {
  it("大文字・記号・ちぢめた 形・数字・つなぎの こえ", () => {
    expect(speechWords("Hello! I'm Haru.")).toEqual(["hello", "i", "am", "haru"]);
    expect(speechWords("um, I’m 7")).toEqual(["i", "am", "seven"]);
    expect(speechWords("two")).toEqual(speechWords("to"));
    expect(numberWords(21)).toBe("twenty one");
    expect(numberWords(100)).toBe("one hundred");
  });
  it("音の かぎ: l/r・b/v・th/s を 同じに", () => {
    expect(soundKey("light")).toBe(soundKey("right"));
    expect(soundKey("very")).toBe(soundKey("berry"));
    expect(soundKey("think")).toBe(soundKey("sink"));
    expect(wordSimilarity("hello", "herro")).toBeGreaterThanOrEqual(0.7);
    expect(wordSimilarity("dog", "cat")).toBeLessThan(0.7);
  });
});

describe("いえた（やさしく みとめる）", () => {
  const cases: [string, string][] = [
    ["Hello.", "hello"],
    ["Hello.", "HELLO!"],
    ["Hello.", "hallo"],
    ["Hello.", "hell oh"],
    ["Hello.", "hello hello"],
    ["Goodbye.", "good bye"],
    ["Hi!", "high"],
    ["I'm fine, thank you.", "I am fine thank you"],
    ["I'm fine, thank you.", "fine thank you"],
    ["Nice to meet you.", "nice to meat you"],
    ["Stand up.", "stand up"],
    ["Sit down.", "sit down please"],
    ["red", "led"],
    ["I'm seven.", "I'm 7"],
    ["How are you?", "how r u"],
    ["See you!", "see ya"],
    ["Thank you.", "sank you"],
    ["What's your name?", "what is your name"],
    ["I like apples.", "I like apple"],
    ["Look!", "look"],
  ];
  for (const [target, said] of cases) it(`${target} ← “${said}”`, () => expect(ok(target, said)).toBe(true));
});

describe("いえて いない", () => {
  const cases: [string, string][] = [
    ["Hello.", ""],
    ["Hello.", "   "],
    ["Hello.", "goodbye"],
    ["Stand up.", "sit down"],
    ["apple", "dog"],
    ["I'm fine, thank you.", "I am"],
    ["Nice to meet you.", "banana"],
    ["How are you?", "what time is it"],
  ];
  for (const [target, said] of cases) it(`${target} ← “${said}”`, () => expect(ok(target, said)).toBe(false));
});

describe("候補の 中から えらぶ", () => {
  it("ほかの 候補・とちゅうの 結果の うち あう ものを つかう", () => {
    const m = matchSpeech("Hello.", ["yellow", "fellow", "hello"]);
    expect(m.ok).toBe(true);
    expect(m.heard).toBe("hello");
  });
  it("候補が ない・から → いえて いない", () => {
    expect(matchSpeech("Hello.", []).ok).toBe(false);
    expect(matchSpeech("Hello.", ["", " "]).ok).toBe(false);
  });
  it("ことばごとの 結果", () => {
    const m = matchOne("I like dogs.", "I like cats");
    expect(m.words.find((w) => w.word === "like")?.ok).toBe(true);
    expect(m.words.find((w) => w.word === "dogs")?.ok).toBe(false);
  });
});
