/**
 * 改善ループ 350（声 0）: 2 しゅうめ ランダム QA（22 レッスン）→ 字幕 22 op ＋ ロールプレイ 日本語 3 op
 *  - 声が よむ 英語の 日本語（L589／L534／L462／L559／L448／L145／L64）・L9 s21 エマの ことばに そろえる・L128 きみの ばん
 *  - ことばを レッスンと おなじに（L559 ごめん／いいよ・L448 ていねい・L296 じぶんの ふくろ・L192 かばんに つめて・L354 s6 はなす ひと）
 *  - ロールプレイ: L354 1ねんは どうだった？／さいこう！
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS, RP_OPS } from "../scripts/loop350-content.mjs";

const all = (n: number) => JSON.stringify(getLesson(n));
const at = (n: number, path: string): unknown =>
  path.split(".").reduce<unknown>((o, k) => (o as Record<string, unknown> | undefined)?.[k], getLesson(n));

describe("ループ 350", () => {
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
    expect(String(at(192, "teacher.segments.12.subtitleJa"))).toContain("かばんに つめて");
    expect(String(at(296, "teacher.segments.20.subtitleJa"))).not.toContain("マイバッグ");
    expect(String(at(128, "teacher.segments.10.subtitleJa"))).not.toContain("あなたの ばん");
    expect(all(354)).not.toContain("ことしは どうだった");
  });

  it("スクリプトは 字幕と 日本語だけ（声 0）", () => {
    expect((RP_OPS as unknown[]).length).toBe(3);
    expect((OPS as unknown[]).length).toBe(22);
    for (const [, path] of OPS as [number, string, unknown, unknown][]) expect(path).toMatch(/\.subtitleJa$|^conversation\.lines\.\d+\.ja$|^recap\.highlightsJa\.\d+$/);
  });
});
