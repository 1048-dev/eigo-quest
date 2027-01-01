/**
 * 改善ループ 281（声 0）: 9 かいめの ランダム QA（24 レッスン）→ 字幕だけ
 *  - L38 s15／s18・L45 s5・L372 s1・L444 s8: 声で よむ 文の やく
 *  - L719／L879／L972／L1044／L1060／L770: きょうの 文を レッスンの ほかと おなじ ことばに
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS } from "../scripts/loop281-content.mjs";

type Seg = { say: string; subtitleJa?: string };
const lesson = (n: number) => getLesson(n) as unknown as { teacher: { segments: Seg[] } };
const sub = (n: number, si: number) => lesson(n).teacher.segments[si].subtitleJa ?? "";

describe("ループ 281", () => {
  it("声で よむ 文に 字幕が ある", () => {
    expect(sub(38, 15)).toContain("「なにに する？」");
    expect(sub(38, 18)).toContain("「いちごを ください。」「ふたつ ください。」");
    expect(sub(45, 5)).toContain("「およげる？ ― うん、およげるよ。」");
    expect(sub(372, 1)).toContain("「ほんとう？ わたしも！」");
    expect(sub(444, 8)).toContain("「ねむく なってきた。おやすみなさい！」");
  });

  it("きょうの 文は レッスンの ほかと おなじ ことば", () => {
    expect(sub(719, 19)).toContain("「おうちまで どのくらい かかる？");
    expect(sub(719, 20)).not.toContain("いえに かえるのに");
    expect(sub(719, 6)).not.toContain("きょうの 文「きっぷうりばを おぼえてる？」");
    expect(sub(879, 7)).toContain("「せいかい！」");
    expect(sub(879, 20)).not.toContain("あたり！");
    expect(sub(972, 21)).toContain("ベッドの となりだよ。");
    expect(sub(1044, 1)).toContain("かいだんの みぎがわに");
    expect(sub(1044, 20)).not.toContain("かいだんの 右に");
    expect(sub(1060, 17)).toContain("インタビュー するよ。");
    expect(sub(1060, 20)).toContain("だいたい 3しゅうかん かかるよ。");
    expect(sub(770, 17)).toContain("「ぼくだよ、きみの ともだちだよ！」");
  });

  it("スクリプトは 字幕だけ（声 0）", () => {
    for (const [, path] of OPS as [number, string, unknown, unknown][]) expect(path).toMatch(/\.subtitleJa$/);
  });
});
