/**
 * 改善ループ 83: おうちの方に 見せる 学校の 単元名
 *  - 「：」の 前半に 日本語が ある もの（5W1H のしつもん・3にんしょう たんすうの -s）は 前半を けさない
 *    （まえは「Who ～? / What ～?」と 英語 だけに なった）
 *  - 月の レポート（PDF）の「来月の予定」も 短い 単元名（英文の 見出しと「。」の あとの おはなしの 文を 出さない）
 */
import { describe, expect, it } from "vitest";
import { getLesson, TOTAL_LESSONS } from "@/lib/curriculum";
import { parentTopicJa, shortTopicJa } from "@/lib/report/weeklyDigest";
import { buildMonthlyReport } from "@/lib/report/monthlyReport";

const JA = /[\u3040-\u30ff\u4e00-\u9fff]/;

describe("学校の 単元名（おうちの方）", () => {
  it("前半に 日本語が ある 見出しは のこす・英語 だけの 見出しは けす", () => {
    expect(shortTopicJa("5W1H のしつもん：Who ～? / What ～?")).toBe("5W1H のしつもん：Who ～? / What ～?");
    expect(shortTopicJa("3にんしょう たんすうの -s：The ship leaves ～. / He plays ～.")).toBe("3にんしょう たんすうの -s：The ship leaves ～. / He plays ～.");
    expect(shortTopicJa("The wind is blowing.：いま おきている こと")).toBe("いま おきている こと");
    expect(shortTopicJa("Welcome to the friendship festival!：にじの はしの 上で ゆうじょうフェスティバル。あおと あいいろが もどる")).toBe("にじの はしの 上で ゆうじょうフェスティバル");
  });

  it("1,200 レッスン ぜんぶ、短い 単元名に 日本語が ある", () => {
    const bad: number[] = [];
    for (let n = 1; n <= TOTAL_LESSONS; n++) if (!JA.test(shortTopicJa(getLesson(n)!.school.topic))) bad.push(n);
    expect(bad).toEqual([]);
    expect(shortTopicJa(getLesson(351)!.school.topic)).toContain("5W1H");
    expect(shortTopicJa(getLesson(362)!.school.topic)).toContain("3にんしょう");
  });

  it("月の レポートの 来月の予定は 短い 単元名（英文の 見出し・「。」の あとが ない）", () => {
    const child = { id: "c", nickname: "はる", streakDays: 0, longestStreak: 0, lastStudyDate: "2026-11-30" };
    const mastery = { scores: { SCHOOL_TEST: 50, PHONICS: 50, LISTENING: 50, SPEAKING: 50, VOCABULARY: 50, WRITING: 50 } as never, overall: 50, coverage: 5, weakestItemIds: [] };
    for (const start of [351, 761, 829]) {
      const done = new Map<number, string>();
      for (let n = 1; n < start; n++) done.set(n, "2026-11-10");
      const r = buildMonthlyReport({ child, month: "2026-11", completedLessons: done, attempts: [], mastery, words: new Map(), now: new Date("2026-12-01T01:00:00Z") });
      expect(r.nextTopics.length, `L${start}`).toBeGreaterThan(0);
      expect(new Set(r.nextTopics.map((t) => t.topicJa)).size).toBe(r.nextTopics.length);
      for (const t of r.nextTopics) {
        expect(t.topicJa).toBe(parentTopicJa(getLesson(t.lessonNo)!)); // 改善ループ 122: 長い 単元名は 題名に
        expect(t.topicJa, `L${t.lessonNo}`).not.toContain("。");
        expect(JA.test(t.topicJa), `L${t.lessonNo}`).toBe(true);
      }
    }
    // L761「We decided to write our own play.：きめた ことを いう（げきづくり）。ふるい だいほんの …」（ループ 213 で 1文めを ならう ことに）
    const r761 = buildMonthlyReport({ child, month: "2026-11", completedLessons: new Map(Array.from({ length: 760 }, (_, i) => [i + 1, "2026-11-10"] as [number, string])), attempts: [], mastery, words: new Map(), now: new Date("2026-12-01T01:00:00Z") });
    expect(r761.nextTopics[0]).toMatchObject({ lessonNo: 761, topicJa: "きめた ことを いう（げきづくり）" });
  });
});
