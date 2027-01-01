/**
 * 改善ループ 306（声 0）: 34 かいめの ランダム QA（22 レッスン）→ 字幕 33 op だけ
 *  - きょうの 文を レッスンの ほかと おなじに（L402／L600／L918／L950／L1192 ほか）
 *  - こえで よむ 英語に 日本語を つける（L412／L486／L516／L566 ほか）・L755／L834／L1131 の「」
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS, RP_OPS } from "../scripts/loop306-content.mjs";

type Seg = { say: string; subtitleJa?: string };
type L = { teacher: { segments: Seg[] } };
const lesson = (n: number) => getLesson(n) as unknown as L;
const sub = (n: number, si: number) => lesson(n).teacher.segments[si].subtitleJa ?? "";
const at = (n: number, path: string): unknown =>
  path.split(".").reduce<unknown>((o, k) => (o as Record<string, unknown> | undefined)?.[k], getLesson(n));

describe("ループ 306", () => {
  it("どの op も レッスンに はいっている", () => {
    for (const [n, path, , to] of OPS as [number, string, unknown, string][]) {
      expect(String(at(n, path)), `L${n} ${path}`).toContain(to);
    }
  });

  it("ことばは レッスンの ほかと おなじ", () => {
    for (const si of [8, 19, 20]) expect(sub(402, si)).not.toContain("まず、");
    expect(sub(402, 20)).not.toContain("ほうちょう");
    expect(sub(500, 8)).toContain("これからも つづけるよ！");
    expect(sub(600, 20)).toContain("いっしょに おどりませんか？");
    for (const si of [17, 19, 20]) expect(sub(918, si)).not.toContain("でんしゃ");
    expect(sub(1192, 21)).not.toContain("ひきつけて");
  });

  it("こえで よむ 英語にも 日本語", () => {
    expect(sub(412, 20)).toContain("きょうの 文「にほんでは");
    expect(sub(459, 8)).toContain("「たのしそう！ あつかった？」");
    expect(sub(486, 20)).toContain("「ふると おもう。」");
    expect(sub(516, 8)).toContain("こっちだと おもう。");
    expect(sub(566, 8)).toContain("「にぎって。まわして。ひっぱって。」");
  });

  it("スクリプトは 字幕だけ（声 0）", () => {
    expect((RP_OPS as unknown[]).length).toBe(0);
    expect((OPS as unknown[]).length).toBe(33);
    for (const [, path] of OPS as [number, string, unknown, unknown][]) expect(path).toMatch(/\.subtitleJa$/);
  });
});
