/**
 * 改善ループ 285（声 0）: 13 かいめの ランダム QA（24 レッスン）→ 字幕だけ
 *  - L165 s20／L175 s20／L462 s1／L506 s1／L508 s1・s8: 声で よむ 文の やく
 *  - L175／L421／L807／L851／L1001／L1028／L1090／L1115: きょうの 文・れいの ことばを レッスンの ほかと おなじに
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS } from "../scripts/loop285-content.mjs";

type Seg = { say: string; subtitleJa?: string };
const lesson = (n: number) => getLesson(n) as unknown as { teacher: { segments: Seg[] } };
const sub = (n: number, si: number) => lesson(n).teacher.segments[si].subtitleJa ?? "";

describe("ループ 285", () => {
  it("声で よむ 文に 字幕が ある", () => {
    expect(sub(165, 20)).toContain("「まっすぐ いって。みぎに まがって。ここだよ！」");
    expect(sub(175, 20)).toContain("「おしまい。きいてくれて ありがとう。」");
    expect(sub(462, 1)).toContain("（おばけだと おもった！）");
    expect(sub(506, 1)).toContain("（カレーライスを たべる よていだよ。）");
    expect(sub(508, 1)).toContain("（あなたが しあわせだと いいな。）");
    expect(sub(508, 8)).toContain("ううん、かかなくて いいよ。");
  });

  it("ことばは レッスンの ほかと おなじ", () => {
    for (const si of [8, 20]) {
      expect(sub(175, si), `s${si}`).toContain("「わたしは ちいさな ねこ。」");
      expect(sub(175, si), `s${si}`).not.toContain("つぎに、");
      expect(sub(807, si), `s${si}`).toContain("「9じかんから 12じかん。」");
    }
    expect(sub(421, 8)).toContain("「くさが ゆれて いる。」");
    expect(sub(851, 20)).toContain("「キコは どう おもう？」");
    for (const si of [18, 19]) expect(sub(1001, si), `s${si}`).toContain("なんぱく されますか？");
    for (const si of [1, 20]) expect(sub(1028, si), `s${si}`).toContain("「すぐに 先生に しらせよう。」");
    for (const si of [1, 19]) {
      expect(sub(1090, si), `s${si}`).toContain("きみの 文で ぞくっと したよ！");
      expect(sub(1090, si), `s${si}`).not.toContain("文しょう");
    }
    expect(sub(1115, 17)).toContain("くもり ときどき はれです。");
  });

  it("スクリプトは 字幕だけ（声 0）", () => {
    for (const [, path] of OPS as [number, string, unknown, unknown][]) expect(path).toMatch(/\.subtitleJa$/);
  });
});
