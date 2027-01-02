/**
 * 改善ループ 337（声 0）: 2 しゅうめ ランダム QA（22 レッスン）→ 字幕 17 op ＋ ロールプレイ 日本語 46 op
 *  - めあての 英語に 日本語（L396／L419／L474／L542）・きょうの 文を レッスンの ことばに（L419／L474／L542／L616／L892／L972）・1 つの 文を 1 つの 「」に（L419／L817）
 *  - ロールプレイ: L380／L396／L419／L474／L542／L648／L766／L836／L853／L972
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS, RP_OPS } from "../scripts/loop337-content.mjs";

const all = (n: number) => JSON.stringify(getLesson(n));
const at = (n: number, path: string): unknown =>
  path.split(".").reduce<unknown>((o, k) => (o as Record<string, unknown> | undefined)?.[k], getLesson(n));

describe("ループ 337", () => {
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
    expect(String(at(474, "teacher.segments.20.subtitleJa"))).toContain("きょうの 文「とても うれしかった！」");
    expect(String(at(542, "teacher.segments.20.subtitleJa"))).toContain("かみを きる ために つかうよ。");
    expect(String(at(224, "teacher.segments.8.subtitleJa"))).not.toContain("おもち");
    expect(String(at(836, "teacher.segments.19.subtitleJa"))).toContain("あなたの くにの ぶんか");
    expect(String(at(817, "teacher.segments.16.subtitleJa"))).toBe("「なにに つかうの？ ― ものを はこぶ ために つかうよ。」");
    expect(all(853)).not.toContain("ちょっと いい？");
  });

  it("スクリプトは 字幕と 日本語だけ（声 0）", () => {
    expect((RP_OPS as unknown[]).length).toBe(46);
    expect((OPS as unknown[]).length).toBe(17);
    for (const [, path] of OPS as [number, string, unknown, unknown][]) expect(path).toMatch(/\.subtitleJa$|^conversation\.lines\.\d+\.ja$/);
  });
});
