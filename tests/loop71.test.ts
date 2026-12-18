/**
 * 改善ループ 71: L647「だから にげたんだ」の クイズで、「かれは こわかった。だから にげたんだ。」の 問題に
 * He ran away because he was scared. が まちがいとして 出ていた。先生は おなじ レッスンで
 * 「Same story, two ways!」と 2つを おなじ いみと おしえて いる（どちらを えらんでも まちがいと いえない）。
 */
import { describe, expect, it } from "vitest";
import { ASSESSMENTS, getLesson } from "@/lib/curriculum";
import { buildLessonFlow, buildTestQuestions } from "@/lib/curriculum/questions";
import { meaningClash } from "@/lib/curriculum/choiceMeaning";

const SO = /scared, so he ran away/i;
const BECAUSE = /ran away because he was scared/i;

describe("He was scared, so he ran away と He ran away because he was scared", () => {
  it("きまり: おなじ いみの 組として あつかう（英語・日本語）", () => {
    expect(meaningClash("He was scared, so he ran away.", "He ran away because he was scared.")).not.toBeNull();
    expect(meaningClash("かれは こわかった。だから にげたんだ。", "かれは こわかったから にげたんだ。")).not.toBeNull();
    expect(meaningClash("He was scared, so he ran away.", "Lulu was cold, so Ember made a fire.")).toBeNull();
  });

  it("L647 の クイズで 2つが おなじ 問題に ならばない・文の 問題は 選択肢 4つ", () => {
    const qs = buildLessonFlow(getLesson(647)!).flatMap((s) => (s.kind === "quiz" ? s.questions : []));
    expect(qs.some((q) => /だから にげたんだ/.test(q.promptJa ?? ""))).toBe(true);
    for (const q of qs) {
      const all = (q.choices ?? []).map((c) => c.label).join(" | ");
      expect(SO.test(all) && BECAUSE.test(all)).toBe(false);
      if (q.type === "expression_choose") expect(q.choices ?? []).toHaveLength(4);
    }
  });

  it("check-647・mini-646-650 の テストでも ならばない", () => {
    const now = new Date("2026-12-18T00:00:00Z");
    const tests = ASSESSMENTS.filter((a) => a.id === "check-647" || a.id === "mini-646-650");
    expect(tests).toHaveLength(2);
    for (const a of tests) for (const seed of [1, 2, 3, 4, 5]) {
      for (const q of buildTestQuestions(a, { seed, now })) {
        const all = (q.choices ?? []).map((c) => c.label).join(" | ");
        expect(SO.test(all) && BECAUSE.test(all)).toBe(false);
      }
    }
  });
});
