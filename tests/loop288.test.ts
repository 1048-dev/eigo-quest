/**
 * 改善ループ 288（声 0）: 16 かいめの ランダム QA（24 レッスン）→ 字幕だけ
 *  - L43 s17: 声で よむ 文の やく
 *  - L43 s6／L178／L239／L378／L726／L740／L885／L975／L1016／L1079／L933 会話: ことばを レッスンの ほかと おなじに
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS } from "../scripts/loop288-content.mjs";

type Seg = { say: string; subtitleJa?: string };
type L = { teacher: { segments: Seg[] }; conversation?: { lines: { ja?: string }[] } };
const lesson = (n: number) => getLesson(n) as unknown as L;
const sub = (n: number, si: number) => lesson(n).teacher.segments[si].subtitleJa ?? "";

describe("ループ 288", () => {
  it("声で よむ 文に 字幕が ある", () => {
    expect(sub(43, 17)).toContain("「テントウムシが みえるよ。」");
  });

  it("ことばは レッスンの ほかと おなじ", () => {
    expect(sub(43, 6)).toContain("「テントウムシが みえるよ。」");
    for (const si of [8, 20]) expect(sub(178, si), `s${si}`).toContain("ケーキが 5つ ほしい。");
    expect(sub(239, 20)).toContain("「わたしの ヒーローに ついて はなします。」");
    expect(sub(378, 20)).toContain("おおきな はけを つかうよ。");
    expect(sub(726, 20)).toContain("「よく わからない。かぜ かもしれない。」");
    expect(sub(740, 20)).toContain("そう、そのとおり！");
    expect(sub(885, 21)).toContain("「どう うごくか お見せします。」");
    expect(sub(975, 20)).toContain("げんかんの そばに あります。");
    expect(sub(975, 20)).not.toContain("げんかの");
    expect(sub(1016, 20)).toContain("おしえて いただけますか？");
    expect(sub(1079, 19)).toContain("「つまり、"); // ループ 333: ロールプレイと そろえて つまり
    expect(lesson(933).conversation?.lines[5].ja).toContain("おくりものだよ！");
  });

  it("スクリプトは 字幕・ja だけ（声 0）", () => {
    for (const [, path] of OPS as [number, string, unknown, unknown][]) expect(path).toMatch(/\.(subtitleJa|ja)$/);
  });
});
