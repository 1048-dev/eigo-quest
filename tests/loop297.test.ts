/**
 * 改善ループ 297（声 0）: 25 かいめの ランダム QA（24 レッスン）→ 字幕・会話の ja だけ
 *  - L48／L60／L141 Your turn: エマの れいに やくを つける・L407／L505／L789／L1125: こえの 文の やくを たす
 *  - L60／L233／L237／L242／L266／L362／L404／L437／L536／L575／L587／L884／L1134: ことばを レッスンの ほかと おなじに
 *  - 会話: L241 カード の なまえ・L242 いちばん すきな・L575 ちょうちん
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS } from "../scripts/loop297-content.mjs";

type Seg = { say: string; subtitleJa?: string };
type L = { teacher: { segments: Seg[] } };
const lesson = (n: number) => getLesson(n) as unknown as L;
const sub = (n: number, si: number) => lesson(n).teacher.segments[si].subtitleJa ?? "";
const at = (n: number, path: string): unknown =>
  path.split(".").reduce<unknown>((o, k) => (o as Record<string, unknown> | undefined)?.[k], getLesson(n));

describe("ループ 297", () => {
  it("どの op も レッスンに はいっている", () => {
    for (const [n, path, , to] of OPS as [number, string, unknown, string][]) {
      expect(String(at(n, path)), `L${n} ${path}`).toContain(to);
    }
  });

  it("こえの 文の やくが ある", () => {
    expect(sub(407, 20)).toContain("「はい、おねがいします。すこしだけ。」");
    expect(sub(505, 20)).toContain("「しつもんは ありますか？」");
    expect(sub(789, 20)).toContain("「がめんを みる じかんは どのくらい？」");
    expect(sub(141, 17)).toContain("たとえば「じょうぎ もってる？」");
  });

  it("ことばは レッスンの ほかと おなじ", () => {
    expect(sub(60, 16)).toContain("「アイスクリームが ほしい」");
    expect(sub(884, 15)).not.toContain("ねこに ついて");
    expect(sub(1134, 16)).toContain("『子ヒツジから でんせつへ』");
  });

  it("スクリプトは 字幕と 会話の ja だけ（声 0）", () => {
    for (const [, path] of OPS as [number, string, unknown, unknown][]) expect(path).toMatch(/(\.subtitleJa|\.ja)$/);
  });
});
