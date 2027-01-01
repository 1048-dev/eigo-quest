/**
 * 改善ループ 296（声 0）: 24 かいめの ランダム QA（24 レッスン）→ 字幕だけ
 *  - L842 s16: 2にんの こえの あいだに ― を いれる
 *  - L170／L328／L336／L368／L392／L556／L592／L673／L690／L736／L842／L1006／L1031／L1058／L1100: ことばを レッスンの ほかと おなじに
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS } from "../scripts/loop296-content.mjs";

type Seg = { say: string; subtitleJa?: string };
type L = { teacher: { segments: Seg[] } };
const lesson = (n: number) => getLesson(n) as unknown as L;
const sub = (n: number, si: number) => lesson(n).teacher.segments[si].subtitleJa ?? "";

describe("ループ 296", () => {
  it("2にんの こえの あいだに ―", () => {
    expect(sub(842, 16)).toContain("「どうして そう おもうの？ ― ひとなつっこいから。」");
  });

  it("ことばは レッスンの ほかと おなじ", () => {
    expect(sub(170, 20)).toContain("「がっこうへ いく。」");
    expect(sub(328, 8)).toContain("「もう すこし ゆっくり はなしてくれますか？」");
    expect(sub(336, 6)).toContain("ぶかつ たいけん ウィーク");
    expect(sub(368, 20)).toContain("「かれは クモが すきじゃない。」");
    expect(sub(392, 20)).toContain("「ごめんなさい、ありません。」");
    expect(sub(556, 20)).toContain("さぎょう しない ほうが いいよ");
    for (const si of [8, 20]) expect(sub(592, si), `s${si}`).toContain("ランタンを つくっているよ。");
    expect(sub(673, 20)).toContain("オレンジに なるよ。");
    expect(sub(690, 9)).toContain("「すごい ことが わかったよ！」");
    expect(sub(736, 17)).toContain("あしが 4本 あるけど");
    expect(sub(842, 20)).toContain("いい ペットに なると おもう？");
    expect(sub(1006, 19)).toContain("この ようしに かいて");
    expect(sub(1031, 20)).toContain("いちばん たいせつな けんり");
    expect(sub(1058, 18)).toContain("『しんかいの ひかり』");
    expect(sub(1058, 18)).not.toContain("ふかい うみの ひかり");
    for (const si of [1, 19]) expect(sub(1100, si), `s${si}`).toContain("ケーキを きろう！");
  });

  it("スクリプトは 字幕だけ（声 0）", () => {
    for (const [, path] of OPS as [number, string, unknown, unknown][]) expect(path).toMatch(/\.subtitleJa$/);
  });
});
