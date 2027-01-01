/**
 * 改善ループ 276（声 0）: 4 かいめの ランダム QA（24 レッスン）
 *  - L53 s17: 字幕を 声と おなじ「あんぜん ばっちり！」に
 *  - L249 s8: I usually … の れいを「たいてい」に（レッスンの ほかと おなじ）
 *  - L675 s20・L855 s20: きょうの 文の 字幕を レッスンの ほかと おなじ ことばに（はなすと・ぎだい）
 */
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS } from "../scripts/loop276-content.mjs";

const lesson = (n: number) => {
  const j = JSON.parse(readFileSync(`content/curriculum/worlds/world-${String(Math.ceil(n / 30)).padStart(2, "0")}.json`, "utf8"));
  return j.lessons.find((l: { lessonNo: number }) => l.lessonNo === n);
};

describe("ループ 276", () => {
  it("L53 s17 の 字幕は 声と おなじ ことば", () => {
    const s = lesson(53).teacher.segments[17];
    expect(s.subtitleJa).toContain("あんぜん ばっちり！");
    expect(s.subtitleJa).not.toContain("たいしょう");
  });

  it("L249 s8 の れいは「たいてい」", () => {
    const t = lesson(249).teacher.segments[8].subtitleJa;
    expect(t).toContain("たとえば「たいてい ピアノの れんしゅうを する。」");
    expect(t).not.toContain("いつも ピアノ");
  });

  it("L675・L855 の きょうの 文は レッスンの ほかと おなじ ことば", () => {
    expect(lesson(675).teacher.segments[20].subtitleJa).toContain("さいごに「ボールを はなすと、おちるよ。」");
    expect(lesson(855).teacher.segments[20].subtitleJa).toContain("きょうの 文「きょうの ぎだいは えんそく。");
  });

  it("スクリプトは 字幕だけ（声 0）", () => {
    for (const [, path] of OPS as [number, string, unknown, unknown][]) expect(path).toMatch(/\.subtitleJa$/);
  });
});
