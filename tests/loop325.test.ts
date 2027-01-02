/**
 * 改善ループ 325（声 0）: 2 しゅうめ ランダム QA（22 レッスン）→ 字幕 16 op ＋ ロールプレイ 日本語 8 op
 *  - 声の 英語の 日本語 ぬけ（L19／L33／L528 s17）・話す 人（L26 s5・L1031／L1053 s7）
 *  - きょうの 文を レッスンの ほかと おなじに（L288／L855／L869／L1031／L1053）・L855 s16 1つの「」に
 *  - ロールプレイ: L26／L33／L855／L869／L1031
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS, RP_OPS } from "../scripts/loop325-content.mjs";

const all = (n: number) => JSON.stringify(getLesson(n));
const at = (n: number, path: string): unknown =>
  path.split(".").reduce<unknown>((o, k) => (o as Record<string, unknown> | undefined)?.[k], getLesson(n));

describe("ループ 325", () => {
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
    expect(all(855)).not.toContain("テーマ");
    expect(all(1031)).not.toContain("しなければ");
    expect(all(33)).not.toContain("すてきだね");
    expect(all(1053)).not.toContain("せん メートル");
  });

  it("スクリプトは 字幕と 日本語だけ（声 0）", () => {
    expect((RP_OPS as unknown[]).length).toBe(8);
    expect((OPS as unknown[]).length).toBe(16);
    for (const [, path] of OPS as [number, string, unknown, unknown][]) expect(path).toMatch(/\.subtitleJa$|^conversation\.lines\.\d+\.ja$/);
  });
});
