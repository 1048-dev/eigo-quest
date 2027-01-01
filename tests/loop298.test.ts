/**
 * 改善ループ 298（声 0）: 26 かいめの ランダム QA（24 レッスン）→ 字幕・会話の ja だけ
 *  - L244 favorite = いちばん すきな・L1181 every weekend = まいしゅうまつ・L311 soccer player の やく
 *  - L109／L130／L157／L380／L490／L706／L853／L874／L917／L1077／L1085／L1162: ことばを レッスンの ほかと おなじに
 *  - 会話: L244 いちばん すきな（world-09）・L1162 せかいの あちこちから（world-39）
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS } from "../scripts/loop298-content.mjs";

type Seg = { say: string; subtitleJa?: string };
type L = { teacher: { segments: Seg[] } };
const lesson = (n: number) => getLesson(n) as unknown as L;
const sub = (n: number, si: number) => lesson(n).teacher.segments[si].subtitleJa ?? "";
const at = (n: number, path: string): unknown =>
  path.split(".").reduce<unknown>((o, k) => (o as Record<string, unknown> | undefined)?.[k], getLesson(n));

describe("ループ 298", () => {
  it("どの op も レッスンに はいっている", () => {
    for (const [n, path, , to] of OPS as [number, string, unknown, string][]) {
      expect(String(at(n, path)), `L${n} ${path}`).toContain(to);
    }
  });

  it("ことばは レッスンの ほかと おなじ", () => {
    expect(sub(244, 7)).toContain("いちばん すきな きせつ");
    expect(sub(1181, 17)).toContain("まいしゅうまつ");
    expect(sub(1181, 17)).not.toContain("しゅうまつは いつも");
    expect(sub(1077, 1)).toContain("ボトル");
    expect(sub(311, 5)).toContain("サッカーせんしゅ");
    expect(sub(1162, 6)).not.toContain("きょうの 文");
  });

  it("スクリプトは 字幕と 会話の ja だけ（声 0）", () => {
    for (const [, path] of OPS as [number, string, unknown, unknown][]) expect(path).toMatch(/(\.subtitleJa|\.ja)$/);
  });
});
