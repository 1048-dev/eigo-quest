/**
 * 改善ループ 345（声 0）: 2 しゅうめ ランダム QA（22 レッスン）→ 字幕 9 op ＋ ロールプレイ 日本語 24 op
 *  - 字幕を レッスンの ことばに（L202／L203／L293／L318／L470）
 *  - 声が よむ 英語の 日本語（L350／L494）・さいごの 黒板（L40）
 *  - ロールプレイ: L40（ふたつ）／L183（すきじゃない）／L293（もう いちど つかう）／L310（いたよ）／L400（もらえますか）／L545（ために つかう）
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS, RP_OPS } from "../scripts/loop345-content.mjs";

const all = (n: number) => JSON.stringify(getLesson(n));
const at = (n: number, path: string): unknown =>
  path.split(".").reduce<unknown>((o, k) => (o as Record<string, unknown> | undefined)?.[k], getLesson(n));

describe("ループ 345", () => {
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
    expect(String(at(203, "teacher.segments.20.subtitleJa"))).toContain("びょういんで はたらいている。");
    expect(String(at(350, "teacher.segments.19.subtitleJa"))).toContain("キャンプで ほしを たくさん みた。");
    expect(all(183)).not.toContain("わたしは クモが にがて。きみの ばん！");
    expect(all(545)).not.toContain("あけるのに つかう");
    expect(all(400)).toContain("もらえますか？");
    expect(String(at(293, "conversation.lines.0.ja"))).toContain("もう いちど つかう");
  });

  it("スクリプトは 字幕と 日本語だけ（声 0）", () => {
    expect((RP_OPS as unknown[]).length).toBe(24);
    expect((OPS as unknown[]).length).toBe(9);
    for (const [, path] of OPS as [number, string, unknown, unknown][]) expect(path).toMatch(/\.subtitleJa$|^conversation\.lines\.\d+\.ja$|^recap\.highlightsJa\.\d+$/);
  });
});
