/**
 * 改善ループ 283（声 0）: 11 かいめの ランダム QA（24 レッスン）→ 字幕だけ
 *  - L61 s17／L565 s20: 声で よむ ボードの 文の やく
 *  - L149 s8／L217 s8・s20／L647／L854／L892／L938: きょうの 文・れいの ことばを レッスンの ほかと おなじに
 *  - L1075 s20: s19 と おなじ やく
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS } from "../scripts/loop283-content.mjs";

type Seg = { say: string; subtitleJa?: string };
const lesson = (n: number) => getLesson(n) as unknown as { teacher: { segments: Seg[] } };
const sub = (n: number, si: number) => lesson(n).teacher.segments[si].subtitleJa ?? "";

describe("ループ 283", () => {
  it("声で よむ 文に 字幕が ある", () => {
    expect(sub(61, 17)).toContain("「ニーハオ！ こんにちは！」");
    expect(sub(565, 20)).toContain("「しつもんは ありますか？」");
    expect(sub(217, 20)).toContain("いじょうです。");
    expect(sub(149, 8)).toContain("いこう！");
  });

  it("ことばは レッスンの ほかと おなじ", () => {
    expect(sub(217, 8)).toContain("「のみものは なにに しますか？");
    expect(sub(647, 20)).toContain("だから にげたんだ。");
    expect(sub(854, 20)).toContain("うみべが いい");
    expect(sub(892, 20)).toContain("べんきょう するかも");
    for (const si of [1, 20]) {
      expect(sub(938, si), `s${si}`).toContain("トゲ");
      expect(sub(938, si), `s${si}`).toContain("にがさない");
      expect(sub(938, si), `s${si}`).not.toContain("とげ");
    }
    expect(sub(1075, 20)).toContain("「あなたが さき、つぎは あなた。」");
  });

  it("スクリプトは 字幕だけ（声 0）", () => {
    for (const [, path] of OPS as [number, string, unknown, unknown][]) expect(path).toMatch(/\.subtitleJa$/);
  });
});
