/**
 * 改善ループ 310（声 0）: 38 かいめの ランダム QA（22 レッスン）→ 字幕・かいわ 日本語 35 op ＋ ロールプレイ 日本語 9 op
 *  - きょうの 文を レッスンの ほかと おなじに（L405／L450／L560／L595／L608／L749／L837／L921／L922／L974／L1049／L1063 ほか）
 *  - こえで よむ 英語にも 日本語（L413／L439／L453／L461／L560／L595 s1）
 *  - L461: 「キーホルダーを かったよ」・ロールプレイ おかあさん／おとうさん、L595 ごみ、L882 すごい アイデア
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS, RP_OPS } from "../scripts/loop310-content.mjs";

type Seg = { say: string; subtitleJa?: string };
type L = { teacher: { segments: Seg[] } };
const lesson = (n: number) => getLesson(n) as unknown as L;
const sub = (n: number, si: number) => lesson(n).teacher.segments[si].subtitleJa ?? "";
const all = (n: number) => JSON.stringify(getLesson(n));
const at = (n: number, path: string): unknown =>
  path.split(".").reduce<unknown>((o, k) => (o as Record<string, unknown> | undefined)?.[k], getLesson(n));

describe("ループ 310", () => {
  it("どの op も レッスンに はいっている", () => {
    for (const [n, path, , to] of OPS as [number, string, unknown, string][]) {
      expect(String(at(n, path)), `L${n} ${path}`).toContain(to);
    }
    for (const [, n, , to] of RP_OPS as [number, number, string, string][]) {
      expect(all(n), `L${n} RP`).toContain(JSON.stringify(to).slice(1, -1));
    }
  });

  it("ことばは レッスンの ほかと おなじ", () => {
    expect(sub(431, 8)).toContain("いつもは I play");
    expect(sub(608, 20)).toContain("とぎれとぎれだよ");
    expect(sub(749, 7)).toContain("ひびきの げきじょう");
    expect(all(461)).not.toMatch(/ママ|パパ|ぜんぶ よく みえる/);
    expect(all(595)).not.toContain("ゴミ");
  });

  it("スクリプトは 字幕と 日本語だけ（声 0）", () => {
    expect((RP_OPS as unknown[]).length).toBe(9);
    expect((OPS as unknown[]).length).toBe(35);
    for (const [, path] of OPS as [number, string, unknown, unknown][]) expect(path).toMatch(/\.subtitleJa$|^conversation\.lines\.\d+\.ja$/);
  });
});
