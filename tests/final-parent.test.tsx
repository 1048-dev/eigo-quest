/**
 * FINAL 7: 保護者ページ（この1週間・ならった 単元・これから の 単元・学習レポート PDF・解約の ながれ）。
 */
import { beforeEach, describe, expect, it, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { FakeDb } from "./helpers/fakePrisma";

const db = new FakeDb();
let parentId: string | null = "p1";
class AuthError extends Error {
  constructor(public messageJa: string, public status: number, public code: string) { super(code); }
}
vi.mock("@/lib/db", () => ({ prisma: db.client(), isDbUp: async () => true, markDbDown: () => {} }));
vi.mock("@/lib/auth", () => ({
  AuthError,
  currentUserId: async () => "u1",
  requireParentArea: async () => {
    if (!parentId) throw new AuthError("暗証番号を入力してください。", 403, "PIN_REQUIRED");
    return { parent: { id: parentId } };
  },
}));
vi.mock("@/lib/report/pdf", () => ({ renderReportPdf: async () => ({ bytes: new Uint8Array([37, 80, 68, 70]), engine: "basic" }) }));

const { buildWeeklyDigest, shortTopicJa, shiftDay, upcomingTopics } = await import("@/lib/report/weeklyDigest");
const { getParentOverview, reportLinks } = await import("@/lib/services/parentService");
const { WeeklyPanel, ReportLinks } = await import("@/components/parent/WeeklyPanel");
const { CancelFlow, CANCEL_REASONS_JA } = await import("@/components/parent/CancelFlow");
const { FREE_PLAN_TEXT_JA } = await import("@/components/parent/BillingPanel");
const { ChildOverviewSchema } = await import("@/lib/api/contracts");
const { getLesson } = await import("@/lib/curriculum");
const reportRoute = await import("@/app/api/parent/report/route");
const { resetAllLimiters } = await import("@/lib/auth/rateLimit");

const map = (entries: [number, string][]) => new Map(entries);

describe("この1週間（buildWeeklyDigest）", () => {
  it("7日の しるし・今週と 先週・合格した テスト", () => {
    const w = buildWeeklyDigest({
      today: "2026-12-06",
      completedLessons: map([[1, "2026-11-25"], [2, "2026-11-29"], [3, "2026-11-30"], [4, "2026-12-01"], [5, "2026-12-06"], [6, "2026-12-06"]]),
      attempts: [
        { assessmentId: "mini-5", passed: true, takenOn: "2026-12-06" },
        { assessmentId: "mini-5", passed: true, takenOn: "2026-12-06" },
        { assessmentId: "daily-4", passed: false, takenOn: "2026-12-02" },
        { assessmentId: "old", passed: true, takenOn: "2026-11-20" },
      ],
    });
    expect(w.days.map((d) => d.date)).toEqual(["2026-11-30", "2026-12-01", "2026-12-02", "2026-12-03", "2026-12-04", "2026-12-05", "2026-12-06"]);
    expect(w.days[6]).toMatchObject({ weekdayJa: "日", lessons: 2, tests: 2 });
    expect(w.days[2]).toMatchObject({ lessons: 0, tests: 1 });
    expect(w.lessonsThisWeek).toBe(4); // L3〜L6
    expect(w.lessonsLastWeek).toBe(2); // L1（11/25）・L2（11/29）
    expect(w.studyDaysThisWeek).toBe(4); // 11/30・12/1・12/2（テスト）・12/6
    expect(w.testsPassedThisWeek).toBe(1);
    expect(w.learned.map((l) => l.lessonNo)).toEqual([6, 5, 4, 3]);
    expect(w.learnedMore).toBe(0);
    expect(w.upcoming[0]?.lessonNo).toBe(7);
    expect(w.commentJa).toContain("先週より");
  });

  it("ならった ことは 学校の 単元・英語の 形・テストの 点・ことば・表現（core が さき）", () => {
    const w = buildWeeklyDigest({ today: "2026-12-06", completedLessons: map([[3, "2026-12-05"]]), attempts: [] });
    const l = w.learned[0]!;
    const src = getLesson(3)!;
    expect(l.topicJa).toBe(shortTopicJa(src.school.topic));
    expect(l.grammar).toBe(src.school.grammar);
    expect(l.testPoints.length).toBeGreaterThan(0);
    expect(l.testPoints.length).toBeLessThanOrEqual(2);
    expect(l.words.length).toBeLessThanOrEqual(4);
    expect(l.expressions.length).toBeLessThanOrEqual(2);
    const firstCore = src.school.expressions.find((e) => e.core);
    if (firstCore) expect(l.expressions[0]?.en).toBe(firstCore.en);
  });

  it("たくさん した 週は 7つ まで ＋「ほか N回」", () => {
    const entries: [number, string][] = Array.from({ length: 12 }, (_, i) => [i + 1, "2026-12-04"]);
    const w = buildWeeklyDigest({ today: "2026-12-06", completedLessons: map(entries), attempts: [] });
    expect(w.learned).toHaveLength(7);
    expect(w.learned[0]!.lessonNo).toBe(12);
    expect(w.learnedMore).toBe(5);
    expect(w.commentJa).toContain("少しずつ"); // ほめ方は 回数では なく 学習した 日数で きまる（1日だけ）
  });

  it("学習なし・まだ はじめて いない・ぜんぶ おわった の ひとこと", () => {
    expect(buildWeeklyDigest({ today: "2026-12-06", completedLessons: map([]), attempts: [] }).commentJa).toContain("Lesson 1");
    expect(buildWeeklyDigest({ today: "2026-12-06", completedLessons: map([[1, "2026-11-01"]]), attempts: [] }).commentJa).toContain("再開");
  });

  it("月・年を またぐ 日付", () => {
    expect(shiftDay("2026-01-02", -3)).toBe("2025-12-30");
    expect(shiftDay("2028-02-28", 1)).toBe("2028-02-29");
  });

  it("学校の 単元は 英文の 見出しと 2文め いこうを のぞく", () => {
    expect(shortTopicJa("The wind is blowing.：いま おきている こと（～ing の いいかたの はじまり）")).toBe("いま おきている こと（～ing の いいかたの はじまり）");
    expect(shortTopicJa("まとめ：わたしの 1しゅうかん はっぴょうかい")).toBe("まとめ：わたしの 1しゅうかん はっぴょうかい");
    expect(shortTopicJa("On the one hand, A.：学校の ルールの 話しあい（まとめ）。声の木に 金の 葉っぱ")).toBe("学校の ルールの 話しあい（まとめ）");
    expect(shortTopicJa("あいさつ・ちょうし")).toBe("あいさつ・ちょうし");
  });

  it("これから の 単元は ちがう 単元を 3つ まで（ぜんぶ おわったら なし）", () => {
    const up = upcomingTopics(map([]));
    expect(up.length).toBeGreaterThan(0);
    expect(up.length).toBeLessThanOrEqual(3);
    expect(new Set(up.map((u) => u.topicJa)).size).toBe(up.length);
    const all = new Map(Array.from({ length: 1200 }, (_, i) => [i + 1, "2026-01-01"] as [number, string]));
    expect(upcomingTopics(all)).toEqual([]);
  });

  it("すべての レッスンで 単元が 空に ならない", () => {
    for (let n = 1; n <= 1200; n++) {
      const l = getLesson(n)!;
      expect(shortTopicJa(l.school.topic).length, `L${n}`).toBeGreaterThan(0);
    }
  });
});

describe("学習レポートと ワークブックの リンク", () => {
  it("今月・先月 と いまの 20レッスンの ワークブック", () => {
    const r = reportLinks(map([[1, "2026-12-01"], [2, "2026-12-01"]]), new Date("2026-12-06T03:00:00Z"));
    expect(r.months).toEqual([{ month: "2026-12", labelJa: "2026年12月" }, { month: "2026-11", labelJa: "2026年11月" }]);
    expect(r.workbook).toEqual({ pack: 1, start: 1, end: 20, url: "/workbooks/month-01.pdf" });
    const jan = reportLinks(new Map(Array.from({ length: 25 }, (_, i) => [i + 1, "2026-12-01"] as [number, string])), new Date("2027-01-10T03:00:00Z"));
    expect(jan.months[1]).toEqual({ month: "2026-12", labelJa: "2026年12月" });
    expect(jan.workbook?.pack).toBe(2);
    // 改善ループ 25: まえの ワークブックも ひらける
    expect(r.prevWorkbook).toBeNull();
    expect(jan.prevWorkbook).toEqual({ pack: 1, start: 1, end: 20, url: "/workbooks/month-01.pdf" });
  });
});

describe("getParentOverview に week と reports", () => {
  beforeEach(() => { db.reset(); });
  it("クリアした レッスンと テストから", async () => {
    db.table("parent").push({ id: "p1", settings: {} });
    db.table("user").push({ id: "u1", nickname: "ハナ", friendCode: "F1", isTrial: false, parentId: "p1", coins: 0, streakDays: 2, longestStreak: 2, lastStudyDate: "2026-12-06" });
    db.table("lessonProgress").push(
      { id: "lp1", userId: "u1", lessonNo: 1, status: "COMPLETED", completedOn: "2026-12-05" },
      { id: "lp2", userId: "u1", lessonNo: 2, status: "COMPLETED", completedOn: "2026-12-06" },
    );
    const [c] = await getParentOverview("p1", new Date("2026-12-06T03:00:00Z"));
    expect(c!.week?.lessonsThisWeek).toBe(2);
    expect(c!.week?.learned.map((l) => l.lessonNo)).toEqual([2, 1]);
    expect(c!.reports?.workbook?.pack).toBe(1);
    // 契約（ブラウザ側の 検証）を とおる
    const parsed = ChildOverviewSchema.parse(JSON.parse(JSON.stringify(c)));
    expect(parsed.week?.learned).toHaveLength(2);
    expect(parsed.reports?.months).toHaveLength(2);
  });

  it("古い サーバーの こたえ（week・reports なし）でも こわれない", () => {
    const parsed = ChildOverviewSchema.parse({ id: "x", nickname: "a" });
    expect(parsed.week).toBeNull();
    expect(parsed.reports).toBeNull();
  });
});

describe("画面", () => {
  it("この1週間: 7日・ならった 単元・テストの 点・これから", () => {
    const week = buildWeeklyDigest({ today: "2026-12-06", completedLessons: map([[1, "2026-12-06"]]), attempts: [] });
    const html = renderToStaticMarkup(<WeeklyPanel week={week} newWords={12} />);
    expect(html).toContain("この1週間");
    expect(html).toContain("+12こ");
    expect(html.match(/<li aria-label=/g)).toHaveLength(7);
    expect(html).toContain("今日");
    expect(html).toContain("学校のテストで見られる点");
    expect(html).toContain("これから学ぶ単元");
    expect(html).toContain(getLesson(1)!.school.grammar.replace(/'/g, "&#x27;"));
  });

  it("レポートと ワークブックの リンク", () => {
    const html = renderToStaticMarkup(<ReportLinks childId="c 1" reports={{ months: [{ month: "2026-12", labelJa: "2026年12月" }], workbook: { pack: 3, start: 41, end: 60, url: "/workbooks/month-03.pdf" }, prevWorkbook: { pack: 2, start: 21, end: 40, url: "/workbooks/month-02.pdf" }, olderWorkbooks: [] }} />);
    expect(html).toContain('No.2<span class="whitespace-nowrap">（Lesson 21〜40・復習用）</span>');
    expect(html).toContain("/api/parent/report?child=c%201&amp;month=2026-12");
    expect(html).toContain("2026年12月の学習レポート");
    expect(html).toContain("/workbooks/month-03.pdf");
    expect(html).toContain("Lesson 41〜60");
  });

  it("解約: さいしょは プランと「やめる前に」だけ（すぐ 消す ボタンは 出さない）", () => {
    const html = renderToStaticMarkup(<CancelFlow guard={(() => true) as never} usePin={false} onDeleted={() => {}} />);
    expect(html).toContain("ご利用プラン");
    // FINAL 8: プランは /api/billing/status を 読んでから（課金が 無効なら FREE_PLAN_TEXT_JA）
    expect(html).toContain("読み込んでいます");
    expect(FREE_PLAN_TEXT_JA).toContain("料金はかかっていません");
    expect(html).toContain("やめる前に");
    expect(html).toContain("退会の手続きにすすむ");
    expect(html).not.toContain("完全に削除する");
    expect(CANCEL_REASONS_JA.length).toBeGreaterThan(3);
  });
});

describe("GET /api/parent/report", () => {
  beforeEach(() => {
    db.reset();
    resetAllLimiters();
    parentId = "p1";
    db.table("parent").push({ id: "p1", settings: {} }, { id: "p2", settings: {} });
    db.table("user").push(
      { id: "u1", nickname: "ハナ", friendCode: "F1", isTrial: false, parentId: "p1", coins: 0, streakDays: 0, longestStreak: 0, lastStudyDate: null },
      { id: "u9", nickname: "ほか", friendCode: "F9", isTrial: false, parentId: "p2", coins: 0, streakDays: 0, longestStreak: 0, lastStudyDate: null },
    );
  });
  const get = (q: string) => reportRoute.GET(new Request(`http://localhost/api/parent/report?${q}`), undefined as never);
  const thisMonth = () => new Date().toISOString().slice(0, 7);

  it("自分の 子の レポートは PDF", async () => {
    const r = await get(`child=u1&month=${thisMonth()}`);
    expect(r.status).toBe(200);
    expect(r.headers.get("content-type")).toBe("application/pdf");
    expect(r.headers.get("cache-control")).toContain("no-store");
  });

  it("ほかの 家の 子・知らない id は 404、おかしな 月・先の 月は 400", async () => {
    expect((await get(`child=u9&month=${thisMonth()}`)).status).toBe(404);
    expect((await get(`month=${thisMonth()}`)).status).toBe(404);
    expect((await get("child=u1&month=2026-13")).status).toBe(400);
    expect((await get("child=u1&month=2999-01")).status).toBe(400);
  });

  it("暗証番号が まだ なら 403（PIN_REQUIRED）", async () => {
    parentId = null;
    const r = await get(`child=u1&month=${thisMonth()}`);
    expect(r.status).toBe(403);
    expect((await r.json()).code).toBe("PIN_REQUIRED");
  });

  it("作りすぎは 429", async () => {
    for (let i = 0; i < 20; i++) expect((await get(`child=u1&month=${thisMonth()}`)).status).toBe(200);
    expect((await get(`child=u1&month=${thisMonth()}`)).status).toBe(429);
  });
});
