/**
 * 改善ループ 354（声 0）: 3 しゅうめ ランダム QA（22 レッスン）→ 字幕 6 op ＋ ロールプレイ 日本語 4 op
 *  - ゴールの 英語に 日本語（L397 s1）
 *  - だれの ことばか と ぬけた はんぶん（L1159 s6／s7・L142 s7）
 *  - ことばを レッスンと おなじに（L788 s8）
 *  - ロールプレイ: L982 だいじょうぶ・L995 ごぞんじ ですか
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS, RP_OPS } from "../scripts/loop354-content.mjs";

const all = (n: number) => JSON.stringify(getLesson(n));
const at = (n: number, path: string): unknown =>
  path.split(".").reduce<unknown>((o, k) => (o as Record<string, unknown> | undefined)?.[k], getLesson(n));

describe("ループ 354", () => {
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
    expect(all(995)).not.toContain("どこか しって いますか");
    expect(all(982)).not.toContain("げんき だけど");
    expect(String(at(397, "teacher.segments.1.subtitleJa"))).toContain("（100えんです。）");
    expect(String(at(142, "teacher.segments.7.subtitleJa"))).toContain("ビリモ「ぼく マーカー もってる！");
  });

  it("スクリプトは 字幕と 日本語だけ（声 0）", () => {
    expect((RP_OPS as unknown[]).length).toBe(4);
    expect((OPS as unknown[]).length).toBe(6);
    for (const [, path] of OPS as [number, string, unknown, unknown][]) expect(path).toMatch(/\.subtitleJa$|^conversation\.lines\.\d+\.ja$/);
  });
});
