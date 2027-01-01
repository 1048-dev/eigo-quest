/**
 * 改善ループ 264（声 0・字幕だけ）
 *  - Your turn などで 声の さいごに よむ 黒板の 文に 字幕が なかった（ループ 263 L956 の なかま）→ 148 区切りの 字幕に たした
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS } from "../scripts/loop264-content.mjs";

type Op = [number, string, string | null, string];
type Seg = { say: string; subtitleJa?: string; slide?: { items?: string[] } };
const seg = (n: number, i: number) => getLesson(n)!.teacher!.segments[i] as Seg;
const idx = (p: string) => Number(p.split(".")[2]);

describe("ループ 264", () => {
  it("声は かわらない（subtitleJa だけ）・OPS は 148・おなじ 区切りは 1 かい", () => {
    const ops = OPS as Op[];
    expect(ops.length).toBe(148);
    expect(ops.every(([, p]) => /^teacher\.segments\.\d+\.subtitleJa$/.test(p))).toBe(true);
    expect(new Set(ops.map(([n, p]) => `${n}|${p}`)).size).toBe(ops.length);
  });
  it("ぜんぶの 字幕に たした ことばが ある・もとの 字幕も のこる", () => {
    for (const [n, p, from, to] of OPS as Op[]) {
      const ja = seg(n, idx(p)).subtitleJa ?? "";
      expect(ja, `L${n} ${p}`).toContain(to);
      if (from) expect(to.startsWith(from) || to.includes(from), `L${n} ${p}`).toBe(true);
    }
  });
  it("1〜2年（L1〜400）の 字幕は 漢字 0", () => {
    for (const [n, p] of OPS as Op[]) if (n <= 400) expect(seg(n, idx(p)).subtitleJa ?? "", `L${n}`).not.toMatch(/[\u4e00-\u9fff]/);
  });
  it("れい: L62 s16・L909 s17・L1200 s16", () => {
    expect(seg(62, 16).subtitleJa).toContain("たとえば「キコだよ。あなたは？」"); // ループ 299: How about you? の やくも
    expect(seg(909, 17).subtitleJa).toContain("きょうの 文「この つぼは むかしの 人に よって つくられたんだ。」");
    expect(seg(1200, 16).subtitleJa).toContain("きょうの 文「これは おわりじゃ ない。あたらしい はじまりだ！」");
  });
});
