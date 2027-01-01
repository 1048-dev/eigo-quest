/**
 * 改善ループ 321（声 0）: 49 かいめの ランダム QA（22 レッスン）→ 字幕 61 op ＋ ロールプレイ 日本語 33 op
 *  - きょうの 文を レッスンの ほかと おなじに（L612／L804／L828／L845／L872／L989／L1050／L1054／L1091／L977／L1008／L1069／L1072／L1174 ほか）
 *  - L1171 ビリモの せりふ・L683 さなぎに なる・声の 英語の 日本語 ぬけ（L863／L612／L679／L828／L1054）・しつもん ― こたえ を 1つの「」に
 *  - ロールプレイ: L820／L828／L863／L989／L997／L1008／L1050／L1054／L1069／L1106
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS, RP_OPS } from "../scripts/loop321-content.mjs";

const all = (n: number) => JSON.stringify(getLesson(n));
const at = (n: number, path: string): unknown =>
  path.split(".").reduce<unknown>((o, k) => (o as Record<string, unknown> | undefined)?.[k], getLesson(n));

describe("ループ 321", () => {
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
    expect(all(683)).not.toContain("さなぎを つくる");
    expect(all(997)).not.toContain("にゅうこくの もくてき");
    expect(all(1008)).not.toContain("とけいだい");
    expect(all(828)).not.toContain("ピーピー");
    expect(all(863)).not.toContain("ビッグニュース");
  });

  it("スクリプトは 字幕と 日本語だけ（声 0）", () => {
    expect((RP_OPS as unknown[]).length).toBe(33);
    expect((OPS as unknown[]).length).toBe(61);
    for (const [, path] of OPS as [number, string, unknown, unknown][]) expect(path).toMatch(/\.subtitleJa$|^conversation\.lines\.\d+\.ja$/);
  });
});
