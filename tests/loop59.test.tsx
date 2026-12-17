/**
 * 改善ループ 59（きょうだい 2人・おためしからの ひきつぎ・4月を、ほんとうの サービスと うその DB で 見て 見つけた もの）
 *  - クリアずみの レッスンの おさらいだけの 日も「学習した日」（おうちの方の ページ・月の レポート）
 *  - ひきついだ 単語は ならった 日に かぞえる（また 正解しても「今週」に もう 1回 はいらない）
 *  - 月の はじめの 1・2日に まいにち して いる 子へ「少しずつ」と いわない
 */
import { renderToStaticMarkup } from "react-dom/server";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { FakeDb } from "./helpers/fakePrisma";

const db = new FakeDb();
vi.mock("@/lib/db", () => ({ prisma: db.client(), isDbUp: async () => true, markDbDown: () => {} }));

const { ALL_ITEMS } = await import("@/lib/curriculum");
const { completeLesson, loadLearnedWords } = await import("@/lib/services/progressService");
const { getParentOverview } = await import("@/lib/services/parentService");
const { buildReportForChild } = await import("@/lib/services/monthlyDeliveryService");
const { commentFor } = await import("@/lib/report/monthlyReport");
const { WeeklyDigestSchema } = await import("@/lib/api/contracts");
const { WeekStrip } = await import("@/components/parent/WeeklyPanel");

/** 日本時間の その日の 12時 */
const at = (d: string) => new Date(`${d}T03:00:00Z`);
const words = ALL_ITEMS.filter((i) => i.kind === "WORD" && i.lessonNo === 1);

beforeEach(() => {
  db.reset();
  db.table("parent").push({ id: "p1", settings: {} });
  db.table("user").push({ id: "k1", parentId: "p1", nickname: "ハナ", isTrial: false, schoolGrade: 1, coins: 0, totalCoinsEarned: 0, streakDays: 1, longestStreak: 1, lastStudyDate: "2027-01-10", avatarCharacter: "haru", createdAt: at("2026-12-19") });
});
const cleared = (lessonNo: number, day: string) => db.table("lessonProgress").push({ userId: "k1", lessonNo, status: "COMPLETED", completedAt: at(day), completedOn: day, quizScore: 1 });

describe("おさらいだけの 日", () => {
  beforeEach(async () => {
    cleared(1, "2027-01-10");
    for (const d of ["2027-01-19", "2027-01-20", "2027-01-21"]) {
      const r = await completeLesson("k1", 1, { quizScore: 1, logs: [{ itemId: words[0]!.id, skill: "VOCABULARY", questionType: "listen_choose", correct: true }] }, at(d));
      expect(r).toMatchObject({ ok: true, again: true });
    }
  });

  it("おうちの方の ページ: 学習した日 3日・「レッスンがありませんでした」と いわない", async () => {
    const week = (await getParentOverview("p1", at("2027-01-21")))[0]!.week!;
    expect(week).toMatchObject({ lessonsThisWeek: 0, studyDaysThisWeek: 3 });
    expect(week.commentJa).toContain("復習に3日");
    const html = renderToStaticMarkup(<WeekStrip week={WeeklyDigestSchema.parse(week)} />);
    expect(html.match(/>復習</g)).toHaveLength(3);
    expect(html).toContain("1月21日（木）レッスンの復習");
  });

  it("月の レポート: はじめての クリアの 日と あわせて 4日。ほかの 月の 日は かぞえない", async () => {
    expect(await buildReportForChild("k1", "2027-01", at("2027-01-21"))).toMatchObject({ lessonsThisMonth: 1, studyDaysThisMonth: 4 });
    expect(await buildReportForChild("k1", "2026-12", at("2027-01-21"))).toMatchObject({ studyDaysThisMonth: 0 });
    // LINE の リンクを あとで ひらいても、とどいた 日までの 数
    expect(await buildReportForChild("k1", "2027-01", at("2027-01-19"))).toMatchObject({ studyDaysThisMonth: 2 });
  });

  it("日本の 0時すぎの おさらいも、日本の 日づけで かぞえる", async () => {
    await completeLesson("k1", 1, { quizScore: 1, logs: [{ itemId: words[0]!.id, skill: "VOCABULARY", questionType: "listen_choose", correct: true }] }, new Date("2027-01-31T15:30:00Z"));
    expect(await buildReportForChild("k1", "2027-02", at("2027-02-01"))).toMatchObject({ studyDaysThisMonth: 1 });
    expect(await buildReportForChild("k1", "2027-01", at("2027-02-01"))).toMatchObject({ studyDaysThisMonth: 4 });
  });

  it("あたらしい レッスンの 日は いままで どおり「1回」・まえの 形の データも 読める", async () => {
    cleared(2, "2027-01-21");
    const week = WeeklyDigestSchema.parse((await getParentOverview("p1", at("2027-01-21")))[0]!.week);
    expect(week.days.map((d) => d.review)).toEqual([false, false, false, false, true, true, false]);
    expect(WeeklyDigestSchema.parse({ days: [{ date: "2027-01-21", weekdayJa: "木", lessons: 1, tests: 0 }] }).days[0]!.review).toBe(false);
  });
});

describe("ひきついだ 単語の 日づけ", () => {
  const memory = (reviewCount: number, lapses: number, day: string) => db.table("itemMemory").push({ userId: "k1", itemId: words[0]!.id, reviewCount, lapses, lastReviewedAt: at(day) });
  const answer = (correct: boolean, day: string) => db.table("itemResponse").push({ userId: "k1", itemId: words[0]!.id, correct, questionType: "listen_choose", attemptId: "a", createdAt: at(day) });
  const carried = () => db.table("coinLedger").push({ userId: "k1", amount: 0, reason: "TRIAL_CARRY_OVER", idempotencyKey: "trial-carry-db:t", createdAt: at("2026-12-19") });
  const day = async () => [...(await loadLearnedWords("k1")).values()];

  it("ひきついだ あとに また 正解しても、ならった 日の まま", async () => {
    cleared(1, "2026-12-10"); carried();
    memory(1, 0, "2026-12-10");
    expect(await day()).toEqual(["2026-12-10"]);
    Object.assign(db.table("itemMemory")[0]!, { reviewCount: 2, lastReviewedAt: at("2026-12-20") });
    answer(true, "2026-12-20");
    expect(await day()).toEqual(["2026-12-10"]);
  });

  it("おためしで まちがえた だけの 単語は、この子が はじめて 正解した 日", async () => {
    cleared(1, "2026-12-10"); carried();
    memory(2, 1, "2026-12-20");
    answer(true, "2026-12-20");
    expect(await day()).toEqual(["2026-12-20"]);
  });

  it("ひきついで いない 子は いままで どおり（レッスンの 日に もどさない）", async () => {
    cleared(1, "2026-12-10");
    memory(2, 0, "2026-12-20");
    answer(true, "2026-12-20");
    expect(await day()).toEqual(["2026-12-20"]);
  });
});

describe("月の はじめの ひとこと", () => {
  const s = (studyDaysThisMonth: number) => ({ lessonsThisMonth: studyDaysThisMonth, studyDaysThisMonth, streakDays: 14, lessonsDone: 19, totalLessons: 1200 });
  it("1・2日めに ぜんぶ して いれば「よいスタート」。とびとびなら いままで どおり", () => {
    expect(commentFor(s(1), null, { days: 1, justStarted: true })).toBe("よいスタートです！");
    expect(commentFor(s(2), null, { days: 2, justStarted: true })).toBe("よいスタートです！");
    expect(commentFor(s(2), null, { days: 12, justStarted: false })).toBe("少しずつ前に進んでいます。");
    expect(commentFor(s(3), null, { days: 3, justStarted: true })).toBe("よいペースで続けられています。");
  });
});
