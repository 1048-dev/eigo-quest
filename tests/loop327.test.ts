/**
 * 改善ループ 327（声 0）: 2 しゅうめ ランダム QA（22 レッスン）→ 字幕 28 op ＋ ロールプレイ 日本語 17 op
 *  - L124 See you later を「またあとでね」に そろえる・L337 うまく つかえない・L695 どう しましたか
 *  - 1つの 文を 2つの 「」に わけない（L60／L287／L329／L567／L840／L1092）・L843 s19 ボードの 文 ぜんぶ
 *  - きょうの 文・まとめを レッスンの ほかと おなじに（L529／L914／L1123／L1042／L717／L840）・L39 話す 人
 *  - ロールプレイ: L124／L840／L885／L949／L1123
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS, RP_OPS } from "../scripts/loop327-content.mjs";

const all = (n: number) => JSON.stringify(getLesson(n));
const at = (n: number, path: string): unknown =>
  path.split(".").reduce<unknown>((o, k) => (o as Record<string, unknown> | undefined)?.[k], getLesson(n));

describe("ループ 327", () => {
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
    expect(all(885)).not.toContain("ふくろ");
    expect(all(717)).not.toContain("妹");
    expect(all(1042)).not.toContain("長もち");
    expect(all(124)).not.toContain("よい いちにちを");
    expect(String(at(840, "teacher.segments.20.subtitleJa"))).toContain("「ありがとう、イリス！ みんな、ありがとう！」");
  });

  it("スクリプトは 字幕と 日本語だけ（声 0）", () => {
    expect((RP_OPS as unknown[]).length).toBe(17);
    expect((OPS as unknown[]).length).toBe(28);
    for (const [, path] of OPS as [number, string, unknown, unknown][]) expect(path).toMatch(/\.subtitleJa$|^conversation\.lines\.\d+\.ja$/);
  });
});
