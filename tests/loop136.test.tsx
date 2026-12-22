/**
 * 改善ループ 136（C: の あきが 1.3 GB で ビルド なし。コードと テストだけ）:
 *  1. プランが おわって だれも えらべない（reason "PLAN"）: しるしが "t…" でも 402・マップは planLocked・"no-learner" に スナップショットを かかない
 *  2. ちからだめしの 402 も code を わたす（PLAN_REQUIRED カード）
 *  3. としょかん・まとめの 402 は わけを いう
 *  4. すぎた 月の レポートは はじめからの べんきょうした 日で 最長連続（まえは 120日）
 *  5. 見た目が 空の 文字（U+3164 など）だけの 名前を ことわる
 *  6. がっこうの テストの ポイントは まだ ならって いない 漢字が あれば 出さない
 *  7. ちからだめしの コメントは その 子の 学年で（ステージ では なく）
 *  8. 学年の ない 子は 名前を なおしても 1年に しない
 *  9. /who（家族）: 学年の わからない 子が いても わかる 子の いちばん 下の 学年
 * 10. おためしの ひきつぎ: その 子の れんぞく ＋ おためしの 日を あわせて 数える
 */
import { describe, expect, it, vi } from "vitest";
import { readFileSync } from "node:fs";
import { FakeDb } from "./helpers/fakePrisma";

const db = new FakeDb();
vi.mock("@/lib/db", () => ({ prisma: db.client(), isDbUp: async () => true, markDbDown: () => {} }));

const contracts = await import("@/lib/api/contracts");
const { getDashboard } = await import("@/lib/services/progressService");
const { learnerMismatch, planRequired } = await import("@/lib/auth/learnerRef");
const { aiJaForChild } = await import("@/lib/kana/gradeKanji");
const { yearlyCommentFor, YEARLY_COMMENT_KANA_JA } = await import("@/components/yearly/YearlyView");
const { RECAP_PLAN_ENDED_JA } = await import("@/components/recap/RecapPlayer");
const { gradeChangeToSend } = await import("@/components/parent/ChildCard");
const { planTrialMerge, childRunDays } = await import("@/lib/domain/trialMerge");
const { longestStreakAsOf } = await import("@/lib/domain/coins");
const { STUDY_HISTORY_START } = await import("@/lib/services/monthlyDeliveryService");

const src = (p: string) => readFileSync(p, "utf8").replace(/\r\n/g, "\n");
const KANJI = /[\u4e00-\u9fff]/;
const PLAN = { userId: "no-learner", kind: "none" as const, reason: "PLAN" as const };

describe("1. プランが おわった とき", () => {
  it("しるしが t… でも ない ときも 402 PLAN_REQUIRED", async () => {
    for (const ref of ["tabc", undefined, "cxyz"]) {
      const r = learnerMismatch(ref, PLAN);
      expect(r?.status).toBe(402);
      expect((await r!.json()).code).toBe("PLAN_REQUIRED");
    }
    expect(planRequired({ userId: "no-learner", kind: "none" })).toBeNull();
    expect(learnerMismatch("tabc", { userId: "u1", kind: "trial" })).toBeNull();
  });
  it("マップは planLocked", () => {
    expect(src("src/app/api/map/route.ts")).toContain('learner.reason === "PLAN" ? Promise.resolve(false)');
  });
  it('"no-learner" の ステータスは スナップショットを かかない', async () => {
    await getDashboard("no-learner");
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    expect(await (db.client() as any).masterySnapshot.findMany({ where: { userId: "no-learner" } })).toHaveLength(0);
  });
});

describe("2・3. 402 の ことば", () => {
  it("ちからだめしは 402 の code を わたす", () => {
    expect(src("src/lib/yearly/client.ts")).toContain("r.status === 409 || r.status === 404 || r.status === 402");
  });
  it("としょかん・まとめ", () => {
    expect(src("src/lib/library/client.ts")).toContain("if (r.status === 402) return");
    expect(src("src/components/recap/RecapPlayer.tsx")).toContain("if (r.status === 402) { setReward(");
    expect(RECAP_PLAN_ENDED_JA).toContain("むりょうの きかんが おわったよ");
    expect(RECAP_PLAN_ENDED_JA).not.toMatch(KANJI);
  });
});

describe("4. すぎた 月の 最長連続", () => {
  it("はじめから 見る", () => {
    const s = src("src/lib/services/monthlyDeliveryService.ts");
    expect(s).toContain("const from = pastMonth ? STUDY_HISTORY_START");
    expect(s).not.toContain("-120)");
    expect(STUDY_HISTORY_START <= "2026-01-01").toBe(true);
  });
  it("5〜6月の 40日 連続は 11月の レポートでも 40", () => {
    const days: string[] = [];
    for (let i = 0; i < 40; i++) days.push(new Date(Date.parse("2026-05-10T00:00:00Z") + i * 86_400_000).toISOString().slice(0, 10));
    days.push("2026-11-03", "2026-11-04", "2026-12-10");
    expect(longestStreakAsOf({ longestStreak: 40, lastStudyDate: "2026-12-10" }, days, "2026-11-30")).toBe(40);
  });
});

describe("5. 見た目が 空の 名前", () => {
  it("ことわる", () => {
    for (const bad of ["\u3164", "\u3164\u3164", "\u2800", "\u00AD", "\uFFA0", "\u115F\u1160"]) {
      expect(contracts.ChildCreateRequestSchema.safeParse({ nickname: bad, schoolGrade: 2 }).success).toBe(false);
    }
    expect(contracts.cleanNickname("ハル\u3164")).toBe("ハル");
  });
});

describe("6. テストの ポイントの 漢字", () => {
  it("3〜5年の 5月は「複数形」（複 = 5年）を 出さない・6年は 出す", () => {
    expect(aiJaForChild("複数形の つづり", false, 3, new Date("2026-05-10T03:00:00Z"))).toBeUndefined();
    expect(aiJaForChild("複数形の つづり", false, 5, new Date("2026-05-10T03:00:00Z"))).toBeUndefined();
    expect(aiJaForChild("複数形の つづり", false, 6, new Date("2026-05-10T03:00:00Z"))).toBe("複数形の つづり");
    expect(aiJaForChild("複数形の つづり", true, 2)).toBeUndefined();
    const s = src("src/components/lesson/LessonSteps.tsx");
    expect(s).toContain("const points = testPoints.map((t) => gradeJa(t)).filter("); // loop148: よみに してから
    expect(s).toContain("points.length > 0 && <ul");
  });
});

describe("7. ちからだめしの コメント", () => {
  it("かなの 子に 漢字の コメントは 出さない", () => {
    expect(yearlyCommentFor("よく 書けたね", true, 2)).toBe(YEARLY_COMMENT_KANA_JA);
    expect(yearlyCommentFor("よく かけたね", true, 2)).toBe("よく かけたね");
    expect(yearlyCommentFor("よく 書けたね", false, 5)).toBe("よく 書けたね");
    expect(yearlyCommentFor(undefined, true, 2)).toBe("");
    expect(YEARLY_COMMENT_KANA_JA).not.toMatch(KANJI);
  });
});

describe("8. 学年の ない 子", () => {
  it("えらびなおした ときだけ 学年を おくる", () => {
    expect(gradeChangeToSend(null, 1, false)).toBeUndefined();
    expect(gradeChangeToSend(undefined, 1, false)).toBeUndefined();
    expect(gradeChangeToSend(null, 3, true)).toBe(3);
    // loop152: かえて いない 学年は おくらない（えらびなおした ときは おくる）
    expect(gradeChangeToSend(4, 4, false)).toBeUndefined();
    expect(gradeChangeToSend(4, 4, true)).toBe(4);
    expect(gradeChangeToSend(4, 5, false)).toBe(5);
    expect(src("src/components/parent/ChildCard.tsx")).not.toContain("schoolGrade: grade, birthYear");
  });
});

describe("9. /who の 学年", () => {
  it("わかる 子の いちばん 下", () => {
    const s = src("src/app/api/kana-mode/route.ts");
    expect(s).toContain("if (!kana && known.length) schoolGrade = Math.min(...known);");
  });
});

describe("10. おためしの れんぞく", () => {
  const catalog = { isLesson: (n: number) => n >= 1 && n <= 1200, assessmentKind: () => undefined, isItem: () => false };
  const child = { completedLessons: new Set<number>(), passedTests: new Set<string>(), memoryItemIds: new Set<string>(), streakDays: 5, longestStreak: 5, lastStudyDate: "2026-12-21" };
  const now = new Date("2026-12-22T03:00:00Z");
  it("5日（〜12/21）＋ おためし 12/22 → 6", () => {
    const trial = { trialId: "t", lessons: { 1: "2026-12-22" }, tests: {}, items: {}, coins: 0, studyDates: ["2026-12-22"] };
    expect(planTrialMerge(child, trial, catalog, now, "2026-12-22").streak).toEqual({ streakDays: 6, longestStreak: 6, lastStudyDate: "2026-12-22" });
  });
  it("12/15〜17 の 子 ＋ おためし 12/18〜20 → 6", () => {
    const trial = { trialId: "t", lessons: {}, tests: {}, items: {}, coins: 0, studyDates: ["2026-12-18", "2026-12-19", "2026-12-20"] };
    const s = planTrialMerge({ ...child, streakDays: 3, longestStreak: 3, lastStudyDate: "2026-12-17" }, trial, catalog, new Date("2026-12-20T03:00:00Z"), "2026-12-20").streak;
    expect(s.streakDays).toBe(6);
  });
  it("あいだが あいて いたら おためしの 数だけ", () => {
    const trial = { trialId: "t", lessons: {}, tests: {}, items: {}, coins: 0, studyDates: ["2026-12-22"] };
    expect(planTrialMerge({ ...child, lastStudyDate: "2026-12-19" }, trial, catalog, now, "2026-12-22").streak.streakDays).toBe(1);
  });
  it("childRunDays", () => {
    expect(childRunDays({ streakDays: 3, lastStudyDate: "2027-01-01" })).toEqual(["2027-01-01", "2026-12-31", "2026-12-30"]);
    expect(childRunDays({ streakDays: 3, lastStudyDate: null })).toEqual([]);
  });
});
