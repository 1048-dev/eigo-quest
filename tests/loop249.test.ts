/**
 * 改善ループ 249（声 0）: ランダム 42 レッスン QA の なおし（字幕 だけ）
 *  - L148 ふたりの ことばに なまえ・L283 英語の 字幕を 声の じゅんばんに
 *  - L954/L984/L1020/L1115 声に ある 黒板の 文を 字幕にも・L1079/L1115 ふたりの ことばに ―
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS } from "../scripts/loop249-content.mjs";

const seg = (n: number, i: number) => getLesson(n)!.teacher!.segments[i];

describe("ループ 249: 字幕の なおし（声は かわらない）", () => {
  it("11 こ・もう はいって いる", () => {
    expect(OPS.length).toBe(11);
    for (const [n, path, , to] of OPS as [number, string, string | null, unknown][]) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      let v: any = getLesson(n);
      for (const k of path.split(".")) v = v?.[k];
      expect(v, `L${n} ${path}`).toContain(to);
    }
  });
  it("L148 は だれの ことばか わかる（1年: 漢字 なし）", () => {
    expect(seg(148, 6).subtitleJa).toContain("キコちゃん「");
    expect(seg(148, 6).subtitleJa).toContain("ハルくん「");
    expect(seg(148, 8).subtitleJa).toContain("ビリモ「");
    for (const i of [6, 8]) expect(seg(148, i).subtitleJa).not.toMatch(/[\u4e00-\u9fff]/);
  });
  it("L283 英語の 字幕は 声と おなじ じゅんばん", () => {
    expect(seg(283, 2).subtitleEn).toMatch(/^Bow\. .*Let's bow!$/);
  });
  it("L1079・L1115 ふたりの ことばの あいだに ―", () => {
    expect(seg(1079, 15).subtitleJa).toContain("どこだった？ ― ");
    expect(seg(1115, 15).subtitleJa).toContain("どう？ ― ");
  });
});
