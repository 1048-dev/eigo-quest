/**
 * 改善ループ 300（声 0）: 28 かいめの ランダム QA（24 レッスン）→ 字幕だけ＋かいわ ja 1
 *  - L65 Hello. I'm Haru. Nice to meet you. の やく・L51 s16／L100 s1 こえの 文の やく・L240 s18／s19 house の ou も「アウ」
 *  - L100／L240／L325／L519／L551／L557／L573／L613／L806／L957／L978: ことばを レッスンの ほかと おなじに・L282 かいわ うみ → ビーチ
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS, RP_OPS } from "../scripts/loop300-content.mjs";

type Seg = { say: string; subtitleJa?: string };
type L = { teacher: { segments: Seg[] } };
const lesson = (n: number) => getLesson(n) as unknown as L;
const sub = (n: number, si: number) => lesson(n).teacher.segments[si].subtitleJa ?? "";
const at = (n: number, path: string): unknown =>
  path.split(".").reduce<unknown>((o, k) => (o as Record<string, unknown> | undefined)?.[k], getLesson(n));

describe("ループ 300", () => {
  it("どの op も レッスンに はいっている", () => {
    for (const [n, path, , to] of OPS as [number, string, unknown, string][]) {
      expect(String(at(n, path)), `L${n} ${path}`).toContain(to);
    }
  });

  it("こえの 文に やくが ある・ことばは レッスンの ほかと おなじ", () => {
    for (const si of [7, 19]) expect(sub(65, si)).toContain("こんにちは。ハルです。はじめまして。");
    expect(sub(51, 16)).toContain("としょかんへ いこう。");
    expect(sub(240, 19)).toContain("アウ");
    expect(sub(806, 20)).toContain("つもり");
    expect(sub(957, 20)).not.toContain("同じくらい");
  });

  it("L282 の かいわは ビーチ", () => {
    expect(JSON.stringify(getLesson(282))).toContain("クリスマスには ビーチに いくんだって");
    expect((RP_OPS as unknown[]).length).toBe(1);
  });

  it("スクリプトは 字幕だけ（声 0）", () => {
    for (const [, path] of OPS as [number, string, unknown, unknown][]) expect(path).toMatch(/(\.subtitleJa|\.ja)$/);
  });
});
