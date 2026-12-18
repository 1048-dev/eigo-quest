/**
 * 改善ループ 70: L633「だれが かいたの？」の クイズで、writer の いみを えらぶ 問題に
 * 「ちょしゃ・さくしゃ」（おなじ レッスンの author の いみ）が まちがいとして 出ていた（正解は「さっか」。どちらも 正解に みえる）。
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
import { buildLessonFlow } from "@/lib/curriculum/questions";
import { meaningClash } from "@/lib/curriculum/choiceMeaning";

describe("さっか と ちょしゃ・さくしゃ（writer／author）", () => {
  it("きまり: おなじ いみの 組として あつかう", () => {
    expect(meaningClash("さっか", "ちょしゃ・さくしゃ")).not.toBeNull();
    expect(meaningClash("さっか", "さくしゃ")).not.toBeNull();
    expect(meaningClash("さっか", "サインする")).toBeNull();
    expect(meaningClash("ちょしゃ・さくしゃ", "ポスター")).toBeNull();
  });

  it("L633 の クイズで 2つが おなじ 問題に ならばない・選択肢の かずは かわらない", () => {
    const qs = buildLessonFlow(getLesson(633)!).flatMap((s) => (s.kind === "quiz" ? s.questions : []));
    const target = qs.filter((q) => q.type === "meaning_choose");
    expect(target.length).toBeGreaterThan(0);
    for (const q of qs) {
      const labels = (q.choices ?? []).map((c) => c.label);
      expect(new Set(labels).size).toBe(labels.length);
      const all = labels.join(" | ");
      expect(/さっか/.test(all) && /さくしゃ|ちょしゃ/.test(all)).toBe(false);
    }
    for (const q of target) expect(q.choices ?? []).toHaveLength(4);
  });
});
