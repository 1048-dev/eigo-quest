/**
 * 改善ループ 355（声 0）: 3 しゅうめ ランダム QA（22 レッスン）→ 字幕 10 op ＋ ロールプレイ 日本語 4 op
 *  - ゴールの 英語に 日本語（L338／L501／L509／L548 s1）・クイズの えらびに 日本語（L860 s18）
 *  - ことばを レッスンと おなじに（L806 s8・L860 s19）・ぬけた ことば（L791 s20・L654 s18）・だれの ことか（L797 s20）
 *  - ロールプレイ: L1179 えいごを はじめた こ・L909 どのくらい ふるいの
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS, RP_OPS } from "../scripts/loop355-content.mjs";

const all = (n: number) => JSON.stringify(getLesson(n));
const at = (n: number, path: string): unknown =>
  path.split(".").reduce<unknown>((o, k) => (o as Record<string, unknown> | undefined)?.[k], getLesson(n));

describe("ループ 355", () => {
  it("どの op も レッスンに はいっている", () => {
    for (const [n, path, , to] of OPS as [number, string, unknown, string][]) {
      expect(String(at(n, path)), `L${n} ${path}`).toContain(String(to).trim());
    }
    for (const [, n, , to] of RP_OPS as [number, number, string, string][]) {
      for (const piece of to.split(/",\s*"/).map((x) => x.replace(/^[\s",[\]()T]+|[\s",[\]]+$/g, "")).filter((x) => x && !/^[A-Za-z]/.test(x))) {
        expect(all(n), `L${n} RP`).toContain(JSON.stringify(piece).slice(1, -1));
      }
    }
  });

  it("ことばは レッスンの ほかと おなじ", () => {
    expect(all(909)).not.toContain("どのくらい むかしの もの");
    expect(all(1179)).not.toContain("はじめたばかりの ひと");
    expect(String(at(860, "teacher.segments.19.subtitleJa"))).toContain("おもしろいですね！ それから どう なったんですか？");
    expect(String(at(654, "teacher.segments.18.subtitleJa"))).toContain("おしまい。");
    expect(String(at(791, "teacher.segments.20.subtitleJa"))).toContain("ここに");
  });

  it("スクリプトは 字幕と 日本語だけ（声 0）", () => {
    expect((RP_OPS as unknown[]).length).toBe(4);
    expect((OPS as unknown[]).length).toBe(10);
    for (const [, path] of OPS as [number, string, unknown, unknown][]) expect(path).toMatch(/\.subtitleJa$|^conversation\.lines\.\d+\.ja$/);
  });
});
