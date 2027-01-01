/**
 * 改善ループ 272（声 0・サーバー がわ だけ → /lesson の はじめの JS は かわらない）
 *  - 生成クイズの 問い・解説で「」が かさなって いた（「Say mmm!」は「「んー！」って いって。」・ループ 271 で 47 問）
 *    → 「」の 中の「」は『』（nestQuotesJa）。こたえ・選択肢・声の 文は かえない
 */
import { describe, expect, it } from "vitest";
import { nestQuotesJa, nestQuotesQ } from "@/lib/curriculum/nestQuotes";
import { getLesson } from "@/lib/curriculum/index";
import { buildLessonFlow } from "@/lib/curriculum/questions";

describe("ループ 272", () => {
  it("「」の 中の「」は『』・3 だん めは また「」", () => {
    expect(nestQuotesJa("「Say mmm!」は「「んー！」って いって。」")).toBe("「Say mmm!」は「『んー！』って いって。」");
    expect(nestQuotesJa("「「ネコは よく ねる」は 事実だよ。」を えいごに すると？")).toBe("「『ネコは よく ねる』は 事実だよ。」を えいごに すると？");
    expect(nestQuotesJa("「a「b「c」」」")).toBe("「a『b「c」』」");
  });

  it("かさならない 文・かっこの かずが あわない 文は そのまま", () => {
    for (const s of ["「apple」は「りんご」。", "「あ「い」", "あ」「い「う」", "かっこ なし", "『もう』は「そのまま」"]) expect(nestQuotesJa(s)).toBe(s);
  });

  it("nestQuotesQ は 問い・解説・display だけ かえる", () => {
    const q = { promptJa: "「「a」」", explanationJa: "x", answer: "「「a」」", audioText: "「「a」」" };
    const r = nestQuotesQ(q);
    expect(r).toEqual({ ...q, promptJa: "「『a』」" });
    expect(nestQuotesQ({ promptJa: "a", explanationJa: "b" })).toEqual({ promptJa: "a", explanationJa: "b" });
  });

  it("L1〜L1200 の クイズ・スピード・passage に「」の かさなりが のこらない", () => {
    let bad = 0;
    for (let n = 1; n <= 1200; n += 7) {
      const l = getLesson(n);
      if (!l) continue;
      for (const st of buildLessonFlow(l, n, { kana: n <= 400 })) {
        const qs = st.kind === "quiz" || st.kind === "passage" ? st.questions : st.kind === "speed_listening" ? st.rounds.flatMap((r) => r.questions) : [];
        for (const q of qs) if (/「[^」]*「/.test(q.promptJa) || /「[^」]*「/.test(q.explanationJa)) bad++;
      }
    }
    expect(bad).toBe(0);
  });
});
