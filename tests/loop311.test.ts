/**
 * 改善ループ 311（声 0）: 39 かいめの ランダム QA（22 レッスン）→ 字幕 37 op ＋ ロールプレイ 日本語 8 op
 *  - こえで よむ めあての 英語に 日本語（L401／L436／L463／L481／L485／L487／L515／L523／L527／L553 s1）
 *  - きょうの 文を レッスンの ほかと おなじに（L436／L481／L487／L523／L745／L776／L822／L930／L940／L953／L1009 ほか）
 *  - ロールプレイ: L485 やねの うえ・ホットココア、L745 つぎに、L880 うちゅうの のうか
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS, RP_OPS } from "../scripts/loop311-content.mjs";

type Seg = { say: string; subtitleJa?: string };
type L = { teacher: { segments: Seg[] } };
const lesson = (n: number) => getLesson(n) as unknown as L;
const sub = (n: number, si: number) => lesson(n).teacher.segments[si].subtitleJa ?? "";
const all = (n: number) => JSON.stringify(getLesson(n));
const at = (n: number, path: string): unknown =>
  path.split(".").reduce<unknown>((o, k) => (o as Record<string, unknown> | undefined)?.[k], getLesson(n));

describe("ループ 311", () => {
  it("どの op も レッスンに はいっている", () => {
    for (const [n, path, , to] of OPS as [number, string, unknown, string][]) {
      expect(String(at(n, path)), `L${n} ${path}`).toContain(to);
    }
    for (const [, n, , to] of RP_OPS as [number, number, string, string][]) {
      // RP op の to が TS の "…", "…" を またぐ ときは 文ごとに みる
      for (const piece of to.split(/",\s*"/).map((x) => x.replace(/^"|"$/g, ""))) {
        expect(all(n), `L${n} RP`).toContain(JSON.stringify(piece).slice(1, -1));
      }
    }
  });

  it("ことばは レッスンの ほかと おなじ", () => {
    expect(sub(401, 19)).toContain("にんじんが はいっています");
    expect(sub(436, 20)).toContain("となり");
    expect(sub(487, 19)).not.toContain("雨");
    expect(all(485)).not.toMatch(/おくじょう|あたたかい ココア/);
    expect(all(745)).not.toContain("それから、あおい はね");
    expect(all(880)).not.toContain("やさいを そだてる ひと");
  });

  it("スクリプトは 字幕と 日本語だけ（声 0）", () => {
    expect((RP_OPS as unknown[]).length).toBe(8);
    expect((OPS as unknown[]).length).toBe(37);
    for (const [, path] of OPS as [number, string, unknown, unknown][]) expect(path).toMatch(/\.subtitleJa$|^conversation\.lines\.\d+\.ja$/);
  });
});
