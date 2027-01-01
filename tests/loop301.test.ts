/**
 * 改善ループ 301（声 0）: 29 かいめの ランダム QA（24 レッスン）→ 字幕だけ＋かいわ ja 4
 *  - L134 ごめんね／いいよ・L390 ビリモの ことば・L875 こえの 文の やく・L928 まず／つぎに かこう
 *  - L1067 1つめ／2つめ（タイトル・かいわと おなじ）・ほかは ことばを レッスンの ほかと おなじに
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS, RP_OPS } from "../scripts/loop301-content.mjs";

type Seg = { say: string; subtitleJa?: string };
type L = { teacher: { segments: Seg[] } };
const lesson = (n: number) => getLesson(n) as unknown as L;
const sub = (n: number, si: number) => lesson(n).teacher.segments[si].subtitleJa ?? "";
const at = (n: number, path: string): unknown =>
  path.split(".").reduce<unknown>((o, k) => (o as Record<string, unknown> | undefined)?.[k], getLesson(n));

describe("ループ 301", () => {
  it("どの op も レッスンに はいっている", () => {
    for (const [n, path, , to] of OPS as [number, string, unknown, string][]) {
      expect(String(at(n, path)), `L${n} ${path}`).toContain(to);
    }
  });

  it("こえの 文に やくが ある・ことばは レッスンの ほかと おなじ", () => {
    expect(sub(134, 19)).toContain("ごめんね。");
    expect(sub(875, 19)).toContain("ついて きて ください。");
    expect(sub(924, 20)).toContain("ぜったいに あきらめなかった");
    for (const si of [1, 7, 19, 20]) expect(sub(1067, si)).toContain("1つめに、深海は くらい。");
    expect(sub(1045, 20)).not.toContain("くれる？");
  });

  it("かいわ: L489 は やね・L1067 は 1つめ", () => {
    const j489 = JSON.stringify(getLesson(489));
    expect(j489).not.toContain("おくじょう");
    expect(JSON.stringify(getLesson(1067))).toContain("1つめに、しんかいは くらい。");
    expect((RP_OPS as unknown[]).length).toBe(4);
  });

  it("スクリプトは 字幕だけ（声 0）", () => {
    for (const [, path] of OPS as [number, string, unknown, unknown][]) expect(path).toMatch(/(\.subtitleJa|\.ja)$/);
  });
});
