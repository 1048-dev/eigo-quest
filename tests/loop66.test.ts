/**
 * 改善ループ 66: L924「notebook（ノート）」を きいて 絵を えらぶ 問題に、🗒️（メモちょう・ノートにも みえる）が まちがいとして 出ていた。
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
import { buildLessonFlow } from "@/lib/curriculum/questions";
import { pictureClash } from "@/lib/curriculum/pictureClash";

function pictureQuestions(n: number, word: string) {
  const qs = buildLessonFlow(getLesson(n)!).flatMap((s) => (s.kind === "quiz" ? s.questions : []));
  return qs.filter((q) => q.type === "listen_choose" && q.audioText === word);
}

describe("notebook の 絵の 問題", () => {
  it("きまり: notebook に 🗒️ は 出さない", () => {
    expect(pictureClash("notebook", "🗒️")).toBe(true);
    expect(pictureClash("notebook", "✂️")).toBe(false);
  });

  it("L924 の notebook の 問題に 🗒️ が ない・選択肢は 4つ", () => {
    const qs = pictureQuestions(924, "notebook");
    expect(qs.length).toBeGreaterThan(0);
    for (const q of qs) {
      const labels = (q.choices ?? []).map((c) => c.label);
      expect(labels).toHaveLength(4);
      expect(labels.join("")).not.toMatch(/🗒/);
    }
  });
});
