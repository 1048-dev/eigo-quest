/**
 * 改善ループ 258（声 0・字幕だけ）
 *  - 先生の 声の さいごに よむ 黒板の 文の 日本語が 字幕に ない → subtitleJa に たした
 *    L599 s19・L681 s17（ランダム 14〈1〜4年〉）＋ L1195 s20（まとめ／めあての「Q ― A」黒板 スキャン）
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
import { buildTeacherTimeline } from "@/lib/teacher/timeline";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS } from "../scripts/loop258-content.mjs";

const seg = (n: number, i: number) => (getLesson(n) as any).teacher.segments[i];
const says = (n: number) => buildTeacherTimeline(getLesson(n)! as never).segments.map((s) => s.say).join("\n");

describe("ループ 258", () => {
  it("L599 s19: 声の てがみの 文が 字幕にも ある", () => {
    expect(says(599)).toContain("Many letters are flying around it.");
    expect(seg(599, 19).subtitleJa).toContain("てがみが とんでいるわ");
  });
  it("L681 s17・L1195 s20 の 字幕", () => {
    expect(says(681)).toContain("Seeds need water and warm air.");
    expect(seg(681, 17).subtitleJa).toContain("たねには みずと あたたかい くうき");
    expect(says(1195)).toContain("Celeste says, Shine on!");
    expect(seg(1195, 20).subtitleJa).toContain("セレストが「Shine on!」");
  });
  it("声は かわらない（subtitleJa だけ）・OPS は 3・1〜4年は 漢字 なし", () => {
    expect((OPS as [number, string][]).every(([, p]) => p.endsWith(".subtitleJa"))).toBe(true);
    expect((OPS as unknown[]).length).toBe(3);
    expect(seg(599, 19).subtitleJa + seg(681, 17).subtitleJa).not.toMatch(/[\u4e00-\u9fff]/);
  });
});
