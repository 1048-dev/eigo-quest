/**
 * 改善ループ 148:
 *  1. つぎの 日に ひらいた テストの おくりなおし（retry）を 2回 きろくしない（RETRY_WINDOW_MS 26時間 ≥ TEST_RESUME_MS）
 *  2. おくれなかった 12/31 23:50 の レッスンを 1/1 朝に おくりなおしても 12/31（retryStudyDay・sinceFinishMs・LESSON_UNSENT_MS 24時間）
 *  3. 0時を またいだ おさらいの すぐ あとの テストも おなじ 日（sittingDay）
 *  4. 0時を またいで おわった レッスンの 復習クエストは おわった 日の あした（reviewWaitDay）
 *  5. AI の やく: 子の 漢字の 学年を AI に つたえる・小3〜6 は よみに してから しらべる
 *  6. だれが あそぶ？ で のこした かなモードを けす
 *  7. 書く 問題の ことば・テストの ポイント・ちからだめしの コメントも よみに してから
 *  8. ちからだめしの エラーの 文に 漢字なし
 *  9. 電波なしの レッスンも かなモード（offlineLesson の kana）
 * 10. サーバーの テストを ブラウザで さいてん できない ときの しらせ・letterTip の「なし」を おぼえない
 */
import { describe, expect, it, vi } from "vitest";
import { readFileSync } from "node:fs";
import { FakeDb } from "./helpers/fakePrisma";

const db = new FakeDb();
vi.mock("@/lib/db", () => ({ prisma: db.client(), isDbUp: async () => true, markDbDown: () => {} }));

const { sittingDay, retryStudyDay, lessonStudyDay } = await import("@/lib/services/progressService");
const { buildStageMap } = await import("@/lib/domain/progression");
const { gateTestAfterLesson, reviewQuestFor, getLesson } = await import("@/lib/curriculum");
const { buildSystemPrompt, replyJaRule } = await import("@/lib/conversation/aiConversation");
const { writtenFeedbackForChild } = await import("@/lib/kana/gradeKanji");
const { yearlyCommentFor } = await import("@/components/yearly/YearlyView");
const { offlineLesson } = await import("@/lib/offline/lesson");
const { buildLessonFlow } = await import("@/lib/curriculum/questions");
const { ConversationRequestSchema, LibraryTalkRequestSchema } = await import("@/lib/api/contracts");
const { TEST_RESUME_MS } = await import("@/lib/offline/testResume");
const { LESSON_UNSENT_MS } = await import("@/lib/offline/lessonResume");

const src = (p: string) => readFileSync(p, "utf8").replace(/\r\n/g, "\n");
const H = 3600_000;

describe("1. テストの おくりなおしは つぎの 日でも おなじ 回", () => {
  it("サーバーの はば（26時間）は 画面が こたえを のこす ながさ より ながい", () => {
    const ps = src("src/lib/services/progressService.ts");
    expect(ps).toContain("const RETRY_WINDOW_MS = 26 * 3600_000;");
    expect(26 * H).toBeGreaterThan(TEST_RESUME_MS);
    expect(26 * H).toBeGreaterThan(LESSON_UNSENT_MS);
  });
});

describe("2. おくれなかった レッスンは おわった 日で", () => {
  const now = new Date("2026-12-31T23:00:00Z"); // 1/1 8:00 JST
  it("12/31 23:00〜23:50 の レッスンを 1/1 8:00 に おくりなおす → 12/31", () => {
    expect(lessonStudyDay(now, 9 * H)).toBe("2027-01-01"); // まえ
    expect(retryStudyDay(now, 9 * H, 8 * H + 10 * 60_000)).toBe("2026-12-31");
  });
  it("23:40〜0:10 の レッスン（はじめた 日）を 8:00 に → 12/31・sinceFinishMs が ない／ながすぎる → いまの 日", () => {
    expect(retryStudyDay(now, 8 * H + 20 * 60_000, 7 * H + 50 * 60_000)).toBe("2026-12-31");
    expect(retryStudyDay(now, 9 * H)).toBe("2027-01-01");
    expect(retryStudyDay(now, 40 * H, 30 * H)).toBe("2027-01-01");
  });
  it("画面は さいしょに おくろうと した 時刻を のこし、retry の とき だけ おくる", () => {
    const lp = src("src/components/lesson/LessonPlayer.tsx");
    expect(lp).toContain("if (!opts.retry || !finishedAt.current) finishedAt.current = Date.now();");
    expect(lp).toContain("sinceFinishMs: opts.retry && finishedAt.current ?");
    expect(lp).toContain("finishedAt: finishedAt.current });");
    expect(LESSON_UNSENT_MS).toBe(24 * H);
    expect(src("src/app/api/lessons/[lessonNo]/complete/route.ts")).toContain("sinceFinishMs: z.number()");
  });
});

describe("3. 0時を またいだ おさらいの あとの テスト", () => {
  it("0:10 に おさらいの こたえ・れんぞくの さいごが 12/31 → 0:15 の テストは 12/31", async () => {
    db.reset();
    const now = new Date("2026-12-31T15:15:00Z"); // 1/1 0:15 JST
    db.table("user").push({ id: "u1", lastStudyDate: "2026-12-31" });
    db.table("itemResponse").push({ userId: "u1", attemptId: null, itemId: "x", questionType: "q", createdAt: new Date("2026-12-31T15:10:00Z") });
    expect(await sittingDay("u1", now)).toBe("2026-12-31");
  });
  it("れんぞくの さいごが もう きょう・こたえが きのうの 夜・こたえが ない → きょう", async () => {
    db.reset();
    const now = new Date("2026-12-31T15:15:00Z");
    db.table("user").push({ id: "u1", lastStudyDate: "2027-01-01" });
    db.table("itemResponse").push({ userId: "u1", attemptId: null, itemId: "x", questionType: "q", createdAt: new Date("2026-12-31T15:10:00Z") });
    expect(await sittingDay("u1", now)).toBe("2027-01-01");
    db.reset();
    db.table("user").push({ id: "u1", lastStudyDate: "2026-12-31" });
    db.table("itemResponse").push({ userId: "u1", attemptId: null, itemId: "x", questionType: "q", createdAt: new Date("2026-12-31T14:50:00Z") }); // 23:50
    expect(await sittingDay("u1", now)).toBe("2027-01-01");
    db.reset();
    db.table("user").push({ id: "u1", lastStudyDate: "2026-12-31" });
    expect(await sittingDay("u1", now)).toBe("2027-01-01");
    db.reset();
  });
});

describe("4. 0時を またいだ レッスンの 復習クエスト", () => {
  it("12/31 で かぞえた レッスンが 1/1 に おわった → 1/1 は まだ「あした」", () => {
    let n = 1;
    while (reviewQuestFor(n)?.kind !== "DAILY_CHECK") n++;
    const completed = new Map<number, string>();
    for (let i = 1; i <= n; i++) completed.set(i, "2026-12-31");
    const base = { totalLessons: n + 1, lessonsPerWorld: 30, completedLessons: completed, passedTests: new Map<string, string>(), gateTestAfter: () => undefined, reviewQuestFor, today: "2027-01-01" };
    const status = (m: ReturnType<typeof buildStageMap>) => m.nodes.find((x) => x.type === "CHECK" && x.lessonNo === n)?.status;
    expect(status(buildStageMap(base))).toBe("AVAILABLE");
    expect(status(buildStageMap({ ...base, reviewWaitDay: new Map([[n, "2027-01-01"]]) }))).toBe("WAIT_TOMORROW");
    expect(status(buildStageMap({ ...base, today: "2027-01-02", reviewWaitDay: new Map([[n, "2027-01-01"]]) }))).toBe("AVAILABLE");
    expect(gateTestAfterLesson).toBeTypeOf("function");
    expect(src("src/lib/services/progressService.ts")).toContain("reviewWaitDay: finishedLate,");
  });
});

describe("5. AI の やく", () => {
  const conv = getLesson(5)!.conversation!;
  it("kanjiMax 0 = かな だけ・3 = 3年まで・なし = いままでどおり", () => {
    expect(replyJaRule(0)).toContain("ONLY in hiragana and katakana");
    expect(replyJaRule(3)).toContain("grades 1-3");
    const plain = buildSystemPrompt("haru", conv, 6, { lessonNo: 5 });
    expect(plain).toContain("(lots of hiragana).");
    expect(plain).not.toContain("ONLY in hiragana");
    expect(buildSystemPrompt("haru", conv, 6, { lessonNo: 5, kanjiMax: 0 })).toContain("ONLY in hiragana and katakana");
    expect(buildSystemPrompt("haru", conv, 6, { lessonNo: 5, kanjiMax: 0, mode: "free", stage: 1 })).toContain("ONLY in hiragana and katakana");
  });
  it("リクエストは kanjiMax を うける（へんな 値は すてる）", () => {
    expect(ConversationRequestSchema.parse({ kanjiMax: 2 }).kanjiMax).toBe(2);
    expect(ConversationRequestSchema.parse({ kanjiMax: 99 }).kanjiMax).toBeUndefined();
    expect(LibraryTalkRequestSchema.parse({ kanjiMax: 0 }).kanjiMax).toBe(0);
  });
  it("画面は kanjiMax を おくり、AI の やくは gradeJa の あとで しらべる", () => {
    const cs = src("src/components/lesson/ConversationStep.tsx");
    expect(cs).toContain("...(kanjiMax !== undefined ? { kanjiMax } : {})");
    expect(cs).toContain("aiJaForChild(t ? gradeJa(t) : t, aiKana, kanaMode.schoolGrade)");
    expect(src("src/app/api/conversation/route.ts")).toContain("kanjiMax: input.kanjiMax");
    expect(src("src/app/api/library/talk/route.ts")).toContain("kanjiMax: input.kanjiMax");
  });
});

describe("6. だれが あそぶ？", () => {
  it("のこした かなモードの 値を けす", () => {
    const km = src("src/lib/kana/KanaMode.tsx");
    expect(km).toMatch(/if \(path === WHO_PATH\) \{\n\s+try \{ window\.localStorage\.removeItem\(STORE_KEY\); \}/);
  });
});

describe("7. 書く 問題の ことば・ポイント・コメント", () => {
  const may = new Date("2026-05-10T03:00:00Z"); // 小3 の 1学期 = 2年までの 漢字
  const toGrade = (t: string) => t.replace("宇宙", "うちゅう");
  it("よみに すれば 出せる ことばは きまった 文に しない", () => {
    expect(writtenFeedbackForChild({ verdict: "PASS", feedbackJa: "宇宙の ことば、よく かけたね！" }, false, 3, may)).toBe("よく かけたね！");
    expect(writtenFeedbackForChild({ verdict: "PASS", feedbackJa: "宇宙の ことば、よく かけたね！" }, false, 3, may, toGrade)).toBe("うちゅうの ことば、よく かけたね！");
    expect(yearlyCommentFor("宇宙の はなし、じょうず！", false, 3, toGrade)).toBe("うちゅうの はなし、じょうず！");
  });
  it("テストの ポイントも よみに してから", () => {
    const ls = src("src/components/lesson/LessonSteps.tsx");
    expect(ls).toContain("testPoints.map((t) => gradeJa(t)).filter(");
    expect(src("src/components/yearly/YearlyView.tsx")).toContain("yearlyCommentFor(s?.commentJa, kana, schoolGrade, gradeJa)");
    expect(src("src/components/test/TestRunner.tsx")).toContain("writtenFeedbackForChild(f, kanaMode.kana, kanaMode.schoolGrade, undefined, gradeJa)");
  });
});

describe("8. ちからだめしの エラー", () => {
  it("みつからない ときの 文に 漢字なし", () => {
    const r = src("src/app/api/yearly/submit/route.ts");
    expect(r).not.toContain("力だめしは みつからないよ");
    expect(r).toContain("その ちからだめしは みつからないよ。");
  });
});

describe("9. 電波なしの レッスンの かなモード", () => {
  it("offlineLesson(n, { kana }) は サーバーと おなじ buildLessonFlow(lesson, n, { kana })", () => {
    for (const n of [5, 450, 820]) {
      const lesson = getLesson(n)!;
      expect(JSON.stringify(offlineLesson(n, { kana: true }).steps)).toBe(JSON.stringify(buildLessonFlow(lesson, n, { kana: true })));
      expect(JSON.stringify(offlineLesson(n).steps)).toBe(JSON.stringify(buildLessonFlow(lesson)));
    }
    expect(src("src/app/lesson/[lessonNo]/page.tsx")).toContain("m.loadOfflineLesson(Number(lessonNo), { kana: kanaRef.current })");
  });
});

describe("10. ブラウザで さいてん できない テスト・letterTip", () => {
  it("lookback-missing なら「さいてんだけ」を 出さず しらせる", () => {
    const tr = src("src/components/test/TestRunner.tsx");
    expect(tr).toContain("e.message === \"lookback-missing\") setLocalBlocked(true)");
    expect(tr).toContain("!localBlocked && (");
    expect(tr).toContain("setSubmitFailed(false); setLocalBlocked(false);");
  });
  it("letterTip は 読んで いない レッスンが あれば「なし」を おぼえない", () => {
    expect(src("src/lib/curriculum/questions.ts")).toContain("if (missing) return tip ?? item.ja;"); // loop149: 見つかった ときも おぼえない
  });
});
