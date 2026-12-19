import { describe, expect, it } from "vitest";
import { weakSkillsOf, writingTaught } from "@/lib/domain/mastery";
import { gradeOfLesson } from "@/lib/curriculum/stages";

/**
 * 改善ループ 93: 1年の にがてな 子（意味の 問題を よく まちがえる）を 35日 すすめた シミュレーション（scripts/loop27-firstmonth.ts）で、
 * 月の レポートの ひとことが「「筆記・スペル」がまだ伸びしろです」に なった。1・2年は 書く 問題が ない（たんごの 項目が WRITING も もつ ため）。
 */
const r = {
  scores: { SCHOOL_TEST: 50, PHONICS: 50, LISTENING: 50, SPEAKING: 50, VOCABULARY: 50, WRITING: 40 },
  accuracy: { SCHOOL_TEST: 95, PHONICS: 80, LISTENING: 92, SPEAKING: 100, VOCABULARY: 70, WRITING: 60 },
};

describe("改善ループ 93: 1・2年の 子に「筆記・スペル」を にがてと いわない", () => {
  it("L1〜400（1・2年）まで: WRITING は 出ない・ほかの にがては そのまま", () => {
    expect(weakSkillsOf(r, { farthestLesson: 23 })).toEqual(["VOCABULARY", "PHONICS"]);
    expect(weakSkillsOf(r, { farthestLesson: 400 })).not.toContain("WRITING");
  });
  it("3年（L401〜）から: WRITING も 出る", () => {
    expect(weakSkillsOf(r, { farthestLesson: 401 })).toEqual(["WRITING", "VOCABULARY", "PHONICS"]);
  });
  it("レッスンを わたさない ときは いままで どおり", () => {
    expect(weakSkillsOf(r)[0]).toBe("WRITING");
  });
  it("書く はじまりは 3年の はじめ", () => {
    expect(writingTaught(400)).toBe(false);
    expect(gradeOfLesson(400)).toBe(2);
    expect(writingTaught(401)).toBe(true);
    expect(gradeOfLesson(401)).toBe(3);
  });
});
