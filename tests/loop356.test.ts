/**
 * 改善ループ 356（声 0）: 3 しゅうめ ランダム QA（22 レッスン）→ 字幕 17 op ＋ ロールプレイ 日本語 13 op
 *  - きょうの 文の 日本語を レッスンと おなじに（L1064／L1095／L1188／L1198／L954）
 *  - しつもんと こたえの 「」（L1095 s15・L1107 s7・L1188 s16/17）・英語だけの 字幕に 日本語（L226 s8・L466 s1/s17）
 *  - ぬけた ことば（L483 s6 よてい）・ことばを そろえる（L1188 とびら・L1038 あそび場）
 *  - ロールプレイ: L1009 どう すれば／いただけますか・L1095 あったら・L1156 いたんだら／わける
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS, RP_OPS } from "../scripts/loop356-content.mjs";

const all = (n: number) => JSON.stringify(getLesson(n));
const at = (n: number, path: string): unknown =>
  path.split(".").reduce<unknown>((o, k) => (o as Record<string, unknown> | undefined)?.[k], getLesson(n));

describe("ループ 356", () => {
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
    expect(all(1009)).not.toContain("どう したら いいですか");
    expect(all(1095)).not.toContain("3つ かなうなら");
    expect(all(1156)).not.toContain("わるく なったら");
    expect(String(at(1188, "teacher.segments.21.subtitleJa"))).toContain("せかいじゅうに 友だちを つくりたい。");
    expect(String(at(483, "teacher.segments.6.subtitleJa"))).toContain("よてい");
    expect(String(at(1038, "teacher.segments.19.subtitleJa"))).not.toContain("あそびば");
  });

  it("スクリプトは 字幕と 日本語だけ（声 0）", () => {
    expect((RP_OPS as unknown[]).length).toBe(13);
    expect((OPS as unknown[]).length).toBe(17);
    for (const [, path] of OPS as [number, string, unknown, unknown][]) expect(path).toMatch(/\.subtitleJa$|^conversation\.lines\.\d+\.ja$/);
  });
});
