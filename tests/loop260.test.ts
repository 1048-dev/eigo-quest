/**
 * 改善ループ 260（声 0・字幕だけ）
 *  - 先生の 声の さいごに よむ 黒板の 文の 日本語が 字幕に ない → subtitleJa に たした
 *    L122 s20（1年・かなだけ）・L1151 s8（スキャン: 声に つく 黒板の 3〜5 語）
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
import { buildTeacherTimeline } from "@/lib/teacher/timeline";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS } from "../scripts/loop260-content.mjs";

const seg = (n: number, i: number) => (getLesson(n) as any).teacher.segments[i];
const says = (n: number) => buildTeacherTimeline(getLesson(n)! as never).segments.map((s) => s.say).join("\n");

describe("ループ 260", () => {
  it("L122 s20: 声の ケニアが 字幕にも ある（かなだけ）", () => {
    expect(says(122)).toContain("It's hello in Kenya.");
    expect(seg(122, 20).subtitleJa).toContain("ケニアの こんにちは");
    expect(seg(122, 20).subtitleJa).not.toMatch(/[\u4e00-\u9fff]/);
  });
  it("L1151 s8: 声の KEY point が 字幕にも ある", () => {
    expect(says(1151)).toContain("this is the KEY point");
    expect(seg(1151, 8).subtitleJa).toContain("this is the KEY point");
  });
  it("声は かわらない（subtitleJa だけ）・OPS は 2", () => {
    expect((OPS as [number, string][]).every(([, p]) => p.endsWith(".subtitleJa"))).toBe(true);
    expect((OPS as unknown[]).length).toBe(2);
  });
});
