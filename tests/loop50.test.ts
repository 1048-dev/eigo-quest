/**
 * 改善ループ 50
 *  - まちがえた 問題の れんしゅう: まとめ・ボスと おなじ きびしさで 見る（「.」わすれを ⭕ に しない）
 *  - 「えいごで どれ？」の 問題も、こたえた あとは 正解の 文を きける
 *  - アリーナの「いえたよ！」（マイクなし）は「おぼえた たんご」に かぞえない
 *  - テストだけの 週に「レッスンがありませんでした」と いわない
 */
import { beforeEach, describe, expect, it, vi } from "vitest";
import { FakeDb } from "./helpers/fakePrisma";

const db = new FakeDb();
vi.mock("@/lib/db", () => ({ prisma: db.client(), isDbUp: async () => true, markDbDown: () => {} }));

const { ASSESSMENTS } = await import("@/lib/curriculum");
const { buildTestQuestions, toPublic } = await import("@/lib/curriculum/questions");
const { audioKeyOf, speechAfterAnswer } = await import("@/lib/curriculum/publicQuestion");
const { checkPractice, practiceItems } = await import("@/components/test/WrongPractice");
const { offlineTestSubmit } = await import("@/lib/offline/tests");
const { gradeLocally } = await import("@/lib/grading/localGrader");
const { loadLearnedWords, submitTest } = await import("@/lib/services/progressService");
const { SELF_SPOKEN, spokenOk, spokenResult, spokenValue } = await import("@/lib/speech/pronunciation");
const { weeklyCommentJa } = await import("@/lib/report/weeklyDigest");

beforeEach(() => db.reset());

const GATES = ASSESSMENTS.filter((a) => a.kind === "MINI" || a.kind === "BOSS");

describe("まちがえた 問題の れんしゅう", () => {
  it("5・6年の まとめ・ボスの 書く 問題: れんしゅうの ⭕❌ は テストの 合否と おなじ", () => {
    let seen = 0;
    for (const a of GATES.filter((x) => x.rangeEnd > 800)) {
      const qs = buildTestQuestions(a, { seed: 50 }).filter((q) => q.type === "spell");
      for (const q of qs) {
        const item = { q: toPublic(q), answer: q.answer, explainJa: "" };
        for (const typed of [q.answer, q.answer.replace(/[.?!]$/, ""), q.answer.toLowerCase(), `${q.answer}x`]) {
          const test = gradeLocally(q.answer, typed, "school").verdict === "PASS";
          expect(checkPractice(item, typed, "school").ok, `${a.id} ${typed}`).toBe(test);
        }
        seen++;
      }
    }
    expect(seen).toBeGreaterThan(50);
  });

  it("「.」わすれは なにが おしいかを いう。復習クエストなどは いままでどおり やさしい", () => {
    const item = { q: { id: "q0", type: "spell", skill: "WRITING", promptJa: "", audioKey: "a" } as never, answer: "I am happy.", explainJa: "" };
    expect(checkPractice(item, "I am happy", "school")).toMatchObject({ ok: false, note: expect.stringContaining("文の終わり") });
    expect(checkPractice(item, "I am happy", "lenient").ok).toBe(true);
  });
});

describe("こたえた あとに きく", () => {
  it("まとめ・ボスで まちがえた「えいごで どれ？」は、解説の よこで 正解の 文を きける", () => {
    let seen = 0;
    for (const a of GATES.filter((x) => x.rangeEnd > 400)) {
      const qs = buildTestQuestions(a, { seed: 7 });
      const r = offlineTestSubmit(a.id, { seed: 7, answers: [] });
      for (const q of qs) {
        if (q.type !== "expression_choose") continue;
        const f = r.feedback.find((x) => x.questionId === q.id)!;
        const en = speechAfterAnswer(toPublic(q), f.correctAnswer);
        expect(en, `${a.id} ${q.id}`).toBe(q.choices!.find((c) => c.id === q.answer)!.label);
        expect(en).not.toMatch(/[ぁ-んァ-ヶ一-龠]/);
        seen++;
      }
      // れんしゅうでも 選択肢の 問題の 正解が わかる
      expect(practiceItems(qs.map(toPublic), r.feedback).length).toBeGreaterThan(0);
    }
    expect(seen).toBeGreaterThan(100);
  });

  it("声が ある 問題・日本語を えらぶ 問題は いままでどおり", () => {
    expect(speechAfterAnswer({ type: "listen_choose", audioText: "cat" }, "🐱")).toBe("cat");
    expect(speechAfterAnswer({ type: "expression_choose", audioText: "I'm Haru." }, "ぼくは ハルです")).toBe("I'm Haru.");
    expect(speechAfterAnswer({ type: "spell" }, "cat")).toBe("cat");
    expect(speechAfterAnswer({ type: "phonics_sound" }, "a")).toBeUndefined();
  });
});

describe("アリーナの「いえたよ！」", () => {
  const arena = ASSESSMENTS.find((a) => a.kind === "ARENA")!;
  const play = async (value: string) => {
    db.table("user").push({ id: "u1", nickname: "ハナ", coins: 0, totalCoinsEarned: 0, streakDays: 0, longestStreak: 0, lastStudyDate: null });
    const asked = buildTestQuestions(arena, { seed: 3, arenaMode: "SPEAKING", memories: new Map(), now: new Date() });
    const r = await submitTest("u1", {
      assessmentId: arena.id, seed: 3, arenaMode: "SPEAKING", askedKeys: asked.map((q) => audioKeyOf(q.itemId)),
      answers: asked.map((q) => ({ questionId: q.id, value, responseMs: 900 })),
    });
    return r.ok ? r : null;
  };

  it("合格に なり すすめるが、「おぼえた たんご」に かぞえない", async () => {
    const r = await play(SELF_SPOKEN);
    expect(r?.score).toBe(1);
    expect(new Set(db.table("itemResponse").map((x) => x.questionType))).toEqual(new Set(["speak_self"]));
    expect((await loadLearnedWords("u1")).size).toBe(0);
  });

  it("マイクで いえた 単語は いままでどおり かぞえる", async () => {
    expect((await play("0.9"))?.score).toBe(1);
    expect((await loadLearnedWords("u1")).size).toBeGreaterThan(0);
  });

  it("おくる こたえ: マイクの 点は 数字、じこしんこくは self", () => {
    const ok = spokenResult("cat", { matched: true, transcript: "cat", score: 1 });
    const ng = spokenResult("cat", { matched: false, transcript: "dog", score: 0.2 });
    expect([spokenOk(spokenValue(ok)), spokenOk(spokenValue(ng)), spokenOk(spokenValue({ score: 0.6, self: true }))]).toEqual([true, false, true]);
    expect(spokenOk("")).toBe(false);
    expect(spokenOk("0.7")).toBe(true); // まえの 画面から とどく「いえたよ！」
  });
});

describe("この1週間の ひとこと", () => {
  it("テストだけの 週は、とりくんだ 日数を つたえる", () => {
    expect(weeklyCommentJa({ lessonsThisWeek: 0, lessonsLastWeek: 3, studyDaysThisWeek: 4 }, 30)).toContain("4日取り組みました");
    expect(weeklyCommentJa({ lessonsThisWeek: 0, lessonsLastWeek: 3, studyDaysThisWeek: 0 }, 30)).toContain("レッスンがありませんでした");
  });
});
