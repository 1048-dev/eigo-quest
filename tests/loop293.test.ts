/**
 * 改善ループ 293（声 0）: 21 かいめの ランダム QA（24 レッスン）→ 字幕と ロールプレイ ja だけ
 *  - L75 s6: 声で よむ 文の やく ／ L281 s8: 「みんな」は こえ（not everyone）と むじゅん
 *  - L665 s7／L832 s6: エマせんせいの ことばを「きょうの 文」と かかない
 *  - L172／L218／L220／L281／L554／L665／L724／L810／L832／L862／L1048／L1175: ことばを レッスンの ほかと おなじに（L310 は ロールプレイ）
 */
import fs from "node:fs";
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS, RP_OPS } from "../scripts/loop293-content.mjs";

type Seg = { say: string; subtitleJa?: string };
type L = { teacher: { segments: Seg[] } };
const lesson = (n: number) => getLesson(n) as unknown as L;
const sub = (n: number, si: number) => lesson(n).teacher.segments[si].subtitleJa ?? "";

describe("ループ 293", () => {
  it("声で よむ 文に 字幕が あり、こえと むじゅん しない", () => {
    expect(sub(75, 6)).toContain("「20てん！ かった！」");
    expect(sub(281, 8)).toContain("「メキシコでは、タコスを たべます。」");
    expect(sub(281, 8)).not.toContain("みんな タコス");
  });

  it("エマせんせいの ことばは「きょうの 文」に しない", () => {
    expect(sub(665, 7)).toContain("わたし「ふふ。よく できたね、ビリモ。");
    expect(sub(665, 7)).not.toContain("きょうの 文");
    expect(sub(832, 6)).toContain("わたし「かんがえて みよう。");
  });

  it("ことばは レッスンの ほかと おなじ", () => {
    for (const si of [8, 20]) expect(sub(172, si), `s${si}`).toContain("「それから、ひるねを する。」");
    expect(sub(218, 20)).toContain("「ピザは 800えんです。」");
    expect(sub(220, 20)).toContain("「カレーライスを おねがいします。」");
    expect(sub(281, 19)).toContain("「イタリアでは、パスタを たべます。」");
    expect(sub(554, 20)).toContain("「この かなづちを つかっても いいですか？」");
    for (const si of [8, 20]) expect(sub(665, si), `s${si}`).toContain("じょうぎ");
    expect(sub(724, 20)).toContain("「つぎは、テーブルの したに かぎを かいて。」");
    expect(sub(810, 20)).toContain("えがおの こころ");
    expect(sub(832, 20)).toContain("いまは かける！");
    expect(sub(862, 20)).toContain("ぼくは あおが すき。");
    for (const si of [1, 19, 20]) expect(sub(1048, si), `s${si}`).toContain("いい いけんを だしました");
    expect(sub(1048, 20)).toContain("がっこうの はたけ");
    expect(sub(1175, 17)).toContain("こんにちはを いえるように なった");
    expect(fs.readFileSync("scripts/roleplay/world-11.ts", "utf8")).toContain("せんせいは「いい はしりだったね！」って いったよ。");
  });

  it("スクリプトは 字幕と ロールプレイ ja だけ（声 0）", () => {
    for (const [, path] of OPS as [number, string, unknown, unknown][]) expect(path).toMatch(/\.subtitleJa$/);
    for (const [, , , to] of RP_OPS as [number, number, string, string][]) expect(to).not.toMatch(/[A-Za-z]/);
  });
});
