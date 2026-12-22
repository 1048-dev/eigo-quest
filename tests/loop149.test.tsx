/**
 * 改善ループ 149:
 *  1. retry の sinceFinishMs は、その 時刻 までに レッスンを ひらいた きろく（lessonStepReach）が ある とき だけ しんじる（きのうに ずらせない）
 *  2. つぎの 日に おくりなおした レッスンの 復習クエストは 1日 おそく ならない（finishedJustAfterMidnight）
 *  3. sinceStartMs の ない 古い 画面の レッスンの retry は 6時間 のまま
 *  4. 保護者の「べんきょうした 日」は れんぞくが かぞえた 日（countedDay・れんぞくの 台帳）
 *  5. ぜんぶ クリアの あとの「きょうの クエスト」は いちばん あたらしい 復習（Lesson 2 では ない）
 *  6. さいごの ボスで つまずいて いる ことを 保護者に・ボスの まえに「復習アリーナで」と いわない
 *  7. さいごの ボスの アリーナの しらせ・きろく できなかった ときの ぜんぶクリア・L1200 の ぜんぶクリア・PDF の ワークブックの 文・letterTip
 */
import { describe, expect, it, vi } from "vitest";
import { readFileSync } from "node:fs";
import { FakeDb } from "./helpers/fakePrisma";

const db = new FakeDb();
vi.mock("@/lib/db", () => ({ prisma: db.client(), isDbUp: async () => true, markDbDown: () => {} }));

const { trustedFinishMs, retryStudyDay, finishedJustAfterMidnight, countedDay, finalBossPassed } = await import("@/lib/services/progressService");
const { pickCurrent } = await import("@/lib/domain/progression");
const { buildWeeklyDigest, stuckTest, weeklyCommentJa, FINAL_BOSS_AHEAD_JA } = await import("@/lib/report/weeklyDigest");
const { commentFor } = await import("@/lib/report/monthlyReport");
const { TOTAL_LESSONS } = await import("@/lib/curriculum");

const src = (p: string) => readFileSync(p, "utf8").replace(/\r\n/g, "\n");
const H = 3600_000;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const client = db.client() as any;

describe("1. sinceFinishMs は ひらいた きろくが ある とき だけ", () => {
  const now = new Date("2026-12-31T23:00:00Z"); // 1/1 8:00 JST
  it("12/31 23:00 に ひらいた きろくが ある → 12/31 で かぞえる", async () => {
    await client.lessonStepReach.create({ data: { userId: "u1", lessonNo: 50, step: 0, kind: "teacher_video", reachedAt: new Date("2026-12-31T14:00:00Z") } });
    const fin = await trustedFinishMs("u1", 50, now, 9 * H, 8 * H + 10 * 60_000);
    expect(fin).toBe(8 * H + 10 * 60_000);
    expect(retryStudyDay(now, 9 * H, fin)).toBe("2026-12-31");
  });
  it("きろくが ない・きろくが あとの 時刻・はじめた より まえに おわった → しんじない（いまの 日）", async () => {
    expect(await trustedFinishMs("u2", 50, now, 20 * H, 20 * H)).toBeUndefined();
    await client.lessonStepReach.create({ data: { userId: "u3", lessonNo: 51, step: 0, kind: "teacher_video", reachedAt: new Date("2026-12-31T22:30:00Z") } });
    expect(await trustedFinishMs("u3", 51, now, 20 * H, 20 * H)).toBeUndefined();
    expect(await trustedFinishMs("u1", 50, now, 1 * H, 8 * H)).toBeUndefined();
    expect(retryStudyDay(now, 20 * H, undefined)).toBe("2027-01-01");
  });
  it("completeLesson は trustedFinishMs を とおす", () => {
    expect(src("src/lib/services/progressService.ts")).toContain("retryStudyDay(now, input.sinceStartMs, await trustedFinishMs(userId, lessonNo, now, input.sinceStartMs, input.sinceFinishMs))");
  });
});

describe("2. 復習クエストの「あした」", () => {
  it("0:10 に おわった（12/31 で かぞえた）→ おわった 日の あした・1/1 8:00 に おくりなおした → 12/31 の あした", () => {
    expect(finishedJustAfterMidnight(new Date("2026-12-31T15:10:00Z"), "2026-12-31")).toBe(true);
    expect(finishedJustAfterMidnight(new Date("2026-12-31T23:00:00Z"), "2026-12-31")).toBe(false);
  });
});

describe("3. 古い 画面の レッスンの retry", () => {
  it("sinceStartMs が ない ときは 6時間", () => {
    expect(src("src/lib/services/progressService.ts")).toContain("(input.retry ? (input.sinceStartMs == null ? LEGACY_LESSON_RETRY_MS : RETRY_WINDOW_MS) : DOUBLE_SEND_MS)");
  });
});

describe("4. 保護者の べんきょうした 日", () => {
  const L = (refId: string, iso: string) => ({ refId, createdAt: new Date(iso) });
  it("12/31 23:40〜0:10 の レッスン（れんぞくは 12/31・その 日 さいしょ）→ 12/31", () => {
    expect(countedDay(new Date("2026-12-31T15:10:00Z"), [L("2026-12-31", "2026-12-31T15:10:00.200Z")])).toBe("2026-12-31");
  });
  it("12/31 は もう かぞえて あった おさらいが 0:10 に → 12/31（1/1 は その あとの テストで）", () => {
    const ledger = [L("2026-12-31", "2026-12-31T10:00:00Z"), L("2027-01-01", "2026-12-31T15:20:00Z")];
    expect(countedDay(new Date("2026-12-31T15:10:00Z"), ledger)).toBe("2026-12-31");
    expect(countedDay(new Date("2026-12-31T15:30:00Z"), ledger)).toBe("2027-01-01");
  });
  it("おなじ 日の 2回め・台帳が ない 古い きろく → 時計の 日", () => {
    expect(countedDay(new Date("2027-01-01T06:00:00Z"), [L("2027-01-01", "2027-01-01T01:00:00Z")])).toBe("2027-01-01");
    expect(countedDay(new Date("2027-01-01T06:00:00Z"), [])).toBe("2027-01-01");
  });
});

describe("5. ぜんぶ クリアの あとの きょうの クエスト", () => {
  it("のこりが 古い 復習だけ → いちばん あたらしい もの", () => {
    const nodes = [
      { type: "CHECK", status: "AVAILABLE", lessonNo: 2 },
      { type: "CHECK", status: "AVAILABLE", lessonNo: 640 },
      { type: "LESSON", status: "CLEARED", lessonNo: 1200 },
      { type: "CHECK", status: "WAIT_TOMORROW", lessonNo: 1200 },
    ] as const;
    expect(pickCurrent(nodes)?.lessonNo).toBe(640);
  });
});

describe("6. さいごの ボス（保護者）", () => {
  const all = new Map(Array.from({ length: TOTAL_LESSONS }, (_, i) => [i + 1, "2027-01-10"] as const));
  const fails = Array.from({ length: 3 }, () => ({ assessmentId: `boss-1-${TOTAL_LESSONS}`, passed: false, takenOn: "2027-01-12" }));
  it("3回 おちたら つまずきに 出る", () => {
    expect(stuckTest(all, fails)?.end).toBe(TOTAL_LESSONS);
    expect(stuckTest(all, [...fails, { assessmentId: `boss-1-${TOTAL_LESSONS}`, passed: true, takenOn: "2027-01-13" }])).toBeNull();
  });
  it("ボスの まえは「復習アリーナで」と いわない", () => {
    const base = { lessonsThisWeek: 0, lessonsLastWeek: 0, studyDaysThisWeek: 1 };
    expect(weeklyCommentJa(base, TOTAL_LESSONS, TOTAL_LESSONS, false)).toBe(FINAL_BOSS_AHEAD_JA);
    expect(weeklyCommentJa(base, TOTAL_LESSONS)).toContain("復習アリーナで");
    expect(buildWeeklyDigest({ completedLessons: all, attempts: fails, today: "2027-01-13", finalBossPassed: false }).commentJa).toBe(FINAL_BOSS_AHEAD_JA);
    const s = { lessonsThisMonth: 3, studyDaysThisMonth: 3, streakDays: 3, lessonsDone: TOTAL_LESSONS, totalLessons: TOTAL_LESSONS };
    expect(commentFor(s, null, undefined, false)).toBe(FINAL_BOSS_AHEAD_JA);
    expect(commentFor(s, null)).toContain("復習アリーナで");
  });
  it("finalBossPassed: レッスンが のこって いる 子は 読まない・ごうかく した 子は true", async () => {
    expect(await finalBossPassed("u9", 10)).toBe(true);
    expect(await finalBossPassed("u9", TOTAL_LESSONS)).toBe(false);
    await client.testAttempt.create({ data: { userId: "u9", assessmentId: `boss-1-${TOTAL_LESSONS}`, passed: true, source: "NORMAL", takenOn: "2027-01-13" } });
    expect(await finalBossPassed("u9", TOTAL_LESSONS)).toBe(true);
  });
});

describe("7. 画面と PDF", () => {
  it("TestRunner: さいごの ボスも アリーナ・きろく できなかった ときは ぜんぶクリアなし", () => {
    const t = src("src/components/test/TestRunner.tsx");
    expect(t).toContain('{!unsaved && result.passed && kind === "BOSS" && session.assessment.rangeEnd >= TOTAL_LESSONS && (');
    expect(t).toContain("(result.unlocksLesson || session.assessment.rangeEnd >= TOTAL_LESSONS) && !result.alreadyPassed && !offline && !unsaved");
  });
  it("LessonPlayer: L1200 で ボスが まだ → あとは さいごの ボスだけ", () => {
    const l = src("src/components/lesson/LessonPlayer.tsx");
    expect(l).toContain('isLast && !gate.startsWith("boss-") && <p className="font-title mt-3 text-3xl');
    expect(l).toContain("あとは さいごの ボスだけ！");
  });
  it("PDF: ぜんぶ おわった 子には「これから進む 20 レッスン」と いわない", () => {
    expect(src("src/lib/report/pdf.ts")).toContain("para(r.nextLessonNo\n    ? ");
  });
  it("letterTip: 読んで いない レッスンが あれば 見つかっても おぼえない", () => {
    expect(src("src/lib/curriculum/questions.ts")).toContain("if (missing) return tip ?? item.ja;");
  });
});
