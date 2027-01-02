/**
 * 改善ループ 353（声 0）: 3 しゅうめ ランダム QA（22 レッスン）→ 字幕 6 op ＋ ownAnswer 1 ＋ ロールプレイ 日本語 27 op
 *  - じぶんの いけんを いう マイク（L890 s18 ownAnswer）
 *  - 声が よむ 英語の 日本語（L551 s17）
 *  - ことばを レッスンと おなじに（L487 s17・L488 s1・L586 s6／s7／会話 5 あめが ふったら）
 *  - ロールプレイ: L488・L586・L779・L820・L890・L998・L1112・L1169・L1194
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS, RP_OPS } from "../scripts/loop353-content.mjs";

const all = (n: number) => JSON.stringify(getLesson(n));
const at = (n: number, path: string): unknown =>
  path.split(".").reduce<unknown>((o, k) => (o as Record<string, unknown> | undefined)?.[k], getLesson(n));

describe("ループ 353", () => {
  it("どの op も レッスンに はいっている", () => {
    for (const [n, path, , to] of OPS as [number, string, unknown, string][]) {
      expect(String(at(n, path)), `L${n} ${path}`).toContain(String(to));
    }
    for (const [, n, , to] of RP_OPS as [number, number, string, string][]) {
      for (const piece of to.split(/",\s*"/).map((x) => x.replace(/^[\s",[\]()T]+|[\s",[\]]+$/g, "")).filter((x) => x && !/^[A-Za-z]/.test(x))) {
        expect(all(n), `L${n} RP`).toContain(JSON.stringify(piece).slice(1, -1));
      }
    }
  });

  it("ことばは レッスンの ほかと おなじ", () => {
    expect(at(890, "teacher.segments.18.ownAnswer")).toBe(true);
    expect(all(586)).not.toContain("あめなら");
    expect(all(998)).not.toContain("つぎの ひこうきには");
    expect(all(779)).not.toContain("ちょうせん");
    expect(all(1169)).not.toContain("たいせつだと、わたしたちは かんがえて");
    expect(all(488)).not.toContain("さむく ないよ");
    expect(String(at(551, "teacher.segments.17.subtitleJa"))).toContain("たとえば「てぶくろを つけなければ ならないよ。」");
  });

  it("スクリプトは 字幕と 日本語と ownAnswer だけ（声 0）", () => {
    expect((RP_OPS as unknown[]).length).toBe(27);
    expect((OPS as unknown[]).length).toBe(7);
    for (const [, path] of OPS as [number, string, unknown, unknown][]) expect(path).toMatch(/\.subtitleJa$|^conversation\.lines\.\d+\.ja$|^recap\.highlightsJa\.\d+$|^teacher\.segments\.\d+\.ownAnswer$/);
  });
});
