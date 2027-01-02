/**
 * 改善ループ 347（声 0）: 2 しゅうめ ランダム QA（22 レッスン）→ 字幕 19 op ＋ ロールプレイ 日本語 11 op
 *  - 字幕を レッスンの ことばに（L593 つもり／と おもう・L537 きみは いちばんの ともだち・L147・L275・L265）
 *  - 声が よむ 英語の 日本語（L593／L537／L473／L156／L493／L99）
 *  - ロールプレイ: L505 going to = つもり・L368 だいじょうぶ・L99 きにいった
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS, RP_OPS } from "../scripts/loop347-content.mjs";

const all = (n: number) => JSON.stringify(getLesson(n));
const at = (n: number, path: string): unknown =>
  path.split(".").reduce<unknown>((o, k) => (o as Record<string, unknown> | undefined)?.[k], getLesson(n));

describe("ループ 347", () => {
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
    expect(String(at(593, "teacher.segments.6.subtitleJa"))).toContain("ながく なると おもう！");
    expect(String(at(593, "conversation.lines.3.ja"))).toContain("する つもり。");
    expect(String(at(537, "teacher.segments.20.subtitleJa"))).toContain("きみは いちばんの ともだち。");
    expect(String(at(537, "teacher.segments.8.subtitleJa"))).not.toContain("あなたは さいこうの ともだち");
    expect(String(at(265, "teacher.segments.20.subtitleJa"))).not.toContain("とても おいしかった");
    expect(String(at(99, "teacher.segments.20.subtitleJa"))).toContain("ありがとう。きにいったよ！");
    expect(all(368)).toContain("だいじょうぶ。ちいさいよ。");
  });

  it("スクリプトは 字幕と 日本語だけ（声 0）", () => {
    expect((RP_OPS as unknown[]).length).toBe(11);
    expect((OPS as unknown[]).length).toBe(19);
    for (const [, path] of OPS as [number, string, unknown, unknown][]) expect(path).toMatch(/\.subtitleJa$|^conversation\.lines\.\d+\.ja$|^recap\.highlightsJa\.\d+$/);
  });
});
