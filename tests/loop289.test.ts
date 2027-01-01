/**
 * 改善ループ 289（声 0）: 17 かいめの ランダム QA（24 レッスン）→ 字幕だけ
 *  - L16 s16／L92 s6: 声で よむ 文の やく
 *  - L102／L209／L294／L335／L369／L545／L570／L713／L876／L905: ことばを レッスンの ほかと おなじに
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS } from "../scripts/loop289-content.mjs";

type Seg = { say: string; subtitleJa?: string };
type L = { teacher: { segments: Seg[] } };
const lesson = (n: number) => getLesson(n) as unknown as L;
const sub = (n: number, si: number) => lesson(n).teacher.segments[si].subtitleJa ?? "";

describe("ループ 289", () => {
  it("声で よむ 文に 字幕が ある", () => {
    expect(sub(16, 16)).toContain("かわいい！");
    expect(sub(92, 6)).toContain("queen");
  });

  it("ことばは レッスンの ほかと おなじ", () => {
    expect(sub(102, 1)).toContain("ヒントを ください。");
    expect(sub(209, 20)).toContain("スピーチを れんしゅうしよう。");
    expect(sub(294, 8)).toContain("じてんしゃに のったり");
    expect(sub(294, 8)).not.toContain("あるくか、");
    for (const si of [8, 20]) expect(sub(335, si), `s${si}`).toContain("わたしの なかよし");
    expect(sub(369, 8)).not.toContain("ぎゅうにゅう");
    expect(sub(545, 20)).toContain("「かんを あける ために つかうよ。」");
    expect(sub(570, 20)).toContain("まわす ことで うごかせるよ。");
    expect(sub(713, 20)).toContain("「ちかてつで はくぶつかんへ いってね。」");
    expect(sub(876, 20)).toContain("ずるの ない ものに");
    expect(sub(905, 21)).toContain("てがみを かいて いたけど");
  });

  it("スクリプトは 字幕・ja だけ（声 0）", () => {
    for (const [, path] of OPS as [number, string, unknown, unknown][]) expect(path).toMatch(/\.(subtitleJa|ja)$/);
  });
});
