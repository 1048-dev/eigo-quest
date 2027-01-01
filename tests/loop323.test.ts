/**
 * 改善ループ 323（声 0）: 2 しゅうめ ランダム QA（22 レッスン）→ 字幕 16 op ＋ ロールプレイ 日本語 32 op
 *  - きょうの 文・きまり文を レッスンの ほかと おなじに（L384／L976／L1002）
 *  - L384 s8 声の 英語の 日本語 ぬけ・L340 ううん、すきじゃない・L81 話す 人・1つの「」に（L205／L658／L1133）
 *  - ロールプレイ: L384／L812／L831／L976／L1002／L1060／L1075／L1125／L1133
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS, RP_OPS } from "../scripts/loop323-content.mjs";

const all = (n: number) => JSON.stringify(getLesson(n));
const at = (n: number, path: string): unknown =>
  path.split(".").reduce<unknown>((o, k) => (o as Record<string, unknown> | undefined)?.[k], getLesson(n));

describe("ループ 323", () => {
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
    expect(all(1002)).not.toContain("いただけますか");
    expect(all(384)).not.toContain("もっと ゆっくり");
  });

  it("スクリプトは 字幕と 日本語だけ（声 0）", () => {
    expect((RP_OPS as unknown[]).length).toBe(32);
    expect((OPS as unknown[]).length).toBe(16);
    for (const [, path] of OPS as [number, string, unknown, unknown][]) expect(path).toMatch(/\.subtitleJa$|^conversation\.lines\.\d+\.ja$/);
  });
});
