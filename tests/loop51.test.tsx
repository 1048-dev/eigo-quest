/**
 * 改善ループ 51
 *  - かいわ・力だめしで キーボードが 日本語の まま: わけを しらせる（だまって いた・0点 に しない）
 *  - かいわの 全角の 英語は 半角に そろえて おくる
 *  - アリーナの はつおん: マイクで いえた 点も きろくする（「発音」の 力）
 */
import { renderToStaticMarkup } from "react-dom/server";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { FakeDb } from "./helpers/fakePrisma";

const db = new FakeDb();
vi.mock("@/lib/db", () => ({ prisma: db.client(), isDbUp: async () => true, markDbDown: () => {} }));

const { ASSESSMENTS, getLesson } = await import("@/lib/curriculum");
const { buildTestQuestions } = await import("@/lib/curriculum/questions");
const { audioKeyOf } = await import("@/lib/curriculum/publicQuestion");
const { typedLine } = await import("@/components/lesson/ConversationStep");
const { WritingTaskView } = await import("@/components/yearly/WritingTaskView");
const { KEYBOARD_HINT_JA } = await import("@/lib/grading/localGrader");
const { buildSuggestions, scriptedReply, usedTargets } = await import("@/lib/conversation/engine");
const { submitTest } = await import("@/lib/services/progressService");
const { pronunciationScore } = await import("@/lib/domain/mastery");
const { SELF_SPOKEN, spokenLogScore } = await import("@/lib/speech/pronunciation");

beforeEach(() => db.reset());

const fullWidth = (s: string) => s.replace(/[!-~]/g, (c) => String.fromCharCode(c.charCodeAt(0) + 0xfee0)).replace(/ /g, "\u3000");

describe("かいわの キーボード", () => {
  it("日本語は いちど しらせて、おなじ ものを もういちど おくったら すすむ", () => {
    const first = typedLine("いぬが すき", null);
    expect(first).toEqual({ warn: "いぬが すき" });
    expect(typedLine("いぬが すき", "いぬが すき")).toEqual({ send: "いぬが すき" });
    expect(typedLine("ねこが すき", "いぬが すき")).toEqual({ warn: "ねこが すき" });
  });

  it("英語・〇〇 の 候補は そのまま おくる", () => {
    expect(typedLine("I like dogs.", null)).toEqual({ send: "I like dogs." });
    expect(typedLine("I'm 〇〇.", null)).toEqual({ send: "I'm 〇〇." });
  });

  it("全角で 書いた 候補も、半角と おなじ 返事に なる（3〜6年の ぜんぶの レッスンの 1ターンめ）", () => {
    let seen = 0;
    for (let n = 401; n <= 1200; n++) {
      const conversation = getLesson(n)?.conversation;
      const line = conversation && buildSuggestions(conversation, [], 3, undefined, n).find((s) => !s.includes("〇〇"));
      if (!conversation || !line) continue;
      const typed = typedLine(fullWidth(line), null);
      const half = typedLine(line, null);
      expect(typed, `L${n}`).toEqual(half);
      if (!("send" in typed)) throw new Error(`L${n}: ${line}`);
      const reply = (childText: string) => scriptedReply({ conversation, history: [], childText, lessonNo: n });
      expect(reply(typed.send).replyEn, `L${n}`).toBe(reply(line).replyEn);
      expect(usedTargets(typed.send, conversation.aiTask.targetExpressions), `L${n}`).toEqual(usedTargets(line, conversation.aiTask.targetExpressions));
      seen++;
    }
    expect(seen).toBeGreaterThan(500);
  });
});

describe("力だめしの「書く」", () => {
  const view = (text: string) => renderToStaticMarkup(
    <WritingTaskView stage={3} text={text} words={[]} onText={() => {}} onWords={() => {}}
      task={{ kind: "sentences", promptEn: "Write.", promptJa: "書こう", minWords: 10, maxWords: 20, sample: "" } as never} />);
  it("日本語が まじって いる ときだけ しらせる", () => {
    expect(view("わたしは いぬが すき")).toContain(KEYBOARD_HINT_JA);
    expect(view("I like dogs. Ｉ ｌｉｋｅ ｃａｔｓ.")).not.toContain(KEYBOARD_HINT_JA);
    expect(view("")).not.toContain(KEYBOARD_HINT_JA);
  });
});

describe("アリーナの はつおんの 点", () => {
  it("いえた ＝ その点・だめ ＝ 0・いえたよ！ ＝ 0.6", () => {
    expect(["0.9", "1", "7", "0.6", "", SELF_SPOKEN].map(spokenLogScore)).toEqual([0.9, 1, 1, 0, 0, 0.6]);
  });

  it("マイクで いえた 点が「発音」の 力に はいる。はつおん いがいの 問題には 点を つけない", async () => {
    const arena = ASSESSMENTS.find((a) => a.kind === "ARENA")!;
    const play = async (arenaMode: "SPEAKING" | "LISTENING") => {
      db.reset();
      db.table("user").push({ id: "u1", nickname: "ハナ", coins: 0, totalCoinsEarned: 0, streakDays: 0, longestStreak: 0, lastStudyDate: null });
      const asked = buildTestQuestions(arena, { seed: 3, arenaMode, memories: new Map(), now: new Date() });
      await submitTest("u1", {
        assessmentId: arena.id, seed: 3, arenaMode, askedKeys: asked.map((q) => audioKeyOf(q.itemId)),
        answers: asked.map((q) => ({ questionId: q.id, value: q.type === "speak" ? "0.9" : q.answer, responseMs: 900 })),
      });
      return db.table("itemResponse") as never as { score?: number }[];
    };
    const spoken = await play("SPEAKING");
    expect(spoken.length).toBeGreaterThan(0);
    expect(pronunciationScore(spoken as never)).toBeCloseTo(0.9);
    expect((await play("LISTENING")).every((r) => r.score == null)).toBe(true);
  });
});
