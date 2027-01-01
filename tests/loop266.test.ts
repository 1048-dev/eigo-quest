/**
 * 改善ループ 266（声 0・字幕だけ）
 *  - まとめ（wrap）で 声の さいごに よむ 黒板の 文に 字幕が なかった → 471 区切りの 字幕に やくを たした
 *  - 日にちは かなの よみかた（ループ 158・159 の きまり: なのか・とおか）
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS } from "../scripts/loop266-content.mjs";

type Op = [number, string, string | null, string];
type Seg = { say: string; subtitleJa?: string; slide?: { items?: string[] } };
const seg = (n: number, i: number) => getLesson(n)!.teacher!.segments[i] as Seg;
const idx = (p: string) => Number(p.split(".")[2]);

describe("ループ 266", () => {
  it("声は かわらない（subtitleJa だけ）・OPS は 471・おなじ 区切りは 1 かい", () => {
    const ops = OPS as Op[];
    expect(ops.length).toBe(471);
    expect(ops.every(([, p]) => /^teacher\.segments\.\d+\.subtitleJa$/.test(p))).toBe(true);
    expect(new Set(ops.map(([n, p]) => `${n}|${p}`)).size).toBe(ops.length);
  });
  it("ぜんぶの 字幕に たした ことばが ある・もとの 字幕も のこる", () => {
    for (const [n, p, from, to] of OPS as Op[]) {
      const ja = seg(n, idx(p)).subtitleJa ?? "";
      expect(ja, `L${n} ${p}`).toContain(to);
      // L798 s1 だけ 「」の 中に こたえを たす（「…？ ― それは いい かんがえ。」）
      if (from) expect(to.startsWith(n === 798 && p.endsWith(".1.subtitleJa") ? from.slice(0, -1) : from), `L${n} ${p}`).toBe(true);
    }
  });
  it("1〜2年（L1〜400）の 字幕は 漢字 0・日にちは かな", () => {
    for (const [n, p, , to] of OPS as Op[]) {
      if (n <= 400) expect(seg(n, idx(p)).subtitleJa ?? "", `L${n}`).not.toMatch(/[\u4e00-\u9fff]/);
      expect(to, `L${n}`).not.toMatch(/(?<![0-9])(24|20|14|10|[2-9]) ?にち(?!よう|じ)/);
    }
  });
  it("れい: L132 s20・L212 s20・L688 s20", () => {
    expect(seg(132, 20).subtitleJa).toContain("さいごに「1しゅうかんは なのか。」");
    expect(seg(212, 20).subtitleJa).toContain("きょうの ぶん「かどを みぎに まがって。」「ぎんこうを ひだりに まがって。」");
    expect(seg(688, 20).subtitleJa).toContain("「まだ たしかとは いえない。」「もう いちど ためす ひつようが ある。」");
  });
});
