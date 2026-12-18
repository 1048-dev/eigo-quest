/**
 * 改善ループ 80: L1115「気持ちの 天気予報」の クイズで、weather report（天気予報）の いみの 問題に
 * forecast の「よほう」が まちがいとして 出ていた（天気の はなしの なかでは どちらも 正解に みえる）。
 * あわせて ワールド37 の たとえ・物語の ことばの やくの かっこを ほどいた（表示も 声も かわらない ところ）。
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
import { buildLessonFlow } from "@/lib/curriculum/questions";
import { meaningClash } from "@/lib/curriculum/choiceMeaning";
import { simileOf, storyVerbOf } from "@/lib/curriculum/w37Phonics";

describe("天気予報 と よほう（L1115）", () => {
  it("きまり: おなじ なかまの ことば", () => {
    expect(meaningClash("天気予報", "よほう")).not.toBeNull();
    expect(meaningClash("天気予報", "くもりの")).toBeNull();
    expect(meaningClash("よほう", "しま（もよう）")).toBeNull();
  });

  it("L1115 の クイズで 2つが おなじ 問題に ならばない・選択肢は 4つ", () => {
    const qs = buildLessonFlow(getLesson(1115)!).flatMap((s) => (s.kind === "quiz" ? s.questions : []));
    const target = qs.filter((q) => (q.choices ?? []).some((c) => c.label === "天気予報"));
    expect(target.length).toBeGreaterThan(0);
    for (const q of qs) {
      const labels = (q.choices ?? []).map((c) => c.label);
      expect(labels.includes("天気予報") && labels.includes("よほう")).toBe(false);
    }
    for (const q of target) expect(q.choices ?? []).toHaveLength(4);
  });
});

describe("ワールド37 の やくに かっこの 入れこが ない", () => {
  it("like a shooting star・sleep like a log・shiver", () => {
    expect(simileOf("like a shooting star")!.ja).toBe("ながれ星の ように はやく ひかって");
    expect(simileOf("sleep like a log")!.ja).toBe("丸太の ように ぐっすり ねむる");
    expect(storyVerbOf("shiver")!.ja).toBe("さむくて ぶるぶる ふるえる");
  });
});
