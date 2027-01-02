/**
 * 改善ループ 358（声 0）: 3 しゅうめ ランダム QA（22 レッスン）→ 字幕 7 op ＋ 会話 日本語 1 op ＋ ロールプレイ 日本語 6 op
 *  - 声で よむ 黒板を 字幕にも（L798 s20 ― の 2 つ・L1199 s6 わたしも・L430 s1 たとえば）
 *  - ことばを そろえる（L1199 s14 すこし・L980 s1・L948 s21・L943 s20・L1191 きみたち）
 *  - ロールプレイ: L775（ワールド 26）・L980（ワールド 33）
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS, RP_OPS } from "../scripts/loop358-content.mjs";

const all = (n: number) => JSON.stringify(getLesson(n));
const at = (n: number, path: string): unknown =>
  path.split(".").reduce<unknown>((o, k) => (o as Record<string, unknown> | undefined)?.[k], getLesson(n));

describe("ループ 358", () => {
  it("どの op も レッスンに はいっている", () => {
    for (const [n, path, , to] of OPS as [number, string, unknown, string][]) {
      expect(String(at(n, path)), `L${n} ${path}`).toContain(String(to).trim());
    }
    for (const [, n, , to] of RP_OPS as [number, number, string, string][]) {
      for (const piece of to.split(/",\s*"/).map((x) => x.replace(/^[\s",[\]()T]+|[\s",[\]]+$/g, "")).filter((x) => x && !/^[A-Za-z]/.test(x))) {
        expect(all(n), `L${n} RP`).toContain(JSON.stringify(piece).slice(1, -1));
      }
    }
  });

  it("ことばは レッスンの ほかと おなじ", () => {
    expect(String(at(798, "teacher.segments.20.subtitleJa"))).toContain("「いっしょに さんぽに いかない？ ― それは いい かんがえ。」");
    expect(String(at(1199, "teacher.segments.6.subtitleJa"))).toContain("キコちゃん「わたしも。すこし");
    expect(String(at(948, "teacher.segments.21.subtitleJa"))).not.toContain("赤ちゃん");
    expect(String(at(980, "teacher.segments.1.subtitleJa"))).not.toContain("もぐろう");
    expect(String(at(1191, "conversation.lines.3.ja"))).toContain("きみたちが いなかったら");
    expect(all(775)).not.toContain("まっくらな ばめん");
    expect(all(980)).not.toContain("つくえの したに はいって");
  });

  it("スクリプトは 字幕と 日本語だけ（声 0）", () => {
    expect((RP_OPS as unknown[]).length).toBe(6);
    expect((OPS as unknown[]).length).toBe(8);
    for (const [, path] of OPS as [number, string, unknown, unknown][]) expect(path).toMatch(/\.subtitleJa$|^conversation\.lines\.\d+\.ja$/);
  });
});
