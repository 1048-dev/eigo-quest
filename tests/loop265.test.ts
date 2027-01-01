/**
 * 改善ループ 265（声 0・字幕だけ）
 *  - Your turn いがい（ポイント・ゴール・チェック など）で 声の さいごに よむ 黒板の 文に 字幕が なかった → 462 区切りの 字幕に やくを たした
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS } from "../scripts/loop265-content.mjs";

type Op = [number, string, string | null, string];
type Seg = { say: string; subtitleJa?: string; slide?: { items?: string[] } };
const seg = (n: number, i: number) => getLesson(n)!.teacher!.segments[i] as Seg;
const idx = (p: string) => Number(p.split(".")[2]);

describe("ループ 265", () => {
  it("声は かわらない（subtitleJa だけ）・OPS は 462・おなじ 区切りは 1 かい", () => {
    const ops = OPS as Op[];
    expect(ops.length).toBe(462);
    expect(ops.every(([, p]) => /^teacher\.segments\.\d+\.subtitleJa$/.test(p))).toBe(true);
    expect(new Set(ops.map(([n, p]) => `${n}|${p}`)).size).toBe(ops.length);
  });
  it("ぜんぶの 字幕に たした ことばが ある・もとの 字幕も のこる", () => {
    for (const [n, p, from, to] of OPS as Op[]) {
      const ja = seg(n, idx(p)).subtitleJa ?? "";
      expect(ja, `L${n} ${p}`).toContain(to);
      if (from) expect(to.startsWith(from), `L${n} ${p}`).toBe(true);
    }
  });
  it("1〜2年（L1〜400）の 字幕は 漢字 0", () => {
    for (const [n, p] of OPS as Op[]) if (n <= 400) expect(seg(n, idx(p)).subtitleJa ?? "", `L${n}`).not.toMatch(/[\u4e00-\u9fff]/);
  });
  it("れい: L172 s8・L443 s8・L989 s1", () => {
    expect(seg(172, 8).subtitleJa).toContain("たとえば「まず、にんじんを たべる。」「それから、ひるねを する。」"); // ループ 293: Then = それから（レッスンの ほかと おなじ）
    expect(seg(443, 8).subtitleJa).toContain("「ハチが はなに きているよ。」");
    expect(seg(989, 1).subtitleJa).toContain("きょうの 文「じめんが ゆれたら、つくえの 下に もぐろう。」");
  });
});
