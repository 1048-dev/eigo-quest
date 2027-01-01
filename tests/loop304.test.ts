/**
 * 改善ループ 304（声 0）: 32 かいめの ランダム QA（22 レッスン）→ 字幕 25 op だけ
 *  - ことばを レッスンの ほかと おなじに（L443／L511／L521／L746／L895／L1112 ほか）
 *  - こえで よむ 英語に 日本語を つける（L464／L533／L818）・L541 エコーバレー → こだまの たに
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS, RP_OPS } from "../scripts/loop304-content.mjs";

type Seg = { say: string; subtitleJa?: string };
type L = { teacher: { segments: Seg[] } };
const lesson = (n: number) => getLesson(n) as unknown as L;
const sub = (n: number, si: number) => lesson(n).teacher.segments[si].subtitleJa ?? "";
const at = (n: number, path: string): unknown =>
  path.split(".").reduce<unknown>((o, k) => (o as Record<string, unknown> | undefined)?.[k], getLesson(n));

describe("ループ 304", () => {
  it("どの op も レッスンに はいっている", () => {
    for (const [n, path, , to] of OPS as [number, string, unknown, string][]) {
      expect(String(at(n, path)), `L${n} ${path}`).toContain(to);
    }
  });

  it("ことばは レッスンの ほかと おなじ", () => {
    for (const si of [8, 19]) expect(sub(443, si)).not.toContain("ぐんぐん のび");
    expect(sub(521, 20)).not.toContain("はは バナナ");
    expect(sub(541, 0)).not.toContain("エコーバレー");
    expect(sub(511, 19)).toContain("「こだまの たには へいげんより ひろい。」");
    for (const si of [8, 20]) expect(sub(746, si)).not.toMatch(/パンくず|たべかす/);
    for (const si of [1, 19]) expect(sub(895, si)).toContain("りゆうの 1つは");
    expect(sub(1112, 6)).toContain("わくわくが とまらない");
  });

  it("こえで よむ 英語にも 日本語", () => {
    expect(sub(464, 20)).toContain("「うん、つかれた。／ううん、つかれなかったよ。」");
    expect(sub(533, 18)).toContain("おひさまの ほうが おおきい");
    expect(sub(818, 17)).toContain("「はるが いちばんだと おもう！」");
  });

  it("スクリプトは 字幕だけ（声 0）", () => {
    expect((RP_OPS as unknown[]).length).toBe(0);
    for (const [, path] of OPS as [number, string, unknown, unknown][]) expect(path).toMatch(/\.subtitleJa$/);
  });
});
