/**
 * 改善ループ 330（声 0）: 2 しゅうめ ランダム QA（22 レッスン）→ 字幕 31 op ＋ ロールプレイ 日本語 50 op
 *  - きょうの 文を レッスンの ことばに（L110／L129／L478／L544／L688／L735／L1017／L1144）・話す 人の なまえ（L30／L544／L735／L854／L1017／L1040）
 *  - 声に でる 英語に 日本語を（L187／L478／L525／L625／L677／L701／L1017／L1136）・L625 Then = それから
 *  - ロールプレイ: L185／L525／L544／L625／L677／L688／L701／L735／L854／L1017／L1040／L1136／L1144／L1162
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS, RP_OPS } from "../scripts/loop330-content.mjs";

const all = (n: number) => JSON.stringify(getLesson(n));
const at = (n: number, path: string): unknown =>
  path.split(".").reduce<unknown>((o, k) => (o as Record<string, unknown> | undefined)?.[k], getLesson(n));

describe("ループ 330", () => {
  it("どの op も レッスンに はいっている", () => {
    for (const [n, path, , to] of OPS as [number, string, unknown, string][]) {
      expect(String(at(n, path)), `L${n} ${path}`).toContain(to);
    }
    for (const [, n, , to] of RP_OPS as [number, number, string, string][]) {
      for (const piece of to.split(/",\s*"/).map((x) => x.replace(/^[\s",[\]()T]+|[\s",[\]]+$/g, "")).filter((x) => x && !/^[A-Za-z]/.test(x))) {
        expect(all(n), `L${n} RP`).toContain(JSON.stringify(piece).slice(1, -1));
      }
    }
  });

  it("ことばは レッスンの ほかと おなじ", () => {
    expect(String(at(478, "teacher.segments.18.subtitleJa"))).toContain("このまえの 日ようび、としょかんに いきました。");
    expect(all(1017)).not.toContain("おしろ ウォーク");
    expect(String(at(625, "conversation.lines.4.ja"))).toContain("それから");
  });

  it("スクリプトは 字幕と 日本語だけ（声 0）", () => {
    expect((RP_OPS as unknown[]).length).toBe(50);
    expect((OPS as unknown[]).length).toBe(31);
    for (const [, path] of OPS as [number, string, unknown, unknown][]) expect(path).toMatch(/\.subtitleJa$|^conversation\.lines\.\d+\.ja$/);
  });
});
