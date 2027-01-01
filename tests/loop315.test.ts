/**
 * 改善ループ 315（声 0）: 43 かいめの ランダム QA（22 レッスン）→ 字幕 45 op ＋ ロールプレイ 日本語 28 op
 *  - きょうの 文を レッスンの ほかと おなじに（L653／L676／L685／L689／L702／L708／L777／L779／L934／L945／L1055／L1114／L1121／L1173／L1179／L1198 ほか）
 *  - はなす 人の 名前と いみ（L1179 s8・L1114 s6・L1198 s6・L689 s8）
 *  - ロールプレイ: L603／L653／L779／L1055／L1114／L1179
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS, RP_OPS } from "../scripts/loop315-content.mjs";

type Seg = { say: string; subtitleJa?: string };
type L = { teacher: { segments: Seg[] } };
const lesson = (n: number) => getLesson(n) as unknown as L;
const sub = (n: number, si: number) => lesson(n).teacher.segments[si].subtitleJa ?? "";
const all = (n: number) => JSON.stringify(getLesson(n));
const at = (n: number, path: string): unknown =>
  path.split(".").reduce<unknown>((o, k) => (o as Record<string, unknown> | undefined)?.[k], getLesson(n));

describe("ループ 315", () => {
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
    expect(sub(1179, 8)).not.toContain("ぼくの 先生も");
    expect(sub(1179, 8)).toContain("ハルくん");
    expect(sub(1198, 6)).toContain("キコちゃん「さんせい。");
    expect(sub(777, 6)).not.toContain("きゃくほん");
    expect(sub(702, 8)).not.toContain("でんしゃ");
    expect(all(1055)).not.toContain("おどろきの はなし");
  });

  it("スクリプトは 字幕と 日本語だけ（声 0）", () => {
    expect((RP_OPS as unknown[]).length).toBe(28);
    expect((OPS as unknown[]).length).toBe(45);
    for (const [, path] of OPS as [number, string, unknown, unknown][]) expect(path).toMatch(/\.subtitleJa$|^conversation\.lines\.\d+\.ja$/);
  });
});
