/**
 * 改善ループ 261（声 0・字幕だけ）
 *  - L1118 s16: 黒板の 2 人の 文（I just want you to listen, please. ― Sure. I'm listening.）の 字幕が
 *    1 人の ように つながって いた → ― で わけた
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS } from "../scripts/loop261-content.mjs";

const seg = (n: number, i: number) => (getLesson(n) as any).teacher.segments[i];

describe("ループ 261", () => {
  it("L1118 s16: 2 人の 文の 字幕が ― で わかれて いる", () => {
    expect(seg(1118, 16).slide.items.join(" ")).toContain("― Sure. I'm listening.");
    expect(seg(1118, 16).subtitleJa).toContain("いいよ。 ― うん。");
    expect(seg(1118, 16).subtitleJa).not.toContain("いいよ。うん。");
  });
  it("声は かわらない（subtitleJa だけ）・OPS は 1", () => {
    expect((OPS as [number, string][]).every(([, p]) => p.endsWith(".subtitleJa"))).toBe(true);
    expect((OPS as unknown[]).length).toBe(1);
  });
});
