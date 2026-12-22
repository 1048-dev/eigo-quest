/**
 * 改善ループ 147（C: の あきが 1.2 GB で ビルド なし。コードと テストだけ）:
 *  1. 3〜6年の まだ ならって いない 漢字を クイズ・テストの 問題文・選択肢・画面の ことば・解説でも よみに（useGradeJa）
 *  2. よみに すると おなじに なる 選択肢（橋／箸）は 漢字の まま（labelsForGrade）
 *  3. かいわの やく・おさらい・ちからだめし・としょかん・シールも（L1〜1200・テスト・ちからだめし・としょかん・おさらい で のこる 漢字 0）
 *  4. 電波なしで はじめた テスト: まえの レッスンが ブラウザに ない ときは minLesson で つくり、さいてんも おなじ（まえは 選択肢が ずれて ×）
 *  5. サーバーの テストを ブラウザで さいてん する のに まえの レッスンが ない →「もういちど さいてん」（ちがう 問題で ×に しない）
 */
import { describe, expect, it, vi } from "vitest";
import { readFileSync, readdirSync } from "node:fs";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";

// 4・5: ブラウザに ない レッスンを まねる（hideBelow より まえの getLesson は undefined）・まえの レッスンを みた いちばん 下を きろく
const probe = vi.hoisted(() => ({ hideBelow: 0, minStart: Infinity }));
vi.mock("@/lib/curriculum/index", async (importOriginal) => {
  const real = await importOriginal<typeof import("@/lib/curriculum/index")>();
  return {
    ...real,
    getLesson: (n: number) => (n < probe.hideBelow ? undefined : real.getLesson(n)),
    itemsInRange: (start: number, end: number) => { probe.minStart = Math.min(probe.minStart, start); return real.itemsInRange(start, end); },
  };
});

import { jaForGrade, loadReadings } from "@/lib/kana/readings";
import readings from "@/lib/kana/readings.json";
import { kanjiAllLearned } from "@/lib/kana/gradeKanji";
import { labelsForGrade, gradeMaxFor } from "@/lib/kana/useGradeJa";
import { KanaModeProvider } from "@/lib/kana/KanaMode";
import { QuestionView } from "@/components/test/QuestionView";
import { ASSESSMENTS, LESSONS, getAssessment } from "@/lib/curriculum";
import { buildLessonFlow, buildTestQuestions, type Question } from "@/lib/curriculum/questions";
import { buildRecapScript } from "@/lib/recap/script";
import { loadedFloor, loadOfflineTestSubmit, offlineTestStart, offlineTestSubmit, TEST_LOOKBACK } from "@/lib/offline/tests";

const src = (p: string) => readFileSync(p, "utf8").replace(/\r\n/g, "\n");
const G2 = (t: string) => jaForGrade(t, 2, readings);

describe("1・2. クイズ・テストの 文字（3〜6年）", () => {
  it("よみに すると おなじに なる 選択肢は 漢字の まま・ほかは よみ", () => {
    const f = (t: string) => ({ 橋: "はし", 箸: "はし", 図書館: "としょかん" })[t] ?? t;
    expect(labelsForGrade(["橋", "箸", "図書館", "いぬ"], f)).toEqual(["橋", "箸", "としょかん", "いぬ"]);
    // もとから おなじ 文字の 選択肢 どうしは そのまま よみ
    expect(labelsForGrade(["図書館", "図書館"], f)).toEqual(["としょかん", "としょかん"]);
  });

  it("学年: 1・2年（かな）・学年なし は null、3〜6年は いま 読める 学年", () => {
    expect(gradeMaxFor(true, 1)).toBeNull();
    expect(gradeMaxFor(false, null)).toBeNull();
    expect(gradeMaxFor(false, 2)).toBeNull();
    expect(gradeMaxFor(false, 3, new Date("2026-05-10T12:00:00+09:00"))).toBe(2);
    expect(gradeMaxFor(false, 3, new Date("2026-12-10T12:00:00+09:00"))).toBe(3);
  });

  it("QuestionView: 3年は 問題文・画面の ことば・選択肢を よみに（こたえの id は おなじ）、6年は 漢字の まま", async () => {
    await loadReadings();
    const q = { id: "q1", type: "meaning_choose", promptJa: "ただしい いみは どれ？ 博物館", display: "museum（博物館）", audioKey: "k",
      choices: [{ id: "a", label: "博物館" }, { id: "b", label: "説明" }, { id: "c", label: "いぬ" }] } as never;
    const g3 = renderToStaticMarkup(createElement(KanaModeProvider, { fixed: { kana: false, currentLesson: 900, schoolGrade: 3 }, children: createElement(QuestionView, { q, onAnswer: () => {} }) }));
    expect(g3).not.toContain("博物館");
    expect(g3).not.toContain("説明");
    expect(g3).toContain("はくぶつかん");
    expect(g3).toContain("せつめい");
    const g6 = renderToStaticMarkup(createElement(KanaModeProvider, { fixed: { kana: false, currentLesson: 900, schoolGrade: 6 }, children: createElement(QuestionView, { q, onAnswer: () => {} }) }));
    expect(g6).toContain("博物館");
    expect(g6).not.toContain("はくぶつかん");
  });

  it("L1〜1200 の クイズ・ぜんぶの テスト（2年まで）: よみに したあと のこる 漢字 0・選択肢の かさなり 0", () => {
    const bad: string[] = [];
    const check = (where: string, x: Question) => {
      for (const s of [x.promptJa, x.explanationJa, x.display, ...(x.choices ?? []).flatMap((c) => [c.label, c.sub])]) if (s && !kanjiAllLearned(G2(s), 2)) bad.push(`${where} ${s.slice(0, 40)}`);
      const a = (x.choices ?? []).map((c) => c.label);
      if (new Set(a).size === a.length && new Set(a.map(G2)).size !== a.length) bad.push(`${where} かさなり ${a.join("/")}`);
    };
    for (const l of LESSONS) for (const s of buildLessonFlow(l, l.lessonNo, { kana: false })) if (s.kind === "quiz") for (const x of s.questions) check(`L${l.lessonNo}`, x);
    for (const a of ASSESSMENTS) for (const x of buildTestQuestions(a, { seed: 7919 + a.rangeEnd, kana: false })) check(a.id, x);
    expect(bad.slice(0, 5)).toEqual([]);
  }, 300_000);
});

describe("3. かいわ・おさらい・ちからだめし・としょかん・シール", () => {
  it("ちからだめし・としょかん・シール・おさらい（L1〜1200）の 日本語: よみに したあと のこる 漢字 0", () => {
    const bad: string[] = [];
    const isJaKey = (k: string) => k === "ja" || (k.endsWith("Ja") && k !== "audioJa");
    const walk = (where: string, v: unknown, key = ""): void => {
      if (typeof v === "string") { if (isJaKey(key) && !kanjiAllLearned(G2(v), 2)) bad.push(`${where} ${v.slice(0, 40)}`); return; }
      if (Array.isArray(v)) { v.forEach((x) => walk(where, x, key)); return; }
      if (v && typeof v === "object") for (const [k, x] of Object.entries(v)) walk(where, x, k);
    };
    for (const dir of ["content/library", "content/yearly"]) for (const f of readdirSync(dir)) walk(f, JSON.parse(readFileSync(`${dir}/${f}`, "utf8")));
    walk("stickers", JSON.parse(readFileSync("content/stickers.json", "utf8")));
    for (const l of LESSONS) walk(`recap ${l.lessonNo}`, buildRecapScript(l));
    expect(bad.slice(0, 5)).toEqual([]);
  }, 120_000);

  it("画面は gradeJa を とおす（ソース）", () => {
    expect(src("src/components/lesson/ConversationStep.tsx")).toContain("{gradeJa(b.ja)}");
    expect(src("src/components/lesson/ConversationStep.tsx")).toContain("{gradeJa(suggestionsJa[i])}");
    expect(src("src/components/recap/RecapPlayer.tsx")).toContain("gradeJa(contentJaForChild(seg.sayJa, kana) || recapBubbleFallback(seg, script.lessonNo))");
    expect(src("src/components/yearly/YearlyView.tsx")).toContain("gradeJa(contentJaForChild(test.speaking.introJa, kana)");
    expect(src("src/components/yearly/ChoiceQuestion.tsx")).toContain("const promptJa = gradeJa(contentJaForChild(item.promptJa, kana)");
    expect(src("src/components/lesson/LessonSteps.tsx")).toContain("labelsForGrade(all.map((x) => x.label), gradeJa)[i]");
    expect(src("src/components/test/TestRunner.tsx")).toContain("labelsForGrade(labels, gradeJa)[at]");
    expect(src("src/app/stickers/page.tsx")).toContain("` ＝ ${gradeJa(picked.ja)}`");
    // 小3〜6 と わかったら 表を さきに よみこむ
    expect(src("src/lib/kana/KanaMode.tsx")).toContain("if (needReadings) void loadReadings();");
  });
});

describe("4・5. 電波なしで はじめた テストの まえの レッスン", () => {
  const checks = ASSESSMENTS.filter((a) => a.kind === "DAILY_CHECK" && a.rangeStart >= 40).filter((_, i) => i % 23 === 0).slice(0, 30);

  it("minLesson より まえの レッスンを みない・おわったら もとに もどる", () => {
    const a = getAssessment("check-45")!;
    probe.minStart = Infinity;
    for (let s = 1; s <= 5; s++) buildTestQuestions(a, { seed: s, kana: false });
    expect(probe.minStart).toBeLessThan(45);
    probe.minStart = Infinity;
    for (let s = 1; s <= 5; s++) buildTestQuestions(a, { seed: s, kana: false, minLesson: 45 });
    expect(probe.minStart).toBeGreaterThanOrEqual(45);
    probe.minStart = Infinity;
    buildTestQuestions(a, { seed: 1, kana: false });
    expect(probe.minStart).toBeLessThan(45);
  });

  it("minLesson が 29回 まえ（ぜんぶ ある）・なし は おなじ 問題（いままでどおり）", () => {
    for (const a of checks) for (const kana of [false, true]) {
      const plain = buildTestQuestions(a, { seed: 99, kana });
      const full = buildTestQuestions(a, { seed: 99, kana, minLesson: Math.max(1, a.rangeStart - TEST_LOOKBACK) });
      expect(full, a.id).toEqual(plain);
    }
  }, 120_000);

  it("まえの ワールドが ブラウザに ない: minLesson つきで つくり、おなじ 値で さいてんすると ぜんもん せいかい（ない と ずれる）", async () => {
    let drift = 0;
    for (const a of checks) {
      probe.hideBelow = a.rangeStart;
      expect(loadedFloor(a)).toBe(a.rangeStart);
      const start = offlineTestStart(a.id, { kana: false });
      probe.hideBelow = 0;
      expect(start.minLesson, a.id).toBe(a.rangeStart);
      // ブラウザの 問題の こたえ（ロボットと おなじ: おなじ seed・minLesson で つくった 問題の 正解）
      const right = buildTestQuestions(a, { seed: start.seed, kana: false, minLesson: start.minLesson });
      expect(right.map((q) => q.choices?.map((c) => c.label))).toEqual(start.questions.map((q) => q.choices?.map((c) => c.label)));
      const answers = right.map((q) => ({ questionId: q.id, value: q.answer }));
      const ok = offlineTestSubmit(a.id, { seed: start.seed, answers, minLesson: start.minLesson, kana: false });
      expect(ok.score, a.id).toBe(1);
      if (offlineTestSubmit(a.id, { seed: start.seed, answers, kana: false }).score < 1) drift++;
    }
    // minLesson を おくらないと（まえの しくみ）ずれる テストが ある
    expect(drift).toBeGreaterThan(0);
  }, 120_000);

  it("ぜんぶ ある ときは minLesson を つけない（サーバーと おなじ）", () => {
    probe.hideBelow = 0;
    const s = offlineTestStart("check-45", { kana: false });
    expect(s.minLesson).toBeUndefined();
  });

  it("サーバーの テスト（minLesson なし）を まえの レッスン なしで さいてん しない →「もういちど さいてん」", async () => {
    probe.hideBelow = 45;
    await expect(loadOfflineTestSubmit("check-45", { seed: 1, answers: [], kana: false })).rejects.toThrow("lookback-missing");
    // ブラウザが つくった（minLesson つき）なら さいてん できる
    await expect(loadOfflineTestSubmit("check-45", { seed: 1, answers: [], kana: false, minLesson: 45 })).resolves.toMatchObject({ offline: true });
    probe.hideBelow = 0;
  });

  it("画面・サーバーが minLesson を おくる／うけとる（ソース）", () => {
    const t = src("src/components/test/TestRunner.tsx");
    expect(t).toContain("kana: s.kana, minLesson: s.offline ? s.minLesson : undefined, arenaMode");
    expect(t).toContain("kana: s.kana, minLesson: s.offline ? s.minLesson : undefined }) });");
    expect(src("src/app/api/tests/[assessmentId]/submit/route.ts")).toContain("minLesson: z.number().int().min(1).max(1200).optional()");
    expect(src("src/lib/services/progressService.ts")).toContain("kana, minLesson: input.minLesson });");
  });
});
