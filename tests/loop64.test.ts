/**
 * 改善ループ 64: 絵を えらぶ 問題で、正解の ことばにも みえる 絵が まちがいとして 出ていた。
 * - L404・L287・L822・L582「delicious」に 🥐（クロワッサン）・🥔・🫓・🍵（たべもの・のみもの → 「おいしい」にも みえる）
 * - L374「homework」に 📔（ノート → 「しゅくだい」にも みえる）
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
import { buildLessonFlow } from "@/lib/curriculum/questions";
import { pictureClash } from "@/lib/curriculum/pictureClash";

function pictureQuestions(n: number, word: string) {
  const qs = buildLessonFlow(getLesson(n)!).flatMap((s) => (s.kind === "quiz" ? s.questions : []));
  return qs.filter((q) => q.type === "listen_choose" && q.audioText === word);
}

describe("delicious・homework の 絵の 問題", () => {
  it("きまり: delicious に 🥐 🫓 🍵、homework に 📔 は 出さない（ほかの ことばには かんけい ない）", () => {
    expect(pictureClash("delicious", "🥐")).toBe(true);
    expect(pictureClash("yummy", "🫓")).toBe(true);
    expect(pictureClash("delicious", "🍵")).toBe(true);
    expect(pictureClash("homework", "📔")).toBe(true);
    expect(pictureClash("diary", "📝")).toBe(false);
    expect(pictureClash("smell", "🥐")).toBe(false);
  });

  it("L39 の yummy は あじの ことば（🧂 🌶️ 🍋）と くらべる まま", () => {
    expect(pictureClash("yummy", "🌶️")).toBe(false);
    expect(pictureClash("yummy", "🍋")).toBe(false);
  });

  it.each([
    [404, "delicious", /🥐/],
    [287, "delicious", /🥔/],
    [822, "delicious", /🫓/],
    [582, "delicious", /🍵/],
    [374, "homework", /📔/],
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
