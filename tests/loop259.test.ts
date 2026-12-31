/**
 * 改善ループ 259（声 0・字幕だけ）
 *  - 先生の 声の さいごに よむ 黒板の 文の 日本語が 字幕に ない → subtitleJa に たした
 *    L1183 s8（ランダム 14〈5〜6年〉）
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
import { buildTeacherTimeline } from "@/lib/teacher/timeline";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS } from "../scripts/loop259-content.mjs";

const seg = (n: number, i: number) => (getLesson(n) as any).teacher.segments[i];
const says = (n: number) => buildTeacherTimeline(getLesson(n)! as never).segments.map((s) => s.say).join("\n");

describe("ループ 259", () => {
  it("L1183 s8: 声の 黒板の 文が 字幕にも ある", () => {
    expect(says(1183)).toContain("Each one has a clear opinion and two reasons.");
    expect(seg(1183, 8).subtitleJa).toContain("いけんが はっきり して いて、りゆうが 2 つ");
  });
  it("声は かわらない（subtitleJa だけ）・OPS は 1", () => {
    expect((OPS as [number, string][]).every(([, p]) => p.endsWith(".subtitleJa"))).toBe(true);
    expect((OPS as unknown[]).length).toBe(1);
  });
});
