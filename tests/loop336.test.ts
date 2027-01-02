/**
 * 改善ループ 336（声 0）: 2 しゅうめ ランダム QA（22 レッスン）→ 字幕 34 op ＋ ロールプレイ 日本語 32 op
 *  - 訳の ぬけ（L130／L554／L85／L373／L902）・はなす 人（L82／L85／L870）・1 つの 文を 2 つの 「」に わけない（L190／L680／L870／L1077／L1181）
 *  - ロールプレイ: L82／L85／L388／L789／L826／L862／L870／L902／L936／L1077／L1181
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS, RP_OPS } from "../scripts/loop336-content.mjs";

const all = (n: number) => JSON.stringify(getLesson(n));
const at = (n: number, path: string): unknown =>
  path.split(".").reduce<unknown>((o, k) => (o as Record<string, unknown> | undefined)?.[k], getLesson(n));

describe("ループ 336", () => {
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
    expect(String(at(870, "teacher.segments.20.subtitleJa"))).toContain("ペル船長");
    expect(String(at(870, "teacher.segments.20.subtitleJa"))).not.toContain("ペルせんちょう");
    expect(String(at(680, "teacher.segments.20.subtitleJa"))).toContain("ガラスと きんぞくで");
    expect(String(at(1181, "teacher.segments.16.subtitleJa"))).toContain("「どうぞ すわって ください。 ― ありがとう ございます。」");
    expect(all(82)).not.toContain("どんな");
  });

  it("スクリプトは 字幕と 日本語だけ（声 0）", () => {
    expect((RP_OPS as unknown[]).length).toBe(32);
    expect((OPS as unknown[]).length).toBe(34);
    for (const [, path] of OPS as [number, string, unknown, unknown][]) expect(path).toMatch(/\.subtitleJa$|^conversation\.lines\.\d+\.ja$/);
  });
});
