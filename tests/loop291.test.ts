/**
 * 改善ループ 291（声 0）: 19 かいめの ランダム QA（24 レッスン）→ 字幕と ロールプレイ ja だけ
 *  - L59 s18／L366 s1／L510 s1／L599 s1／L865 s17: 声で よむ 文の やく
 *  - L145／L210／L269／L270／L602／L630／L856／L865／L985／L1103／L1197: ことばを レッスンの ほかと おなじに
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS, RP_OPS } from "../scripts/loop291-content.mjs";

type Seg = { say: string; subtitleJa?: string };
type L = { teacher: { segments: Seg[] } };
const lesson = (n: number) => getLesson(n) as unknown as L;
const sub = (n: number, si: number) => lesson(n).teacher.segments[si].subtitleJa ?? "";

describe("ループ 291", () => {
  it("声で よむ 文に 字幕が ある", () => {
    expect(sub(59, 18)).toContain("「また らいねん！」");
    expect(sub(366, 1)).toContain("（おにいさんは ギターを ひく）");
    expect(sub(510, 1)).toContain("「こんや、よぞらを おみせ します。」");
    expect(sub(599, 1)).toContain("「おまつりが まちきれない！」");
    expect(sub(865, 17)).toContain("「それは 事実です。本で たしかめました。」");
  });

  it("ことばは レッスンの ほかと おなじ", () => {
    expect(sub(145, 20)).toContain("「うん、もってる。はい どうぞ。」");
    for (const si of [8, 20]) expect(sub(210, si), `s${si}`).toContain("おどりが じょうず");
    for (const si of [8, 20]) expect(sub(269, si), `s${si}`).toContain("「たいてい 7じに おきる。」");
    expect(sub(270, 8)).toContain("「たいてい 6じ30ぷんに おきる。」");
    expect(sub(602, 1)).toContain("きょうの 文「リコです。」");
    expect(sub(630, 1)).toContain("「タワーラジオへ ようこそ！」");
    expect(sub(630, 20)).toContain("「きこえますか？」");
    expect(sub(856, 20)).toContain("ふねの 台どころの ことだよ。");
    expect(sub(985, 20)).toContain("みちに まよって しまって。");
    for (const si of [1, 17, 20]) expect(sub(1103, si), `s${si}`).toContain("りゅうが くしゃみを した ところが 大すきだったよ。");
    for (const si of [8, 15]) expect(sub(1197, si), `s${si}`).toContain("地図を たどって ワールドから ワールドへ 旅したよ。");
    expect(sub(1197, 16)).toBe("「物語は どう おわるの？ ― まだ おわって いないよ！」");
    expect(JSON.stringify(lesson(81))).not.toContain("どんな スポーツ");
    expect(JSON.stringify(lesson(602))).not.toContain("しょうしょう");
    expect(JSON.stringify(lesson(630))).not.toContain("また おはなし しましょう");
  });

  it("スクリプトは 字幕・ja だけ（声 0）", () => {
    for (const [, path] of OPS as [number, string, unknown, unknown][]) expect(path).toMatch(/\.(subtitleJa|ja)$/);
    expect((RP_OPS as unknown[]).length).toBe(6);
  });
});
