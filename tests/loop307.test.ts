/**
 * 改善ループ 307（声 0）: 35 かいめの ランダム QA（22 レッスン）→ 字幕 30 op ＋ ロールプレイ 日本語 9 op
 *  - きょうの 文を レッスンの ほかと おなじに（L430／L548／L563／L958／L1019／L1061 ほか）
 *  - こえで よむ 英語にも 日本語（L430 s17／L513／L548／L1029）・L868 の「」と 1つめ／2つめ
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS, RP_OPS } from "../scripts/loop307-content.mjs";

type Seg = { say: string; subtitleJa?: string };
type L = { teacher: { segments: Seg[] } };
const lesson = (n: number) => getLesson(n) as unknown as L;
const sub = (n: number, si: number) => lesson(n).teacher.segments[si].subtitleJa ?? "";
const at = (n: number, path: string): unknown =>
  path.split(".").reduce<unknown>((o, k) => (o as Record<string, unknown> | undefined)?.[k], getLesson(n));

describe("ループ 307", () => {
  it("どの op も レッスンに はいっている", () => {
    for (const [n, path, , to] of OPS as [number, string, unknown, string][]) {
      expect(String(at(n, path)), `L${n} ${path}`).toContain(to);
    }
  });

  it("ことばは レッスンの ほかと おなじ", () => {
    expect(sub(479, 1)).toContain("なぞなぞの とびら");
    expect(sub(513, 1)).not.toContain("いわ");
    expect(sub(548, 20)).toContain("「ついに、うごいた！」");
    expect(sub(958, 21)).not.toContain("グリーン・バレー");
    expect(sub(1061, 20)).not.toContain("ひかる えさ");
    expect(sub(767, 8)).not.toContain("きこえますか");
  });

  it("こえで よむ 英語にも 日本語", () => {
    expect(sub(513, 19)).toContain("「きを つけて！」");
    expect(sub(548, 20)).toContain("「まず、はぐるまを いれて。」");
    expect(sub(430, 17)).toContain("で はじめて");
  });

  it("ロールプレイ L488 は やね・L868 は 1つめ", () => {
    const all = (n: number) => JSON.stringify(getLesson(n));
    expect(all(488)).not.toContain("おくじょう");
    expect(all(868)).toContain("1つめ、あまい。2つめ、あまい！");
  });

  it("スクリプトは 字幕と 日本語だけ（声 0）", () => {
    expect((RP_OPS as unknown[]).length).toBe(9);
    expect((OPS as unknown[]).length).toBe(30);
    for (const [, path] of OPS as [number, string, unknown, unknown][]) expect(path).toMatch(/(\.subtitleJa|\.ja)$/);
  });
});
