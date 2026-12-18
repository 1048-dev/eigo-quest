/**
 * 改善ループ 67: L492・L495（うちゅう）の「ring（わ）」を きいて 絵を えらぶ 問題に、🪐（わの ある わくせい）が まちがいとして 出ていた。
 * おなじ レッスンの うごきの 問題では「🪐 わを かいて。」と 🪐 を わの 絵として つかって いる。
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
import { buildLessonFlow } from "@/lib/curriculum/questions";
import { pictureClash } from "@/lib/curriculum/pictureClash";

function pictureQuestions(n: number, word: string) {
  const qs = buildLessonFlow(getLesson(n)!).flatMap((s) => (s.kind === "quiz" ? s.questions : []));
  return qs.filter((q) => q.type === "listen_choose" && q.audioText === word);
}

describe("ring の 絵の 問題", () => {
  it("きまり: ring に 🪐 は 出さない（planet に 💍 は よい）", () => {
    expect(pictureClash("ring", "🪐")).toBe(true);
    expect(pictureClash("rings", "🪐")).toBe(true);
    expect(pictureClash("planet", "💍")).toBe(false);
  });

  it.each([492, 495])("L%i の ring の 問題に 🪐 が ない・選択肢は 4つ", (n) => {
    const qs = pictureQuestions(n, "ring");
    expect(qs.length).toBeGreaterThan(0);
    for (const q of qs) {
      const labels = (q.choices ?? []).map((c) => c.label);
      expect(labels).toHaveLength(4);
      expect(new Set(labels).size).toBe(4);
      expect(labels).toContain("💍");
      expect(labels.join("")).not.toMatch(/🪐/);
    }
  });
});
