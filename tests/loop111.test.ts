/**
 * 改善ループ 111: 内容レビューの 1票（英語）から ロールプレイの 英語を アメリカの 子どもの いいかたに なおした（70 か所）。
 * もとに もどらない ように 代表を みる。
 */
import { describe, expect, it } from "vitest";
import { LESSONS } from "@/lib/curriculum";

// ロールプレイ（rolePlay・aiTask）だけ。conversation.lines は 先生の 声と つながる ので こんかいは かえて いない。
const rp = (n: number) => {
  const c = (LESSONS.find((l) => l.lessonNo === n) as { conversation?: { rolePlay?: unknown; aiTask?: unknown } }).conversation;
  return JSON.stringify([c?.rolePlay, c?.aiTask]);
};

describe("ループ 111: ロールプレイの 英語", () => {
  it("ふしぜんな 英語が のこって いない", () => {
    const gone: Array<[number, string]> = [
      [4, "Lunchtime is soon!"],
      [67, "My ball is lost!"],
      [517, "Pandas are the winner!"],
      [566, "There's a paper inside!"],
      [936, "famous mistake"],
      [959, "famous mistake"],
      [926, "kept her dream"],
      [996, "Poor you!"],
      [1006, "the Baggage Service staff"],
      [1014, "I'm the museum staff"],
      [1019, "I'm the airport staff"],
      [1091, "I have pages, but I am not a tree"],
      [1141, "for a short time"],
    ];
    for (const [n, s] of gone) expect(rp(n), `L${n}`).not.toContain(s);
  });

  it("さいしょの ターンで なにを きくか いう（Now you ask me! だけ では ない）", () => {
    expect(rp(130)).toContain("Ask me about the weather!");
    expect(rp(131)).toContain("Ask me what day it is!");
    expect(rp(131)).toContain("なんようびか きいてみて！");
  });

  it("英語と 日本語が あう", () => {
    expect(rp(106)).toContain("あっ！ こんにちは、ことりさん！"); // ループ 173: squirrel → ループ 174: き に すむ のは bird
    expect(rp(346)).toContain("わたしも！ いっしょに やろうね！");
    expect(rp(780)).toContain("こちらこそ ありがとう！");
    expect(rp(1091)).toContain("おはなしで いっぱい");
  });
});
