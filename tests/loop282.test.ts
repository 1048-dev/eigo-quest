/**
 * 改善ループ 282（声 0）: 10 かいめの ランダム QA（24 レッスン）→ 字幕だけ
 *  - L297 s8: 声で よむ ボードの 文の やく・ウミガメ（L296／L300 も）
 *  - L881 s6: キコの ことばの やく／s21: ふくろ・見つけよう
 *  - L576 s9／s21: ランタンを うかべます
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS } from "../scripts/loop282-content.mjs";

type Seg = { say: string; subtitleJa?: string };
const lesson = (n: number) => getLesson(n) as unknown as { teacher: { segments: Seg[] } };
const sub = (n: number, si: number) => lesson(n).teacher.segments[si].subtitleJa ?? "";

describe("ループ 282", () => {
  it("声で よむ 文に 字幕が ある", () => {
    expect(sub(297, 8)).toContain("「この チョコレートは どこから きた？」");
    expect(sub(881, 6)).toContain("キコちゃん「シェルさんを 見て。また とまって いるよ。」");
  });

  it("ことばは レッスン・ワールドの ほかと おなじ", () => {
    for (const n of [296, 297, 300]) expect(sub(n, 8), `L${n}`).not.toContain("うみがめ");
    expect(sub(297, 8)).toContain("ウミガメ");
    expect(sub(881, 21)).toContain("ふくろが おもいんだ。");
    expect(sub(881, 21)).toContain("「たすける ほうほうを 見つけよう。」");
    for (const si of [9, 21]) {
      expect(sub(576, si), `s${si}`).toContain("ランタンを うかべます");
      expect(sub(576, si), `s${si}`).not.toMatch(/とうろう|ながす/);
    }
  });

  it("スクリプトは 字幕だけ（声 0）", () => {
    for (const [, path] of OPS as [number, string, unknown, unknown][]) expect(path).toMatch(/\.subtitleJa$/);
  });
});
