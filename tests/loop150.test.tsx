/**
 * 改善ループ 150:
 *  1. きのうの レッスンが テストの あとに とどいた（12/31 を 1/1 に おくりなおし）→ れんぞくを たてなおす（fillStreakGap）
 *  2. つぎの 日に おくりなおした レッスンの あとの テストは きょう（sittingDay）
 *  3. 保護者の「べんきょうした 日」は れんぞくと おなじ きまり（てきとうな アリーナ・おちた おたからは 入れない）
 *  4. L1200 を おえた 子・やすんだ 子の さいごの レッスンも おたからに
 *  5〜7. さいごの ボス: 保護者の 文・ごうかくずみの ボスの「つまずき」・すぎた 月の レポート
 *  8. countedDay の 1つめの きまりは その 日か まえの 日の 台帳 だけ
 *  9. 合い言葉の きげん ぎれは 子の 画面で かな・ゲートの ページに かなの 1行・ホーム画面の 名まえ
 * 10. sinceFinishMs は まだ クリアして いない レッスンでは この 回の ひらいた きろく だけ
 */
import { beforeEach, describe, expect, it, vi } from "vitest";
import { readFileSync } from "node:fs";
import { FakeDb } from "./helpers/fakePrisma";

const db = new FakeDb();
vi.mock("@/lib/db", () => ({ prisma: db.client(), isDbUp: async () => true, markDbDown: () => {} }));

const { fillStreakGap, countedDay, trustedFinishMs, finalBossPassed } = await import("@/lib/services/progressService");
const { rewardForStreak } = await import("@/lib/domain/coins");
const { buildWeeklyDigest, stuckTest, FINAL_BOSS_AHEAD_JA } = await import("@/lib/report/weeklyDigest");
const { TOTAL_LESSONS } = await import("@/lib/curriculum");

const src = (p: string) => readFileSync(p, "utf8").replace(/\r\n/g, "\n");
const H = 3600_000;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const client = db.client() as any;

beforeEach(() => db.reset());

describe("1. テストの あとに とどいた きのうの レッスンで れんぞくを たてなおす", () => {
  const streakRow = (refId: string) => db.table("coinLedger").push({ id: `s-${refId}`, userId: "u1", amount: 5, reason: "STREAK_BONUS", refType: "streak", refId, createdAt: new Date(`${refId}T03:00:00Z`) });
  it("12/28〜12/30 → 1/1 の テスト（れんぞく 1）→ 12/31 の レッスン: れんぞく 5・12/31 の ぶんの ボーナス", async () => {
    for (const d of ["2026-12-28", "2026-12-29", "2026-12-30", "2027-01-01"]) streakRow(d);
    const u = { id: "u1", streakDays: 1, longestStreak: 3, lastStudyDate: "2027-01-01" };
    db.table("user").push({ ...u });
    const r = await fillStreakGap(client, "u1", "2026-12-31", u);
    expect(r).toEqual(rewardForStreak(4));
    const after = db.table("user")[0]!;
    expect(after.streakDays).toBe(5);
    expect(after.longestStreak).toBe(5);
    expect(after.lastStudyDate).toBe("2027-01-01");
  });
  it("12/30 が ない → れんぞく 2（12/31・1/1）", async () => {
    streakRow("2027-01-01");
    const u = { id: "u1", streakDays: 1, longestStreak: 9, lastStudyDate: "2027-01-01" };
    db.table("user").push({ ...u });
    expect(await fillStreakGap(client, "u1", "2026-12-31", u)).toEqual(rewardForStreak(1));
    expect(db.table("user")[0]!.streakDays).toBe(2);
    expect(db.table("user")[0]!.longestStreak).toBe(9);
  });
  it("12/31 が もう かぞえて ある・3日 まえ → なにも しない（loop151: 2日 まえは たてなおす）", async () => {
    streakRow("2026-12-31");
    const u = { id: "u1", streakDays: 2, longestStreak: 2, lastStudyDate: "2027-01-01" };
    db.table("user").push({ ...u });
    expect((await fillStreakGap(client, "u1", "2026-12-31", u)).total).toBe(0);
    expect((await fillStreakGap(client, "u1", "2026-12-29", u)).total).toBe(0);
    expect(db.table("user")[0]!.streakDays).toBe(2);
  });
  it("touchStreak から よぶ", () => {
    expect(src("src/lib/services/progressService.ts")).toContain("if (u.lastStudyDate && u.lastStudyDate > today) return fillStreakGap(tx, userId, today, u);");
  });
});

describe("2. つぎの 日に おくりなおした レッスンの あとの テスト", () => {
  it("sittingDay は 0時 またぎ（finishedJustAfterMidnight）の とき だけ まえの 日", () => {
    expect(src("src/lib/services/progressService.ts")).toContain("localDate(last.completedAt) === today && finishedJustAfterMidnight(last.completedAt, last.completedOn)) return last.completedOn;");
  });
});

describe("3. 保護者の べんきょうした 日", () => {
  const today = "2026-12-24";
  it("てきとうに おした アリーナ・おちた おたから だけの 日は 入れない（テストの かずは 出す）", () => {
    const w = buildWeeklyDigest({
      completedLessons: new Map([[10, "2026-12-22"]]),
      attempts: [
        { assessmentId: "arena-1-30", passed: false, takenOn: "2026-12-23", source: "ARENA", score: 0.1 },
        { assessmentId: "treasure", passed: false, takenOn: "2026-12-24", source: "TREASURE", score: 0.3 },
        { assessmentId: "arena-1-30", passed: true, takenOn: "2026-12-21", source: "ARENA", score: 0.9 },
      ],
      today,
    });
    expect(w.studyDaysThisWeek).toBe(2);
    expect(w.days.find((d) => d.date === "2026-12-23")!.tests).toBe(1);
  });
  it("source の ない 古い きろくは いままでどおり 入れる", () => {
    const w = buildWeeklyDigest({ completedLessons: new Map(), attempts: [{ assessmentId: "mini-1-5", passed: false, takenOn: "2026-12-23" }], today });
    expect(w.studyDaysThisWeek).toBe(1);
  });
  it("保護者の ページは source・score を よむ・月の レポートも おなじ きまり", () => {
    expect(src("src/lib/services/parentService.ts")).toContain("select: { assessmentId: true, passed: true, takenOn: true, source: true, score: true },");
    expect(src("src/lib/report/monthlyReport.ts")).toContain("...monthAttempts.filter(attemptCountsForStreak).map((a) => a.takenOn)");
  });
});

describe("4. おたからの のぞく レッスン", () => {
  it("きのう・きょうの いちばん さきの レッスン だけ（L1200 を おえた 子・やすんだ 子）", () => {
    const s = src("src/lib/services/progressService.ts");
    expect(s).toContain("const recent = [...completedLessons].filter(([, d]) => d >= yesterday).map(([n]) => n);");
    expect(s).toContain("const current = recent.length > 0 ? Math.max(...recent) + 1 : Math.max(0, ...completedLessons.keys()) + 2;");
  });
});

describe("5〜7. さいごの ボス", () => {
  it("保護者の 文: アリーナは もう ひらいて いる → 最後の 復習アリーナ", () => {
    expect(FINAL_BOSS_AHEAD_JA).toContain("最後の 復習アリーナ（1〜1200）");
  });
  it("ごうかくずみの さいごの ボスで おちても つまずきに しない", () => {
    const completed = new Map(Array.from({ length: TOTAL_LESSONS }, (_, i) => [i + 1, "2026-12-01"] as [number, string]));
    const fails = [{ passed: false, assessmentId: `boss-1-${TOTAL_LESSONS}` }, { passed: false, assessmentId: `boss-1-${TOTAL_LESSONS}` }];
    expect(stuckTest(completed, fails, true)).toBeNull();
    expect(stuckTest(completed, fails, false)).not.toBeNull();
  });
  it("すぎた 月の レポートは その 日 までの ごうかく", async () => {
    db.table("testAttempt").push({ id: "b", userId: "u9", assessmentId: `boss-1-${TOTAL_LESSONS}`, passed: true, source: "NORMAL", takenOn: "2026-12-05", createdAt: new Date() });
    expect(await finalBossPassed("u9", TOTAL_LESSONS, "2026-11-30")).toBe(false);
    expect(await finalBossPassed("u9", TOTAL_LESSONS, "2026-12-31")).toBe(true);
    expect(await finalBossPassed("u9", TOTAL_LESSONS)).toBe(true);
    expect(src("src/lib/services/monthlyDeliveryService.ts")).toContain("finalBossPassed(childId, until(completedLessons).size, today)");
  });
});

describe("8. countedDay", () => {
  const L = (refId: string, iso: string) => ({ refId, createdAt: new Date(iso) });
  it("12/31 23:59:40 の 2回めの レッスンは 1/1 0:00:30 の 台帳でも 12/31", () => {
    const ledger = [L("2026-12-31", "2026-12-31T05:00:00Z"), L("2027-01-01", "2026-12-31T15:00:30Z")];
    expect(countedDay(new Date("2026-12-31T14:59:40Z"), ledger)).toBe("2026-12-31");
    expect(countedDay(new Date("2026-12-31T15:00:30Z"), ledger)).toBe("2027-01-01");
  });
});

describe("9. 合い言葉・ホーム画面の 名まえ", () => {
  it("子の 画面では SITE_LOCKED を かなに", () => {
    const s = src("src/lib/api/client.ts");
    expect(s).toContain('code === "SITE_LOCKED" ? SITE_LOCKED_KID');
    expect(s).toMatch(/SITE_LOCKED_KID = "[^\u4e00-\u9fff"]+"/);
  });
  it("ゲートの ページに かなの 1行・アイコンの 名まえは かな", () => {
    expect(src("src/lib/siteGate.ts")).toContain("おうちの ひとに あいことばを いれて もらってね。");
    expect(src("src/app/manifest.ts")).toContain('short_name: "えいごクエスト"');
    expect(src("src/app/layout.tsx")).toContain('title: "えいごクエスト"');
  });
});

describe("10. sinceFinishMs は この 回の ひらいた きろく", () => {
  const now = new Date("2026-12-31T23:00:00Z"); // 1/1 8:00 JST
  it("1週間 まえに 1回 ひらいた だけの レッスン → しんじない", async () => {
    await client.lessonStepReach.create({ data: { userId: "u1", lessonNo: 60, step: 0, kind: "teacher_video", reachedAt: new Date("2026-12-24T10:00:00Z") } });
    expect(await trustedFinishMs("u1", 60, now, 30 * 60_000 + 26 * H - 60 * 60_000, 25 * H)).toBeUndefined();
  });
  it("この 回に ひらいた（12/31 23:20）→ しんじる・loop151: クリアずみの おさらいも この 回の きろく だけ", async () => {
    await client.lessonStepReach.create({ data: { userId: "u1", lessonNo: 61, step: 3, kind: "quiz", reachedAt: new Date("2026-12-31T14:30:00Z") } });
    expect(await trustedFinishMs("u1", 61, now, 9 * H, 8 * H)).toBe(8 * H);
    await client.lessonStepReach.create({ data: { userId: "u1", lessonNo: 62, step: 0, kind: "teacher_video", reachedAt: new Date("2026-12-20T10:00:00Z") } });
    await client.lessonProgress.create({ data: { userId: "u1", lessonNo: 62, status: "COMPLETED", completedOn: "2026-12-20", completedAt: new Date("2026-12-20T10:30:00Z") } });
    expect(await trustedFinishMs("u1", 62, now, 9 * H, 8 * H)).toBeUndefined();
  });
});
