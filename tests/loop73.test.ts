import { describe, expect, it } from "vitest";
import { forSinceOf, forSinceWhy } from "@/lib/curriculum/w27Phonics";
import { loanOf, loanWhy } from "@/lib/curriculum/w28Phonics";

// 改善ループ 73: for／since の 解説（L791〜809）。内容レビュー findings-27 の L807・L809 の しらせ
describe("for／since の 解説", () => {
  it("つよく いう れいは その 問題の ことば（いつも for TEN YEARS では ない）", () => {
    const two = forSinceWhy(forSinceOf("for two hours")!);
    expect(two).toContain("（for TWO HOURS）");
    expect(two).not.toContain("TEN YEARS");
    expect(forSinceWhy(forSinceOf("for a week")!)).toContain("（for a WEEK）");
    expect(forSinceWhy(forSinceOf("for ten years")!)).toContain("（for TEN YEARS）");
  });

  it("We've／has の 文にも あう ことば（I've だけに しない）", () => {
    const w = forSinceWhy(forSinceOf("for a week")!); // Birimo has stayed at the inn ＿＿ a week.
    expect(w).not.toContain("I've ～ の 文");
    expect(w).toContain("I've・has");
    expect(forSinceWhy(forSinceOf("since yesterday")!)).toContain("from は「ずっと 〜して いる」の 文");
  });
});

// 改善ループ 73: L816 tofu の つづりの 問題。まちがいの toufu（のばす おと）が 解説に なかった
describe("tofu の 解説", () => {
  it("toufu が まちがいの わけ（のばす おと）も いう", () => {
    const q = loanOf("tofu")!;
    expect(q.wrong).toContain("toufu");
    expect(loanWhy(q)).toContain("u を かかずに to");
    expect(loanWhy(loanOf("futon")!)).not.toContain("のばす おと");
  });
});
