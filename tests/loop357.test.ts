/**
 * 改善ループ 357（声 0）: 3 しゅうめ ランダム QA（22 レッスン）→ 字幕 10 op ＋ ownAnswer 1 ＋ ロールプレイ 日本語 4 op
 *  - 声の さいごの ことばを 字幕にも（L800 s1 ありがとう・L1037 s20 purchase）
 *  - だれの ことばか（L997 s7 ビリモ・L1172 s8 ハルくん／ビリモ）
 *  - ことばを そろえる（L1073 夕ごはんの おさら・L1200 s7 6 つめの 光・L1200 s19・L907 s7 とんだのは）
 *  - L1200 s16 じぶんの こたえ（ownAnswer）・ロールプレイ: L749 あかり／ちがいない
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS, RP_OPS } from "../scripts/loop357-content.mjs";

const all = (n: number) => JSON.stringify(getLesson(n));
const at = (n: number, path: string): unknown =>
  path.split(".").reduce<unknown>((o, k) => (o as Record<string, unknown> | undefined)?.[k], getLesson(n));

describe("ループ 357", () => {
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
    expect(all(1073)).not.toContain("ごはんの お皿");
    expect(all(1200)).not.toContain("6 本目の すじ");
    expect(String(at(1200, "teacher.segments.19.subtitleJa"))).toContain("きょうの 文「これは おわりじゃ ない。");
    expect(at(1200, "teacher.segments.16.ownAnswer")).toBe(true);
    expect(String(at(997, "teacher.segments.7.subtitleJa"))).toContain("ビリモ「どのくらい");
    expect(all(749)).not.toContain("きっと かぜだよ");
    expect(all(749)).not.toContain("ひかりが ある");
  });

  it("スクリプトは 字幕と 日本語と ownAnswer だけ（声 0）", () => {
    expect((RP_OPS as unknown[]).length).toBe(4);
    expect((OPS as unknown[]).length).toBe(11);
    for (const [, path] of OPS as [number, string, unknown, unknown][]) expect(path).toMatch(/\.subtitleJa$|^conversation\.lines\.\d+\.ja$|^teacher\.segments\.\d+\.ownAnswer$/);
  });
});
