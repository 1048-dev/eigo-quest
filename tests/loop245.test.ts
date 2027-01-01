/**
 * 改善ループ 245（声 0）: QA（ランダム 50 レッスン）の なおし — 字幕だけ
 *  L1198 s16 字幕に こたえも・L1015／L858 ビリモの なまえ・L1064 リコの しつもん・L1122 ―・L310 英語の 字幕
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS } from "../scripts/loop245-content.mjs";

const seg = (n: number, i: number) => getLesson(n)!.teacher!.segments[i];

describe("ループ 245: QA の なおし（字幕だけ）", () => {
  it("6 つ・ぜんぶ 字幕（声は かわらない）", () => {
    expect(OPS.length).toBe(6);
    for (const [, path] of OPS) expect(path).toMatch(/\.subtitle(Ja|En)$/);
  });
  it("L1198 s16 字幕に とい と こたえ（say は とい だけの まま）", () => {
    const s = seg(1198, 16);
    expect(s.say).toBe("Why do you think so?");
    // ループ 315: レッスンの ほか（school／CONV）と おなじ ことばに
    expect(s.subtitleJa).toContain("どうして そう 思うの？");
    expect(s.subtitleJa).toContain("わけあう からだよ");
  });
  it("だれの ことばか わかる", () => {
    expect(seg(1015, 7).subtitleJa).toMatch(/^ビリモ「その あと/);
    expect(seg(858, 6).subtitleJa).toContain("ビリモ「いいよ。たとえば");
    expect(seg(1064, 6).subtitleJa).toContain("ぜんぶ かかなくちゃ だめ？");
    expect(seg(1122, 15).subtitleJa).toContain("なかったの。― いいよ。");
  });
  it("L310 s9 英語の 字幕は 先生の say と おなじ Say them fast.", () => {
    const s = seg(310, 9);
    expect(s.say).toContain("Say them fast.");
    expect(s.subtitleEn).toContain("Say them fast.");
    expect(s.subtitleEn).not.toContain("Read them fast.");
  });
  it("1〜2年の 字幕に 漢字 なし（L310）", () => {
    expect(seg(310, 9).subtitleJa ?? "").not.toMatch(/[\u4e00-\u9fff]/);
  });
});
