/**
 * 改善ループ 246（声 0）: ランダム 30 レッスン QA ＋ 1,200 レッスン スキャン 2 つ の なおし — 字幕だけ
 *  マイクの めあて（とい＋こたえ）に 字幕を そろえる・だれの ことばか なまえ／― を つける
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS } from "../scripts/loop246-content.mjs";

const seg = (n: number, i: number) => getLesson(n)!.teacher!.segments[i];

describe("ループ 246: 字幕の なおし（声は かわらない）", () => {
  it("71 こ・ぜんぶ subtitleJa", () => {
    expect(OPS.length).toBe(71);
    for (const [, path] of OPS) expect(path).toMatch(/^teacher\.segments\.\d+\.subtitleJa$/);
  });
  it("ぜんぶ もう はいって いる（to が 字幕に ある）", () => {
    for (const [n, path, , to] of OPS as [number, string, string | null, string][]) {
      const i = Number(path.split(".")[2]);
      expect(seg(n, i).subtitleJa, `L${n} ${path}`).toContain(to);
    }
  });
  it("とい＋こたえ の 字幕（say は そのまま）", () => {
    expect(seg(96, 15).say).toBe("It's a heart.");
    expect(seg(96, 15).subtitleJa).toContain("なんの かたち？ ― ハートだよ。");
    expect(seg(931, 16).subtitleJa).toContain("1ねんに 2、3かい くらいかな。");
    expect(seg(1200, 15).subtitleJa).toContain("さいしょは どこへ いこう？");
  });
  it("だれの ことばか わかる", () => {
    expect(seg(111, 6).subtitleJa).toMatch(/^キコちゃん「へびを みて！」 ハルくん「/);
    expect(seg(1006, 7).subtitleJa).toMatch(/^ビリモ「たいへん/);
    expect(seg(1006, 7).subtitleJa).toContain("ビリモ「ありがとう ございます。");
    expect(seg(535, 15).subtitleJa).toContain("キリン！ ― せいかい！");
  });
  it("1〜2年（L1〜400）の 字幕に 漢字 なし", () => {
    for (const [n, path] of OPS as [number, string][]) {
      if (n > 400) continue;
      const i = Number(path.split(".")[2]);
      expect(seg(n, i).subtitleJa ?? "", `L${n}`).not.toMatch(/[\u4e00-\u9fff]/);
    }
  });
});
