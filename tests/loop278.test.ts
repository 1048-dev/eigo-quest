/**
 * 改善ループ 278（声 0）: 6 かいめの ランダム QA（24 レッスン）→ 字幕だけ
 *  - L219 s8・L204 s8・L90 s20・L750 s1／s20・L591 s20: 字幕の ことばを レッスンの ほかと おなじに
 *  - L1195 s9・L1193 s6: セレステ → セレスト（ワールド 40 の ほかと おなじ）
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS } from "../scripts/loop278-content.mjs";

type Seg = { say: string; subtitleJa?: string };
const lesson = (n: number) => getLesson(n) as unknown as { teacher: { segments: Seg[] } };
const sub = (n: number, si: number) => lesson(n).teacher.segments[si].subtitleJa ?? "";

describe("ループ 278", () => {
  it("字幕は レッスンの ほかと おなじ ことば", () => {
    expect(sub(219, 8)).toContain("さいごに「いじょうです、ありがとう。」");
    expect(sub(204, 8)).toContain("「ヒント ちょうだい。 ― どうぶつえんで はたらいているよ。」「しいくいんさんだ！」");
    expect(sub(90, 20)).toContain("「ハルです。あおと サッカーが すき。」「げんき？ ― すごく げんき！」「なんの たべものが すき？");
    expect(sub(750, 1)).toContain("きょうの 文「なぞときショーに");
    expect(sub(750, 20)).toContain("さいごに「みごとな たんていの しごと！」「なぞときショーに");
    expect(sub(591, 20)).toContain("かのじょは たいこを たたくよ。」「かれは くもが");
  });

  it("セレストの 名前は ワールド 40 で ひとつ", () => {
    for (let n = 1171; n <= 1200; n++) for (const s of lesson(n).teacher.segments) expect(s.subtitleJa ?? "").not.toContain("セレステ");
    expect(sub(1195, 9)).toContain("セレストが「かがやきつづけて！」");
    expect(sub(1193, 6)).toContain("「セレストが、");
  });

  it("スクリプトは 字幕だけ（声 0）", () => {
    for (const [, path] of OPS as [number, string, unknown, unknown][]) expect(path).toMatch(/\.subtitleJa$/);
  });
});
