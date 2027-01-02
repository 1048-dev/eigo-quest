/**
 * 改善ループ 328（声 0）: 2 しゅうめ ランダム QA（22 レッスン）→ 字幕 11 op ＋ ロールプレイ 日本語 28 op
 *  - L581 ゴール・きょうの 文を school／s16 と おなじに・クッション → ざぶとん（かいわ・ロールプレイ）
 *  - 声に でる 英語に 日本語を（L229 s8／L342 s20／L56 s15／L476 s8）・L614 s20／L763 s17・L1168 s6 ハルくん
 *  - ロールプレイ: L334／L607／L614／L645／L1011／L1016／L1109／L1168
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS, RP_OPS } from "../scripts/loop328-content.mjs";

const all = (n: number) => JSON.stringify(getLesson(n));
const at = (n: number, path: string): unknown =>
  path.split(".").reduce<unknown>((o, k) => (o as Record<string, unknown> | undefined)?.[k], getLesson(n));

describe("ループ 328", () => {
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
    expect(all(581)).not.toContain("クッション");
    expect(all(1109)).not.toContain("かたりて");
    expect(String(at(1168, "teacher.segments.6.subtitleJa"))).toContain("ハルくん「いいね！」");
    expect(String(at(581, "teacher.segments.20.subtitleJa"))).toContain("「ありがとう。なんて すてきな いえ！」");
  });

  it("スクリプトは 字幕と 日本語だけ（声 0）", () => {
    expect((RP_OPS as unknown[]).length).toBe(28);
    expect((OPS as unknown[]).length).toBe(11);
    for (const [, path] of OPS as [number, string, unknown, unknown][]) expect(path).toMatch(/\.subtitleJa$|^conversation\.lines\.\d+\.ja$/);
  });
});
