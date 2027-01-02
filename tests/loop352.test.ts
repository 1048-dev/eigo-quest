/**
 * 改善ループ 352（声 0）: 3 しゅうめ ランダム QA（22 レッスン）→ 字幕 16 op ＋ ロールプレイ 日本語 5 op
 *  - 声が よむ 英語の 日本語（L694 s8・L468 s1／s17・L561 s1・L1184 s18 キコちゃん「ええと」）
 *  - 黒板 1 文を 1 つの 「」に（L1080 s1）
 *  - ことばを レッスンと おなじに（L108 s20・L468 s19・L1080 s19・L916 s1／s20）
 *  - ロールプレイ: L108 だれでしょう？・L394 おちゃ・L762 ふしぎな おと
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS, RP_OPS } from "../scripts/loop352-content.mjs";

const all = (n: number) => JSON.stringify(getLesson(n));
const at = (n: number, path: string): unknown =>
  path.split(".").reduce<unknown>((o, k) => (o as Record<string, unknown> | undefined)?.[k], getLesson(n));

describe("ループ 352", () => {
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
    expect(all(394)).not.toContain("こうちゃ");
    expect(all(762)).not.toContain("へんな おと");
    expect(all(108)).not.toContain("ぶた なの？");
    expect(String(at(1080, "teacher.segments.1.subtitleJa"))).toContain("「きいて くれて ありがとう。しつもんは ありますか？」");
    expect(String(at(1184, "teacher.segments.18.subtitleJa"))).toContain("キコちゃん「ええと。");
  });

  it("スクリプトは 字幕と 日本語だけ（声 0）", () => {
    expect((RP_OPS as unknown[]).length).toBe(5);
    expect((OPS as unknown[]).length).toBe(16);
    for (const [, path] of OPS as [number, string, unknown, unknown][]) expect(path).toMatch(/\.subtitleJa$|^conversation\.lines\.\d+\.ja$|^recap\.highlightsJa\.\d+$/);
  });
});
