/**
 * 改善ループ 309（声 0）: 37 かいめの ランダム QA（22 レッスン）→ 字幕 30 op ＋ ロールプレイ 日本語 8 op
 *  - きょうの 文を レッスンの ほかと おなじに（L410／L449／L520／L547／L586／L757／L758／L915／L1003 ほか）
 *  - こえで よむ 英語にも 日本語（L410／L492 s10／L667／L707）
 *  - L1119 s6: キコちゃんの せりふに なまえ・ロールプレイ 日本語（L667／L699／L707／L758／L824／L1119）
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS, RP_OPS } from "../scripts/loop309-content.mjs";

type Seg = { say: string; subtitleJa?: string };
type L = { teacher: { segments: Seg[] } };
const lesson = (n: number) => getLesson(n) as unknown as L;
const sub = (n: number, si: number) => lesson(n).teacher.segments[si].subtitleJa ?? "";
const all = (n: number) => JSON.stringify(getLesson(n));
const at = (n: number, path: string): unknown =>
  path.split(".").reduce<unknown>((o, k) => (o as Record<string, unknown> | undefined)?.[k], getLesson(n));

describe("ループ 309", () => {
  it("どの op も レッスンに はいっている", () => {
    for (const [n, path, , to] of OPS as [number, string, unknown, string][]) {
      expect(String(at(n, path)), `L${n} ${path}`).toContain(to);
    }
    for (const [, n, , to] of RP_OPS as [number, number, string, string][]) {
      expect(all(n), `L${n} RP`).toContain(JSON.stringify(to).slice(1, -1));
    }
  });

  it("こえで よむ 英語にも 日本語", () => {
    expect(sub(667, 20)).not.toContain("What did you observe?");
    expect(sub(667, 8)).toContain("「レーズンが あがったり さがったり したよ。」");
    expect(sub(707, 20)).toContain("「まどの そとを みて！ おしろが あるよ。」");
    expect(sub(1119, 6)).toContain("キコちゃん「ああ、また さいごの 音が");
  });

  it("ことばは レッスンの ほかと おなじ", () => {
    expect(sub(757, 1)).toContain("ものがたり");
    expect(sub(496, 19)).toContain("うちゅうへ いきます");
    expect(sub(586, 19)).not.toContain("雨");
    expect(sub(1003, 1)).toContain("おしえて もらえますか？");
    expect(all(758)).not.toContain("かんきゃく");
    expect(all(707)).not.toContain("おしろの よこに");
  });

  it("スクリプトは 字幕と ロールプレイ 日本語だけ（声 0）", () => {
    expect((RP_OPS as unknown[]).length).toBe(8);
    expect((OPS as unknown[]).length).toBe(30);
    for (const [, path] of OPS as [number, string, unknown, unknown][]) expect(path).toMatch(/\.subtitleJa$/);
  });
});
