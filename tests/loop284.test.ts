/**
 * 改善ループ 284（声 0）: 12 かいめの ランダム QA（24 レッスン）→ 字幕だけ
 *  - L87 s8・s21／L395 s8／L585 s6: 声で よむ 文の やく
 *  - L320／L349／L359／L966／L990／L1022／L1040: きょうの 文・れいの ことばを レッスンの ほかと おなじに
 *  - L1189 s1・s18: every weekend = まいしゅうまつ
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS } from "../scripts/loop284-content.mjs";

type Seg = { say: string; subtitleJa?: string };
const lesson = (n: number) => getLesson(n) as unknown as { teacher: { segments: Seg[] } };
const sub = (n: number, si: number) => lesson(n).teacher.segments[si].subtitleJa ?? "";

describe("ループ 284", () => {
  it("声で よむ 文に 字幕が ある", () => {
    expect(sub(87, 8)).toContain("「うれしいよ。あなたは？」");
    expect(sub(87, 21)).toContain("「サイコロを ふって。いくつ？」");
    expect(sub(87, 21)).not.toContain("うれしいよ");
    expect(sub(395, 8)).toContain("ぼくたちの かち！");
    expect(sub(585, 6)).toContain("「いっしょに りょうり？");
  });

  it("ことばは レッスンの ほかと おなじ", () => {
    for (const si of [8, 20]) expect(sub(320, si), `s${si}`).toContain("いちばん あう ぶかつ！");
    expect(sub(349, 8)).toContain("がくえんさい");
    expect(sub(359, 8)).toContain("まなんだ？");
    expect(sub(359, 20)).toContain("まなんだよ。");
    expect(sub(966, 20)).toContain("プレートどうしが");
    expect(sub(990, 20)).toContain("ひかって いる！");
    expect(sub(990, 20)).not.toContain("かがやいて");
    expect(sub(1022, 20)).toContain("「生徒は せいふくを きる べき？」");
    expect(sub(1040, 20)).toContain("言いたい ことは わかりますが");
    expect(sub(1040, 20)).not.toContain("なるほど");
    for (const si of [1, 18]) {
      expect(sub(1189, si), `s${si}`).toContain("まいしゅうまつ");
      expect(sub(1189, si), `s${si}`).not.toContain("毎週");
    }
  });

  it("スクリプトは 字幕だけ（声 0）", () => {
    for (const [, path] of OPS as [number, string, unknown, unknown][]) expect(path).toMatch(/\.subtitleJa$/);
  });
});
