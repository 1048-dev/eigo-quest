/**
 * 改善ループ 62: アリーナの「1にち 5かい まで 🪙15」は、コインが もらえた 回だけ かぞえる。
 * まえは 6わりに とどかなかった（0コインの）回も かぞえ、5回 まちがえた 子は そのあと できても 🪙3 だった。
 * DB は にせもの。
 */
import { beforeEach, describe, expect, it, vi } from "vitest";
import { FakeDb } from "./helpers/fakePrisma";

const db = new FakeDb();
vi.mock("@/lib/db", () => ({ prisma: db.client(), isDbUp: async () => true, markDbDown: () => {} }));

const { startTest, submitTest } = await import("@/lib/services/progressService");
const { localDate } = await import("@/lib/domain/dates");
const { COIN_RULES } = await import("@/lib/domain/config");

const today = localDate(new Date());
const old = new Date(Date.now() - 20 * 86_400_000);
let k = 0;

/** L1〜30 クリア・まとめと ボスに ごうかくずみ・きょうは もう べんきょうした（れんぞくボーナスなし）・きょうの アリーナ scores */
function setup(scores: number[]) {
  db.reset();
  db.table("parent").push({ id: "p1", email: "a@b.jp", settings: {} });
  db.table("user").push({ id: "c1", parentId: "p1", nickname: "タロウ", streakDays: 3, longestStreak: 3, lastStudyDate: today, coins: 0, totalCoinsEarned: 0 });
  for (let n = 1; n <= 30; n++) db.table("lessonProgress").push({ userId: "c1", lessonNo: n, status: "COMPLETED", completedAt: old, completedOn: localDate(old), quizScore: 1 });
  for (const id of ["mini-1-5", "mini-6-10", "mini-11-15", "mini-16-20", "mini-21-25", "boss-1-30"]) {
    db.table("testAttempt").push({ id: `t${k++}`, userId: "c1", assessmentId: id, source: "NORMAL", passed: true, score: 1, coinsAwarded: 0, takenOn: localDate(old), createdAt: old });
  }
  for (const score of scores) {
    db.table("testAttempt").push({
      id: `t${k++}`, userId: "c1", assessmentId: "arena-1-30", source: "ARENA", passed: score >= 0.6, score,
      coinsAwarded: score >= 0.6 ? COIN_RULES.arenaPlay : 0, takenOn: today, createdAt: new Date(Date.now() - 3_600_000),
    });
  }
}

/** 11/12 せいかい（パーフェクトの おまけは なし） */
async function play() {
  const t = await startTest("c1", "arena-1-30", {});
  if (!t.ok) throw new Error(t.reasonJa);
  const answers = t.questions.map((q, i) => ({ questionId: q.id, value: i === 0 ? "__wrong__" : q.type === "speak" ? "1" : q.answer }));
  const r = await submitTest("c1", { assessmentId: "arena-1-30", seed: t.seed, answers });
  if (!r.ok) throw new Error("submit");
  return r;
}

beforeEach(() => setup([]));

describe("アリーナの 1にちの 回数", () => {
  it("6わりに とどかなかった 回は かぞえない（5回 まちがえた あとでも 🪙15）", async () => {
    setup([0.25, 0.3, 0.4, 0.5, 0.2]);
    const r = await play();
    expect(r.score).toBeGreaterThanOrEqual(0.6);
    expect(r.score).toBeLessThan(1);
    expect(r.reward.total).toBe(COIN_RULES.arenaPlay);
  });

  it("コインが もらえた 回が 5回 あれば、いままで どおり 🪙3", async () => {
    setup([0.7, 0.8, 0.9, 0.75, 0.6, 0.1]);
    expect((await play()).reward.total).toBe(COIN_RULES.arenaPlayAfterCap);
  });

  it("4回 もらえた ＋ 0コインの 回が あっても、5回めは 🪙15", async () => {
    setup([0.7, 0.1, 0.8, 0.2, 0.9, 0.75]);
    expect((await play()).reward.total).toBe(COIN_RULES.arenaPlay);
  });
});
