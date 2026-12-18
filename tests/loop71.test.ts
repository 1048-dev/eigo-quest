/**
 * 改善ループ 71: L647「だから にげたんだ」の クイズで、「かれは こわかった。だから にげたんだ。」の 問題に
 * He ran away because he was scared. が まちがいとして 出ていた。先生は おなじ レッスンで
 * 「Same story, two ways!」と 2つを おなじ いみと おしえて いる（どちらを えらんでも まちがいと いえない）。
 */
import { describe, expect, it } from "vitest";
import { ASSESSMENTS, getLesson } from "@/lib/curriculum";
import { buildLessonFlow, buildTestQuestions } from "@/lib/curriculum/questions";
import { meaningClash } from "@/lib/curriculum/choiceMeaning";
import { tidyNestedParens } from "@/lib/curriculum/tidyJa";

/**
 * 改善ループ 71: 問題の 見出し・解説で かっこが おわりで かさなる「magnetism（じき（じしゃくの ちから））」（113 か所）
 */
describe("かっこの かさなり（おわり）", () => {
  it("「（A（B））」→「（A・B）」", () => {
    expect(tidyNestedParens("magnetism（じき（じしゃくの ちから））　かぞく: mag-NET-ic")).toBe("magnetism（じき・じしゃくの ちから）　かぞく: mag-NET-ic");
    expect(tidyNestedParens("thought（かんがえた（think の すぎた かたち））")).toBe("thought（かんがえた・think の すぎた かたち）");
    expect(tidyNestedParens("🔊（ずつう（あたまが いたい））")).toBe("🔊（ずつう・あたまが いたい）");
    expect(tidyNestedParens("salmon（さけ（さかな））は「サモン」と よむ。")).toBe("salmon（さけ・さかな）は「サモン」と よむ。");
  });
  it("はじめの かさなりは いままでどおり・パーツの いみ（＋）と まんなかの かっこは そのまま", () => {
    expect(tidyNestedParens("expense（ひよう）→ ？（（ねだんが）たかい）")).toBe("expense（ひよう）→ ？（ねだんが たかい）");
    expect(tidyNestedParens("autograph（auto ＋ graph（かく））は")).toBe("autograph（auto ＋ graph（かく））は");
    expect(tidyNestedParens("（おねえさんでは なく、おにいさん（おとうと）が つくった）")).toBe("（おねえさんでは なく、おにいさん（おとうと）が つくった）");
    expect(tidyNestedParens("cat（ねこ）")).toBe("cat（ねこ）");
  });
  it("L674 magnetism の 問題の 見出しと 解説", () => {
    const qs = buildLessonFlow(getLesson(674)!).flatMap((s) => (s.kind === "quiz" ? s.questions : []));
    const m = qs.find((q) => q.audioText === "magnetism");
    expect(m).toBeDefined();
    expect(tidyNestedParens(m!.display ?? "")).toContain("magnetism（じき・じしゃくの ちから）");
    expect(tidyNestedParens(m!.explanationJa ?? "")).not.toContain("））");
  });
});

describe("starry の いみ（L678）", () => {
  it("「ほしが いっぱいの」", () => {
    const qs = buildLessonFlow(getLesson(678)!).flatMap((s) => (s.kind === "quiz" ? s.questions : []));
    const s = qs.find((q) => q.audioText === "starry");
    expect(s?.display).toContain("ほしが いっぱいの");
    expect(JSON.stringify(getLesson(678))).not.toContain("ほしの いっぱいの");
  });
});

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
