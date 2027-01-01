/**
 * 改善ループ 322（声 0）: 50 かいめ（さいごの）ランダム QA（22 レッスン）→ 字幕 53 op ＋ ロールプレイ 日本語 23 op
 *  - きょうの 文を レッスンの ほかと おなじに（L622／L714／L841／L849／L888／L920／L952／L964／L984／L1051／L1056／L1062／L1073／L1098／L1135／L1137／L1159／L1182）
 *  - L622 エマ先生の しつもん・L1098 はこんだ・話す 人と 声の 英語の 日本語 ぬけ（L1056／L1182／L1191／L1184）・しつもん ― こたえ を 1つの「」に
 *  - ロールプレイ: L714／L761／L849／L888／L952／L964／L1098／L1135／L1137／L1159／L1191
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS, RP_OPS } from "../scripts/loop322-content.mjs";

const all = (n: number) => JSON.stringify(getLesson(n));
const at = (n: number, path: string): unknown =>
  path.split(".").reduce<unknown>((o, k) => (o as Record<string, unknown> | undefined)?.[k], getLesson(n));

describe("ループ 322", () => {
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
    expect(all(1098)).not.toContain("つれさった");
    expect(all(1062)).not.toContain("いちばん いいたい こと");
    expect(all(952)).not.toContain("かわいた 天気");
  });

  it("スクリプトは 字幕と 日本語だけ（声 0）", () => {
    expect((RP_OPS as unknown[]).length).toBe(23);
    expect((OPS as unknown[]).length).toBe(53);
    for (const [, path] of OPS as [number, string, unknown, unknown][]) expect(path).toMatch(/\.subtitleJa$|^conversation\.lines\.\d+\.ja$/);
  });
});
