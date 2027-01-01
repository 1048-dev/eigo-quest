/**
 * 改善ループ 280（声 0）: 8 かいめの ランダム QA（24 レッスン）→ 字幕だけ
 *  - L12 s15: 先生の れい「This is my face.」と「はなや かおでも いいよ」
 *  - L337 s8: 「I can't. I can't.」の かさなり
 *  - L354／L944／L589／L473／L1007 s19-20・L1007 s1・L1157 s7: きょうの 文を レッスンの ほかと おなじ ことばに
 *  - L1157 s1・L406 s20・L680 s8: 声で よむ ボードの 文の やく
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS } from "../scripts/loop280-content.mjs";

type Seg = { say: string; subtitleJa?: string };
const lesson = (n: number) => getLesson(n) as unknown as { teacher: { segments: Seg[] } };
const sub = (n: number, si: number) => lesson(n).teacher.segments[si].subtitleJa ?? "";

describe("ループ 280", () => {
  it("きょうの 文は レッスンの ほかと おなじ ことば", () => {
    expect(sub(354, 20)).toContain("「どこへ いきたい？」「1ねんは どうだった？ ― さいこう！」");
    expect(sub(944, 20)).toContain("「みなみアメリカの くにだよ。」");
    expect(sub(589, 20)).toContain("「さいごに おどるのは どう？」");
    expect(sub(473, 20)).toContain("「いまは だいじょうぶ？」");
    expect(sub(1007, 1)).toContain("「しらべて いただけますか？」");
    expect(sub(1007, 19)).not.toContain("見て いただけますか");
    expect(sub(1157, 7)).toContain("エネルギーを せつやく できるよ。」");
  });

  it("声で よむ 文に 字幕が ある", () => {
    expect(lesson(12).teacher.segments[15].say).toContain("This is my face.");
    expect(sub(12, 15)).toContain("「これは わたしの かおです」");
    expect(sub(12, 15)).toContain("はなや かおでも いいよ");
    expect(sub(337, 8)).not.toContain("I can't. I can't.");
    expect(sub(1157, 1)).toContain("「くらいと あぶなくない？ ― 車の おおい 道の 電気は ついた ままだよ。」");
    expect(sub(406, 20)).toContain("「これ たべてみて！ とても おいしいよ。」");
    expect(sub(680, 8)).toContain("「それは なにで できて いるの？」");
  });

  it("スクリプトは 字幕だけ（声 0）", () => {
    for (const [, path] of OPS as [number, string, unknown, unknown][]) expect(path).toMatch(/\.subtitleJa$/);
  });
});
