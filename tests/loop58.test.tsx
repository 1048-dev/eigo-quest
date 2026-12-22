/**
 * 改善ループ 58（いろいろな 子の 45日を 計算で つくって、画面の ことばを 見た。年を こえる 12/19〜2/1）
 *  - 月の レポートの ひとこと: 月の はじめに「この月はレッスンがありませんでした。再開してみましょう」と いわない・学習できた 日の 割合で ほめる
 *  - ビリモ: いちど おちた 復習クエストに「一発クリアで30コイン」と いわない
 *  - 「この1週間」: 登録した ばかりの お子さまに「先週と同じ」と いわない
 */
import { afterEach, describe, expect, it, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

const count = vi.fn<(a: unknown) => Promise<number>>();
vi.mock("@/lib/db", () => ({ prisma: { testAttempt: { count: (a: unknown) => count(a) } } }));

const { WeeklyPanel } = await import("@/components/parent/WeeklyPanel");
const { shiftDay, buildWeeklyDigest } = await import("@/lib/report/weeklyDigest");
const { buildMonthlyReport } = await import("@/lib/report/monthlyReport");
const { companionLine } = await import("@/lib/game/companion");
const { questTried } = await import("@/lib/services/progressService");
const { MapResponseSchema } = await import("@/lib/api/contracts");

afterEach(() => count.mockReset());

const zero = { SCHOOL_TEST: 0, PHONICS: 0, LISTENING: 0, SPEAKING: 0, VOCABULARY: 0, WRITING: 0 };
/** days: レッスンを した 日（1日 1つ） */
function comment(days: string[], month: string, today: string) {
  return buildMonthlyReport({
    child: { id: "c", nickname: "はる", streakDays: 1, longestStreak: 1, lastStudyDate: days.at(-1) ?? null },
    month,
    completedLessons: new Map(days.map((d, i) => [i + 1, d])),
    attempts: [],
    mastery: { scores: zero, overall: 0, coverage: 0, weakestItemIds: [], accuracy: { SCHOOL_TEST: 100, PHONICS: 100, LISTENING: 100, SPEAKING: 100, VOCABULARY: 100, WRITING: 100 } },
    words: new Map(),
    now: new Date(`${today}T09:00:00Z`),
  }).commentJa;
}
const every = (from: string, n: number, step = 1) => Array.from({ length: n }, (_, i) => shiftDay(from, i * step));

describe("月の レポートの ひとこと", () => {
  it("12/19 から まいにち した 子の 1月1日（きょうは まだ）→「ありませんでした」「再開」と いわない", () => {
    const c = comment(every("2026-12-19", 13), "2027-01", "2027-01-01");
    expect(c).not.toContain("ありませんでした");
    expect(c).not.toContain("再開");
    expect(c).toContain("これからです");
  });

  it("1月8日に なっても 0回 なら、いままでの ことば。おわった 月も おなじ", () => {
    const days = every("2026-11-19", 13); // 11/19〜12/1
    expect(comment(days, "2027-01", "2027-01-07")).toContain("これからです");
    expect(comment(days, "2027-01", "2027-01-08")).toContain("ありませんでした");
    expect(comment(every("2026-11-01", 3), "2026-12", "2027-01-02")).toContain("ありませんでした");
  });

  it("まいにち して いる 子は、月の とちゅうでも・月の とちゅうから はじめても「ほぼ毎日」", () => {
    const days = every("2026-12-19", 18); // 〜1/5
    expect(comment(days, "2027-01", "2027-01-05")).toContain("ほぼ毎日");
    expect(comment(days, "2026-12", "2027-01-05")).toContain("ほぼ毎日"); // 12月は 13日（まえは「よいペース」）
    expect(comment(every("2026-12-19", 6), "2026-12", "2026-12-25")).toContain("ほぼ毎日"); // きょうは まだ
  });

  it("週 3日の 子は「よいペース」、たまにの 子は「少しずつ」", () => {
    expect(comment(every("2026-12-19", 4, 2), "2026-12", "2026-12-26")).toContain("よいペース");
    expect(comment(every("2026-12-01", 4, 7), "2026-12", "2026-12-26")).toContain("少しずつ");
    expect(comment(["2026-12-19"], "2026-12", "2026-12-19")).toContain("少しずつ");
  });

  it("20日 いじょうは いままでどおり「ほぼ毎日」・10日 いじょうは「よいペース」", () => {
    expect(comment(every("2026-12-01", 20), "2026-12", "2026-12-31")).toContain("ほぼ毎日");
    expect(comment(every("2026-12-01", 10, 3), "2026-12", "2026-12-31")).toContain("よいペース");
  });
});

describe("ビリモ: 復習クエスト", () => {
  const base = { playerName: "はる", streakDays: 1, coins: 0, lessonsCleared: 2, current: { type: "CHECK" as const, status: "AVAILABLE", lessonNo: 2 } };

  it("いちど おちたら 30コインと いわない（もう 5コイン）。はじめては いままでどおり", () => {
    for (const kana of [true, false]) {
      expect(companionLine({ ...base, kana, questTried: true }).text).not.toContain("30");
      expect(companionLine({ ...base, kana, questTried: true }).text).toContain("Lesson 2");
      expect(companionLine({ ...base, kana }).text).toContain("30コイン");
    }
    expect(companionLine({ ...base, kana: true, questTried: true }).text).not.toMatch(/[一-龠]/);
  });

  it("サーバー: いまの 復習クエストを うけた ことが あるか だけ しらべる。よめなくても マップは 出る", async () => {
    const cur = { type: "CHECK", status: "AVAILABLE", assessmentId: "check-2" };
    count.mockResolvedValueOnce(1);
    expect(await questTried("u1", cur)).toBe(true);
    expect(count).toHaveBeenCalledWith({ where: { userId: "u1", assessmentId: "check-2" } });
    count.mockResolvedValueOnce(0);
    expect(await questTried("u1", cur)).toBe(false);
    count.mockRejectedValueOnce(new Error("P1017"));
    expect(await questTried("u1", cur)).toBe(false);
    count.mockClear();
    expect(await questTried("u1", { type: "LESSON", status: "AVAILABLE" })).toBe(false);
    expect(await questTried("u1", null)).toBe(false);
    expect(count).not.toHaveBeenCalled();
    expect(MapResponseSchema.parse({ nodes: [], questTried: true }).questTried).toBe(true);
  });
});

describe("この1週間", () => {
  const html = (days: string[]) => renderToStaticMarkup(<WeeklyPanel newWords={0} week={buildWeeklyDigest({ completedLessons: new Map(days.map((d, i) => [i + 1, d])), attempts: [], today: "2026-12-19" })} />);

  it("登録した ばかり（0回と 0回）は くらべない。して いれば くらべる", () => {
    expect(html([])).not.toContain("先週");
    // 改善ループ 129: 先週が 0回 なら くらべない（登録した ばかりの 子に「先週より +1回」と のびた ように 見えた）
    expect(html(["2026-12-19"])).not.toContain("先週");
    expect(html(["2026-12-10"])).toContain("（先週は 1回）"); // loop141: マイナスで 出さない
  });
});
