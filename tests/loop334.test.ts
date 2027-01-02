/**
 * 改善ループ 334（声 0）: 2 しゅうめ ランダム QA（22 レッスン）→ 字幕 19 op ＋ ロールプレイ 日本語 25 op
 *  - きょうの 文・こたえを レッスンの ことばに（L598／L793／L1087／L1129）・おなじ ことばに そろえる（L234／L291／L428／L966）
 *  - 話す 人の なまえ（L881／L966）
 *  - ロールプレイ: L372／L598／L726／L874／L881／L966／L1126／L1129／L1142
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS, RP_OPS } from "../scripts/loop334-content.mjs";

const all = (n: number) => JSON.stringify(getLesson(n));
const at = (n: number, path: string): unknown =>
  path.split(".").reduce<unknown>((o, k) => (o as Record<string, unknown> | undefined)?.[k], getLesson(n));

describe("ループ 334", () => {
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
    expect(String(at(428, "teacher.segments.8.subtitleJa"))).toContain("とまって");
    expect(String(at(291, "teacher.segments.8.subtitleJa"))).toContain("ゴミ");
    expect(String(at(966, "teacher.segments.7.subtitleJa"))).toContain("ビリモ");
    expect(String(at(881, "teacher.segments.6.subtitleJa"))).toContain("キコちゃん");
  });

  it("スクリプトは 字幕と 日本語だけ（声 0）", () => {
    expect((RP_OPS as unknown[]).length).toBe(25);
    expect((OPS as unknown[]).length).toBe(19);
    for (const [, path] of OPS as [number, string, unknown, unknown][]) expect(path).toMatch(/\.subtitleJa$|^conversation\.lines\.\d+\.ja$/);
  });
});
