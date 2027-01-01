/**
 * 改善ループ 275（声 0）: 2 かいめの ランダム QA（24 レッスン）
 *  - L18 s15: 「Do you like apples?」に ほんとうの きもちで こたえる のに、マイクが「Yes, I do. No, I don't.」の 両方を まって いた → ownAnswer
 *  - L910 s8: ハルの セリフの あとの エマせんせいの ことばに 話し手が ない → わたし「…」
 *  - L1021 s19／s20: きょうの 文の 字幕を レッスンの ほかと おなじ ことばに（どの 声も たいせつ！・しょうたい して くれて）
 */
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { speakTargetOf } from "@/lib/teacher/listenFirst";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS } from "../scripts/loop275-content.mjs";

const lesson = (n: number) => {
  const j = JSON.parse(readFileSync(`content/curriculum/worlds/world-${String(Math.ceil(n / 30)).padStart(2, "0")}.json`, "utf8"));
  return j.lessons.find((l: { lessonNo: number }) => l.lessonNo === n);
};

describe("ループ 275", () => {
  it("L18 s15 は じぶんの こたえで いい（マイクの きまった 文 なし・声の 文は そのまま）", () => {
    const s = lesson(18).teacher.segments[15];
    expect(s.ownAnswer).toBe(true);
    expect(s.say).toContain("Do you like apples?");
    expect(speakTargetOf(s)).toBeUndefined();
  });

  it("L910 s8 の エマせんせいの ことばに 話し手", () => {
    expect(lesson(910).teacher.segments[8].subtitleJa).toContain("こちらへ どうぞ。」 わたし「すてきな ガイドさん！");
  });

  it("L1021 の きょうの 文は レッスンの ほかと おなじ ことば", () => {
    const l = lesson(1021);
    expect(l.teacher.segments[19].subtitleJa).toContain("「どの 声も たいせつ！ 話したい ときは 手を あげてね。」");
    expect(l.teacher.segments[19].subtitleJa).not.toContain("大切");
    expect(l.teacher.segments[20].subtitleJa).toContain("― しょうたい して くれて ありがとう！」");
  });

  it("スクリプトは 字幕と ownAnswer だけ（声 0）", () => {
    for (const [, path] of OPS as [number, string, unknown, unknown][]) expect(path).toMatch(/\.(subtitleJa|ownAnswer)$/);
  });
});
