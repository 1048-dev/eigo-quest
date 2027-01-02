/**
 * 改善ループ 342（声 0）: 2 しゅうめ ランダム QA（22 レッスン）→ 字幕 27 op ＋ ロールプレイ 日本語 29 op
 *  - 字幕を レッスンの ことばに（L41／L150／L219／L393／L532／L572／L610／L657／L696／L705／L917／L1023／L1103）
 *  - よむ 英語の 日本語・はなす 人の なまえ（L1103）
 *  - ロールプレイ: L34／L38／L219／L393／L610／L673／L705／L811／L1023／L1103
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS, RP_OPS } from "../scripts/loop342-content.mjs";

const all = (n: number) => JSON.stringify(getLesson(n));
const at = (n: number, path: string): unknown =>
  path.split(".").reduce<unknown>((o, k) => (o as Record<string, unknown> | undefined)?.[k], getLesson(n));

describe("ループ 342", () => {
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
    expect(String(at(1103, "teacher.segments.7.subtitleJa"))).toContain("リコちゃん「わたしも！");
    expect(String(at(219, "teacher.segments.20.subtitleJa"))).toContain("「ごうけいで 1000えんです。」");
    expect(String(at(917, "teacher.segments.0.subtitleJa"))).toContain("ときの げきじょう");
    expect(all(1103)).not.toContain("ドラゴン");
    expect(all(38)).toContain("ひとつ");
  });

  it("スクリプトは 字幕と 日本語だけ（声 0）", () => {
    expect((RP_OPS as unknown[]).length).toBe(29);
    expect((OPS as unknown[]).length).toBe(27);
    for (const [, path] of OPS as [number, string, unknown, unknown][]) expect(path).toMatch(/\.subtitleJa$|^conversation\.lines\.\d+\.ja$/);
  });
});
