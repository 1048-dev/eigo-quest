/**
 * 改善ループ 69: L553「いそがなくて いいよ」の クイズで、「いそがなくて いいよ。」の 問題に Take your time. が、
 * 「ゆっくりで いいよ。」の 問題に You don't have to hurry. が まちがいとして 出ていた（どちらも 正解に みえる）。
 * レッスンの ロールプレイでは 2つ とも おなじ ばめんの 正解。
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
import { buildLessonFlow } from "@/lib/curriculum/questions";
import { meaningClash } from "@/lib/curriculum/choiceMeaning";

const A = /take your time/i;
const B = /have to hurry/i;

describe("Take your time と You don't have to hurry", () => {
  it("きまり: おなじ いみの 組として あつかう（英語・日本語）", () => {
    expect(meaningClash("Take your time.", "You don't have to hurry.")).not.toBeNull();
    expect(meaningClash("ゆっくりで いいよ。", "いそがなくて いいよ。")).not.toBeNull();
    expect(meaningClash("Take your time.", "You don't have to be perfect.")).toBeNull();
  });

  it("L553 の クイズで 2つが おなじ 問題に ならばない・選択肢は 4つ", () => {
    const qs = buildLessonFlow(getLesson(553)!).flatMap((s) => (s.kind === "quiz" ? s.questions : []));
    const target = qs.filter((q) => /いそがなくて|ゆっくりで/.test(q.promptJa ?? ""));
    expect(target.length).toBeGreaterThan(0);
    for (const q of qs) {
      const labels = (q.choices ?? []).map((c) => c.label);
      expect(new Set(labels).size).toBe(labels.length);
      const all = labels.join(" | ");
      expect(A.test(all) && B.test(all)).toBe(false);
    }
    for (const q of target) expect(q.choices ?? []).toHaveLength(4);
  });
});

describe("Get well soon と I hope you feel better soon（L785）", () => {
  it("きまり: おなじ いみの 組", () => {
    expect(meaningClash("Get well soon!", "I hope you feel better soon.")).not.toBeNull();
    expect(meaningClash("はやく げんきに なってね！", "はやく よく なると いいね。")).not.toBeNull();
  });

  it("L785 の クイズで 2つが おなじ 問題に ならばない・選択肢は 4つ", () => {
    const qs = buildLessonFlow(getLesson(785)!).flatMap((s) => (s.kind === "quiz" ? s.questions : []));
    for (const q of qs) {
      const all = (q.choices ?? []).map((c) => c.label).join(" | ");
      expect(/get well soon/i.test(all) && /feel better soon/i.test(all)).toBe(false);
      if (q.type === "expression_choose") expect(q.choices ?? []).toHaveLength(4);
    }
  });
});
