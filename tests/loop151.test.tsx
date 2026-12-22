/**
 * 改善ループ 151:
 *  1. ステップの とうちゃくは さいごに 来た 時刻（recordStepReach）→ まえに とちゅうで やめた レッスンの おくりなおしも きのうで かぞえる
 *  2. sinceStartMs の ない おくりは sinceFinishMs を しんじない
 *  3〜4. fillStreakGap: 2日 さき まで・400日の 下の はし なし・7日などの ボーナス
 *  5. countedDay は いちばん ちかい 台帳の 行
 *  6. アプリの 名まえ（Android）も かな
 *  7. ごいけんの まどに「おうちの ひとに わたしてね」・とじる
 *  8. 保護者の 7日の ● は 学習した日と おなじ
 *  9. 「2ふん」・ちからだめしの 日づけの よみ（ついたち）
 * 10. とっくんの 書く 問題の ことばも 子の 字
 * 11. sittingDay の つづきは 1時間 まで
 */
import { beforeEach, describe, expect, it, vi } from "vitest";
import { readFileSync } from "node:fs";
import { FakeDb } from "./helpers/fakePrisma";

const db = new FakeDb();
vi.mock("@/lib/db", () => ({ prisma: db.client(), isDbUp: async () => true, markDbDown: () => {} }));

const { fillStreakGap, countedDay, trustedFinishMs, sittingDay } = await import("@/lib/services/progressService");
const { recordStepReach } = await import("@/lib/services/stepReachService");
const { rewardForStreak } = await import("@/lib/domain/coins");
const { buildWeeklyDigest } = await import("@/lib/report/weeklyDigest");
const { formatDayJa } = await import("@/lib/yearly/labels");

const src = (p: string) => readFileSync(p, "utf8").replace(/\r\n/g, "\n");
const H = 3600_000;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const client = db.client() as any;

beforeEach(() => db.reset());

describe("1〜2. おくりなおしの sinceFinishMs", () => {
  const now = new Date("2026-12-31T23:00:00Z"); // 1/1 8:00 JST
  it("2回目の とうちゃくは 時刻を いまに（行は 1つ）", async () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-12-30T10:00:00Z"));
    await recordStepReach("u1", 50, 0, "teacher_video");
    vi.setSystemTime(new Date("2026-12-31T14:20:00Z")); // 12/31 23:20 に やりなおし
    await recordStepReach("u1", 50, 0, "teacher_video");
    vi.useRealTimers();
    const rows = db.table("lessonStepReach");
    expect(rows.length).toBe(1);
    expect(new Date(rows[0]!.reachedAt as Date).toISOString()).toBe("2026-12-31T14:20:00.000Z");
    // 23:50 に おわって おくれず、1/1 8:00 に おくりなおし → しんじる
    expect(await trustedFinishMs("u1", 50, now, 8 * H + 45 * 60_000, 8 * H + 10 * 60_000)).toBe(8 * H + 10 * 60_000);
  });
  it("sinceStartMs が ない → しんじない", async () => {
    await client.lessonStepReach.create({ data: { userId: "u1", lessonNo: 51, step: 0, kind: "teacher_video", reachedAt: new Date("2026-12-31T14:30:00Z") } });
    expect(await trustedFinishMs("u1", 51, now, undefined, 8 * H)).toBeUndefined();
    expect(await trustedFinishMs("u1", 51, now, 9 * H, 8 * H)).toBe(8 * H);
  });
  it("クリアずみの おさらいも この 回に 来た とき だけ", async () => {
    await client.lessonProgress.create({ data: { userId: "u1", lessonNo: 52, status: "COMPLETED", completedOn: "2026-12-20", completedAt: new Date("2026-12-20T10:30:00Z") } });
    await client.lessonStepReach.create({ data: { userId: "u1", lessonNo: 52, step: 0, kind: "teacher_video", reachedAt: new Date("2026-12-31T14:30:00Z") } });
    expect(await trustedFinishMs("u1", 52, now, 9 * H, 8 * H)).toBe(8 * H);
  });
});

describe("3〜4. fillStreakGap", () => {
  const streakRow = (refId: string) => db.table("coinLedger").push({ id: `s-${refId}`, userId: "u1", amount: 5, reason: "STREAK_BONUS", refType: "streak", refId, createdAt: new Date(`${refId}T03:00:00Z`) });
  it("2日 さき（12/31 の ぶんが 1/2 に とどいた）→ 12/30・12/31・1/1・1/2 で 4", async () => {
    for (const d of ["2026-12-30", "2027-01-01", "2027-01-02"]) streakRow(d);
    const u = { id: "u1", streakDays: 2, longestStreak: 2, lastStudyDate: "2027-01-02" };
    db.table("user").push({ ...u });
    await fillStreakGap(client, "u1", "2026-12-31", u);
    expect(db.table("user")[0]!.streakDays).toBe(4);
  });
  it("あいだが ぬけて いる（1/1 が ない）→ れんぞくは かえない", async () => {
    for (const d of ["2026-12-30", "2027-01-02"]) streakRow(d);
    const u = { id: "u1", streakDays: 1, longestStreak: 1, lastStudyDate: "2027-01-02" };
    db.table("user").push({ ...u });
    expect(await fillStreakGap(client, "u1", "2026-12-31", u)).toEqual(rewardForStreak(2));
    expect(db.table("user")[0]!.streakDays).toBe(1);
  });
  it("たてなおして 7日 → 1しゅうかん ボーナスも", async () => {
    for (const d of ["2026-12-26", "2026-12-27", "2026-12-28", "2026-12-29", "2026-12-30", "2027-01-01"]) streakRow(d);
    const u = { id: "u1", streakDays: 1, longestStreak: 5, lastStudyDate: "2027-01-01" };
    db.table("user").push({ ...u });
    const r = await fillStreakGap(client, "u1", "2026-12-31", u);
    expect(db.table("user")[0]!.streakDays).toBe(7);
    expect(r.total).toBe(rewardForStreak(6).total + rewardForStreak(7).coins.slice(1).reduce((s, c) => s + c.amount, 0));
    expect(r.coins.length).toBe(2);
  });
  it("400日より まえの 台帳も かぞえる", () => {
    expect(src("src/lib/services/progressService.ts")).toContain('refType: "streak", refId: { lte: u.lastStudyDate } }');
  });
});

describe("5. countedDay", () => {
  it("60秒 いないに 2行 → いちばん ちかい 行", () => {
    const ledger = [{ refId: "2027-01-01", createdAt: new Date("2026-12-31T22:59:30Z") }, { refId: "2026-12-31", createdAt: new Date("2026-12-31T23:00:00Z") }];
    expect(countedDay(new Date("2026-12-31T23:00:01Z"), ledger)).toBe("2026-12-31");
    expect(countedDay(new Date("2026-12-31T22:59:31Z"), ledger)).toBe("2027-01-01");
  });
});

describe("6〜7. 名まえ・ごいけん", () => {
  it("manifest の name も かな", () => {
    expect(src("src/app/manifest.ts")).toContain('name: "えいごクエスト"');
  });
  it("レッスンの おわりの ごいけんに わたしてね・とじる", () => {
    const s = src("src/components/common/FeedbackButton.tsx");
    expect(s).toContain('k("ここからは おうちの人に わたしてね", "ここからは おうちの ひとに わたしてね")');
    expect(s).toContain('{variant === "inline" ? "とじる" : "閉じる"}');
  });
});

describe("8. 保護者の 7日の ●", () => {
  it("てきとうな アリーナ だけの 日は studied でない（テストの かずは のこす）", () => {
    const w = buildWeeklyDigest({
      completedLessons: new Map([[10, "2026-12-22"]]),
      attempts: [{ assessmentId: "arena-1-30", passed: false, takenOn: "2026-12-23", source: "ARENA", score: 0.1 }],
      today: "2026-12-24",
    });
    const d23 = w.days.find((d) => d.date === "2026-12-23")!;
    expect(d23.studied).toBe(false);
    expect(d23.tests).toBe(1);
    expect(w.days.find((d) => d.date === "2026-12-22")!.studied).toBe(true);
    expect(w.studyDaysThisWeek).toBe(w.days.filter((d) => d.studied).length);
    expect(src("src/components/parent/WeeklyPanel.tsx")).toContain("const studied = d.studied ?? did;");
  });
});

describe("9. よみかた", () => {
  it("2ふん・ついたち／ふつか／はつか", () => {
    expect(src("src/app/map/page.tsx")).toContain("を 2ふんで おさらい");
    expect(formatDayJa("2027-01-01", true)).toBe("2027ねん1がつ ついたち");
    expect(formatDayJa("2027-01-02", true)).toBe("2027ねん1がつ ふつか");
    expect(formatDayJa("2027-01-20", true)).toBe("2027ねん1がつ はつか");
    expect(formatDayJa("2027-11-25", true)).toBe("2027ねん11がつ25にち");
    expect(formatDayJa("2027-01-01")).toBe("2027年1月1日");
  });
});

describe("10. とっくんの 書く 問題の ことば", () => {
  it("note も contentJaForChild・gradeJa を とおす", () => {
    expect(src("src/components/test/WrongPractice.tsx")).toContain("const noteJa = flash?.note ? gradeJa(contentJaForChild(flash.note, kana) ?? \"\") || \"おしい！ もういちど かいてみよう。\" : \"\";");
  });
});

describe("11. sittingDay の つづきは 1時間 まで", () => {
  it("0:10 に おわった 12/31 の レッスン → 0:40 の テストは 12/31・2:30 の アリーナは 1/1", async () => {
    db.table("lessonProgress").push({ userId: "u1", lessonNo: 5, status: "COMPLETED", completedAt: new Date("2026-12-31T15:10:00Z"), completedOn: "2026-12-31" });
    expect(await sittingDay("u1", new Date("2026-12-31T15:40:00Z"))).toBe("2026-12-31");
    expect(await sittingDay("u1", new Date("2026-12-31T17:30:00Z"))).toBe("2027-01-01");
  });
});
