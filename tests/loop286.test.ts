/**
 * 改善ループ 286（声 0）: 14 かいめの ランダム QA（24 レッスン）→ 字幕だけ
 *  - L34 s17／L418 s1／L778 s9／L896 s1／L902 s8／L1013 s17／L1053 s17: 声で よむ 文の やく
 *  - L42／L188／L289／L728／L778／L896／L1011／L1013: れいの ことば・きょうの 文を レッスンの ほかと おなじに
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS } from "../scripts/loop286-content.mjs";

type Seg = { say: string; subtitleJa?: string };
const lesson = (n: number) => getLesson(n) as unknown as { teacher: { segments: Seg[] } };
const sub = (n: number, si: number) => lesson(n).teacher.segments[si].subtitleJa ?? "";

describe("ループ 286", () => {
  it("声で よむ 文に 字幕が ある", () => {
    expect(sub(34, 17)).toContain("コアラが すき！");
    expect(sub(418, 1)).toContain("（いちごが 10こ いるよ）");
    expect(sub(778, 9)).toContain("（たいくつ だよ）");
    expect(sub(896, 1)).toContain("かく ときは going to と かく。");
    expect(sub(902, 8)).toContain("（むかしの 人は、とおくの まちまで あるいて いったんだ）");
    expect(sub(1013, 17)).toContain("きょうの 文「なんがいに いきますか？」");
    expect(sub(1053, 17)).toContain("（わたしが きょう うれしい りゆうは…）");
  });

  it("ことばは レッスンの ほかと おなじ", () => {
    expect(sub(42, 14)).toContain("「ううん、およげないよ。」");
    expect(sub(188, 8)).toContain("「ついたち です。」");
    expect(sub(188, 8)).not.toContain("ばんめだよ");
    expect(sub(289, 20)).toContain("「こどもが たのしめるよ。」");
    expect(sub(728, 20)).toContain("「きっと こだまだよ。");
    expect(sub(728, 20)).not.toContain("風");
    for (const si of [1, 16]) expect(sub(778, si), `s${si}`).toContain("よし。ドラゴン！");
    expect(sub(896, 20)).toContain("もちろん！ ぜったい かつよ！");
    expect(sub(896, 20)).not.toContain("ぼくが");
    for (const si of [16, 19]) expect(sub(1011, si), `s${si}`).toContain("とって いただけますか？");
    for (const si of [1, 20]) expect(sub(1013, si), `s${si}`).toContain("おして おきますね。");
  });

  it("スクリプトは 字幕だけ（声 0）", () => {
    for (const [, path] of OPS as [number, string, unknown, unknown][]) expect(path).toMatch(/\.subtitleJa$/);
  });
});
