/**
 * 改善ループ 140（C: の あきが 1.3 GB で ビルド なし。コードと テストだけ）:
 *  1. 1・2年（かなモード）の 子には、サーバーで 漢字の いみを えらぶ 問題（meaning_choose・expression_choose）・
 *     漢字の 問題文の フォニックス・タイプ（spell）を 出さない（絵を えらぶ／きいた 英語を えらぶ 問題に かえる）
 */
import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { ASSESSMENTS, LESSONS } from "@/lib/curriculum";
import { buildLessonFlow, buildTestQuestions, type Question } from "@/lib/curriculum/questions";
import { choiceLabelForChild, promptJaForChild, PROMPT_KANA_FALLBACK } from "@/lib/kana/gradeKanji";
import { hasKanji } from "@/lib/kana";

const src = (p: string) => readFileSync(p, "utf8").replace(/\r\n/g, "\n");

/** かなモードの 画面に 出る 文字（QuestionView の 見せかた）に 漢字が あるか。こたえに ひつような 文が きえて いないか */
function shown(q: Question): { kanji: boolean; erased: boolean } {
  const prompt = promptJaForChild(q.promptJa, true) ?? "";
  const labels = (q.choices ?? []).map((c) => choiceLabelForChild(c.label, q.type, true));
  return { kanji: hasKanji(prompt) || labels.some(hasKanji), erased: prompt === PROMPT_KANA_FALLBACK };
}

describe("loop140 1・2年の 子の 問題（サーバー）", () => {
  it("L401〜1200 の レッスンの クイズ・スピードリスニングに 漢字が ない（こたえの 文も きえない）", async () => {
    const bad: string[] = [];
    let swapped = 0;
    for (const l of LESSONS.filter((x) => x.lessonNo > 400)) {
      const steps = buildLessonFlow(l, l.lessonNo, { kana: true });
      const plain = buildLessonFlow(l, l.lessonNo);
      const qs = steps.flatMap((s) => (s.kind === "quiz" ? s.questions : s.kind === "speed_listening" ? s.rounds.flatMap((r) => r.questions) : []));
      const ps = plain.flatMap((s) => (s.kind === "quiz" ? s.questions : s.kind === "speed_listening" ? s.rounds.flatMap((r) => r.questions) : []));
      expect(qs.length).toBe(ps.length);
      qs.forEach((q, i) => {
        const r = shown(q);
        if (r.kanji || r.erased) bad.push(`L${l.lessonNo} ${q.type} ${q.promptJa}`);
        if (q.type === "spell") bad.push(`L${l.lessonNo} spell`);
        if (q.answer && q.choices && !q.choices.some((c) => c.id === q.answer)) bad.push(`L${l.lessonNo} answer`);
        if (q.promptJa !== ps[i].promptJa) swapped++;
      });
    }
    expect(bad.slice(0, 10)).toEqual([]);
    expect(swapped).toBeGreaterThan(500);
  });

  it("テスト（まとめ・ボス・アリーナ・ふくしゅう）も おなじ seed なら 出題と さいてんで おなじ 問題・漢字なし", () => {
    const bad: string[] = [];
    for (const a of ASSESSMENTS.filter((x) => x.rangeEnd > 400)) {
      for (const arenaMode of a.kind === "ARENA" ? (["MIXED", "WRITING", "LISTENING"] as const) : [undefined]) {
        const o = { seed: 12345 + a.rangeEnd, kana: true, arenaMode };
        const q1 = buildTestQuestions(a, o);
        const q2 = buildTestQuestions(a, o);
        expect(JSON.stringify(q2)).toBe(JSON.stringify(q1));
        for (const q of q1) {
          if (q.type === "speak") continue;
          const r = shown(q);
          if (r.kanji || r.erased || q.type === "spell") bad.push(`${a.id}/${arenaMode ?? "-"} ${q.type} ${q.promptJa}`);
        }
      }
    }
    expect(bad.slice(0, 10)).toEqual([]);
  });

  it("かなモードで ない 子・L400 までは いままでと おなじ 問題", () => {
    for (const n of [1, 57, 200, 333, 400]) {
      const l = LESSONS.find((x) => x.lessonNo === n)!;
      const a = JSON.stringify(buildLessonFlow(l, n, { kana: true }).filter((s) => s.kind === "quiz").map((s) => (s.kind === "quiz" ? s.questions.map((q) => [q.promptJa, q.choices?.map((c) => c.label)]) : [])));
      const b = JSON.stringify(buildLessonFlow(l, n).filter((s) => s.kind === "quiz").map((s) => (s.kind === "quiz" ? s.questions.map((q) => [q.promptJa, q.choices?.map((c) => c.label)]) : [])));
      expect(a).toBe(b);
    }
  });

  it("サーバーの レッスン・テストの 出題と さいてんは 子の かなモードを つかう", () => {
    const ps = src("src/lib/services/progressService.ts");
    expect(ps.match(/const kana = await kanaForUser\(userId, now\);/g)?.length).toBe(2);
    expect(ps).toMatch(/buildTestQuestions\(a, \{ seed, memories, now, arenaMode: opts\.arenaMode, fixedItemIds, kana \}\)/);
    expect(ps).toMatch(/askedKeys: input\.askedKeys, kana \}\)/);
    expect(src("src/app/api/lessons/[lessonNo]/route.ts")).toMatch(/buildLessonFlow\(lesson, lesson\.lessonNo, \{ kana: await kanaForUser\(userId\) \}\)/);
  });
});
