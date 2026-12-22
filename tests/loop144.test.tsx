/**
 * 改善ループ 144（C: の あきが 1.2 GB で ビルド なし。コードと テストだけ）:
 *  1. 「きこえた ことばは どれ？」（listenWordQuestion）に おなじ 音の ことば（see／sea・meet／meat）を 2つ ならべない
 *  2. 保護者ページの すぎた 月は 月の おわりに おくった（MONTHLY・SENT）レポートの 数だけ（「今すぐ送る」・とどかなかった ものは つかわない）
 *  3. 電波なしの テストの データは 9回 まえの レッスンも 読む（きいて えらぶ フォニックスが サーバーと おなじ 問題に）
 *  4. 「いってみよう」で 3回 なにも きこえない「つぎへ」は まちがいに しない（ログ なし）
 *  5. テストの はつおんで 2回 きこえない → 「いえたよ！」（マイクが ない ときと おなじ。まえは まちがい）
 *  6. かいわで 🎤 が 「8」「A」「um」だけ → おくらない（きこえなかった と おなじ）
 *  7. かいわで 🎤 の 結果と タップが かさなっても 1回 だけ おくる
 *  8. けっかの「もういちど」は のこした こたえで「つづきから」に ならない
 *  9. 電波なしで はじめた アリーナ・おたからに「つながったら きろくする」を 出さない
 * 10. かいわの チャンクの 読みなおしは「もういちど」を おした とき だけ（online では しない）
 */
import { beforeEach, describe, expect, it, vi } from "vitest";
import { readFileSync } from "node:fs";
import { FakeDb } from "./helpers/fakePrisma";

const db = new FakeDb();
vi.mock("@/lib/db", () => ({ prisma: db.client(), isDbUp: async () => true, markDbDown: () => {} }));

const { savedReportNumbers } = await import("@/lib/services/monthlyDeliveryService");
const { ASSESSMENTS, LESSONS } = await import("@/lib/curriculum");
const { buildLessonFlow, buildTestQuestions } = await import("@/lib/curriculum/questions");
const { soundWords } = await import("@/lib/speech/speechMatch");
const { speakLog, speakReducer, initialSpeakState } = await import("@/lib/speech/speakCheck");
const { isNoiseTranscript } = await import("@/components/lesson/ConversationStep");

const src = (p: string) => readFileSync(p, "utf8").replace(/\r\n/g, "\n");
type Q = { promptJa: string; choices?: { label: string }[] };
const clash = (q: Q) => {
  if (!/^きこえた (ことば|ぶん)は どれ？/.test(q.promptJa) || !q.choices) return false;
  const keys = q.choices.map((c) => soundWords(c.label).join(" ") || c.label.toLowerCase());
  return new Set(keys).size !== keys.length;
};

describe("1. きこえた ことばは どれ？ に おなじ 音を ならべない", () => {
  it("レッスンの クイズ（L1〜1200・kana あり／なし）", () => {
    const bad: string[] = [];
    for (const l of LESSONS) {
      for (const kana of [true, false]) {
        for (const s of buildLessonFlow(l, l.lessonNo, { kana })) {
          if (s.kind !== "quiz") continue;
          for (const q of s.questions) if (clash(q)) bad.push(`L${l.lessonNo} ${q.choices!.map((c) => c.label).join("/")}`);
        }
      }
    }
    expect(bad.slice(0, 5)).toEqual([]);
  }, 240_000);
  it("テスト（kana）", () => {
    const bad: string[] = [];
    for (const a of ASSESSMENTS) {
      if (a.kind === "ARENA") continue;
      for (const q of buildTestQuestions(a, { seed: 4401 + a.rangeEnd, kana: true })) if (clash(q)) bad.push(`${a.id} ${q.choices!.map((c) => c.label).join("/")}`);
    }
    expect(bad.slice(0, 5)).toEqual([]);
  }, 240_000);
});

describe("2. すぎた 月の レポート", () => {
  beforeEach(() => db.reset());
  const row = (id: string, trigger: string, status: string, overall: number, createdAt: string) =>
    db.table("reportDelivery").push({ id, parentId: "p1", childId: "c1", childName: "c", month: "2026-12", trigger, status, summary: { childName: "c", month: "2026-12", overall }, createdAt: new Date(createdAt), expiresAt: new Date("2027-03-01T00:00:00Z") });
  it("今すぐ送る（MANUAL）・とどかなかった（FAILED）は つかわない。月の おわりに おくった ものだけ", async () => {
    row("m", "MANUAL", "SENT", 40, "2026-12-15T00:00:00Z");
    row("f", "MONTHLY", "FAILED", 50, "2027-01-02T00:00:00Z");
    expect(await savedReportNumbers("c1", "2026-12")).toEqual({});
    row("s", "MONTHLY", "SENT", 66, "2027-01-01T00:00:00Z");
    expect((await savedReportNumbers("c1", "2026-12")).overall).toBe(66);
  });
});

describe("3. 電波なしの テストの データ", () => {
  it("9回 まえの レッスンから 読む", () => {
    // loop145: まえの ワールドは「とれたら」（とれなくても テストは はじめられる）
    // loop147: 29回 まえまで（fullFloor）。とれない ときは minLesson で つくる（tests/loop147）
    expect(src("src/lib/offline/tests.ts")).toContain("ensureLessonsLoaded(fullFloor(a), a.rangeStart - 1).catch(() => undefined)");
  });
});

describe("4. いってみよう で なにも きこえない", () => {
  const run = (evs: Parameters<typeof speakReducer>[1][]) => evs.reduce(speakReducer, initialSpeakState(true));
  it("3回 だまって いて「つぎへ」→ ログ なし。ちがう ことばが きこえた ときは まちがい", () => {
    const quiet = run([{ type: "listen" }, { type: "silence" }, { type: "listen" }, { type: "silence" }, { type: "listen" }, { type: "silence" }, { type: "next" }]);
    expect(quiet.phase).toBe("done");
    expect(speakLog("i1", quiet)).toBeNull();
    const miss = { type: "heard" as const, matched: false, transcript: "dog", score: 0.1 };
    const wrong = run([{ type: "listen" }, miss, { type: "listen" }, { type: "silence" }, { type: "listen" }, miss, { type: "next" }]);
    expect(speakLog("i1", wrong)).toMatchObject({ correct: false, score: 0 });
    const l = src("src/components/lesson/LessonSteps.tsx");
    expect(l).toContain("const lg = speakLog(it.id, r); if (lg) setLogs((l) => [...l, lg]);");
    expect(src("src/components/teacher/VirtualClassroom.tsx")).toContain("if (item && lg) speakLogs.current.set(item.id, lg);");
  });
});

describe("5. テストの はつおん", () => {
  it("2回 きこえない → いえたよ！（SELF_SPOKEN）", () => {
    const q = src("src/components/test/QuestionView.tsx");
    expect(q).not.toContain('scorePronunciation(target, "", 0)');
    expect(q).toContain("{silent >= 2 && <button className=\"btn btn-primary mt-2\" disabled={disabled} onClick={() => onDone({ transcript: \"\", confidence: 0, score: SELF_SPOKEN_SCORE, stars: 1, wordResults: [], self: true })}>いえたよ！</button>}");
  });
});

describe("6・7. かいわの 🎤", () => {
  it("英語の ことばが ない ものは ノイズ", () => {
    for (const t of ["8", "A", "um", "Uh, 2.", "hmm", "", "8 9"]) expect(isNoiseTranscript(t)).toBe(true);
    for (const t of ["Yes.", "No", "OK.", "I'm 8.", "I like dogs.", "Hi!", "Oh, nice."]) expect(isNoiseTranscript(t)).toBe(false);
    const c = src("src/components/lesson/ConversationStep.tsx");
    // loop145: 数を きかれた ときの 数字は こたえ（numberOk）
    expect(c).toContain("!incomplete && (opts.includes(o.transcript) || !isNoiseTranscript(o.transcript, numberOk))) {");
  });
  it("おくる ときは ref で すぐ とめる", () => {
    const c = src("src/components/lesson/ConversationStep.tsx");
    expect(c).toContain("if (busy || sending.current || done || !said) return;\n    sending.current = true;");
    expect(c).toContain("setBusy(false);\n    sending.current = false;");
  });
});

describe("8・9. テストの けっか", () => {
  it("もういちど は のこした こたえを けして はじめる・電波なしの アリーナに あとで きろく は 出さない", () => {
    const t = src("src/components/test/TestRunner.tsx");
    expect(t).toContain("const again = () => { if (session.learnerRef) clearTestResume(session.learnerRef); start(); };");
    expect(t).toContain("onRetry={again} onBack=");
    expect(t).toContain('<button className="btn btn-coin flex-1" onClick={again}>');
    expect(t).toContain("const canSaveLater = unsaved && !(session.offline && /^(arena|treasure)-/.test(assessmentId));");
    expect(t).toContain('{canSaveLater && <button className="btn btn-coin block w-full" data-testid="test-save-later"');
  });
});

describe("10. かいわの チャンク", () => {
  it("online では 読みなおさない", () => {
    const p = src("src/components/lesson/LessonPlayer.tsx");
    expect(p).toContain("const h = () => { manual.current = false; setTryNo((n) => n + 1); };");
    expect(p).toContain("onRetry={() => { manual.current = true; setTryNo((n) => n + 1); }}");
  });
});
