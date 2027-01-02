/**
 * 改善ループ 344（声 0）: 2 しゅうめ ランダム QA（22 レッスン）→ 字幕 18 op ＋ ロールプレイ 日本語 7 op
 *  - 字幕を レッスンの ことばに（L120／L223／L274／L356／L385／L451／L452／L582／L585）
 *  - 声が よむ 英語の 日本語（L582）・はなす 人の なまえ（L27／L585）・クイズの えらぶ もの（L123）
 *  - ロールプレイ: L144（もってる）／L385（かっこいい）
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS, RP_OPS } from "../scripts/loop344-content.mjs";

const all = (n: number) => JSON.stringify(getLesson(n));
const at = (n: number, path: string): unknown =>
  path.split(".").reduce<unknown>((o, k) => (o as Record<string, unknown> | undefined)?.[k], getLesson(n));

describe("ループ 344", () => {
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
    expect(String(at(582, "teacher.segments.20.subtitleJa"))).toContain("いいえ、けっこうです。");
    expect(all(582)).not.toContain("to は さそう");
    expect(String(at(274, "teacher.segments.1.subtitleJa"))).toContain("きけんな めに");
    expect(String(at(385, "teacher.segments.14.subtitleJa"))).toContain(" ― ほんとう？");
    expect(all(144)).toContain("もってるよ");
    expect(all(385)).not.toContain("いいね！ どんな ペット？");
  });

  it("スクリプトは 字幕と 日本語だけ（声 0）", () => {
    expect((RP_OPS as unknown[]).length).toBe(7);
    expect((OPS as unknown[]).length).toBe(18);
    for (const [, path] of OPS as [number, string, unknown, unknown][]) expect(path).toMatch(/\.subtitleJa$|^conversation\.lines\.\d+\.ja$|^recap\.highlightsJa\.\d+$/);
  });
});
