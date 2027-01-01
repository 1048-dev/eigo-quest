/**
 * 改善ループ 320（声 0）: 48 かいめの ランダム QA（22 レッスン）→ 字幕 49 op ＋ ロールプレイ 日本語 43 op
 *  - きょうの 文を レッスンの ほかと おなじに（L621／L802／L986／L1046／L1084／L1095／L1116／L835／L654／L664／L973／L796／L1149／L628 ほか）
 *  - L1117 きもち わかるよ の 前半・L1183 おてほんの こたえ・L760 わからない・声の さいごの 英語の 日本語・話す 人の なまえ
 *  - ロールプレイ: L621／L628／L664／L760／L797／L802／L835／L859／L1046／L1084／L1116／L1140／L1149
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS, RP_OPS } from "../scripts/loop320-content.mjs";

const all = (n: number) => JSON.stringify(getLesson(n));
const at = (n: number, path: string): unknown =>
  path.split(".").reduce<unknown>((o, k) => (o as Record<string, unknown> | undefined)?.[k], getLesson(n));

describe("ループ 320", () => {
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
    expect(all(654)).not.toContain("キツネは いった");
    expect(all(796)).not.toContain("もっと 水を");
    expect(all(859)).not.toContain("大じ");
    expect(all(760)).not.toContain("わけが わからないの");
    expect(all(1149)).toContain("70 パーセント");
  });

  it("スクリプトは 字幕と 日本語だけ（声 0）", () => {
    expect((RP_OPS as unknown[]).length).toBe(43);
    expect((OPS as unknown[]).length).toBe(49);
    for (const [, path] of OPS as [number, string, unknown, unknown][]) expect(path).toMatch(/\.subtitleJa$|^conversation\.lines\.\d+\.ja$/);
  });
});
