/**
 * 改善ループ 326（声 0）: 2 しゅうめ ランダム QA（22 レッスン）→ 字幕 25 op ＋ ロールプレイ 日本語 23 op
 *  - L441 We're ～ing を「いま している」に・L369 Yes, she does!・L335／L119／L445 きょうの 文・1つの「」
 *  - L988 s6／L1113 s6 話す 人と じゅんばん・L931／L661／L994／L996／L1113 まとめを レッスンの ほかと おなじに
 *  - ロールプレイ: L109／L119／L268／L301／L335／L715／L996／L1007／L1113
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS, RP_OPS } from "../scripts/loop326-content.mjs";

const all = (n: number) => JSON.stringify(getLesson(n));
const at = (n: number, path: string): unknown =>
  path.split(".").reduce<unknown>((o, k) => (o as Record<string, unknown> | undefined)?.[k], getLesson(n));

describe("ループ 326", () => {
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
    expect(all(996)).not.toContain("さむく ないですか");
    expect(all(1007)).not.toContain("こわれて いるようです");
    expect(all(1007)).not.toContain("むかわせます");
    expect(all(109)).not.toContain("いっしょに きて");
    expect(all(441)).not.toContain("なかに いましょう");
    expect(all(369)).not.toContain("すきみたい");
    expect(all(335)).not.toContain("これは わたしの ともだち");
  });

  it("スクリプトは 字幕と 日本語だけ（声 0）", () => {
    expect((RP_OPS as unknown[]).length).toBe(23);
    expect((OPS as unknown[]).length).toBe(25);
    for (const [, path] of OPS as [number, string, unknown, unknown][]) expect(path).toMatch(/\.subtitleJa$|^conversation\.lines\.\d+\.ja$/);
  });
});
