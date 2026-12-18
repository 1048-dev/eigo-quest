/**
 * 改善ループ 72: L769「ト書きを よもう」の ことばの いみの 問題で、enter＝「（ぶたいに）でる・はいる」と
 * exit＝「（ぶたいから）さがる・でる」が どちらも「でる」を もち、正解と まちがいが かさなって いた
 * （内容レビュー findings-26 の L769 vocab[1]・vocab[2]）。先生の 説明（でて くる／さがる）に そろえる。
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
import { buildLessonFlow } from "@/lib/curriculum/questions";

const parts = (s: string) =>
  s.replace(/（[^（）]*）/g, "").split(/[・、]/).map((p) => p.trim()).filter((p) => p.length >= 2);

describe("L769 enter／exit の いみ", () => {
  it("やくが 先生の 説明と おなじ・おなじ ことばを もたない", () => {
    const l = getLesson(769)!;
    const v = (en: string) => l.vocab.find((x) => x.en === en)?.ja ?? "";
    expect(v("enter")).toBe("（ぶたいに）でて くる");
    expect(v("exit")).toBe("（ぶたいから）さがる");
  });

  it("L760〜780 の ことばの いみの 問題で 正解と まちがいの やくが かさならない", () => {
    for (let n = 760; n <= 780; n++) {
      const qs = buildLessonFlow(getLesson(n)!).flatMap((s) => (s.kind === "quiz" ? s.questions : []));
      for (const q of qs) {
        if (q.type !== "meaning_choose" || !q.choices) continue;
        const ok = parts(q.choices.find((c) => c.id === q.answer)!.label);
        for (const c of q.choices) if (c.id !== q.answer) expect(parts(c.label).filter((p) => ok.includes(p))).toEqual([]);
      }
    }
  });
});
