/**
 * 改善ループ 303（声 0）: 31 かいめの ランダム QA（21 レッスン）→ 字幕 31 op だけ
 *  - ことばを レッスンの ほかと おなじに（L86／L184／L295／L1018 ほか）
 *  - こえで よむ 英語に 日本語を つける（L142／L158／L618／L1101）・L773 しつもんと こたえを ひとつの「」に
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS, RP_OPS } from "../scripts/loop303-content.mjs";

type Seg = { say: string; subtitleJa?: string };
type L = { teacher: { segments: Seg[] } };
const lesson = (n: number) => getLesson(n) as unknown as L;
const sub = (n: number, si: number) => lesson(n).teacher.segments[si].subtitleJa ?? "";
const at = (n: number, path: string): unknown =>
  path.split(".").reduce<unknown>((o, k) => (o as Record<string, unknown> | undefined)?.[k], getLesson(n));

describe("ループ 303", () => {
  it("どの op も レッスンに はいっている", () => {
    for (const [n, path, , to] of OPS as [number, string, unknown, string][]) {
      expect(String(at(n, path)), `L${n} ${path}`).toContain(to);
    }
  });

  it("ことばは レッスンの ほかと おなじ", () => {
    for (const si of [8, 20]) expect(sub(86, si)).toContain("「こんにちは。リコです。ピンクが すき。」");
    for (const si of [8, 20]) expect(sub(295, si)).not.toContain("ボトル");
    for (const si of [8, 19]) expect(sub(184, si)).toContain("はいいろが すき。");
    for (const si of [1, 17, 20]) expect(sub(1018, si)).not.toMatch(/いちばに/);
    expect(sub(948, 21)).not.toContain("馬");
    expect(sub(773, 15)).toContain("「てが ふるえてる。 ― しんこきゅう して。");
  });

  it("こえで よむ 英語にも 日本語", () => {
    expect(sub(142, 8)).toContain("「はさみは もってない。」");
    expect(sub(158, 20)).toContain("「はい どうぞ。」");
    expect(sub(618, 13)).toContain("もうふを ひっぱりあげて！");
  });

  it("スクリプトは 字幕だけ（声 0）", () => {
    expect((RP_OPS as unknown[]).length).toBe(0);
    for (const [, path] of OPS as [number, string, unknown, unknown][]) expect(path).toMatch(/\.subtitleJa$/);
  });
});
