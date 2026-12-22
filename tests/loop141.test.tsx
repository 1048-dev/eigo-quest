/**
 * 改善ループ 141（C: の あきが 1.25 GB で ビルド なし。コードと テストだけ）:
 *  1. テストの かなモードは 出題の ときの もの（start の 返事の kana）を さいてんでも つかう。電波なしの 出題も kana つき
 *     （まえは 電波なしの 出題・「きろくしないで さいてんだけ」が kana なしで つくりなおし、ただしい こたえが ×に なった）
 *  2. スピードリスニングの「きこえた ことばは どれ？」（かなモード）は ながい 時間
 *  3. フォニックスの まんなかの 字（display）の 漢字も みる・かえた 問題の おてほんの 音は その ことば
 *  4. ことばカードの いみ（items[].ja）も かなモードでは 漢字なら 出さない
 *  5. 5・6年の「きいて よもう」（L801〜）の 問題文・こたえも かなモードでは 漢字なし
 *  6. としょかん・シールちょうの 日本語も かなモードでは 漢字なら 出さない
 *  7. よる 0時を またいだ レッスンは はじめた 日で かぞえる
 *  8. とちゅうの レッスンは 6日 のこす（4日の 旅行の あとでも つづきから）
 *  9. 保護者の 週の ようす: へった 週に「先週より -3回」と 出さない・LINE の「連続: 0日」
 */
import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { ASSESSMENTS, LESSONS, getLesson } from "@/lib/curriculum";
import { buildLessonFlow, buildTestQuestions } from "@/lib/curriculum/questions";
import { buildPassage } from "@/lib/curriculum/passage";
import { offlineTestStart, offlineTestSubmit } from "@/lib/offline/tests";
import { hasKanji } from "@/lib/kana";
import { lessonForChild } from "@/lib/kana/lessonForChild";
import { KanaModeProvider } from "@/lib/kana/KanaMode";
import { StoryQuiz } from "@/components/library/StoryQuiz";
import { lessonStudyDay, MIDNIGHT_LESSON_MS } from "@/lib/services/progressService";
import { LESSON_RESUME_MS } from "@/lib/offline/lessonResume";
import { trendJa } from "@/components/parent/WeeklyPanel";
import { summaryLinesJa } from "@/lib/report/monthlyReport";

const src = (p: string) => readFileSync(p, "utf8").replace(/\r\n/g, "\n");

describe("loop141 テストの かなモードは 出題と さいてんで おなじ", () => {
  it("電波なしの 出題は kana つき・おなじ kana で さいてんすると ぜんぶ ⭕（ちがう kana だと ずれる）", () => {
    const a = ASSESSMENTS.find((x) => x.kind === "BOSS" && x.rangeEnd > 600)!;
    const s = offlineTestStart(a.id, { kana: true });
    expect(s.kana).toBe(true);
    expect(JSON.stringify(s.questions.map((q) => [q.id, q.promptJa]))).toBe(JSON.stringify(buildTestQuestions(a, { seed: s.seed, kana: true }).map((q) => [q.id, q.promptJa])));
    // kana で 問題が かわる seed（start の seed は 時刻 なので ここでは きまった seed で さいてん）
    const seed = [...Array(40).keys()].map((i) => 1000 + i).find((x) => JSON.stringify(buildTestQuestions(a, { seed: x, kana: true })) !== JSON.stringify(buildTestQuestions(a, { seed: x })))!;
    expect(seed).toBeDefined();
    const qs = buildTestQuestions(a, { seed, kana: true });
    const answers = qs.map((q) => ({ questionId: q.id, value: q.answer }));
    const ok = offlineTestSubmit(a.id, { seed, answers, kana: true });
    const graded = ok.feedback.filter((f) => qs.find((q) => q.id === f.questionId)?.type !== "speak");
    expect(graded.every((f) => f.correct)).toBe(true);
    const off = offlineTestSubmit(a.id, { seed, answers, kana: false });
    expect(off.score).toBeLessThan(ok.score);
    expect(offlineTestStart(a.id, {}).kana).toBe(false);
  });

  it("画面は start の kana を おくり、サーバーは それを つかう（なければ いまの 子の kana）", () => {
    const r = src("src/components/test/TestRunner.tsx");
    expect(r).toContain("loadOfflineTestStart(assessmentId, { arenaMode: mode, kana: kanaRef.current })");
    // loop147: その あとに minLesson
    expect(r).toContain("askedKeys, kana: s.kana, minLesson: s.offline ? s.minLesson : undefined })");
    expect(r).toContain("{ seed: s.seed, kana: s.kana, minLesson: s.offline ? s.minLesson : undefined, arenaMode,");
    const ps = src("src/lib/services/progressService.ts");
    expect(ps).toContain('const kana = typeof input.kana === "boolean" ? input.kana : await kanaForUser(userId, now);');
    expect(ps).toContain("return { ok: true as const, assessment: a, seed, kana, questions };");
    expect(src("src/app/api/tests/[assessmentId]/start/route.ts")).toContain("kana: r.kana,");
    expect(src("src/app/api/tests/[assessmentId]/submit/route.ts")).toContain("kana: z.boolean().optional(),");
    expect(src("src/lib/api/contracts.ts")).toContain("kana: z.boolean().optional().catch(undefined),");
  });
});

describe("loop141 1・2年（かなモード）の L401〜", () => {
  const upper = LESSONS.filter((x) => x.lessonNo > 400);

  it("スピードリスニングの 4つの 英語を きく 問題は ながい 時間・クイズの display に 漢字なし・かえた フォニックスの 音は その ことば", () => {
    const bad: string[] = [];
    let longOnes = 0;
    for (const l of upper) {
      const steps = buildLessonFlow(l, l.lessonNo, { kana: true });
      for (const s of steps) {
        if (s.kind === "speed_listening") for (const r of s.rounds) for (const q of r.questions) {
          if (q.type === "expression_choose") { longOnes++; if (Math.round(7500 / r.rate) !== q.timeLimitMs) bad.push(`L${l.lessonNo} speed ${q.timeLimitMs}`); }
        }
        if (s.kind === "quiz") for (const q of s.questions) {
          if (hasKanji(q.display ?? "")) bad.push(`L${l.lessonNo} display ${q.display}`);
          if (q.type === "phonics_sound" && q.promptJa.startsWith("きこえた") && (q.choices ?? []).every((c) => c.audio)) {
            const right = q.choices?.find((c) => c.id === q.answer);
            if (!right || right.audio !== q.audioText) bad.push(`L${l.lessonNo} audio ${q.audioText} / ${right?.audio}`);
          }
        }
      }
    }
    expect(bad.slice(0, 10)).toEqual([]);
    expect(longOnes).toBeGreaterThan(0);
  });

  it("ことばカードの いみ（items[].ja）は 漢字なら 出さない・かなの いみ と 3〜6年は そのまま", () => {
    const data = { items: [{ id: "a", text: "friend", ja: "友だち" }, { id: "b", text: "dog", ja: "いぬ" }] };
    expect(lessonForChild(data, true).items.map((i) => i.ja)).toEqual(["", "いぬ"]);
    expect(lessonForChild(data, false)).toBe(data);
    expect(src("src/components/lesson/LessonGames.tsx")).toContain("{target.ja ? <> ＝ {target.ja}</> : \"\"}");
  });

  it("「きいて よもう」（L801〜）は かなモードで 漢字なし・ほかの 子は かわらない", () => {
    const sceneOf = (n: number) => getLesson(n)?.conversation?.sceneJa;
    const bad: string[] = [];
    let p2 = 0;
    for (const l of LESSONS.filter((x) => x.lessonNo >= 801)) {
      const p = buildPassage(l, sceneOf, { kana: true });
      if (!p) continue;
      for (const q of p.questions) {
        if ([q.promptJa, q.explanationJa, ...q.choices.map((c) => c.label)].some((t) => hasKanji(t))) bad.push(`L${l.lessonNo} ${q.id}`);
        if (!q.choices.some((c) => c.id === q.answer)) bad.push(`L${l.lessonNo} ${q.id} answer`);
        if (q.id === "p2") p2++;
      }
      expect(JSON.stringify(buildPassage(l, sceneOf, { kana: false }))).toBe(JSON.stringify(buildPassage(l, sceneOf)));
    }
    expect(bad.slice(0, 10)).toEqual([]);
    expect(p2).toBeGreaterThan(100);
  });

  it("としょかんの クイズの 日本語は かなモードで 漢字なら 出さない（シール・話の 題・やくも）", () => {
    const qs = [{ q: "Where is the cat?", qJa: "ねこは 何処？", choices: ["box", "bed"], answer: 0 }] as never;
    const html = (kana: boolean) => renderToStaticMarkup(createElement(KanaModeProvider, { fixed: { kana, currentLesson: 650, schoolGrade: kana ? 2 : 5 }, children: createElement(StoryQuiz, { questions: qs, onDone: () => {} }) }));
    expect(html(true)).not.toContain("何処");
    expect(html(false)).toContain("何処");
    expect(src("src/components/library/ReadAlong.tsx")).toContain("contentJaForChild(l.ja, kana)");
    expect(src("src/components/library/StoryView.tsx")).toContain("contentJaForChild(story.titleJa, kana)");
    expect(src("src/app/library/page.tsx")).toContain("contentJaForChild(pick.titleJa, kana)");
    expect(src("src/app/stickers/page.tsx")).toContain("contentJaForChild(picked.ja, kana)");
  });
});

describe("loop141 休んだ 子・夜の 0時", () => {
  it("23:40 に はじめて 0:10 に おわった レッスンは まえの 日", () => {
    const now = new Date("2027-01-01T00:10:00+09:00");
    expect(lessonStudyDay(now, 30 * 60_000)).toBe("2026-12-31");
    expect(lessonStudyDay(now, 5 * 60_000)).toBe("2027-01-01");
    expect(lessonStudyDay(now, MIDNIGHT_LESSON_MS + 1)).toBe("2027-01-01");
    expect(lessonStudyDay(now)).toBe("2027-01-01");
    const ps = src("src/lib/services/progressService.ts");
    expect(ps).toContain("const today = input.retry ? retryStudyDay(now, input.sinceStartMs, await trustedFinishMs(userId, lessonNo, now, input.sinceStartMs, input.sinceFinishMs)) : lessonStudyDay(now, input.sinceStartMs);"); // loop148・149
    // loop150: もどさない まま、まだ かぞえて いない きのう だけ うめる（fillStreakGap は lastStudyDate を かえない）
    expect(ps).toContain("if (u.lastStudyDate && u.lastStudyDate > today) return fillStreakGap(tx, userId, today, u);");
  });

  it("とちゅうの レッスンは 6日 のこす（サーバーの 7日 より みじかい）", () => {
    expect(LESSON_RESUME_MS).toBe(6 * 24 * 3600_000);
    expect(src("src/app/api/lessons/[lessonNo]/complete/route.ts")).toContain("max(7 * 24 * 3600_000)");
  });

  it("へった 週は「先週は N回」・LINE の 連続が 0 なら 最長だけ", () => {
    expect(trendJa(3, 6)).toBe("先週は 6回");
    expect(trendJa(7, 6)).toBe("先週より +1回");
    expect(trendJa(6, 6)).toBe("先週と同じ");
    const base = { monthLabelJa: "12月", lessonsThisMonth: 9, studyDaysThisMonth: 8, world: 2, worldNameJa: "x", longestStreak: 7 };
    expect(summaryLinesJa({ ...base, streakDays: 0 } as never)[1]).toBe("最長連続: 7日");
    expect(summaryLinesJa({ ...base, streakDays: 2 } as never)[1]).toBe("連続: 2日（最長 7日）");
  });
});
