/**
 * 改善ループ 316（声 0）: 44 かいめの ランダム QA（22 レッスン）→ 字幕 42 op ＋ ロールプレイ 日本語 29 op
 *  - きょうの 文を レッスンの ほかと おなじに（L712／L764／L788／L790／L889／L1088／L1145／L1177 ほか）
 *  - はなす 人の 名前（L814 s7・L1128 s5・L1120 s7・L1177 s6・L1196 s6／s8）・L1110 みどりの おか（おかね ではない）
 *  - ロールプレイ: L642／L643／L814／L823／L889／L1014／L1033／L1110／L1120／L1122／L1145
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS, RP_OPS } from "../scripts/loop316-content.mjs";

type Seg = { say: string; subtitleJa?: string };
type L = { teacher: { segments: Seg[] } };
const lesson = (n: number) => getLesson(n) as unknown as L;
const sub = (n: number, si: number) => lesson(n).teacher.segments[si].subtitleJa ?? "";
const all = (n: number) => JSON.stringify(getLesson(n));
const at = (n: number, path: string): unknown =>
  path.split(".").reduce<unknown>((o, k) => (o as Record<string, unknown> | undefined)?.[k], getLesson(n));

describe("ループ 316", () => {
  it("どの op も レッスンに はいっている", () => {
    for (const [n, path, , to] of OPS as [number, string, unknown, string][]) {
      expect(String(at(n, path)), `L${n} ${path}`).toContain(to);
    }
    for (const [, n, , to] of RP_OPS as [number, number, string, string][]) {
      for (const piece of to.split(/",\s*"/).map((x) => x.replace(/^[\s",[\]]+|[\s",[\]]+$/g, "")).filter((x) => x && !/^[A-Za-z]/.test(x))) {
        expect(all(n), `L${n} RP`).toContain(JSON.stringify(piece).slice(1, -1));
      }
    }
  });

  it("ことばと はなす 人は レッスンの ほかと おなじ", () => {
    expect(all(1110)).not.toContain("みどりの おかね");
    expect(sub(1177, 6)).toContain("ハルくん");
    expect(sub(1196, 8)).toContain("キコちゃん");
    expect(sub(1088, 20)).not.toContain("ほらあな");
    expect(sub(788, 19)).toContain("だいじ");
    expect(sub(823, 19)).toContain("わかるけど");
  });

  it("スクリプトは 字幕と 日本語だけ（声 0）", () => {
    expect((RP_OPS as unknown[]).length).toBe(29);
    expect((OPS as unknown[]).length).toBe(42);
    for (const [, path] of OPS as [number, string, unknown, unknown][]) expect(path).toMatch(/\.subtitleJa$|^conversation\.lines\.\d+\.ja$/);
  });
});
