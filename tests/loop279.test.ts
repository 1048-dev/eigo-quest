/**
 * 改善ループ 279（声 0）: 7 かいめの ランダム QA（24 レッスン）→ 字幕だけ
 *  - L125 s19・L205 s20・L695 s20・L794 s20・L1027 s20: きょうの 文を レッスンの ほかと おなじ ことばに
 *  - L478 s1／s8: I was happy ＝ しあわせ
 *  - L202 s8: 先生が いう れいぶんの 字幕を たす
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS } from "../scripts/loop279-content.mjs";

type Seg = { say: string; subtitleJa?: string };
const lesson = (n: number) => getLesson(n) as unknown as { teacher: { segments: Seg[] } };
const sub = (n: number, si: number) => lesson(n).teacher.segments[si].subtitleJa ?? "";

describe("ループ 279", () => {
  it("きょうの 文は レッスンの ほかと おなじ ことば", () => {
    expect(sub(125, 19)).toContain("「おはよう。リコです。」「あさごはん なに？ ― ごはんが すき。」");
    expect(sub(205, 20)).toContain("「おしごとは なんですか？」");
    expect(sub(695, 20)).toContain("どう しましたか？」");
    expect(sub(695, 20)).not.toContain("ご用は");
    expect(sub(794, 20)).toContain("「いずみの やどに 5かかん とまって いるよ。」「ハルくんは すいようびから ずっと げんきだよ。」");
    expect(sub(1027, 20)).toContain("「じゅんばんに したら どう？ ― それは いい アイデアだね。」");
  });

  it("I was happy は しあわせ", () => {
    expect(sub(478, 1)).toContain("しあわせ だった");
    expect(sub(478, 8)).toContain("しあわせ でした");
  });

  it("L202 s8 の れいぶんに 字幕が ある", () => {
    const s = lesson(202).teacher.segments[8];
    expect(s.say).toContain("He is a farmer. He can grow rice.");
    expect(s.subtitleJa).toContain("「かれは のうかです。おこめを そだてられる。」");
  });

  it("スクリプトは 字幕だけ（声 0）", () => {
    for (const [, path] of OPS as [number, string, unknown, unknown][]) expect(path).toMatch(/\.subtitleJa$/);
  });
});
