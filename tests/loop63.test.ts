/**
 * 改善ループ 63: 「gym」（たいいくかん）を きいて 絵を えらぶ 問題に 💪 が まちがいとして 出ていた（L336）。
 * 💪 は「ジム」に みえるので、gym・exercise の ときは 出さない。
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
import { buildLessonFlow } from "@/lib/curriculum/questions";
import { pictureClash } from "@/lib/curriculum/pictureClash";

describe("gym の 絵の 問題", () => {
  it("gym・exercise に 💪 🏋 は 出さない（apple などには かんけい ない）", () => {
    expect(pictureClash("gym", "💪")).toBe(true);
    expect(pictureClash("exercise", "🏋️")).toBe(true);
    expect(pictureClash("apple", "💪")).toBe(false);
  });

  it("L336 の gym の 問題に 💪 が ない", () => {
    const qs = buildLessonFlow(getLesson(336)!).flatMap((s) => (s.kind === "quiz" ? s.questions : []));
    const gym = qs.filter((q) => q.type === "listen_choose" && q.audioText === "gym");
    expect(gym.length).toBeGreaterThan(0);
    for (const q of gym) expect((q.choices ?? []).map((c) => c.label).join("")).not.toMatch(/💪|🏋/);
  });
});
