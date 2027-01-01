/**
 * 改善ループ 287（声 0）: 15 かいめの ランダム QA（24 レッスン）→ 字幕だけ
 *  - L129 s18／L385／L417／L423／L477 s1／L493／L567 s1: 声で よむ 文の やく
 *  - L176／L185／L567／L843／L886／L983: れいの ことばを レッスンの ほかと おなじに
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS } from "../scripts/loop287-content.mjs";

type Seg = { say: string; subtitleJa?: string };
const lesson = (n: number) => getLesson(n) as unknown as { teacher: { segments: Seg[] } };
const sub = (n: number, si: number) => lesson(n).teacher.segments[si].subtitleJa ?? "";

describe("ループ 287", () => {
  it("声で よむ 文に 字幕が ある", () => {
    expect(sub(129, 18)).toContain("「さむいね。ゆきだるまを つくろう。」");
    for (const si of [1, 19]) expect(sub(385, si), `s${si}`).toContain("「ほんとう？ わたしも！」");
    for (const si of [1, 8, 16, 19]) expect(sub(385, si), `s${si}`).toContain("「かっこいい！ どんなの？」");
    expect(sub(417, 1)).toContain("（カレーが だいすき。");
    expect(sub(417, 8)).toContain("「ほんとう？ どんな カレー？」");
    for (const si of [8, 20]) expect(sub(423, si), `s${si}`).toContain("「みて！ かのじょ、はやく はしってる。」");
    expect(sub(477, 1)).toContain("（きのう、キコは こうえんに いきました。");
    expect(sub(477, 1).split("たとえば").length).toBe(2);
    expect(sub(493, 1)).toContain("（おふろに はいれない）！ たとえば");
    expect(sub(493, 10)).toContain("（わたしは くらせないな）");
    expect(sub(567, 1)).toContain("（こわれてる。どう したら いい？）");
  });

  it("ことばは レッスンの ほかと おなじ", () => {
    expect(sub(176, 8)).toContain("おきにいりの ばしょ");
    expect(sub(185, 8)).toContain("ケイ・アイ・ケイ・オウ");
    expect(sub(567, 20)).toContain("みつけなければ ならない");
    expect(sub(843, 20)).toContain("ぼくの いぬは まいにち ぼくを");
    expect(sub(886, 21)).toContain("しんぱいな ところは");
    for (const si of [8, 20]) expect(sub(983, si), `s${si}`).toContain("「えいごを はなせますか？ ― はい、すこし。」");
  });

  it("スクリプトは 字幕だけ（声 0）", () => {
    for (const [, path] of OPS as [number, string, unknown, unknown][]) expect(path).toMatch(/\.subtitleJa$/);
  });
});
