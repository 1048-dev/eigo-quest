/**
 * 改善ループ 333（声 0）: 2 しゅうめ ランダム QA（22 レッスン）→ 字幕 27 op ＋ ロールプレイ 日本語 15 op
 *  - きょうの 文を レッスンの ことばに（L768／L846／L877／L969／L1057／L1079／L1096／L1099）・L460／L846 ひとつの 「」
 *  - 話す 人の なまえ（L143／L784／L1057／L1099／L1175）・声に でる 日本語を 字幕に（L28／L117／L143）
 *  - ロールプレイ: L92／L191／L846／L1079
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS, RP_OPS } from "../scripts/loop333-content.mjs";

const all = (n: number) => JSON.stringify(getLesson(n));
const at = (n: number, path: string): unknown =>
  path.split(".").reduce<unknown>((o, k) => (o as Record<string, unknown> | undefined)?.[k], getLesson(n));

describe("ループ 333", () => {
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
    const l1079 = all(1079);
    expect(l1079).toContain("つまり");
    expect(l1079).not.toContain("かんたんに いうと");
    expect(l1079).not.toContain("ひとことで いうと");
    expect(all(846)).toContain("さんせい");
    expect(String(at(28, "teacher.segments.6.subtitleJa"))).toContain("おたんじょうび おめでとう");
  });

  it("スクリプトは 字幕と 日本語だけ（声 0）", () => {
    expect((RP_OPS as unknown[]).length).toBe(15);
    expect((OPS as unknown[]).length).toBe(27);
    for (const [, path] of OPS as [number, string, unknown, unknown][]) expect(path).toMatch(/\.subtitleJa$|^conversation\.lines\.\d+\.ja$/);
  });
});
