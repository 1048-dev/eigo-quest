import { describe, expect, it } from "vitest";
import { getLesson, itemsOfLesson } from "@/lib/curriculum";
import { letterTip, makeQuestion, seededRng } from "@/lib/curriculum/questions";

const phonicsItems = (n: number) => itemsOfLesson(getLesson(n)!).filter((i) => i.kind === "PHONICS");

describe("FINAL 3: フォニックスの「さいしょ／さいごの おと」", () => {
  it("x の 回（L26）は おわりの x を きく", () => {
    for (const it of phonicsItems(26)) {
      const q = makeQuestion(it, "phonics_sound", itemsOfLesson(getLesson(26)!), seededRng(3), 0);
      expect(q.promptJa).toBe("さいごの おとは どれ？");
      expect(q.answer).toBe("x");
      expect(q.choices?.map((c) => c.id)).toContain("x");
      expect(q.explanationJa).toContain("おわるよ");
    }
  });

  it("ふつうの 回は いままでどおり さいしょの おと", () => {
    const it0 = phonicsItems(2)[0];
    const q = makeQuestion(it0, "phonics_sound", itemsOfLesson(getLesson(2)!), seededRng(3), 0);
    expect(q.promptJa).toBe("さいしょの おとは どれ？");
    expect(q.answer).toBe(it0.text[0]);
  });

  it("まとめの 回の 解説は その 文字を ならった 回の コツ", () => {
    const bed = phonicsItems(20).find((i) => i.text === "bed")!;
    expect(letterTip(bed, "b")).toMatch(/^b は /);
    // その回の コツが その 文字の ことなら そのまま
    const sun = phonicsItems(1).find((i) => i.text === "sun")!;
    expect(letterTip(sun, "s")).toBe(sun.ja);
  });

  it("k は「c と k は …」の コツを つかう（L141 kitten）", () => {
    const kitten = phonicsItems(141).find((i) => i.text === "kitten")!;
    expect(letterTip(kitten, "k")).toMatch(/^c と k は /);
  });
});
