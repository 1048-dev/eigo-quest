/**
 * 改善ループ 331（声 0）: 2 しゅうめ ランダム QA（22 レッスン）→ 字幕 24 op ＋ ロールプレイ 日本語 7 op
 *  - L173 Then／Next の 日本語が 入れかわり → それから／つぎに に そろえる
 *  - きょうの 文を レッスンの ことばに（L569／L1158／L1189／L1195／L821）・話す 人の なまえ（L772／L861／L1189）
 *  - 声に でる 英語に 日本語を（L490）・レッスンの ことばに そろえる（L78／L246／L317／L362／L861）
 *  - ロールプレイ: L68／L362／L569／L772／L1158
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS, RP_OPS } from "../scripts/loop331-content.mjs";

const all = (n: number) => JSON.stringify(getLesson(n));
const at = (n: number, path: string): unknown =>
  path.split(".").reduce<unknown>((o, k) => (o as Record<string, unknown> | undefined)?.[k], getLesson(n));

describe("ループ 331", () => {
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
    for (const s of [8, 20]) expect(String(at(173, `teacher.segments.${s}.subtitleJa`))).toContain("「それから、やいて。」「つぎに、はちみつを かけて。」");
    expect(String(at(1158, "teacher.segments.1.subtitleJa"))).toContain("小さな 行動でも 大きな ちがいを 生み出せるよ。");
    expect(String(at(1158, "teacher.segments.1.subtitleJa"))).not.toContain("うむ。");
  });

  it("スクリプトは 字幕と 日本語だけ（声 0）", () => {
    expect((RP_OPS as unknown[]).length).toBe(7);
    expect((OPS as unknown[]).length).toBe(24);
    for (const [, path] of OPS as [number, string, unknown, unknown][]) expect(path).toMatch(/\.subtitleJa$|^conversation\.lines\.\d+\.ja$/);
  });
});
