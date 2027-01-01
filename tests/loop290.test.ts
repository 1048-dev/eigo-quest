/**
 * 改善ループ 290（声 0）: 18 かいめの ランダム QA（24 レッスン）→ 字幕と ロールプレイ ja だけ
 *  - L2 s21／L3 s8・s21／L1124 s1・s20: 声で よむ 文の やく
 *  - L107／L171／L416／L472／L682／L703／L772／L836／L1083: ことばを レッスンの ほかと おなじに
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS, RP_OPS } from "../scripts/loop290-content.mjs";

type Seg = { say: string; subtitleJa?: string };
type L = { teacher: { segments: Seg[] }; conversation?: { lines: { ja: string }[] } };
const lesson = (n: number) => getLesson(n) as unknown as L;
const sub = (n: number, si: number) => lesson(n).teacher.segments[si].subtitleJa ?? "";

describe("ループ 290", () => {
  it("声で よむ 文に 字幕が ある", () => {
    expect(sub(2, 21)).toContain("「てを ふって。」");
    expect(sub(3, 8)).toContain("「げんきだよ、ありがとう。あなたは？」");
    expect(sub(3, 21)).toContain("「ジャンプして。」「くるっと まわって。」");
    for (const si of [1, 20]) expect(sub(1124, si), `s${si}`).toContain("「なかなおり しよう。友だち？」");
  });

  it("ことばは レッスンの ほかと おなじ", () => {
    expect(sub(107, 1)).toContain("ううん、ちがう。いぬだよ。");
    for (const si of [8, 20]) expect(sub(171, si), `s${si}`).toContain("「それから、サンドイッチを つくる。」");
    expect(sub(416, 20)).toContain("「なんでしょう？ トマトですか？」");
    expect(sub(472, 1)).toContain("「どのくらい いたの？ ― 3日かん。」");
    expect(sub(682, 8)).toContain("「つぎに、くきが のびる。」");
    expect(sub(682, 20)).not.toContain("ねが 出る");
    expect(sub(703, 7)).toContain("かかりの ひとが");
    expect(sub(703, 20)).toContain("わすれもの センター");
    expect(sub(772, 14)).toContain("ちいさな ほはばで あるいてね");
    expect(sub(836, 20)).toContain("また すぐ へんじを ちょうだいね。");
    expect(sub(1083, 18)).toContain("ほんとうは かわらないんだ。");
    const rp = JSON.stringify(lesson(682));
    expect(rp).toContain("つぎに、くきが のびる。");
    expect(rp).not.toContain("それから、くきが のびる。");
  });

  it("スクリプトは 字幕・ja だけ（声 0）", () => {
    for (const [, path] of OPS as [number, string, unknown, unknown][]) expect(path).toMatch(/\.(subtitleJa|ja)$/);
    expect((RP_OPS as unknown[]).length).toBe(3);
  });
});
