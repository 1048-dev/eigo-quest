/**
 * run19 P1・P5: 学年に あわせた 出題の 確認（npm run check:data の「grades」・tests/run19-gates.test.ts）。
 *
 *  - ゲートの シミュレーション: すべての まとめ・ボス・復習クエスト（1,200 レッスン ぶん）を いくつかの seed で 作り、
 *    「その 学年で できる ことは ぜんぶ できる 子」（src/lib/curriculum/questionDemands.ts）が こたえられる 問題の わりあいが
 *    合格ライン いじょうか。1・2年（L1〜400）は タイプ・英語を よむ・漢字を よむ 問題が 1つも ないこと
 *  - アリーナ・お宝: 1・2年は タイプなし。3・4年の タイプは アリーナの「ひっき」（れんしゅう）の ことば 1つだけ
 *  - レッスン: 1・2年の 学校の ステップは「おとで えらぼう」（タイプなし）。3・4年は ことば 1つ、5・6年は 文
 *  - L1〜400 の 子どもむけの 日本語（scripts/lib/kidsText.ts）に 漢字が ない
 */
import { ASSESSMENTS, LESSONS, getItem, itemsInRange, itemsOfLesson } from "../../src/lib/curriculum";
import { buildLessonFlow, buildTestQuestions, type Question } from "../../src/lib/curriculum/questions";
import { canGradeChildAnswer, questionDemands, KANJI_RE } from "../../src/lib/curriculum/questionDemands";
import { gradeBand, type GradeBand } from "../../src/lib/curriculum/stages";
import type { AssessmentDef, LessonDef } from "../../src/lib/domain/types";
import type { ArenaMode } from "../../src/lib/domain/arena";
import { CURRICULUM_RULES } from "../../src/lib/domain/config";
import { KIDS_JA_MAX_LESSON, kidsJaStrings } from "./kidsText";

export interface GateSimResult { id: string; seed: number; band: GradeBand; score: number; passRate: number; questions: number }

const describeQ = (q: Question) => `${q.type}「${q.promptJa}」${(q.choices ?? []).map((c) => c.label).join(" / ")}`;

/** 1つの テスト・seed を「その 学年で できる ことは ぜんぶ できる 子」が うけた 点数と、こたえられない 問題 */
export function simulateGate(a: AssessmentDef, seed: number, arenaMode?: ArenaMode): { result: GateSimResult; problems: string[] } {
  const band = gradeBand(a.rangeEnd);
  const qs = buildTestQuestions(a, { seed, arenaMode });
  const problems: string[] = [];
  let ok = 0;
  for (const q of qs) {
    const d = questionDemands(q, band);
    if (canGradeChildAnswer(q, band)) ok++;
    const why = [d.broken, d.kanji && "漢字", d.reading && "英語を よむ", d.typing && band !== "write" && "タイプ"].filter(Boolean).join("・");
    // 3・4年の アリーナ「ひっき」は れんしゅう（ことば 1つの つづりは よい）
    const practiceSpell = arenaMode === "WRITING" && band === "letters" && q.type === "spell" && getItem(q.itemId)?.kind === "WORD" && !d.broken;
    if (why && !practiceSpell) problems.push(`${a.id} seed=${seed}${arenaMode ? ` ${arenaMode}` : ""} ${q.id}（${band}）: ${why}: ${describeQ(q)}`);
  }
  const score = qs.length ? ok / qs.length : 0;
  if (!arenaMode && qs.length && score < a.passRate) problems.push(`${a.id} seed=${seed}（${band}）: できる 子でも ${Math.round(score * 100)}%（合格ライン ${Math.round(a.passRate * 100)}%）`);
  return { result: { id: a.id, seed, band, score, passRate: a.passRate, questions: qs.length }, problems };
}

/** すべての ゲート（まとめ・ボス）と 復習クエスト × seed */
export function gateSimulationProblems(seeds: readonly number[]): { problems: string[]; results: GateSimResult[] } {
  const problems: string[] = [];
  const results: GateSimResult[] = [];
  for (const a of ASSESSMENTS) {
    if (a.kind !== "MINI" && a.kind !== "BOSS" && a.kind !== "DAILY_CHECK") continue;
    for (const seed of seeds) {
      const r = simulateGate(a, seed);
      problems.push(...r.problems);
      results.push(r.result);
    }
  }
  return { problems, results };
}

/** アリーナ（4つの モード）と お宝（1レッスン）: 1・2年は タイプ・よむ 問題なし。3・4年の タイプは「ひっき」の ことば 1つだけ */
export function practiceTestProblems(seeds: readonly number[]): { problems: string[]; tests: number } {
  const problems: string[] = [];
  let tests = 0;
  for (const a of ASSESSMENTS.filter((x) => x.kind === "ARENA")) {
    for (const mode of ["MIXED", "LISTENING", "WRITING"] as const) {
      for (const seed of seeds.slice(0, 1)) {
        problems.push(...simulateGate(a, seed, mode).problems);
        tests++;
      }
    }
  }
  for (const l of LESSONS) {
    const ids = itemsOfLesson(l).map((i) => i.id).slice(0, CURRICULUM_RULES.treasureQuestions);
    const a: AssessmentDef = { id: `treasure-${l.lessonNo}`, kind: "TREASURE", rangeStart: l.lessonNo, rangeEnd: l.lessonNo, questionCount: CURRICULUM_RULES.treasureQuestions, passRate: CURRICULUM_RULES.treasurePassRate, unlocksLesson: null };
    const band = gradeBand(l.lessonNo);
    const qs = buildTestQuestions(a, { seed: seeds[0] ?? 1, fixedItemIds: ids });
    for (const q of qs) if (!canGradeChildAnswer(q, band)) problems.push(`${a.id} ${q.id}（${band}）: こたえられない: ${describeQ(q)}`);
    tests++;
  }
  return { problems, tests };
}

/** レッスンの ながれ: 学校の ステップの 形・クイズ／スピードリスニングが その 学年で こたえられる */
export function lessonGradeProblems(l: LessonDef, seed = l.lessonNo): string[] {
  const out: string[] = [];
  const band = gradeBand(l.lessonNo);
  const where = `L${l.lessonNo}（${band}）`;
  const flow = buildLessonFlow(l, seed);
  const own = new Set(itemsOfLesson(l).map((i) => i.id));
  const near = new Map(itemsInRange(Math.max(1, l.lessonNo - 29), l.lessonNo).map((i) => [i.id, i]));
  for (const step of flow) {
    if (step.kind === "school_expressions") {
      const want = band === "listen" ? "listen" : band === "letters" ? "word" : "sentence";
      if (step.mode !== want) out.push(`${where}: 学校の ステップが ${step.mode}（${want} の はず）`);
      if (band === "listen") {
        if (step.itemIds.length && !(step.listen ?? []).length) out.push(`${where}: 「おとで えらぼう」が ない`);
        for (const p of step.listen ?? []) {
          if (p.options.length < 2) out.push(`${where}: 「おとで えらぼう」の 選択肢が ${p.options.length}`);
          if (!p.options.some((o) => o.id === p.answer)) out.push(`${where}: 「おとで えらぼう」の 正解が 選択肢に ない`);
          if (new Set(p.options.map((o) => o.text.trim().toLowerCase())).size !== p.options.length) out.push(`${where}: 「おとで えらぼう」に おなじ 英文`);
          for (const o of p.options) if (!near.has(o.id)) out.push(`${where}: 「おとで えらぼう」に まだ ならって いない 文 ${o.id}`);
          if (KANJI_RE.test(p.ja)) out.push(`${where}: 「おとで えらぼう」の いみに 漢字「${p.ja}」`);
        }
        if (step.wordItemIds?.length) out.push(`${where}: 1・2年に ことばを かく れんしゅう`);
      }
      if (band === "letters") {
        if (!(step.wordItemIds ?? []).length) out.push(`${where}: ことば 1つを かく れんしゅうが ない`);
        for (const id of step.wordItemIds ?? []) if (!own.has(id) || !id.includes("-W-")) out.push(`${where}: かく れんしゅうが その回の ことばで ない ${id}`);
      }
    }
    const qs = step.kind === "quiz" ? step.questions : step.kind === "speed_listening" ? step.rounds.flatMap((r) => r.questions) : [];
    for (const q of qs) {
      if (!canGradeChildAnswer(q, band)) {
        const d = questionDemands(q, band);
        out.push(`${where} ${step.kind} ${q.id}: こたえられない（${[d.broken, d.kanji && "漢字", d.reading && "英語を よむ", d.typing && "タイプ"].filter(Boolean).join("・")}）: ${describeQ(q)}`);
      }
    }
  }
  return out;
}

/** L1〜400 の 子どもむけの 日本語に 漢字が ない */
export function kidsKanjiProblems(l: LessonDef): string[] {
  if (l.lessonNo > KIDS_JA_MAX_LESSON) return [];
  return kidsJaStrings(l).filter((r) => KANJI_RE.test(r.get())).map((r) => `L${l.lessonNo} ${r.path}: 漢字「${r.get().slice(0, 40)}」`);
}
