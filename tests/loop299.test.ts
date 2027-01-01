/**
 * 改善ループ 299（声 0）: 27 かいめの ランダム QA（24 レッスン）→ 字幕だけ
 *  - L62 I'm Kiko. How about you? の やく・L155 s6 Find signs and letters. の やく・L705 s20／L748 s8 こえの 文の やく
 *  - L208／L211／L238／L250／L358／L440／L593／L623／L650／L715／L748／L775／L962／L1071／L1186: ことばを レッスンの ほかと おなじに
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS } from "../scripts/loop299-content.mjs";

type Seg = { say: string; subtitleJa?: string };
type L = { teacher: { segments: Seg[] } };
const lesson = (n: number) => getLesson(n) as unknown as L;
const sub = (n: number, si: number) => lesson(n).teacher.segments[si].subtitleJa ?? "";
const at = (n: number, path: string): unknown =>
  path.split(".").reduce<unknown>((o, k) => (o as Record<string, unknown> | undefined)?.[k], getLesson(n));

describe("ループ 299", () => {
  it("どの op も レッスンに はいっている", () => {
    for (const [n, path, , to] of OPS as [number, string, unknown, string][]) {
      expect(String(at(n, path)), `L${n} ${path}`).toContain(to);
    }
  });

  it("こえの 文に やくが ある・ことばは レッスンの ほかと おなじ", () => {
    for (const si of [7, 16, 19]) expect(sub(62, si)).toContain("キコだよ。あなたは？");
    expect(sub(155, 6)).toContain("かんばんと もじを さがして");
    expect(sub(208, 8)).not.toContain("10か」");
    expect(sub(1071, 8)).not.toContain("しつもんですね");
    expect(sub(1071, 20)).not.toContain("せつめい します");
  });

  it("スクリプトは 字幕だけ（声 0）", () => {
    for (const [, path] of OPS as [number, string, unknown, unknown][]) expect(path).toMatch(/(\.subtitleJa|\.ja)$/);
  });
});
