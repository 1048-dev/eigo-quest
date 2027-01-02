/**
 * 改善ループ 348（声 0）: 2 しゅうめ ランダム QA（22 レッスン）→ 字幕 19 op ＋ ロールプレイ 日本語 8 op
 *  - 声が よむ 英語の 日本語（L115 swan・L72／L73 かず・L446 No）
 *  - 字幕を レッスンの ことばに（L189 ほしい・L339 えが じょうずに かける・L552・L360・L320）・黒板 「」 ひとつに（L235／L360）
 *  - ロールプレイ: L250 じぶんたちで・L172 ひるねを する・L320 あう ぶかつ・L570 ために／ことで
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS, RP_OPS } from "../scripts/loop348-content.mjs";

const all = (n: number) => JSON.stringify(getLesson(n));
const at = (n: number, path: string): unknown =>
  path.split(".").reduce<unknown>((o, k) => (o as Record<string, unknown> | undefined)?.[k], getLesson(n));

describe("ループ 348", () => {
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
    expect(String(at(339, "teacher.segments.8.subtitleJa"))).not.toContain("It's fantastic! ほめる ときは It's fantastic!");
    expect(String(at(339, "conversation.lines.0.ja"))).toContain("えが じょうずに かけるの。");
    expect(String(at(552, "teacher.segments.20.subtitleJa"))).toContain("「さわっては いけないよ。あついから。」");
    expect(String(at(115, "teacher.segments.1.subtitleJa")).length).toBeGreaterThan(0);
    expect(all(570)).toContain("にじを かく ために つかうよ。");
    expect(all(250)).toContain("にほんでは じぶんたちで きょうしつを そうじするよ。");
  });

  it("スクリプトは 字幕と 日本語だけ（声 0）", () => {
    expect((RP_OPS as unknown[]).length).toBe(8);
    expect((OPS as unknown[]).length).toBe(19);
    for (const [, path] of OPS as [number, string, unknown, unknown][]) expect(path).toMatch(/\.subtitleJa$|^conversation\.lines\.\d+\.ja$|^recap\.highlightsJa\.\d+$/);
  });
});
