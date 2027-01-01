/**
 * 改善ループ 269（声 0）
 *  - L5 s16: じぶんの なまえと きもちで いう → ownAnswer（マイクの めあてが れいの 文だけ だった）
 *  - L572 recap: 「s ＋ ure ＝ ジャー」（「Sure!」の よみかたに みえない ように）
 *  - 声の さいごに よむ 黒板の 文の 字幕（L5 s6・L705・L732・L761・L961）
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS } from "../scripts/loop269-content.mjs";

type Op = [number, string, string | null, string | boolean];
type Seg = { say: string; subtitleJa?: string; ownAnswer?: boolean };
const seg = (n: number, i: number) => getLesson(n)!.teacher!.segments[i] as Seg;

describe("ループ 269", () => {
  it("L5 s16 は ownAnswer（say は そのまま）", () => {
    expect(seg(5, 16).ownAnswer).toBe(true);
    expect(seg(5, 16).say).toContain("I'm Kiko");
  });
  it("L572 の recap は s ＋ ure ＝ ジャー", () => {
    const h = getLesson(572)!.recap!.highlightsJa!;
    expect(h[2]).toContain("（s ＋ ure ＝ ジャー）");
    expect(h[2]).not.toContain("（sure ＝");
  });
  it("字幕の さいごに 黒板の 文（1〜2年は かなだけ）", () => {
    expect(seg(5, 6).subtitleJa).toContain("きょうの ぶん「げんき？ ― げんきだよ。」");
    expect(seg(5, 6).subtitleJa).not.toMatch(/[\u4e00-\u9fff]/);
    expect(seg(732, 20).subtitleJa).toContain("だれも しらない。");
    expect(seg(961, 21).subtitleJa).toContain("erupt（ふんかする）");
  });
  it("ループ 267 の しぼりで おちた 区切り: L5 s14 は こたえも・L92 s1 に きょうの ぶん", () => {
    expect(seg(5, 14).subtitleJa).toContain("「げんき？ ― げんきだよ。」");
    expect(seg(92, 1).subtitleJa).toContain("きょうの ぶん「はい、どうぞ。 ― ありがとう。」");
    expect(seg(705, 1).subtitleJa).toContain("きょうの 文「いっしょに えきいんさんに きこう。」");
  });
  it("ループ 265／266 の しぼりで おちた 区切り: L662 s8・L701 s1・L716 s1", () => {
    expect(seg(662, 8).subtitleJa).toContain("「ゴーグルを つけて。」「ホットプレートに さわらないで。」");
    expect(seg(701, 1).subtitleJa).toContain("きょうの 文「まいごに なったら、おちついて えきいんさんに きこう。」");
    expect(seg(716, 1).subtitleJa).toContain("きょうの 文「かおや がっこうの なまえは ネットに のせないでね。」");
    expect(seg(1163, 6).subtitleJa).toContain("食べきれない ものが あったら、たなに おけるよ。");
  });
  it("声は かわらない（subtitleJa・recap・ownAnswer だけ）・OPS は 562・1〜2年は かなだけ", () => {
    const ok = (p: string) => p.endsWith(".subtitleJa") || p.startsWith("recap.highlightsJa") || p.endsWith(".ownAnswer");
    expect((OPS as Op[]).every(([, p]) => ok(p))).toBe(true);
    expect((OPS as unknown[]).length).toBe(562);
    for (const [n, p] of OPS as Op[]) {
      if (n > 400 || !p.endsWith(".subtitleJa")) continue;
      const i = Number(p.split(".")[2]);
      expect(seg(n, i).subtitleJa, `L${n} s${i}`).not.toMatch(/[\u4e00-\u9fff]/);
    }
  });
});
