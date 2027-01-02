/**
 * 改善ループ 332（声 0）: 2 しゅうめ ランダム QA（22 レッスン）→ 字幕 27 op ＋ ロールプレイ 日本語 15 op
 *  - きょうの 文を レッスンの ことばに（L175／L186／L285／L355／L497／L565／L693／L825／L1024）
 *  - 話す 人の なまえ（L420／L753）・ひとつの 文を ひとつの 「」に（L175／L186／L565／L753）
 *  - 声に でる 英語に 日本語を（L285／L355／L437／L497／L565／L693）・L97 ふたつ → 2つ
 *  - ロールプレイ: L690／L740／L753／L825／L1010
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS, RP_OPS } from "../scripts/loop332-content.mjs";

const all = (n: number) => JSON.stringify(getLesson(n));
const at = (n: number, path: string): unknown =>
  path.split(".").reduce<unknown>((o, k) => (o as Record<string, unknown> | undefined)?.[k], getLesson(n));

describe("ループ 332", () => {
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
    expect(String(at(97, "teacher.segments.7.subtitleJa"))).toContain("「あかい ハートを 2つ ください。」");
    expect(String(at(825, "teacher.segments.20.subtitleJa"))).toContain("1つめ、たべものが おいしい。");
    expect(String(at(825, "teacher.segments.20.subtitleJa"))).not.toContain("ごはんが おいしい");
  });

  it("スクリプトは 字幕と 日本語だけ（声 0）", () => {
    expect((RP_OPS as unknown[]).length).toBe(15);
    expect((OPS as unknown[]).length).toBe(27);
    for (const [, path] of OPS as [number, string, unknown, unknown][]) expect(path).toMatch(/\.subtitleJa$|^conversation\.lines\.\d+\.ja$/);
  });
});
