/**
 * 改善ループ 54
 *  - おさらい（クリアずみの レッスン）: 「+0」だけに しない・ごうかくずみの まとめテストへ また さそわない
 *  - ごうかくずみの まとめテストを もういちど: もう クリアした レッスンを「ひらいた！」と いわない
 *  - おうちの方: おたからクエストの 合格を 日ごとに 数える・テストだけの 月の ことば
 *  - はじめの 1か月（アリーナが ひらく 前）に「アリーナで」と いわない
 * DB は にせもの。
 */
import { beforeEach, describe, expect, it, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { FakeDb } from "./helpers/fakePrisma";

const db = new FakeDb();
vi.mock("@/lib/db", () => ({ prisma: db.client(), isDbUp: async () => true, markDbDown: () => {} }));
vi.mock("@/lib/auth", () => ({ currentUserId: async () => "c1", resolveLearner: async () => ({ userId: "c1", kind: "child" }), DEMO_USER_ID: "demo-user" }));

const { completeLesson, startTest, submitTest } = await import("@/lib/services/progressService");
const completeRoute = await import("@/app/api/lessons/[lessonNo]/complete/route");
const gachaRoute = await import("@/app/api/gacha/route");
const { LessonCompleteResponseSchema } = await import("@/lib/api/contracts");
const { LessonPlayer } = await import("@/components/lesson/LessonPlayer");
const { offlineLesson } = await import("@/lib/offline/lesson");
const { buildWeeklyDigest, countPassedTests } = await import("@/lib/report/weeklyDigest");
const { commentFor } = await import("@/lib/report/monthlyReport");
const { companionLine } = await import("@/lib/game/companion");
const { localDate } = await import("@/lib/domain/dates");

const today = localDate(new Date());
const old = new Date(Date.now() - 20 * 86_400_000);
/** lessons: まえに クリアした レッスン・tests: ごうかくずみの テスト。きょうは もう べんきょうした（れんぞくボーナスなし） */
function setup(lessons: number[], tests: string[]) {
  db.reset();
  db.table("parent").push({ id: "p1", email: "a@b.jp", settings: {} });
  db.table("user").push({ id: "c1", parentId: "p1", nickname: "タロウ", streakDays: 3, longestStreak: 3, lastStudyDate: today, coins: 0, totalCoinsEarned: 0 });
  for (const n of lessons) db.table("lessonProgress").push({ userId: "c1", lessonNo: n, status: "COMPLETED", completedAt: old, completedOn: localDate(old), quizScore: 1 });
  for (const id of tests) db.table("testAttempt").push({ id, userId: "c1", assessmentId: id, source: "NORMAL", passed: true, score: 1, takenOn: localDate(old), createdAt: old });
}
beforeEach(() => setup([], []));
const done = { quizScore: 1, logs: [] };

describe("レッスンの おさらい", () => {
  it("まとめテストに ごうかくずみ → もう さそわない。まだなら さそう。はじめての クリアは いままで どおり", async () => {
    setup([1, 2, 3, 4, 5, 6], ["mini-1-5"]);
    expect(await completeLesson("c1", 5, done)).toMatchObject({ ok: true, again: true, nextTest: "check-5", reward: { total: 0 } });
    setup([1, 2, 3, 4, 5], []);
    expect(await completeLesson("c1", 5, done)).toMatchObject({ ok: true, again: true, nextTest: "mini-1-5" });
    setup([1, 2, 3, 4], []);
    const first = await completeLesson("c1", 5, done);
    expect(first).toMatchObject({ ok: true, again: false, nextTest: "mini-1-5" });
    expect(first.ok && first.reward.total).toBeGreaterThan(0);
  });

  const screen = async (n: number) => {
    const res = await completeRoute.POST(new Request("http://x/", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(done) }) as never, { params: Promise.resolve({ lessonNo: String(n) }) });
    const result = LessonCompleteResponseSchema.parse(await res.json());
    return renderToStaticMarkup(<LessonPlayer data={offlineLesson(n) as never} offline={false} initial={{ result }} />);
  };
  it("画面: おさらいは「おさらい できたね」・マップへ（loop133: つぎの レッスンも おさらい なので さそわない）。はじめては コイン", async () => {
    setup([1, 2, 3, 4, 5, 6], ["mini-1-5"]);
    const again = await screen(5);
    expect(again).toContain("おさらい できたね");
    expect(again).not.toContain("+0");
    expect(again).not.toContain("まとめテストへ");
    expect(again).not.toContain("あしたは「ふくしゅうクエスト」");
    expect(again).not.toContain("つぎのレッスンへ");
    expect(again).toContain("マップへもどる");
    setup([1, 2, 3, 4], []);
    const first = await screen(5);
    expect(first).not.toContain("おさらい できたね");
    expect(first).toMatch(/🪙 \+[1-9]/);
    expect(first).toContain("まとめテストへ");
  });
});

describe("ごうかくずみの まとめテストを もういちど", () => {
  const pass = async () => {
    const t = await startTest("c1", "mini-1-5", {});
    if (!t.ok) throw new Error(t.reasonJa);
    const r = await submitTest("c1", { assessmentId: "mini-1-5", seed: t.seed, answers: t.questions.map((q) => ({ questionId: q.id, value: q.type === "speak" ? "1" : q.answer })) });
    if (!r.ok) throw new Error("submit");
    return r;
  };
  it("Lesson 6 を もう クリアした 子には「ひらいた！」なし。まだの 子には 出る", async () => {
    setup([1, 2, 3, 4, 5, 6], ["mini-1-5"]);
    expect(await pass()).toMatchObject({ passed: true, unlocksLesson: null });
    setup([1, 2, 3, 4, 5], []);
    expect(await pass()).toMatchObject({ passed: true, unlocksLesson: 6 });
    setup([1, 2, 3, 4, 5], ["mini-1-5"]);
    expect(await pass()).toMatchObject({ passed: true, unlocksLesson: 6 });
  });
});

describe("おうちの方の 数と ことば", () => {
  const t = (assessmentId: string, takenOn: string, passed = true) => ({ assessmentId, takenOn, passed });
  it("おたからは 日ごとに 1つ。おなじ まとめテストは なんど 合格しても 1つ", () => {
    const a = [t("treasure", "2026-12-14"), t("treasure", "2026-12-15"), t("treasure", "2026-12-16", false), t("mini-1-5", "2026-12-15"), t("mini-1-5", "2026-12-16")];
    expect(countPassedTests(a)).toBe(3);
    expect(buildWeeklyDigest({ completedLessons: new Map(), attempts: [...a, t("treasure", "2026-12-01")], today: "2026-12-18" }).testsPassedThisWeek).toBe(3);
  });

  it("テストだけの 月 → 取り組んだ 日数。なにも ない 月は いままで どおり", () => {
    const s = { lessonsThisMonth: 0, studyDaysThisMonth: 4, streakDays: 0, lessonsDone: 30, totalLessons: 1200 };
    expect(commentFor(s, null)).toContain("テストや復習に4日");
    expect(commentFor(s, null)).not.toContain("ありませんでした");
    expect(commentFor({ ...s, studyDaysThisMonth: 0 }, null)).toContain("レッスンがありませんでした");
  });
});

describe("アリーナが ひらく 前", () => {
  it("ビリモ: L30 の ボスの 前は「アリーナで」と いわない。あとは いう。かなに 漢字は ない", () => {
    const base = { playerName: "タロウ", streakDays: 0, coins: 0, weakestSkill: "VOCABULARY" as const };
    for (const kana of [true, false]) {
      expect(companionLine({ ...base, kana, lessonsCleared: 12 }).text).not.toContain("アリーナ");
      expect(companionLine({ ...base, kana, lessonsCleared: 31 }).text).toContain("アリーナ");
    }
    expect(companionLine({ ...base, kana: true, lessonsCleared: 12 }).text).not.toMatch(/[一-龠]/);
  });

  it("ガチャ: コインが たりない → アリーナに いかせない", async () => {
    const res = await gachaRoute.POST(new Request("http://x/api/gacha", { method: "POST", headers: { "content-type": "application/json" }, body: "{}" }) as never, undefined as never);
    const text = JSON.stringify(await res.json());
    expect(text).toContain("コインが たりないよ");
    expect(text).not.toContain("アリーナ");
  });
});
