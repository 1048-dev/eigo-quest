/**
 * run19 P1・P5: 学年に あわせた 出題・ゲート・レッスンの「かく」ステップ・漢字。
 *  - ゲートの シミュレーション: 1,200 レッスン ぶんの すべての まとめ・ボス・復習クエストを、
 *    「その 学年で できる ことは ぜんぶ できる 子」が うけて 合格できる（1・2年は タイプ・英語を よむ・漢字の 問題が 0）
 *  - 判定（questionDemands）が ちゃんと 見つける こと（からぶりの テストに しない）
 */
import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { ASSESSMENTS, LESSONS, getAssessment, getLesson, itemsOfLesson } from "@/lib/curriculum";
import { buildLessonFlow, buildTestQuestions, makeQuestion, seededRng, typesFor, type Question } from "@/lib/curriculum/questions";
import { canGradeChildAnswer, questionDemands } from "@/lib/curriculum/questionDemands";
import { gradeBand, gradeOfLesson } from "@/lib/curriculum/stages";
import { WORLD_NAMES } from "@/lib/game/worlds";
import { gateSimulationProblems, kidsKanjiProblems, lessonGradeProblems, practiceTestProblems, simulateGate } from "../scripts/lib/gradeCheck";
import { toKidsKana } from "../scripts/lib/kidsKana";
import { renderToStaticMarkup } from "react-dom/server";
import stage1Raw from "@content/yearly/stage-1.json";
import type { YearlyTest } from "@/lib/yearly/types";
import { WritingTaskView, wordOptions } from "@/components/yearly/WritingTaskView";
import { ChoiceQuestion, choiceSpeech } from "@/components/yearly/ChoiceQuestion";

const KANJI = /[㐀-鿿々]/;

describe("学年の 段階", () => {
  it("L1〜400 = listen（1・2年）、L401〜800 = letters（3・4年）、L801〜 = write（5・6年）", () => {
    expect([1, 200, 201, 400].map(gradeBand)).toEqual(["listen", "listen", "listen", "listen"]);
    expect([401, 800].map(gradeBand)).toEqual(["letters", "letters"]);
    expect([801, 1200].map(gradeBand)).toEqual(["write", "write"]);
    expect([1, 200, 201, 401, 1001, 1200].map(gradeOfLesson)).toEqual([1, 1, 2, 3, 6, 6]);
  });

  it("タイプ（spell）は 1・2年 なし、3・4年は れんしゅうの ことば 1つだけ、5・6年は いままでどおり", () => {
    const l5 = itemsOfLesson(getLesson(5)!);
    const coreWord = l5.find((i) => i.kind === "WORD" && i.schoolCore)!;
    const coreExpr = l5.find((i) => i.kind === "EXPRESSION" && i.schoolCore)!;
    expect(typesFor(coreWord, false)).not.toContain("spell");
    expect(typesFor(coreExpr, false)).not.toContain("spell");
    expect(typesFor(coreWord, false, { band: "letters" })).not.toContain("spell");
    expect(typesFor(coreWord, false, { band: "letters", practice: true })).toContain("spell");
    expect(typesFor(coreExpr, false, { band: "letters", practice: true })).not.toContain("spell");
    expect(typesFor(coreWord, false, { band: "write" })).toContain("spell");
    expect(typesFor(coreExpr, false, { band: "write" })).toContain("spell");
  });
});

describe("判定（questionDemands）は 見のがさない", () => {
  const item = itemsOfLesson(getLesson(1)!).find((i) => i.kind === "EXPRESSION" && i.schoolCore)!;
  const pool = itemsOfLesson(getLesson(1)!);
  it("1・2年に タイプ・英文の 選択肢（🔊なし）・漢字が あれば こたえられない", () => {
    const spell = makeQuestion(item, "spell", pool, seededRng(1), 0, { lessonNo: 1 });
    expect(questionDemands(spell, "listen").typing).toBe(true);
    expect(canGradeChildAnswer(spell, "listen")).toBe(false);
    // 5・6年の 形（英文の 選択肢）を 1・2年に 出したら「よむ」
    const old = makeQuestion(item, "expression_choose", pool, seededRng(1), 0, { lessonNo: 900 });
    expect(questionDemands(old, "listen").reading).toBe(true);
    expect(questionDemands({ ...old, choices: old.choices!.map((c) => ({ ...c, audio: c.label })) }, "listen").reading).toBe(false);
    expect(questionDemands({ ...old, promptJa: "英語にすると？" }, "listen").kanji).toBe(true);
    expect(questionDemands({ ...old, promptJa: "英語にすると？" }, "write").kanji).toBe(false);
    // 正解と おなじ 見た目の 選択肢（絵が おなじ など）は だれも こたえられない
    const same = { ...old, choices: old.choices!.map((c) => ({ ...c, label: "📅" })) };
    expect(questionDemands(same, "write").broken).toMatch(/おなじ 見た目/);
  });

  it("1・2年の 学校の 表現は 英語を きいて 日本語の いみを えらぶ（英文を よませない）", () => {
    const q = makeQuestion(item, "expression_choose", pool, seededRng(1), 0);
    expect(q.audioText).toBe(item.text);
    expect(q.choices!.map((c) => c.label)).toContain(item.ja);
    expect(q.choices!.every((c) => !/[A-Za-z]{4,}/.test(c.label))).toBe(true);
    expect(canGradeChildAnswer(q, "listen")).toBe(true);
  });

  it("3・4年の 文の 選択肢には ぜんぶ 🔊", () => {
    const l = getLesson(450)!;
    const e = itemsOfLesson(l).find((i) => i.kind === "EXPRESSION")!;
    const q = makeQuestion(e, "expression_choose", itemsOfLesson(l), seededRng(2), 0);
    expect(q.choices!.every((c) => c.audio === c.label)).toBe(true);
    expect(canGradeChildAnswer(q, "letters")).toBe(true);
  });
});

describe("ゲートの シミュレーション（1,200 レッスン ぶん ぜんぶ）", () => {
  it("まとめ・ボス・復習クエストを、その 学年で できる ことが できる 子が かならず 合格できる", () => {
    const { problems, results } = gateSimulationProblems([1, 2, 3]);
    expect(problems.slice(0, 20)).toEqual([]);
    const gates = results.filter((r) => /^(mini|boss)-/.test(r.id));
    // まとめ（5回ごと）と ボス（30回ごと）が ぜんぶ ある
    expect(new Set(gates.map((r) => r.id)).size).toBe(ASSESSMENTS.filter((a) => a.kind === "MINI" || a.kind === "BOSS").length);
    for (const r of results) expect(r.score, `${r.id} seed=${r.seed}`).toBeGreaterThanOrEqual(r.passRate);
    // 1・2年は 1問も のこさず こたえられる（タイプ・英語を よむ・漢字 なし）
    expect(results.filter((r) => r.band === "listen" && r.score < 1)).toEqual([]);
  }, 120_000);

  it("QA で 見つかった mini-1-5（15問中 5問が タイプ）と check-6（6問中 4問）に タイプが ない", () => {
    for (const id of ["mini-1-5", "check-6", "boss-1-30", "mini-391-395"]) {
      const a = getAssessment(id)!;
      for (let seed = 1; seed <= 20; seed++) {
        const qs = buildTestQuestions(a, { seed });
        expect(qs.filter((q) => q.type === "spell"), `${id} seed=${seed}`).toEqual([]);
        expect(simulateGate(a, seed).result.score).toBe(1);
      }
    }
  });

  it("3・4年の まとめ・ボスでも つづりで 合否を きめない（タイプ 0）", () => {
    const gates = ASSESSMENTS.filter((a) => (a.kind === "MINI" || a.kind === "BOSS") && gradeBand(a.rangeEnd) === "letters");
    expect(gates.length).toBeGreaterThan(70);
    for (const a of gates) for (const seed of [1, 2]) expect(buildTestQuestions(a, { seed }).some((q) => q.type === "spell"), a.id).toBe(false);
  });

  it("アリーナ（ミックス・リスニング・ひっき）と お宝も 学年に あう（1・2年の「ひっき」でも タイプなし）", () => {
    const { problems } = practiceTestProblems([1]);
    expect(problems.slice(0, 20)).toEqual([]);
    const arena = getAssessment("arena-1-30")!;
    expect(buildTestQuestions(arena, { seed: 3, arenaMode: "WRITING" }).some((q) => q.type === "spell")).toBe(false);
    const arena3 = getAssessment("arena-421-450")!;
    const qs = buildTestQuestions(arena3, { seed: 3, arenaMode: "WRITING" });
    expect(qs.filter((q) => q.type === "spell").every((q) => q.itemId.includes("-W-"))).toBe(true);
  }, 60_000);
});

describe("力だめし ステージ1（1・2年）", () => {
  const t1 = stage1Raw as unknown as YearlyTest;
  it("ことば 3つは タイプせず 🔊で えらぶ（どの 絵でも 正解が 選択肢に ある）", () => {
    const items = t1.writing.items ?? [];
    expect(t1.writing.kind).toBe("words");
    items.forEach((it, i) => expect(wordOptions(t1.writing, i)).toContain(it.answer));
    const html = renderToStaticMarkup(<WritingTaskView task={t1.writing} stage={1} text="" words={[]} onText={() => {}} onWords={() => {}} />);
    expect(html).toContain("yearly-word-pick");
    expect(html).not.toContain("<input");
  });
  it("よむ・こたえる 問題の 選択肢には 🔊（あなうめは その ことばを 入れた 文を 読む）", () => {
    const r = t1.reading[0];
    expect(choiceSpeech(r, r.choices[r.answer])).toBe(r.prompt!.replace(/\(\s*\)/, r.choices[r.answer]));
    expect(choiceSpeech({ skill: "reading", prompt: "A: How are you? B: ( )" }, "I'm great, thank you.")).toBe("How are you? I'm great, thank you.");
    const html = renderToStaticMarkup(<ChoiceQuestion item={r} stage={1} picked={undefined} onPick={() => {}} />);
    expect(html.match(/yearly-choice-audio/g)?.length).toBe(r.choices.length);
    expect(renderToStaticMarkup(<ChoiceQuestion item={r} stage={3} picked={undefined} onPick={() => {}} />)).not.toContain("yearly-choice-audio");
  });
  it("ステージ1 の 子どもむけの 文に 漢字が ない", () => {
    const texts = [t1.titleJa, t1.writing.promptJa, ...t1.listening.map((x) => x.promptJa ?? ""), ...t1.reading.map((x) => x.promptJa ?? "")];
    expect(texts.filter((t) => KANJI.test(t))).toEqual([]);
  });
});

describe("レッスンの「かく」ステップ", () => {
  it("L1 は 6さいに 文を タイプさせない（「おとで えらぼう」）。L401 は ことば 1つ、L801 は 文", () => {
    const step = (n: number) => buildLessonFlow(getLesson(n)!).find((s) => s.kind === "school_expressions")!;
    const s1 = step(1);
    expect(s1.kind === "school_expressions" && s1.mode).toBe("listen");
    if (s1.kind !== "school_expressions") throw new Error();
    expect(s1.listen!.length).toBeGreaterThan(0);
    expect(s1.listen![0].options.length).toBeGreaterThanOrEqual(2);
    expect(s1.wordItemIds).toBeUndefined();
    const s401 = step(401);
    expect(s401.kind === "school_expressions" && s401.mode).toBe("word");
    if (s401.kind === "school_expressions") expect(s401.wordItemIds!.every((id) => id.includes("-W-"))).toBe(true);
    const s801 = step(801);
    expect(s801.kind === "school_expressions" && s801.mode).toBe("sentence");
  });

  it("すべての レッスンで 学校の ステップ・クイズ・スピードリスニングが その 学年で こたえられる", () => {
    const bad = LESSONS.flatMap((l) => lessonGradeProblems(l));
    expect(bad.slice(0, 20)).toEqual([]);
  }, 60_000);
});

describe("漢字（1・2年 = L1〜400）", () => {
  it("子どもむけの データ（タイトル・いみ・字幕・かいわ・まとめ・ヒント）に 漢字が ない", () => {
    expect(LESSONS.flatMap((l) => kidsKanjiProblems(l)).slice(0, 20)).toEqual([]);
  });

  it("ワールド1〜14 の なまえに 漢字が ない", () => {
    for (let w = 1; w <= 14; w++) expect(WORLD_NAMES[w], `world ${w}`).not.toMatch(KANJI);
  });

  it("1・2年の 問題（問い・選択肢・解説）に 漢字が ない", () => {
    const qs: Question[] = [];
    for (const a of ASSESSMENTS.filter((x) => x.rangeEnd <= 400 && x.kind !== "ARENA")) qs.push(...buildTestQuestions(a, { seed: 7 }));
    for (const l of LESSONS.filter((x) => x.lessonNo <= 400)) for (const s of buildLessonFlow(l)) if (s.kind === "quiz") qs.push(...s.questions);
    const bad = qs.filter((q) => [q.promptJa, q.explanationJa, ...(q.choices ?? []).map((c) => c.label)].some((t) => KANJI.test(t)));
    expect(bad.slice(0, 5).map((q) => `${q.itemId} ${q.promptJa} ${q.explanationJa}`)).toEqual([]);
  }, 60_000);

  it("読みかえ表は 文脈に あわせる（1日 → 1にち、1日は first → ついたち、回る → まわる、数える → かぞえる）", () => {
    expect(toKidsKana("たのしい 1日でした。")).toBe("たのしい 1にちでした。");
    expect(toKidsKana("1日は first、2日は second")).toBe("ついたちは first、ふつかは second");
    expect(toKidsKana("いちばを 回る")).toBe("いちばを まわる");
    expect(toKidsKana("本を 数える")).toBe("ほんを かぞえる");
    expect(toKidsKana("エマ先生「ゆめの都へ ようこそ！」")).toBe("エマせんせい「ゆめのみやこへ ようこそ！」");
  });

  it("レッスン・テストの 画面の 部品に 漢字の 文字列が ない（コメントは のぞく）", () => {
    const files = [
      "src/components/lesson/LessonSteps.tsx", "src/components/lesson/LessonPlayer.tsx", "src/components/lesson/ConversationStep.tsx",
      "src/components/test/QuestionView.tsx", "src/components/test/TestRunner.tsx", "src/components/test/WrongPractice.tsx", "src/components/speech/SpeakCheck.tsx",
      "src/lib/curriculum/questions.ts", "src/lib/offline/tests.ts",
    ];
    const strip = (s: string) => s.replace(/\/\*[\s\S]*?\*\//g, "").replace(/(^|[^:"'`])\/\/.*$/gm, "$1");
    const bad = files.flatMap((f) => strip(readFileSync(path.join(__dirname, "..", f), "utf8")).split("\n").filter((l) => KANJI.test(l)).map((l) => `${f}: ${l.trim().slice(0, 80)}`));
    expect(bad).toEqual([]);
  });
});
