/**
 * 改善ループ 335（声 0）: 2 しゅうめ ランダム QA（22 レッスン）→ 字幕 17 op ＋ ロールプレイ 日本語 29 op
 *  - おすすめ の 訳（L290）・きょうの 文を レッスンの ことばに（L713／L728／L937／L938／L1015／L1039）・まとめ（L1065）・s15 の 訳（L999）
 *  - ロールプレイ: L290／L615／L713／L728／L732／L937／L938／L999／L1065
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS, RP_OPS } from "../scripts/loop335-content.mjs";

const all = (n: number) => JSON.stringify(getLesson(n));
const at = (n: number, path: string): unknown =>
  path.split(".").reduce<unknown>((o, k) => (o as Record<string, unknown> | undefined)?.[k], getLesson(n));

describe("ループ 335", () => {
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
    expect(String(at(290, "teacher.segments.7.subtitleJa"))).toContain("おすすめ");
    expect(String(at(1065, "teacher.segments.7.subtitleJa"))).toContain("すばらしい まとめだったね");
    expect(String(at(999, "teacher.segments.15.subtitleJa"))).toContain("いっしょに かぞえよう");
    expect(all(290)).toContain("ずかん");
  });

  it("スクリプトは 字幕と 日本語だけ（声 0）", () => {
    expect((RP_OPS as unknown[]).length).toBe(29);
    expect((OPS as unknown[]).length).toBe(17);
    for (const [, path] of OPS as [number, string, unknown, unknown][]) expect(path).toMatch(/\.subtitleJa$|^conversation\.lines\.\d+\.ja$/);
  });
});
