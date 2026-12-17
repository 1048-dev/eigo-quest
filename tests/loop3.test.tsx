/**
 * 改善ループ 3: うまく できない 子・とちゅうで やめた 子。
 * ブラウザの 中の うごき（声の かさなり・タイマー・2回 おす・マイクを ことわる）は scripts/loop3-struggle.ts が たしかめる。
 */
import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { LESSON_RESUME_MS, parseLessonResume, type LessonResume } from "@/lib/offline/lessonResume";
import { scorePronunciation, spokenResult } from "@/lib/speech/pronunciation";
import { matchSpeech } from "@/lib/speech/speechMatch";
import { wrongReadMs } from "@/components/lesson/LessonSteps";
import { ConversationStep } from "@/components/lesson/ConversationStep";
import { QuestionView } from "@/components/test/QuestionView";
import { getLesson } from "@/lib/curriculum";
import { buildLessonFlow, toPublic } from "@/lib/curriculum/questions";

const NOW = 1_800_000_000_000;
const want = { ref: "abc", lessonNo: 12, kinds: ["teacher_video", "flashcards", "quiz"] };
const saved: LessonResume = { ref: "abc", lessonNo: 12, kinds: "teacher_video,flashcards,quiz", step: 2, logs: [], quizScore: 0, speedBest: 0, at: NOW - 1000 };
const parse = (v: unknown) => parseLessonResume(JSON.stringify(v), want, NOW);

describe("つづきから（lessonResume）", () => {
  it("おなじ 子・おなじ レッスン・おなじ ならびなら つかえる", () => expect(parse(saved)).toEqual(saved));
  it("きょうだい・ほかの レッスン・教材の 更新・古い ものは つかわない", () => {
    expect(parse({ ...saved, ref: "other" })).toBeNull();
    expect(parse({ ...saved, lessonNo: 13 })).toBeNull();
    expect(parse({ ...saved, kinds: "teacher_video,quiz" })).toBeNull();
    expect(parse({ ...saved, at: NOW - LESSON_RESUME_MS - 1 })).toBeNull();
  });
  it("改善ループ 39: 先生の じゅぎょうの とちゅう（step 0）は パートの 番号が ある ときだけ", () => {
    const mid = { ...saved, step: 0, seg: 27 };
    expect(parse(mid)).toEqual(mid);
    for (const seg of [undefined, 0, 2, 4.5, "9", null]) expect(parse({ ...mid, seg })).toBeNull();
    // はじめの ステップが 先生で ない レッスンでは つかわない
    expect(parseLessonResume(JSON.stringify({ ...mid, kinds: "flashcards,quiz" }), { ...want, kinds: ["flashcards", "quiz"] }, NOW)).toBeNull();
  });
  it("こわれた 値でも 例外に ならない", () => {
    for (const step of [0, -1, 3, 1.5, "2", null]) expect(parse({ ...saved, step })).toBeNull();
    expect(parse({ ...saved, logs: "x" })).toBeNull();
    expect(parse({ ...saved, quizScore: 7 })).toBeNull();
    for (const raw of [null, "", "{", "null", "[]", "1"]) expect(parseLessonResume(raw, want, NOW)).toBeNull();
  });
});

describe("まちがえた ときの 説明の 時間", () => {
  it("4〜10秒。ながい 文ほど ながい", () => {
    expect(wrongReadMs("")).toBe(4000);
    expect(wrongReadMs("あ".repeat(30))).toBe(6500);
    expect(wrongReadMs("あ".repeat(200))).toBe(10_000);
  });
  it("正しい 選択肢に みどりの わく（reveal の ときだけ）", () => {
    const quiz = buildLessonFlow(getLesson(131)!).find((s) => s.kind === "quiz");
    if (quiz?.kind !== "quiz") throw new Error("quiz が ない");
    const q = quiz.questions.find((x) => x.choices?.length)!;
    const html = (reveal?: string) => renderToStaticMarkup(<QuestionView q={toPublic(q)} onAnswer={() => {}} disabled reveal={reveal} />);
    expect(html().match(/outline-\[var\(--ok\)\]/g)).toBeNull();
    expect(html(q.answer).match(/outline-\[var\(--ok\)\]/g)).toHaveLength(1);
  });
});

describe("アリーナの はつおん（サーバーの 合格は 0.7 から）", () => {
  const say = (target: string, heard: string) => {
    const m = matchSpeech(target, [heard]);
    return spokenResult(target, { matched: m.ok, transcript: heard, score: m.score });
  };
  it("いえた → 合格の 点。ちぢめた 形（I'm / I am）も おなじ", () => {
    expect(say("I'm happy.", "I am happy").score).toBeGreaterThanOrEqual(0.7);
    expect(say("cat", "cat")).toMatchObject({ stars: 3 });
  });
  it("ぜんぜん ちがう・なにも いわない → 合格に ならない", () => {
    expect(say("Open the window.", "banana").score).toBeLessThan(0.7);
    expect(scorePronunciation("cat", "", 0).score).toBe(0);
  });
});

describe("かいわ: 1・2年は タイプさせない", () => {
  const html = (n: number, variant = {}) => renderToStaticMarkup(
    <ConversationStep lessonNo={n} conversation={getLesson(n)!.conversation} items={[]} onDone={() => {}} variant={variant}
      initial={{ started: true, bubbles: [{ role: "ai", text: "Hi!" }], suggestions: ["Hello!"] }} />);
  it("L400 までは 入力らん なし・L401 からと としょかんは あり", () => {
    expect(html(1)).not.toContain("<input");
    expect(html(400)).not.toContain("<input");
    expect(html(1)).toContain("Hello!");
    expect(html(401)).toContain("<input");
    expect(html(1, { endpoint: { url: "/api/library/talk", body: {} } })).toContain("<input");
  });
});
