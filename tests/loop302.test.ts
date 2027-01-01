/**
 * 改善ループ 302（声 0）: 30 かいめの ランダム QA（24 レッスン）→ 字幕 19 op だけ
 *  - L49 かたづけて ください・L247 たいてい・L307 きょうそう
 *  - L1108 ハルくん「…」・L754 しつもんと こたえを ひとつの「」に・ほかは ことばを レッスンの ほかと おなじに
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS, RP_OPS } from "../scripts/loop302-content.mjs";

type Seg = { say: string; subtitleJa?: string };
type L = { teacher: { segments: Seg[] } };
const lesson = (n: number) => getLesson(n) as unknown as L;
const sub = (n: number, si: number) => lesson(n).teacher.segments[si].subtitleJa ?? "";
const at = (n: number, path: string): unknown =>
  path.split(".").reduce<unknown>((o, k) => (o as Record<string, unknown> | undefined)?.[k], getLesson(n));

describe("ループ 302", () => {
  it("どの op も レッスンに はいっている", () => {
    for (const [n, path, , to] of OPS as [number, string, unknown, string][]) {
      expect(String(at(n, path)), `L${n} ${path}`).toContain(to);
    }
  });

  it("ことばは レッスンの ほかと おなじ", () => {
    expect(sub(49, 18)).toContain("かたづけて ください。");
    expect(sub(247, 8)).toContain("たいてい");
    expect(sub(307, 8)).not.toContain("かけっこ");
    expect(sub(1108, 6)).toContain("ハルくん「");
    for (const si of [1, 19]) expect(sub(1004, si)).toContain("川べりの さかなの レストランは どうですか？");
    expect(sub(925, 20)).not.toContain("しめして");
  });

  it("スクリプトは 字幕だけ（声 0）", () => {
    expect((RP_OPS as unknown[]).length).toBe(0);
    for (const [, path] of OPS as [number, string, unknown, unknown][]) expect(path).toMatch(/\.subtitleJa$/);
  });
});
