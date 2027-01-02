/**
 * 改善ループ 329（声 0）: 2 しゅうめ ランダム QA（22 レッスン）→ 字幕 16 op ＋ ロールプレイ 日本語 23 op
 *  - L647 so = だから（字幕・かいわ・ロールプレイ）・きょうの 文を レッスンの ことばに（L201／L333／L601／L1021／L1044／L1083）
 *  - 声に でる 英語に 日本語を（L12 s17／L102 s8・s19／L602 s8）・L851 s15・L571 おと・L1152 畑
 *  - ロールプレイ: L255／L556／L778／L1021／L1044／L1085／L1197
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS, RP_OPS } from "../scripts/loop329-content.mjs";

const all = (n: number) => JSON.stringify(getLesson(n));
const at = (n: number, path: string): unknown =>
  path.split(".").reduce<unknown>((o, k) => (o as Record<string, unknown> | undefined)?.[k], getLesson(n));

describe("ループ 329", () => {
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
    expect(String(at(647, "teacher.segments.6.subtitleJa"))).toContain("かくれた。だから");
    expect(all(647)).not.toContain("うれしいから、");
    expect(String(at(1152, "teacher.segments.18.subtitleJa"))).not.toContain("はたけ");
    expect(String(at(571, "teacher.segments.1.subtitleJa"))).toContain("あの おとは なに？");
  });

  it("スクリプトは 字幕と 日本語だけ（声 0）", () => {
    expect((RP_OPS as unknown[]).length).toBe(23);
    expect((OPS as unknown[]).length).toBe(16);
    for (const [, path] of OPS as [number, string, unknown, unknown][]) expect(path).toMatch(/\.subtitleJa$|^conversation\.lines\.\d+\.ja$/);
  });
});
