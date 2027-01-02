/**
 * 改善ループ 274（声 0・字幕 だけ）: 2 かいめの ランダム QA（24 レッスン）
 *  - L318 s5: art club の 区切りで「びじゅつぶ」と いって いなかった（s7・ロールプレイで いきなり 出る）
 *  - L869 s1／s20: ループ 267 で たした「きょうの 文」が「としょかん」→ レッスンの ほかと おなじ「としょしつ」
 */
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS } from "../scripts/loop274-content.mjs";

const lesson = (n: number) => {
  const j = JSON.parse(readFileSync(`content/curriculum/worlds/world-${String(Math.ceil(n / 30)).padStart(2, "0")}.json`, "utf8"));
  return j.lessons.find((l: { lessonNo: number }) => l.lessonNo === n);
};

describe("ループ 274", () => {
  it("L318 の art club で びじゅつぶ と いう（声の 文は かえない）", () => {
    const s = lesson(318).teacher.segments[5];
    expect(s.subtitleJa).toContain("art club は「びじゅつぶ」");
    expect(s.say).toBe("Art club. Grab your paintbrush. Paint a rainbow! Art club!");
  });

  it("L869 の 字幕は ぜんぶ としょしつ", () => {
    const l = lesson(869);
    for (const i of [1, 20]) {
      expect(l.teacher.segments[i].subtitleJa).toContain("さいしょに としょしつに いった");
      expect(l.teacher.segments[i].subtitleJa).not.toContain("としょかん");
    }
  });

  it("スクリプトは 字幕 だけ", () => {
    for (const [, path] of OPS as [number, string, string, string][]) expect(path).toMatch(/\.subtitleJa$/);
  });
});
