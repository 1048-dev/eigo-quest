/**
 * 改善ループ 65: てんきの 絵の 問題で、正解の ことばにも みえる 絵が まちがいとして 出ていた。
 * - L552「hot」に 🍵（ゆげの 出る あつい おちゃ → 「あつい」にも みえる）
 * - L490「rain」に 🌨️（くもから ふる → 「あめ」にも みえる）
 * - L874「wind」に 🌫️（よこの せん → 「かぜ」にも みえる）
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
import { buildLessonFlow } from "@/lib/curriculum/questions";
import { pictureClash } from "@/lib/curriculum/pictureClash";

function pictureQuestions(n: number, word: string) {
  const qs = buildLessonFlow(getLesson(n)!).flatMap((s) => (s.kind === "quiz" ? s.questions : []));
  return qs.filter((q) => q.type === "listen_choose" && q.audioText === word);
}

describe("hot・rain・wind の 絵の 問題", () => {
  it("きまり: hot に 🍵、rain に 🌨️、wind に 🌫️ は 出さない（くらべる 組は そのまま）", () => {
    expect(pictureClash("hot", "🍵")).toBe(true);
    expect(pictureClash("rain", "🌨️")).toBe(true);
    expect(pictureClash("wind", "🌫️")).toBe(true);
    expect(pictureClash("hot", "🥶")).toBe(false);
    expect(pictureClash("rainy", "☁️")).toBe(false);
    expect(pictureClash("tea", "🥵")).toBe(false);
  });

  it.each([
    [552, "hot", /🍵/],
    [490, "rain", /🌨/],
    [874, "wind", /🌫/],
  ])("L%i の %s の 問題に にて みえる 絵が ない", (n, word, bad) => {
    const qs = pictureQuestions(n, word);
    expect(qs.length).toBeGreaterThan(0);
    for (const q of qs) {
      const labels = (q.choices ?? []).map((c) => c.label);
      expect(labels).toHaveLength(4);
      expect(labels.join("")).not.toMatch(bad);
    }
  });
});
