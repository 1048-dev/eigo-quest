/**
 * 改善ループ 318（声 0）: 46 かいめの ランダム QA（22 レッスン）→ 字幕 44 op ＋ ロールプレイ 日本語 29 op
 *  - きょうの 文を レッスンの ほかと おなじに（L687／L887／L894／L982／L1076／L1107／L1180／L1185／L725／L899／L907／L1081／L1094 ほか）
 *  - L1076 の「けど」・はなす 人（L982 s6 おじいさん・L1107 s8・L1180 s7）・L1185 しけん・L674 ううん、くっつかない
 *  - ロールプレイ: L660／L725／L786／L887／L894／L899／L900／L907／L1081／L1094／L1111
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS, RP_OPS } from "../scripts/loop318-content.mjs";

type Seg = { say: string; subtitleJa?: string };
type L = { teacher: { segments: Seg[] } };
const lesson = (n: number) => getLesson(n) as unknown as L;
const sub = (n: number, si: number) => lesson(n).teacher.segments[si].subtitleJa ?? "";
const all = (n: number) => JSON.stringify(getLesson(n));
const at = (n: number, path: string): unknown =>
  path.split(".").reduce<unknown>((o, k) => (o as Record<string, unknown> | undefined)?.[k], getLesson(n));

describe("ループ 318", () => {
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
    expect(sub(1076, 1)).toContain("あるけど、しりょう B には");
    expect(sub(982, 6)).toContain("おじいさん「");
    expect(all(1185)).not.toContain("テストは おわりです");
    expect(all(899)).not.toContain("よく よく");
    expect(all(674)).toContain("ううん、くっつかない");
  });

  it("スクリプトは 字幕と 日本語だけ（声 0）", () => {
    expect((RP_OPS as unknown[]).length).toBe(29);
    expect((OPS as unknown[]).length).toBe(44);
    for (const [, path] of OPS as [number, string, unknown, unknown][]) expect(path).toMatch(/\.subtitleJa$|^conversation\.lines\.\d+\.ja$/);
  });
});
