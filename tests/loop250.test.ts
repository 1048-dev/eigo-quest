/**
 * 改善ループ 250（声 0）: 1,200 レッスン スキャン「声で よむ 黒板の 文が 字幕に ない」の なおし（字幕 だけ）
 *  - おはなしの 区切りで 黒板から 声に つづく ことばを 字幕にも（L221〜L749 ＋ L976・L1094・L1164）
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS } from "../scripts/loop250-content.mjs";

const seg = (n: number, i: number) => getLesson(n)!.teacher!.segments[i];

describe("ループ 250: 字幕の なおし（声は かわらない）", () => {
  it("58 こ・もう はいって いる・subtitleJa だけ", () => {
    expect(OPS.length).toBe(58);
    for (const [n, path, , to] of OPS as [number, string, string | null, unknown][]) {
      expect(path, `L${n}`).toMatch(/^teacher\.segments\.\d+\.subtitleJa$/);
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      let v: any = getLesson(n);
      for (const k of path.split(".")) v = v?.[k];
      expect(v, `L${n} ${path}`).toContain(to);
    }
  });
  it("1〜2年（L1〜400）の 字幕に 漢字 なし", () => {
    for (const [n, path] of OPS as [number, string][]) {
      if (n > 400) continue;
      const i = Number(path.split(".")[2]);
      expect(seg(n, i).subtitleJa, `L${n}`).not.toMatch(/[\u4e00-\u9fff]/);
    }
  });
  it("L271 リコの ことばに「ほんで よんだ」・L1164 に「いい 点」", () => {
    expect(seg(271, 6).subtitleJa).toContain("ほんで よんだの。");
    expect(seg(1164, 15).subtitleJa).toContain("それは いい 点ですね。");
  });
});
