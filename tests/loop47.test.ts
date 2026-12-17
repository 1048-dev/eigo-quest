/**
 * 改善ループ 47
 *  - ひきついだ 単語で「いえたよ」を おしても「おぼえた たんご」が へらない
 *  - ランキング: おなじ 数は おなじ 順位・行の キーは かさならない
 *  - とぎれた おためしの れんぞくは「いま」の れんぞくに ならない
 *  - ひきつぎの 記憶は まとめて 1回で 書く
 */
import { beforeEach, describe, expect, it, vi } from "vitest";
import { FakeDb } from "./helpers/fakePrisma";

const db = new FakeDb();
vi.mock("@/lib/db", () => ({ prisma: db.client(), isDbUp: async () => true, markDbDown: () => {} }));

const { ALL_ITEMS, getAssessment, getItem, getLesson } = await import("@/lib/curriculum");
const { getRanking, loadLearnedWords } = await import("@/lib/services/progressService");
const { publicRankingRows } = await import("@/lib/services/rankingPrivacy");
const { carryOverTrial } = await import("@/lib/services/trialCarryService");
const { planDeviceTrialMerge } = await import("@/lib/domain/trialMerge");

const WORDS = ALL_ITEMS.filter((i) => i.kind === "WORD").slice(0, 3);
const at = (d: string) => new Date(`${d}T03:00:00Z`);
beforeEach(() => db.reset());

describe("おぼえた たんご: ひきついだ 単語", () => {
  const memory = (itemId: string, reviewCount: number, lapses: number, day: string) => db.table("itemMemory").push({ userId: "u1", itemId, reviewCount, lapses, lastReviewedAt: at(day) });
  const answer = (itemId: string, correct: boolean, questionType: string, day: string) => db.table("itemResponse").push({ userId: "u1", itemId, correct, questionType, createdAt: at(day) });

  it("「いえたよ」を おしても きえない（日づけも うごかない）", async () => {
    memory(WORDS[0]!.id, 1, 0, "2026-12-01");
    expect((await loadLearnedWords("u1")).size).toBe(1);
    // 12/5 に「いえたよ」→ 記憶は 2回に なる
    db.table("itemMemory")[0]!.reviewCount = 2;
    db.table("itemMemory")[0]!.lastReviewedAt = at("2026-12-05");
    answer(WORDS[0]!.id, true, "speak_self", "2026-12-05");
    expect([...(await loadLearnedWords("u1")).values()]).toEqual(["2026-12-05"]);
    // 12/9 に もう 1回
    db.table("itemMemory")[0]!.reviewCount = 3;
    db.table("itemMemory")[0]!.lastReviewedAt = at("2026-12-09");
    answer(WORDS[0]!.id, true, "speak_self", "2026-12-09");
    expect([...(await loadLearnedWords("u1")).values()]).toEqual(["2026-12-05"]);
  });

  it("この子の「いえたよ」だけの 単語は かぞえない（おなじ ときに まちがえた こたえが あっても）", async () => {
    memory(WORDS[0]!.id, 2, 0, "2026-12-05");
    answer(WORDS[0]!.id, true, "speak_self", "2026-12-04");
    answer(WORDS[0]!.id, true, "speak_self", "2026-12-05");
    // 1回の おくりものに「いえたよ」と まちがい → 記憶は まちがい 1つ。つぎの 日に「いえたよ」
    memory(WORDS[1]!.id, 2, 1, "2026-12-05");
    answer(WORDS[1]!.id, true, "speak_self", "2026-12-04");
    answer(WORDS[1]!.id, false, "listen_choose", "2026-12-04");
    answer(WORDS[1]!.id, true, "speak_self", "2026-12-05");
    expect((await loadLearnedWords("u1")).size).toBe(0);
  });

  it("おためしで まちがえた だけの 単語は「いえたよ」を おしても かぞえない", async () => {
    memory(WORDS[0]!.id, 3, 1, "2026-12-05");
    answer(WORDS[0]!.id, true, "speak_self", "2026-12-04");
    answer(WORDS[0]!.id, true, "speak_self", "2026-12-05");
    expect((await loadLearnedWords("u1")).size).toBe(0);
  });
});

describe("ランキング: おなじ 数", () => {
  const today = new Date().toLocaleDateString("sv-SE", { timeZone: "Asia/Tokyo" });
  it("おなじ 日数の きょうだいは おなじ 順位、つぎは 3位。キーは かさならない", async () => {
    for (const [id, streakDays] of [["a", 5], ["b", 5], ["c", 2]] as const) {
      db.table("user").push({ id, nickname: id, parentId: "p1", isTrial: false, streakDays, lastStudyDate: today, avatarCharacter: "riko" });
    }
    const rows = await getRanking("c", "friends", "streak");
    expect(rows.map((r) => [r.rank, r.value])).toEqual([[1, 5], [1, 5], [3, 2]]);
    const out = publicRankingRows(rows, "c", "friends");
    expect(new Set(out.map((r) => r.userId)).size).toBe(3);
  });
});

describe("おためしの ひきつぎ", () => {
  const CATALOG = { isLesson: (n: number) => !!getLesson(n), assessmentKind: (id: string) => getAssessment(id)?.kind, isItem: (id: string) => !!getItem(id) };
  const child = { completedLessons: new Set<number>([1]), passedTests: new Set<string>(), memoryItemIds: new Set<string>(), streakDays: 1, longestStreak: 1, lastStudyDate: "2026-12-18" };
  const trial = { userId: "t1", lessons: { 1: "2026-12-01" }, tests: {}, coins: 0, streakDays: 12, longestStreak: 12, lastStudyDate: "2026-12-01", memories: [], monsters: [] };
  const plan = (lastStudyDate: string) => planDeviceTrialMerge(child, null, { ...trial, lastStudyDate }, CATALOG, at("2026-12-18"), "2026-12-18").streak;

  it("とぎれた れんぞくは いちばん長い 記録に だけ のこる", () => {
    expect(plan("2026-12-01")).toEqual({ streakDays: 1, longestStreak: 12, lastStudyDate: "2026-12-18" });
  });
  it("きのうまで つづいて いた れんぞくは そのまま", () => {
    expect(plan("2026-12-17")).toMatchObject({ streakDays: 12, longestStreak: 12 });
  });

  it("記憶は 1回で まとめて 書く（数が 多くても 1つずつ 書かない）", async () => {
    const many = ALL_ITEMS.slice(0, 300);
    db.table("user").push({ id: "k1", parentId: "p1", nickname: "ハナ", isTrial: false, coins: 0, totalCoinsEarned: 0, streakDays: 0, longestStreak: 0, lastStudyDate: null });
    db.table("user").push({ id: "t1", parentId: null, nickname: "おためし", isTrial: true, coins: 5, totalCoinsEarned: 5, streakDays: 1, longestStreak: 1, lastStudyDate: "2026-12-17" });
    for (const i of many) db.table("itemMemory").push({ userId: "t1", itemId: i.id, stability: 2, difficulty: 5, reviewCount: 1, lapses: 0, accuracyEwma: 1, lastReviewedAt: at("2026-12-17") });
    const r = await carryOverTrial("p1", "k1", null, "t1", at("2026-12-18"));
    expect(r).toMatchObject({ ok: true, carried: { memories: 300 } });
    expect(db.calls.filter((c) => c.model === "itemMemory").map((c) => c.op)).toEqual(["createMany"]);
    const copied = db.table("itemMemory").filter((m) => m.userId === "k1");
    expect(copied).toHaveLength(300);
    expect(copied[0]).toMatchObject({ itemId: expect.any(String), stability: 2, reviewCount: 1, lastReviewedAt: at("2026-12-17") });
  });
});
