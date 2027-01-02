/**
 * 改善ループ 339（声 0）: 2 しゅうめ ランダム QA（22 レッスン）→ 字幕 15 op ＋ ロールプレイ 日本語 39 op
 *  - きょうの 文を レッスンの ことばに（L176／L198／L204／L395／L636／L1013／L1151／L1165）・はなす 人（L421／L750）・ほしい（L157）
 *  - ロールプレイ: L75／L113／L198／L204／L623／L750／L983／L1013／L1151／L1165／L1187
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS, RP_OPS } from "../scripts/loop339-content.mjs";

const all = (n: number) => JSON.stringify(getLesson(n));
const at = (n: number, path: string): unknown =>
  path.split(".").reduce<unknown>((o, k) => (o as Record<string, unknown> | undefined)?.[k], getLesson(n));

describe("ループ 339", () => {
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
    expect(String(at(176, "teacher.segments.20.subtitleJa"))).toContain("「ここが わたしの おきにいりの ばしょ。」");
    expect(String(at(421, "teacher.segments.7.subtitleJa"))).toContain("ハルくん「ぼくの ぼうしが");
    expect(String(at(157, "teacher.segments.7.subtitleJa"))).toContain("ほしい");
    expect(String(at(1013, "teacher.segments.8.subtitleJa"))).toContain("「なんがいに いきますか？」");
    expect(all(204)).not.toContain("ヒントを ちょうだい");
  });

  it("スクリプトは 字幕と 日本語だけ（声 0）", () => {
    expect((RP_OPS as unknown[]).length).toBe(39);
    expect((OPS as unknown[]).length).toBe(15);
    for (const [, path] of OPS as [number, string, unknown, unknown][]) expect(path).toMatch(/\.subtitleJa$|^conversation\.lines\.\d+\.ja$/);
  });
});
