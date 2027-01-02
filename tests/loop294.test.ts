/**
 * 改善ループ 294（声 0）: 22 かいめの ランダム QA（24 レッスン）→ 字幕と 会話 ja だけ
 *  - L105 s19／L148 s21／L637 s20／L605 s20: 声で よむ 文の やくを たす（L605 は「キコだよ」＝ レッスンの ポイント）
 *  - L999 s19: ていねいな 文を まとめで くだけさせない ／ L1160 s16: わけあい だな を「」で くくる
 *  - L223／L312／L332／L339／L399／L403／L525／L976／L981／L1142: ことばを レッスンの ほかと おなじに
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS } from "../scripts/loop294-content.mjs";

type Seg = { say: string; subtitleJa?: string };
type L = { teacher: { segments: Seg[] }; conversation?: { lines: { ja?: string }[] } };
const lesson = (n: number) => getLesson(n) as unknown as L;
const sub = (n: number, si: number) => lesson(n).teacher.segments[si].subtitleJa ?? "";

describe("ループ 294", () => {
  it("声で よむ 文に 字幕が ある", () => {
    expect(sub(105, 19)).toContain("「これ なあに？ ― ヒントを ください。」");
    expect(sub(148, 21)).toContain("「どようびに テニスを するよ。」");
    expect(sub(637, 20)).toContain("「カイって どんな ひと？ ― かしこくて おもしろいよ。」");
    expect(sub(605, 20)).toContain("「もしもし、キコだよ。");
    expect(sub(605, 20)).not.toContain("キコです");
  });

  it("ていねいな 文は ていねいな まま", () => {
    expect(sub(999, 19)).toContain("りょうがえ したいのですが");
    expect(sub(999, 19)).toContain("いただけますか");
    expect(sub(1160, 16)).toContain("たとえば「わけあい だな」。");
  });

  it("ことばは レッスンの ほかと おなじ", () => {
    for (const si of [8, 20]) expect(sub(339, si), `s${si}`).toContain("「びじゅつが すき。」");
    expect(sub(332, 20)).toContain("「かれらは わたしの クラスメートです。」");
    expect(sub(332, 8)).toContain("「かれは わたしの ともだちです。」");
    expect(sub(223, 20)).toContain("「7がつに たなばたが あります。」");
    expect(sub(399, 1)).toContain("「よい いちにちを！」");
    expect(sub(312, 6)).toContain("ビリモ「パンが すきだから！」");
    expect(lesson(312).conversation?.lines[3].ja).toBe("パンが すきだから！");
    expect(sub(403, 8)).toContain("「たまご 2こと ぎゅうにゅう 1カップを いれて。」");
    for (const si of [19, 20]) expect(sub(525, si), `s${si}`).toContain("かりが いちばん じょうずな どうぶつの 1つです。");
    for (const si of [1, 21]) expect(sub(976, si), `s${si}`).toContain("「ゆれが おさまるまで その ばに いてね。」");
    expect(sub(976, 11)).toContain("「ふせて、まもって、つかまって。」");
    expect(sub(981, 20)).toContain("もうふを たたんで くれる？");
    expect(sub(1142, 19)).toContain("むだに なって いるんだ");
  });

  it("スクリプトは 字幕と 会話 ja だけ（声 0）", () => {
    for (const [, path] of OPS as [number, string, unknown, unknown][]) expect(path).toMatch(/(\.subtitleJa|conversation\.lines\.\d+\.ja)$/);
  });
});
