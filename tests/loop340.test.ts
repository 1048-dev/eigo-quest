/**
 * 改善ループ 340（声 0）: 2 しゅうめ ランダム QA（22 レッスン）→ 字幕 17 op ＋ ロールプレイ 日本語 18 op
 *  - 字幕を レッスンの ことばに（L116／L160／L284／L577／L759／L1027／L1068）・L1068 s8 黒板の ことばの 日本語
 *  - ロールプレイ: L284／L1006／L1027／L1048
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS, RP_OPS } from "../scripts/loop340-content.mjs";

const all = (n: number) => JSON.stringify(getLesson(n));
const at = (n: number, path: string): unknown =>
  path.split(".").reduce<unknown>((o, k) => (o as Record<string, unknown> | undefined)?.[k], getLesson(n));

describe("ループ 340", () => {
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
    expect(String(at(116, "teacher.segments.17.subtitleJa"))).toContain("「キコです。およげるよ。」");
    expect(String(at(160, "teacher.segments.20.subtitleJa"))).toContain("2つ ください");
    expect(String(at(1027, "teacher.segments.19.subtitleJa"))).toContain("じゅんばんに したら どう？");
    expect(String(at(1068, "teacher.segments.8.subtitleJa"))).toContain("チームワーク");
    expect(all(284)).not.toContain("いえが おおい");
  });

  it("スクリプトは 字幕と 日本語だけ（声 0）", () => {
    expect((RP_OPS as unknown[]).length).toBe(18);
    expect((OPS as unknown[]).length).toBe(17);
    for (const [, path] of OPS as [number, string, unknown, unknown][]) expect(path).toMatch(/\.subtitleJa$|^conversation\.lines\.\d+\.ja$/);
  });
});
