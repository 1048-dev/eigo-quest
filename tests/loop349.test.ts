/**
 * 改善ループ 349（声 0）: 2 しゅうめ ランダム QA（22 レッスン）→ 字幕 13 op ＋ ロールプレイ 日本語 28 op
 *  - まとめの 文を レッスンに そろえる（L308／L222／L225／L230）・L263 We = わたしたちは・L215 よい たびを／みぎがわ
 *  - 声が よむ 英語の 日本語（L416／L472／L518／L575／L365）
 *  - ロールプレイ: L222 たずねられる・L263 わたしたちは・L416 なぞなぞたいかい・L518 ジューシー・L506 よてい・L53 とまって／すすんで・L370 おとうさん／おかあさん・L289 たのしめる
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS, RP_OPS } from "../scripts/loop349-content.mjs";

const all = (n: number) => JSON.stringify(getLesson(n));
const at = (n: number, path: string): unknown =>
  path.split(".").reduce<unknown>((o, k) => (o as Record<string, unknown> | undefined)?.[k], getLesson(n));

describe("ループ 349", () => {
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
    expect(String(at(215, "teacher.segments.19.subtitleJa"))).not.toContain("いい たびを");
    expect(String(at(230, "teacher.segments.20.subtitleJa"))).toContain("「かのじょは いしゃ。」");
    expect(String(at(365, "teacher.segments.8.subtitleJa"))).toContain("（まちには とうだいが あるよ）");
    expect(all(370)).not.toContain("パパ");
  });

  it("スクリプトは 字幕と 日本語だけ（声 0）", () => {
    expect((RP_OPS as unknown[]).length).toBe(28);
    expect((OPS as unknown[]).length).toBe(13);
    for (const [, path] of OPS as [number, string, unknown, unknown][]) expect(path).toMatch(/\.subtitleJa$|^conversation\.lines\.\d+\.ja$|^recap\.highlightsJa\.\d+$/);
  });
});
