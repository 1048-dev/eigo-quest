/**
 * 改善ループ 131（C: の あきが 1.3 GB で ビルド なし。コードと テストだけ）:
 *  1. 力だめしの「かく」で とばした 絵が あっても のこりの ことばを 採点（null で ぜんぶ 0 点だった）
 *  2. 1日の 回数を つかいきった 日の マップは「また あした」・あたらしい レッスンに 入らない
 *  4. ループ 128 より まえに えらんだ 先生の 声の 速さを ログインした 子も つかう
 *  5. ステータスの「すすんだ ところ」は 0% でなく 小数・「がっこうの テスト」も「まだ」
 *  6. /who の 家族の こたえが おそく ついても えらんだ 子の 漢字を 上書きしない
 *  7. おさらいで「シールを ゲット！」と いわない
 *  8. すぎた 月の 連続に その 月の まえの テストだけの 日も 入る
 *  9. PDF の 作成日は つくった 日（その 月の おわりの 日で ない）
 * 10. 力だめしの「2かいまで」は もどっても へらない
 */
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { readFileSync } from "node:fs";
import { FakeDb } from "./helpers/fakePrisma";

const db = new FakeDb();
vi.mock("@/lib/db", () => ({ prisma: db.client(), isDbUp: async () => true, markDbDown: () => {} }));

const { YearlySubmitRequestSchema } = await import("@/lib/api/contracts");
const { withWord } = await import("@/components/yearly/WritingTaskView");
const { stageTapNote } = await import("@/components/map/WorldMap");
const { loadSpeechRate, saveSpeechRate, SPEECH_RATE_KEY } = await import("@/lib/speech/voice");
const { LAST_LEARNER_KEY } = await import("@/lib/offline/lastLearner");
const { coveragePercent } = await import("@/lib/domain/mastery");
const { buildReportForChild } = await import("@/lib/services/monthlyDeliveryService");
const { reportAsOf } = await import("@/lib/report/monthlyReport");

const src = (p: string) => readFileSync(p, "utf8");

describe("1. 力だめしの かく: とばした 絵", () => {
  it("サーバーは null を 空に して のこりを うけとる", () => {
    const r = YearlySubmitRequestSchema.parse(JSON.parse(JSON.stringify({ stage: 1, answers: { choices: {}, speaking: {}, writingWords: [undefined, "sun", "bus"] } })));
    expect(r.answers.writingWords).toEqual(["", "sun", "bus"]);
  });
  it("画面は あなの ない 配列を つくる", () => {
    const next = withWord([], 1, "sun", 3);
    expect(next).toEqual(["", "sun", ""]);
    expect(JSON.stringify(next)).not.toContain("null");
    expect(withWord(next, 2, "bus", 3)).toEqual(["", "sun", "bus"]);
  });
});

describe("2. 1日の 回数を つかいきった マップ", () => {
  it("あそべる あたらしい レッスンを おすと「また あした」", () => {
    expect(stageTapNote({ type: "LESSON", status: "AVAILABLE" }, false, true)).toContain("あした");
    expect(stageTapNote({ type: "LESSON", status: "AVAILABLE" }, true, false)).toBeNull();
    expect(stageTapNote({ type: "LESSON", status: "CLEARED" }, false, true)).toBeNull(); // おさらいは できる
    expect(stageTapNote({ type: "MINI", status: "AVAILABLE" }, false, true)).toBeNull(); // テストは 回数に 入らない
  });
  it("ビリモは ねむそう・「また あした」", () => {
    const s = src("src/components/map/WorldMap.tsx");
    expect(s).toMatch(/dayDone && curNode\?\.type === "LESSON" && curNode\.status === "AVAILABLE"/);
    expect(s).toMatch(/stageTapNote\(n, nextLesson, dayDone\)/);
  });
});

describe("4. 声の 速さ: まえの 端末の 値", () => {
  const g = globalThis as unknown as { window?: unknown; document?: unknown };
  afterEach(() => { delete g.window; delete g.document; });
  it("子の キーが ない ときは 端末の 値・ある ときは 子の 値", () => {
    const store = new Map<string, string>([[LAST_LEARNER_KEY, "cAoi0001"], [SPEECH_RATE_KEY, "0.85"]]);
    g.window = { localStorage: { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, x: string) => void store.set(k, x), removeItem: (k: string) => void store.delete(k) } };
    g.document = { cookie: "eq_account=1" };
    expect(loadSpeechRate()).toBe(0.85);
    saveSpeechRate(1);
    expect(loadSpeechRate()).toBe(1);
  });
});

describe("5. ステータスの パーセント", () => {
  it("1% より すくない ときは 小数 1けた", () => {
    expect(coveragePercent(0)).toBe("0%");
    expect(coveragePercent(0.08)).toBe("0.1%");
    expect(coveragePercent(0.49)).toBe("0.4%");
    expect(coveragePercent(1.4)).toBe("1%");
    expect(coveragePercent(67.2)).toBe("67%");
    expect(coveragePercent(Number.NaN)).toBe("0%");
  });
  it("がっこうの テストも まだ なら「まだ」", () => {
    expect(src("src/app/dashboard/page.tsx")).toMatch(/untried\.has\("SCHOOL_TEST"\) \? "まだ"/);
  });
});

describe("6・7・10. 画面の きまり（ソース）", () => {
  it("かなモードは あとから だした 問い合わせの こたえだけ", () => {
    expect(src("src/lib/kana/KanaMode.tsx")).toMatch(/if \(seq !== seqRef\.current \|\| \(family && pathRef\.current !== WHO_PATH\)\) return;/);
  });
  it("おさらいは「もって いる シール」・きろくしない おわりは 出さない", () => {
    const s = src("src/components/lesson/LessonPlayer.tsx");
    expect(s).toMatch(/result\.again \? "もって いる シール" : "シールを ゲット！"/);
    expect(s).toMatch(/sticker && !unsaved && \(/); // loop133: unsaved = offline && hasAccountMark()
  });
  it("ガチャは きろくされたら おためしの ことばを けす", () => {
    expect(src("src/app/gacha/page.tsx")).toMatch(/setOffline\(!!r\.data\.offline\);/);
  });
  it("聞く 回数は YearlyView が もつ", () => {
    const s = src("src/components/yearly/YearlyView.tsx");
    expect(s).toMatch(/plays=\{plays\[item\.id\] \?\? 0\}/);
    expect(s).toMatch(/setPlays\(\{\}\)/);
  });
});

describe("8・9. すぎた 月の レポート", () => {
  const at = (d: string) => new Date(`${d}T03:00:00Z`);
  beforeEach(() => {
    db.reset();
    db.table("parent").push({ id: "p1", settings: {} });
    db.table("user").push({ id: "k1", parentId: "p1", nickname: "ハナ", isTrial: false, schoolGrade: 3, coins: 0, totalCoinsEarned: 0, streakDays: 3, longestStreak: 31, lastStudyDate: "2026-12-20", avatarCharacter: "haru", createdAt: at("2026-10-01") });
    for (let d = 1; d <= 30; d++) {
      const day = `2026-11-${String(d).padStart(2, "0")}`;
      db.table("lessonProgress").push({ userId: "k1", lessonNo: d, status: "COMPLETED", completedAt: at(day), completedOn: day, quizScore: 1 });
    }
  });
  it("10/31 は テストだけ → 11月の 連続は 31日", async () => {
    db.table("testAttempt").push({ id: "t1", userId: "k1", assessmentId: "mini-1-5", passed: true, takenOn: "2026-10-31", source: "MAP", score: 1, createdAt: at("2026-10-31") });
    const now = at("2026-12-22");
    const r = await buildReportForChild("k1", "2026-11", reportAsOf("2026-11", now), now);
    expect(r).toMatchObject({ streakDays: 31, lessonsThisMonth: 30, studyDaysThisMonth: 30 });
    expect(r?.generatedOn).toBe("2026-12-22");
  });
  it("作成日を わたさない ときは いままでどおり now", async () => {
    const r = await buildReportForChild("k1", "2026-11", reportAsOf("2026-11", at("2026-12-22")));
    expect(r?.generatedOn).toBe("2026-11-30");
    expect(r?.streakDays).toBe(30);
  });
  it("よぶ ところは みんな 作成日を わたす", () => {
    const s = src("src/lib/services/monthlyDeliveryService.ts");
    expect(s).toMatch(/buildReportForChild\(child\.id, month, reportAsOf\(month, now\), now\)/);
    expect(s).toMatch(/buildReportForChild\(view\.childId, view\.month, reportAsOf\(view\.month, view\.createdAt\), view\.createdAt\)/);
    expect(src("src/app/api/parent/report/route.ts")).toMatch(/buildReportForChild\(child\.id, month, reportAsOf\(month, now\), now\)/);
  });
});
