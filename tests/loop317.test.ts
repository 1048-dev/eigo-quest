/**
 * 改善ループ 317（声 0）: 45 かいめの ランダム QA（22 レッスン）→ 字幕 52 op ＋ ロールプレイ 日本語 45 op
 *  - きょうの 文を レッスンの ほかと おなじに（L604／L839／L919／L1005／L729／L780／L829／L932／L942／L991／L1102／L1146／L1194 ほか）
 *  - L785 ロールプレイの きまり文の いれかわり・はなす 人（L1190 s8 ビリモ・L1194 s7 キコちゃん）・L729 ながぐつ・L700 ぼくじょう
 *  - ロールプレイ: L604／L662／L711／L734／L782／L785／L839／L1005／L1170／L932／L991／L1070／L1102／L1146
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS, RP_OPS } from "../scripts/loop317-content.mjs";

type Seg = { say: string; subtitleJa?: string };
type L = { teacher: { segments: Seg[] } };
const lesson = (n: number) => getLesson(n) as unknown as L;
const sub = (n: number, si: number) => lesson(n).teacher.segments[si].subtitleJa ?? "";
const all = (n: number) => JSON.stringify(getLesson(n));
const at = (n: number, path: string): unknown =>
  path.split(".").reduce<unknown>((o, k) => (o as Record<string, unknown> | undefined)?.[k], getLesson(n));

describe("ループ 317", () => {
  it("どの op も レッスンに はいっている", () => {
    for (const [n, path, , to] of OPS as [number, string, unknown, string][]) {
      expect(String(at(n, path)), `L${n} ${path}`).toContain(to);
    }
    for (const [, n, , to] of RP_OPS as [number, number, string, string][]) {
      for (const piece of to.split(/",\s*"/).map((x) => x.replace(/^[\s",[\]]+|[\s",[\]]+$/g, "")).filter((x) => x && !/^[A-Za-z]/.test(x))) {
        expect(all(n), `L${n} RP`).toContain(JSON.stringify(piece).slice(1, -1));
      }
    }
  });

  it("ことばと はなす 人は レッスンの ほかと おなじ", () => {
    expect(sub(604, 8)).toContain("ばんごうを おまちがえだと おもいます");
    expect(sub(785, 20)).toContain("からだを たいせつにね");
    expect(sub(729, 19)).toContain("ながぐつ");
    expect(sub(700, 20)).toContain("ぼくじょう");
    expect(sub(1190, 8)).toContain("ビリモ「ぼくの ブースが いちばん！」");
    expect(sub(1194, 7)).toContain("キコちゃん");
    expect(all(734)).not.toContain("しらないの");
  });

  it("スクリプトは 字幕と 日本語だけ（声 0）", () => {
    expect((RP_OPS as unknown[]).length).toBe(45);
    expect((OPS as unknown[]).length).toBe(52);
    for (const [, path] of OPS as [number, string, unknown, unknown][]) expect(path).toMatch(/\.subtitleJa$|^conversation\.lines\.\d+\.ja$/);
  });
});
