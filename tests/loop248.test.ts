/**
 * 改善ループ 248（声 0）: ランダム 30 レッスン QA ＋ クイズ 1,200・ライブラリ の スキャン の なおし
 *  - L100 ハル「はろう！」→「のりで はろう！」・L491 クイズの 黒板を A と B の 文に・L1102 ふたりの ことばに ―
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
import { buildTeacherTimeline } from "@/lib/teacher/timeline";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS } from "../scripts/loop248-content.mjs";

const seg = (n: number, i: number) => getLesson(n)!.teacher!.segments[i];

describe("ループ 248: 字幕・黒板の なおし（声は かわらない）", () => {
  it("4 こ・もう はいって いる", () => {
    expect(OPS.length).toBe(4);
    for (const [n, path, , to] of OPS as [number, string, string | null, unknown][]) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      let v: any = getLesson(n);
      for (const k of path.split(".")) v = v?.[k];
      if (Array.isArray(to)) expect(v, `L${n} ${path}`).toEqual(to);
      else expect(v, `L${n} ${path}`).toContain(to);
    }
  });
  it("L100 は のりで はろう（1年: 漢字 なし）", () => {
    expect(seg(100, 6).subtitleJa).toContain("のりで はろう！");
    expect(seg(100, 6).subtitleJa).not.toMatch(/[\u4e00-\u9fff]/);
  });
  it("L491 クイズの 黒板は A と B の 文・よむ 文は もとの まま", () => {
    expect(seg(491, 18).slide!.items).toEqual(["The moon go around the Earth.", "The moon goes around the Earth."]);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const s = (buildTeacherTimeline(getLesson(491)! as never).segments as any[]).find((x) => /^Quiz! A, The moon go around/.test(x.say ?? ""));
    expect(s.say).toBe("Quiz! A, The moon go around the Earth. Or B, The moon goes around the Earth. Think!");
  });
  it("L1102 とい と こたえの あいだに ―", () => {
    expect(seg(1102, 15).subtitleJa).toContain("思う？ ― クマ！");
  });
});
