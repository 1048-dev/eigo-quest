/**
 * 改善ループ 268（声 0・字幕だけ）
 *  - L131 s12: エマ先生は「Count the days.」で げつ〜もくの ようびを かぞえる → 字幕を「ようびを かぞえて」に
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS } from "../scripts/loop268-content.mjs";

type Op = [number, string, string, string];

describe("ループ 268", () => {
  it("L131 s12 の 字幕は ようびを かぞえる（かなだけ・say は そのまま）", () => {
    const s = getLesson(131)!.teacher!.segments[12] as { say: string; subtitleJa?: string };
    expect(s.subtitleJa).toContain("ようびを かぞえて。げつ、か、すい、もく！");
    expect(s.subtitleJa).not.toContain("ひにち");
    expect(s.subtitleJa).not.toMatch(/[\u4e00-\u9fff]/);
    expect(s.say).toContain("Count the days.");
  });
  it("声は かわらない（subtitleJa だけ）・OPS は 1", () => {
    expect((OPS as Op[]).every(([, p]) => p.endsWith(".subtitleJa"))).toBe(true);
    expect((OPS as unknown[]).length).toBe(1);
  });
});
