/**
 * 改善ループ 89: ごうかくずみの まとめ・ボスを もういちど → つぎの レッスンが まだ クリアして いなくても、
 * もう ひらいて いるので「🔓 Lesson N がひらいた！」「アリーナも ひらいた！」と いわない（「Lesson N へ すすむ」は のこす）。
 * DB は にせもの。
 */
import { describe, expect, it, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { FakeDb } from "./helpers/fakePrisma";

const db = new FakeDb();
vi.mock("@/lib/db", () => ({ prisma: db.client(), isDbUp: async () => true, markDbDown: () => {} }));
vi.mock("@/lib/auth", () => ({ currentUserId: async () => "c1", resolveLearner: async () => ({ userId: "c1", kind: "child" }), DEMO_USER_ID: "demo-user" }));
vi.mock("next/navigation", () => ({ usePathname: () => "/test", useRouter: () => ({ push: () => {}, replace: () => {} }) }));

const { startTest, submitTest } = await import("@/lib/services/progressService");
const { localDate } = await import("@/lib/domain/dates");
const { getAssessment } = await import("@/lib/curriculum");
const { buildTestQuestions, toPublic } = await import("@/lib/curriculum/questions");
const { offlineTestSubmit } = await import("@/lib/offline/tests");
const { TestSubmitResponseSchema } = await import("@/lib/api/contracts");
const { TestRunner } = await import("@/components/test/TestRunner");

const today = localDate(new Date());
const old = new Date(Date.now() - 20 * 86_400_000);
function setup(lessons: number, tests: string[]) {
  db.reset();
  db.table("parent").push({ id: "p1", email: "a@b.jp", settings: {} });
  db.table("user").push({ id: "c1", parentId: "p1", nickname: "ミオ", streakDays: 3, longestStreak: 3, lastStudyDate: today, coins: 0, totalCoinsEarned: 0 });
  for (let n = 1; n <= lessons; n++) db.table("lessonProgress").push({ userId: "c1", lessonNo: n, status: "COMPLETED", completedAt: old, completedOn: localDate(old), quizScore: 1 });
  for (const id of tests) db.table("testAttempt").push({ id, userId: "c1", assessmentId: id, source: "NORMAL", passed: true, score: 1, takenOn: localDate(old), createdAt: old });
}
const pass = async (id: string) => {
  const t = await startTest("c1", id, {});
  if (!t.ok) throw new Error(t.reasonJa);
  const r = await submitTest("c1", { assessmentId: id, seed: t.seed, answers: t.questions.map((q) => ({ questionId: q.id, value: q.type === "speak" ? "1" : q.answer })) });
  if (!r.ok) throw new Error("submit");
  return r;
};

describe("ごうかくずみの テストを もういちど（つぎの レッスンは まだ）", () => {
  it("サーバー: はじめての ごうかくは alreadyPassed なし・2回めは あり（unlocksLesson は どちらも 6）", async () => {
    setup(5, []);
    expect(await pass("mini-1-5")).toMatchObject({ passed: true, unlocksLesson: 6, alreadyPassed: false });
    setup(5, ["mini-1-5"]);
    expect(await pass("mini-1-5")).toMatchObject({ passed: true, unlocksLesson: 6, alreadyPassed: true });
  });

  const html = (id: string, alreadyPassed: boolean | undefined) => {
    const a = getAssessment(id)!;
    const qs = buildTestQuestions(a, { seed: 1 });
    const result = TestSubmitResponseSchema.parse({ ...offlineTestSubmit(a.id, { seed: 1, answers: qs.map((q) => ({ questionId: q.id, value: q.answer })) }), offline: false, unlocksLesson: a.rangeEnd + 1, alreadyPassed });
    const session = { assessment: a, seed: 1, questions: qs.map(toPublic) } as never;
    return renderToStaticMarkup(<TestRunner assessmentId={id} initial={{ session, result }} />);
  };
  it("画面: 2回めは「ひらいた！」なし・「Lesson 6 へ すすむ」は ある。はじめて（・古い 返事）は いままで どおり", () => {
    for (const first of [false, undefined]) {
      expect(html("mini-1-5", first)).toContain("Lesson 6 がひらいた！");
      expect(html("boss-1-30", first)).toContain("ふくしゅうアリーナも ひらいた");
    }
    const again = html("mini-1-5", true);
    expect(again).not.toContain("ひらいた");
    expect(again).toContain("Lesson 6 へ すすむ");
    expect(html("boss-1-30", true)).not.toContain("ひらいた");
  });
});
