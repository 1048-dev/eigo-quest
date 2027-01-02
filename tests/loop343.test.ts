/**
 * 改善ループ 343（声 0）: 2 しゅうめ ランダム QA（22 レッスン）→ 字幕 27 op ＋ ロールプレイ 日本語 24 op
 *  - 字幕を レッスンの ことばに（L59／L105／L326／L435／L465／L504／L531／L644／L650／L719／L795／L968／L1090／L1163／L918）
 *  - よむ 英語の 日本語・はなす 人の なまえ（L59／L968）
 *  - ロールプレイ: L644／L650／L719／L770／L968／L981／L1022／L1090／L1163
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS, RP_OPS } from "../scripts/loop343-content.mjs";

const all = (n: number) => JSON.stringify(getLesson(n));
const at = (n: number, path: string): unknown =>
  path.split(".").reduce<unknown>((o, k) => (o as Record<string, unknown> | undefined)?.[k], getLesson(n));

describe("ループ 343", () => {
  it("どの op も レッスンに はいっている", () => {
    for (const [n, path, , to] of OPS as [number, string, unknown, string][]) {
      expect(String(at(n, path)), `L${n} ${path}`).toContain(to);
    }
    for (const [, n, , to] of RP_OPS as [number, number, string, string][]) {
      for (const piece of to.split(/",\s*"/).map((x) => x.replace(/^[\s",[\]()T]+|[\s",[\]]+$/g, "")).filter((x) => x && !/^[A-Za-z]/.test(x))) {
        expect(all(n), `L${n} RP`).toContain(JSON.stringify(piece).slice(1, -1));
      }
    }
  });

  it("ことばは レッスンの ほかと おなじ", () => {
    expect(String(at(968, "teacher.segments.17.subtitleJa"))).toContain("たかい ところへ いこう");
    expect(String(at(105, "teacher.segments.7.subtitleJa"))).toContain("「かに？」");
    expect(String(at(504, "teacher.segments.20.subtitleJa"))).toContain("やくそく する。");
    expect(String(at(531, "teacher.segments.18.subtitleJa"))).not.toContain("車より 高く");
    expect(all(918)).not.toContain("タイム・シアター");
    expect(all(644)).toContain("くわしく");
  });

  it("スクリプトは 字幕と 日本語だけ（声 0）", () => {
    expect((RP_OPS as unknown[]).length).toBe(24);
    expect((OPS as unknown[]).length).toBe(27);
    for (const [, path] of OPS as [number, string, unknown, unknown][]) expect(path).toMatch(/\.subtitleJa$|^conversation\.lines\.\d+\.ja$/);
  });
});
