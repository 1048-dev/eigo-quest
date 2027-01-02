/**
 * 改善ループ 341（声 0）: 2 しゅうめ ランダム QA（22 レッスン）→ 字幕 39 op ＋ ロールプレイ 日本語 22 op
 *  - 字幕を レッスンの ことばに（L146／L262／L304／L332／L364／L418／L456／L578／L638／L659／L668／L992／L1020／L1066／L1089）
 *  - L1020 s1 よむ 英語の 日本語・はなす 人の なまえ（L146／L1066）
 *  - ロールプレイ: L304／L418／L638／L659／L668／L992／L1020／L1089
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS, RP_OPS } from "../scripts/loop341-content.mjs";

const all = (n: number) => JSON.stringify(getLesson(n));
const at = (n: number, path: string): unknown =>
  path.split(".").reduce<unknown>((o, k) => (o as Record<string, unknown> | undefined)?.[k], getLesson(n));

describe("ループ 341", () => {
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
    expect(String(at(668, "teacher.segments.1.subtitleJa"))).toContain("そこまで しずんだ");
    expect(String(at(1066, "teacher.segments.8.subtitleJa"))).toContain("キコちゃん「しつもんを");
    expect(String(at(992, "teacher.segments.20.subtitleJa"))).toContain("「チェックインを おねがいします。」");
    expect(all(992)).not.toContain("2こ おねがいします");
  });

  it("スクリプトは 字幕と 日本語だけ（声 0）", () => {
    expect((RP_OPS as unknown[]).length).toBe(22);
    expect((OPS as unknown[]).length).toBe(39);
    for (const [, path] of OPS as [number, string, unknown, unknown][]) expect(path).toMatch(/\.subtitleJa$|^conversation\.lines\.\d+\.ja$/);
  });
});
