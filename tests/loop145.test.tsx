/**
 * 改善ループ 145（C: の あきが 1.3 GB で ビルド なし。コードと テストだけ）:
 *  1. 「いってみよう」: ちがう ことば → だまる 2回 →「つぎへ」は まちがいの ログ（loop144 の null は さいごの 1回 だけ 見て いた）
 *  2. かいわ: 数を きかれた ときの「9」「7」は こたえ（loop144 の ノイズ あつかいで おくれなかった）
 *  3. ちからだめし ステージ1: マイクが ない・ゆるされない 1・2年の「いえたよ！」（まえは はなす 0点）
 *  4. listenFree: ことわられた・つかえない・iPhone の ホーム画面 を わける（25〜60秒 まって「おおきな こえで」に しない）
 *  5. かいわ: マイクが 1回 だめでも「マイクを もういちど ためす」
 *  6. Safari の service-not-allowed（Siri・音声入力 オフ）は「マイクを ゆるして」では なく その なおしかた
 *  7. 中1 の 4〜8月も 6年の 漢字（漢字の 学年は 7 まで）
 *  8. すぎた 月の レポートの コメントは その 月の にがてで
 *  9. ひらいた ままで 4月1日・9月1日を またいでも 漢字の 学年が かわる
 * 10. 電波なしの テストは まえの ワールドが とれなくても はじめられる
 */
import { afterEach, describe, expect, it, vi } from "vitest";
import { readFileSync } from "node:fs";
import { speakLog, speakReducer, initialSpeakState } from "@/lib/speech/speakCheck";
import { expectsNumber, isNoiseTranscript } from "@/components/lesson/ConversationStep";
import { listenFree, listenForTarget } from "@/lib/speech/recognition";
import { matchSpeech } from "@/lib/speech/speechMatch";
import { YEARLY_SELF_SPOKEN, sanitizeAnswers, scoreSpeakingRule, ruleOpenScores, buildResult } from "@/lib/yearly/scoring";
import { mergeAiScores, buildScoringRequest } from "@/lib/yearly/aiScoring";
import { loadYearlyTest } from "@/lib/yearly/catalog";
import { currentSchoolGrade, KANJI_SCHOOL_GRADE_MAX } from "@/lib/domain/schoolGrade";
import { maxKanjiGrade } from "@/lib/kana/gradeKanji";
import { commentFor, withSavedSummary, type MonthlyReport } from "@/lib/report/monthlyReport";

const src = (p: string) => readFileSync(p, "utf8").replace(/\r\n/g, "\n");

describe("1. いってみよう: ちがう ことば → だまる", () => {
  const run = (evs: Parameters<typeof speakReducer>[1][]) => evs.reduce(speakReducer, initialSpeakState(true));
  it("1回でも ちがう ことばが きこえたら、さいごが だまって いても まちがいの ログ", () => {
    const s = run([{ type: "listen" }, { type: "heard", matched: false, transcript: "dog", score: 0 }, { type: "listen" }, { type: "silence" }, { type: "listen" }, { type: "silence" }, { type: "next" }]);
    expect(s.heard).toBe("");
    expect(speakLog("i1", s)).toMatchObject({ correct: false, score: 0 });
  });
  it("ずっと だまって いた ときは いままでどおり ログ なし", () => {
    const s = run([{ type: "listen" }, { type: "silence" }, { type: "listen" }, { type: "silence" }, { type: "listen" }, { type: "silence" }, { type: "next" }]);
    expect(speakLog("i1", s)).toBeNull();
  });
});

describe("2. かいわの 数の こたえ", () => {
  it("数を きかれた ときの 数字は おくる・そうで ない ときの「8」だけは ノイズ", () => {
    expect(isNoiseTranscript("9")).toBe(true);
    expect(isNoiseTranscript("9", true)).toBe(false);
    expect(isNoiseTranscript("um", true)).toBe(true);
    expect(expectsNumber("How many hours do you sleep?", ["I sleep 〇〇 hours."])).toBe(true);
    expect(expectsNumber("How old are you?", ["I'm 〇〇."])).toBe(true);
    expect(expectsNumber("Hi! What's your name?", ["I'm 〇〇.", "Nice to meet you."])).toBe(false);
    expect(expectsNumber("Which do you like?", ["Two apples, please."])).toBe(true);
  });
});

describe("3. ちからだめし ステージ1 の いえたよ！", () => {
  it("ルールの 点は 4 の うち 2・ステージ2 いじょうでは うけとらない・AI の 点で 上書きしない", async () => {
    const t1 = (await loadYearlyTest(1))!;
    const t2 = (await loadYearlyTest(2))!;
    const p = t1.speaking.prompts[0]!;
    expect(scoreSpeakingRule(p, YEARLY_SELF_SPOKEN).score).toBe(2);
    const a1 = sanitizeAnswers(t1, { choices: {}, speaking: { [p.id]: YEARLY_SELF_SPOKEN } });
    expect(a1.speaking[p.id]).toBe(YEARLY_SELF_SPOKEN);
    const p2 = t2.speaking.prompts[0]!;
    expect(sanitizeAnswers(t2, { choices: {}, speaking: { [p2.id]: YEARLY_SELF_SPOKEN } }).speaking[p2.id]).toBeUndefined();
    const rule = ruleOpenScores(t1, a1);
    const merged = mergeAiScores(rule, { speaking: [{ id: p.id, score: 0, commentJa: "こえが きこえなかったよ" }], writing: { score: 0, commentJa: "" } }, t1, a1);
    expect(merged.speaking[p.id]!.score).toBe(2);
    expect(buildScoringRequest(t1, a1)).not.toContain(YEARLY_SELF_SPOKEN);
    expect(buildResult(t1, a1, "2026-12-22").scores.speaking).toBeGreaterThan(0);
  });
  it("画面: マイクが つかえない 1・2年に いえたよ！・listenFree の issue を みる", () => {
    const s = src("src/components/yearly/SpeakingTask.tsx");
    expect(s).toContain('onClick={() => onChange(YEARLY_SELF_SPOKEN)} data-testid="yearly-self">いえたよ！</button>');
    // loop146: Siri オフ の わけも のこす
    expect(s).toContain("if (!text && issue) { setSupported(false); setMissed(false); setSiriOff(issue === \"siri\"); return; }");
  });
});

describe("4・6. マイクの わけ（listenFree・listenForTarget）", () => {
  afterEach(() => { vi.unstubAllGlobals(); });
  type R = { onstart?: () => void; onerror?: (e: unknown) => void; onend?: () => void; onresult?: (e: unknown) => void };
  function setup(standalone: boolean | undefined, run: (r: R) => void) {
    const store = new Map<string, string>();
    class Rec { start() { setTimeout(() => run(this as unknown as R), 0); } stop() { (this as unknown as R).onend?.(); } abort() {} }
    vi.stubGlobal("navigator", { standalone });
    vi.stubGlobal("window", {
      webkitSpeechRecognition: Rec,
      sessionStorage: { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => void store.set(k, v) },
      dispatchEvent: () => true,
    });
    return store;
  }
  const free = async () => { const l = listenFree(30); const text = await l.result; return { text, issue: l.issue?.() ?? null }; };
  it("ことわられた → denied・Siri オフ／マイクなし → unavailable・だまって いた → null", async () => {
    setup(undefined, (r) => { r.onerror?.({ error: "not-allowed" }); r.onend?.(); });
    expect(await free()).toEqual({ text: "", issue: "denied" });
    setup(undefined, (r) => { r.onerror?.({ error: "service-not-allowed" }); r.onend?.(); });
    expect(await free()).toEqual({ text: "", issue: "unavailable" });
    setup(undefined, (r) => { r.onstart?.(); r.onerror?.({ error: "no-speech" }); r.onend?.(); });
    expect(await free()).toEqual({ text: "", issue: null });
  });
  it("iPhone の ホーム画面: なにも はじまらずに おわる → unavailable（おぼえる）", async () => {
    const store = setup(true, () => undefined);
    expect(await free()).toEqual({ text: "", issue: "unavailable" });
    expect(store.size).toBe(1);
  });
  it("listenForTarget: Siri オフは unavailable（reason service-not-allowed。loop146: アップルの きかい だけ）", async () => {
    setup(undefined, (r) => r.onerror?.({ error: "service-not-allowed" }));
    vi.stubGlobal("navigator", { userAgent: "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Version/18.0 Mobile/15E148 Safari/604.1" });
    expect(await listenForTarget("dog", matchSpeech, { timeoutMs: 30 }).result).toEqual({ kind: "unavailable", reason: "service-not-allowed" });
  });
  it("画面: Siri オフの しらせ（かいわ・いってみよう）", () => {
    expect(src("src/components/lesson/ConversationStep.tsx")).toContain('setMicIssue(o.kind === "unavailable" && o.reason === SIRI_OFF ? "siri" : o.kind);');
    // loop146: const siri = … → setSiriOff(siri)
    expect(src("src/components/speech/SpeakCheck.tsx")).toContain('const siri = o.kind === "unavailable" && o.reason === SIRI_OFF;');
  });
});

describe("5. かいわの マイクを もういちど", () => {
  it("マイクが だめに なった あとも ボタンが ある", () => {
    const s = src("src/components/lesson/ConversationStep.tsx");
    expect(s).toContain("{micIssue && !micOk && !listening && isSpeechRecognitionSupported() && (");
    expect(s).toContain('onClick={() => { setMicOk(true); setMicIssue(null); void mic(); }} disabled={busy} data-testid="conv-mic-again">');
  });
});

describe("7. 中1 の 漢字", () => {
  it("6年で とうろく → つぎの 5月 も 6年の 漢字（漢字の 学年は 7 まで・ほかは 6 の まま）", () => {
    const created = new Date("2026-06-01T00:00:00Z");
    const may = new Date("2027-05-10T03:00:00Z");
    expect(currentSchoolGrade(6, created, may)).toBe(6);
    const g = currentSchoolGrade(6, created, may, KANJI_SCHOOL_GRADE_MAX)!;
    expect(g).toBe(7);
    expect(maxKanjiGrade(g, may)).toBe(6);
    expect(maxKanjiGrade(currentSchoolGrade(6, created, may)!, may)).toBe(5);
    expect(src("src/app/api/kana-mode/route.ts").match(/KANJI_SCHOOL_GRADE_MAX\)/g)).toHaveLength(2);
  });
});

describe("8. すぎた 月の コメント", () => {
  const base = { lessonsThisMonth: 12, studyDaysThisMonth: 10, streakDays: 3, lessonsDone: 40, totalLessons: 1200 };
  const report = { ...base, commentJa: commentFor(base, "読む"), weakSkills: [{ skill: "READING", labelJa: "読む", score: 30 }] } as unknown as MonthlyReport;
  it("のこした コメントが あれば それ", () => {
    expect(withSavedSummary(report, { commentJa: "12月の コメント", weakSkills: [] }).commentJa).toBe("12月の コメント");
  });
  it("古い きろく（コメント なし）は のこした にがてで 書きなおす", () => {
    const r = withSavedSummary(report, { weakSkills: [{ skill: "LISTENING", labelJa: "聞く", score: 20 }] });
    expect(r.commentJa).toBe(commentFor(base, "聞く"));
    expect(withSavedSummary(report, { weakSkills: [] }).commentJa).toBe(commentFor(base, null));
    expect(withSavedSummary(report, {}).commentJa).toBe(report.commentJa);
  });
  it("おくる ときに コメントも のこす・2つの 画面で つかう", () => {
    expect(src("src/lib/services/monthlyDeliveryService.ts")).toContain("commentJa: report.commentJa,");
    expect(src("src/lib/services/monthlyDeliveryService.ts")).toContain("withSavedSummary(report, savedNumbers(view.summary))");
    expect(src("src/app/api/parent/report/route.ts")).toContain("renderReportPdf(withSavedSummary(report, saved))");
  });
});

describe("9・10. ひらいた ままの 画面・電波なしの テスト", () => {
  it("もどって きたら 学年を よみなおす・学期で つくりなおす", () => {
    const s = src("src/lib/kana/KanaMode.tsx");
    expect(s).toContain('document.addEventListener("visibilitychange", on);');
    expect(s).toContain("}, [kana, schoolGrade, second]);");
  });
  it("まえの ワールドは とれたら", () => {
    expect(src("src/lib/offline/tests.ts")).toContain("ensureLessonsLoaded(a.rangeStart, a.rangeEnd), ensurePhonicsLoaded(a.rangeEnd), before]");
  });
});
