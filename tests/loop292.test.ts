/**
 * 改善ループ 292（声 0）: 20 かいめの ランダム QA（24 レッスン）→ 字幕と マイクの ownAnswer だけ
 *  - L80 s17／L114 s19／L117 s19／L615 s20: 声で よむ 文の やく
 *  - L39 s15: 「あなたの ばん」は じぶんの こたえ（ownAnswer）
 *  - L103／L243／L299／L340／L743／L759／L763／L811／L817／L897／L927／L1187: ことばを レッスンの ほかと おなじに
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS, RP_OPS } from "../scripts/loop292-content.mjs";

type Seg = { say: string; subtitleJa?: string; ownAnswer?: boolean };
type L = { teacher: { segments: Seg[] } };
const lesson = (n: number) => getLesson(n) as unknown as L;
const sub = (n: number, si: number) => lesson(n).teacher.segments[si].subtitleJa ?? "";

describe("ループ 292", () => {
  it("声で よむ 文に 字幕が ある", () => {
    expect(sub(80, 17)).toContain("「なにいろが すき？」「あおい Tシャツを ください。」「はい、どうぞ。」");
    expect(sub(114, 19)).toContain("「ながくて みどり。」");
    expect(sub(117, 19)).toContain("「これは わたしの たからもの。リュックだよ。あおいよ。」");
    expect(sub(615, 20)).toContain("エマせんせいから でんわが ありました。");
  });

  it("L39 s15 の マイクは じぶんの こたえ", () => {
    expect(lesson(39).teacher.segments[15].ownAnswer).toBe(true);
  });

  it("ことばは レッスンの ほかと おなじ", () => {
    expect(sub(103, 1)).toContain("「せいかい！」");
    expect(sub(243, 20)).toContain("「ハルと よんでね。」");
    for (const si of [8, 20]) expect(sub(299, si), `s${si}`).toContain("みずを たいせつに できる");
    expect(sub(340, 6)).toContain("たいけん ウィーク");
    expect(sub(743, 20)).toContain("わたしたちは いっしょに たきに いたよ。");
    for (const si of [8, 17]) expect(sub(759, si), `s${si}`).toContain("セリフを ぜんぶ おぼえて いたよ。");
    expect(sub(763, 20)).toContain("ちいさな ことりが ふたりを たすけた。");
    expect(sub(811, 1)).toContain("にじの かけはしへ ようこそ！");
    expect(sub(817, 20)).toContain("ふろしきは ものを つつむ ために つかわれるよ。");
    for (const si of [1, 19]) expect(sub(897, si), `s${si}`).toContain("この きじは、木を うえる ロボットに ついて です。");
    expect(sub(927, 20)).toContain("はじめての ひこうきの ひこうは いつ だった？");
    for (const si of [1, 7, 15]) expect(sub(1187, si), `s${si}`).toContain("20 さいに なる ころには");
    for (const si of [8, 16]) expect(sub(1187, si), `s${si}`).toContain("海の 生きものを 研究したい");
    expect(sub(1187, 17)).toContain("せが のびて いるけど、音楽は いまも すき");
  });

  it("スクリプトは 字幕と ownAnswer だけ（声 0）", () => {
    for (const [, path] of OPS as [number, string, unknown, unknown][]) expect(path).toMatch(/\.(subtitleJa|ownAnswer)$/);
    expect((RP_OPS as unknown[]).length).toBe(0);
  });
});
