/**
 * 改善ループ 324（声 0）: 2 しゅうめ ランダム QA（22 レッスン）→ 字幕 14 op ＋ ロールプレイ 日本語 14 op
 *  - きょうの 文を レッスンの ほかと おなじに（L741／L742／L1160）・L55 なにで いく？・L2 さいごに「てを ふって。」
 *  - 話す 人・声の 英語の 日本語 ぬけ（L856／L1124／L1160 s7）・1つの「」に（L741／L742／L856）
 *  - ロールプレイ: L896／L1028／L1071／L1124／L1160
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS, RP_OPS } from "../scripts/loop324-content.mjs";

const all = (n: number) => JSON.stringify(getLesson(n));
const at = (n: number, path: string): unknown =>
  path.split(".").reduce<unknown>((o, k) => (o as Record<string, unknown> | undefined)?.[k], getLesson(n));

describe("ループ 324", () => {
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
    expect(String(at(55, "teacher.segments.18.subtitleJa"))).not.toContain("どうやって いく");
    expect(String(at(1160, "teacher.segments.18.subtitleJa"))).not.toContain("けいかく");
    expect(all(1124)).not.toContain("へいき");
    expect(all(1160)).not.toContain("こうみんかんに たのむ");
  });

  it("スクリプトは 字幕と 日本語だけ（声 0）", () => {
    expect((RP_OPS as unknown[]).length).toBe(14);
    expect((OPS as unknown[]).length).toBe(14);
    for (const [, path] of OPS as [number, string, unknown, unknown][]) expect(path).toMatch(/\.subtitleJa$|^conversation\.lines\.\d+\.ja$/);
  });
});
