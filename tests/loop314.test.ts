/**
 * 改善ループ 314（声 0）: 42 かいめの ランダム QA（22 レッスン）→ 字幕 35 op ＋ ロールプレイ 日本語 16 op
 *  - きょうの 文を レッスンの ほかと おなじに（L620／L649／L730／L801／L805／L850／L867／L890／L893／L898／L909／L951／L1037／L1093 ほか）
 *  - こえで よむ ことばの 名前と 日本語（L904 s6・L649 s17・L756 s8・L909 s20・L1199 s7）
 *  - ロールプレイ: L649／L850／L867／L890／L898／L1037／L1199
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS, RP_OPS } from "../scripts/loop314-content.mjs";

type Seg = { say: string; subtitleJa?: string };
type L = { teacher: { segments: Seg[] } };
const lesson = (n: number) => getLesson(n) as unknown as L;
const sub = (n: number, si: number) => lesson(n).teacher.segments[si].subtitleJa ?? "";
const all = (n: number) => JSON.stringify(getLesson(n));
const at = (n: number, path: string): unknown =>
  path.split(".").reduce<unknown>((o, k) => (o as Record<string, unknown> | undefined)?.[k], getLesson(n));

describe("ループ 314", () => {
  it("どの op も レッスンに はいっている", () => {
    for (const [n, path, , to] of OPS as [number, string, unknown, string][]) {
      expect(String(at(n, path)), `L${n} ${path}`).toContain(to);
    }
    for (const [, n, , to] of RP_OPS as [number, number, string, string][]) {
      for (const piece of to.split(/",\s*"/).map((x) => x.replace(/^[\s",[]+|[\s",[]+$/g, "")).filter((x) => x && !/^[A-Za-z]/.test(x))) {
        expect(all(n), `L${n} RP`).toContain(JSON.stringify(piece).slice(1, -1));
      }
    }
  });

  it("ことばは レッスンの ほかと おなじ", () => {
    expect(sub(904, 6)).toContain("ビリモ「見て！");
    expect(sub(904, 6)).not.toContain("きょうの 文「くるくる");
    expect(sub(1037, 20)).not.toContain("かんこうきゃく");
    expect(sub(1093, 1)).not.toContain("花ぞの");
    expect(sub(1093, 20)).not.toContain("花ぞの");
    expect(sub(951, 20)).not.toContain("大切");
    expect(sub(1199, 7)).toContain("わたしも おなじ");
    expect(all(1037)).not.toContain("ぶぶんてきには さんせい");
  });

  it("スクリプトは 字幕と 日本語だけ（声 0）", () => {
    expect((RP_OPS as unknown[]).length).toBe(16);
    expect((OPS as unknown[]).length).toBe(35);
    for (const [, path] of OPS as [number, string, unknown, unknown][]) expect(path).toMatch(/\.subtitleJa$|^conversation\.lines\.\d+\.ja$/);
  });
});
