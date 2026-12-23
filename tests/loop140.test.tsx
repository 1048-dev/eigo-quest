/**
 * 改善ループ 140（C: の あきが 1.3 GB で ビルド なし。コードと テストだけ）:
 *  1. 1・2年（かなモード）の 子には、サーバーで 漢字の いみを えらぶ 問題（meaning_choose・expression_choose）・
 *     漢字の 問題文の フォニックス・タイプ（spell）を 出さない（絵を えらぶ／きいた 英語を えらぶ 問題に かえる）
 *  2. キーキャップ（1️⃣）の うごきも 絵だけ
 *  3. 暗証番号の 1日 40回も 端末ごと（保護者 ぜんたいは 100回）
 *  4. 「おとで えらぼう」は かなモードで 漢字の いみなら「🔊 おてほん」と おなじ ものを えらぶ（まえは ぜんぶ きえた）
 *  5. ことばの リストの しるしは ①②③（選択肢の 🔊 1・2・3 と まぎれない）
 *  6. まとめの ふきだしの かわりの ことばを ばめんごとに
 *  7. さいごの きろくを おくる まえに 端末に のこす（タブが すてられても「もういちど おくる」から）
 *  8. 電波が もどった ときの やりなおしは 毎回（まえは 1回だけ）
 *  9. しょうかんの 返事が きえた あとは ずかんと コインを 読みなおしてから
 * 10. かいわの チャンクが とれない ときは「もういちど／きょうは とばす」の カード（まえは error.tsx → オフラインの ページ）
 */
import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { ASSESSMENTS, LESSONS } from "@/lib/curriculum";
import { buildLessonFlow, buildTestQuestions, type Question } from "@/lib/curriculum/questions";
import { choiceLabelForChild, promptJaForChild, PROMPT_KANA_FALLBACK } from "@/lib/kana/gradeKanji";
import { hasKanji } from "@/lib/kana";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { KanaModeProvider } from "@/lib/kana/KanaMode";
import { ListenPicks } from "@/components/lesson/LessonSteps";
import { recapBubbleFallback } from "@/lib/recap/script";
import { pinDayLimiter, pinKeys, pinParentDayLimiter, resetAllLimiters } from "@/lib/auth/rateLimit";
import { parseLessonUnsent, LESSON_UNSENT_MS } from "@/lib/offline/lessonResume";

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
  }, 120_000); // ループ 179: ひとりで 17 びょう。PC が おもい ときの shard で 30 びょうを こえた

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
    // loop141: さいてんは 出題の ときの kana（画面が おくる）を さきに つかう
    expect(ps.match(/const kana = await kanaForUser\(userId, now\);/g)?.length).toBe(1);
    expect(ps).toContain('const kana = typeof input.kana === "boolean" ? input.kana : await kanaForUser(userId, now);');
    expect(ps).toMatch(/buildTestQuestions\(a, \{ seed, memories, now, arenaMode: opts\.arenaMode, fixedItemIds, kana \}\)/);
    // loop147: その あとに minLesson
    expect(ps).toMatch(/askedKeys: input\.askedKeys, kana, minLesson: input\.minLesson \}\)/);
    expect(src("src/app/api/lessons/[lessonNo]/route.ts")).toMatch(/buildLessonFlow\(lesson, lesson\.lessonNo, \{ kana: await kanaForUser\(userId\) \}\)/);
  });
});

describe("loop140 そのほか", () => {
  it("キーキャップの うごきも 絵だけ", () => {
    expect(choiceLabelForChild("1️⃣ 1本の 指を 立てて。", "tpr_reflex", true)).toBe("1️⃣");
  });

  it("暗証番号の 1日の 上限は 端末ごと 40回・保護者 ぜんたいは 100回", async () => {
    resetAllLimiters();
    const kid = pinKeys("p1", "s-kid");
    const mom = pinKeys("p1", "s-mom");
    for (let i = 0; i < 40; i++) expect((await pinDayLimiter.hit(kid.device)).ok).toBe(true);
    expect((await pinDayLimiter.hit(kid.device)).ok).toBe(false);
    expect((await pinDayLimiter.hit(mom.device)).ok).toBe(true);
    for (let i = 0; i < 100; i++) expect((await pinParentDayLimiter.hit(kid.parent)).ok).toBe(true);
    expect((await pinParentDayLimiter.hit(kid.parent)).ok).toBe(false);
    resetAllLimiters();
    const r = src("src/app/api/parent/reset-pin/route.ts");
    for (const x of ["pinDayLimiter.reset(keys.device)", "pinParentDayLimiter.reset(keys.parent)"]) expect(r).toContain(x);
  });

  it("おとで えらぼう: かなモードの 漢字の いみは 出さず「🔊 おてほん」・リストは ①②", () => {
    const items = [{ id: "e1", text: "Nice to meet you.", ja: "初めまして。", kind: "EXPRESSION" }, { id: "e2", text: "See you.", ja: "またね。", kind: "EXPRESSION" }] as never;
    const picks = [{ itemId: "e1", ja: "初めまして。", answer: "e1", options: [{ id: "e1", text: "Nice to meet you." }, { id: "e2", text: "See you." }] }];
    const html = (kana: boolean) => renderToStaticMarkup(createElement(KanaModeProvider, { fixed: { kana, currentLesson: 450, schoolGrade: kana ? 1 : 5 }, children: createElement(ListenPicks, { items, picks, onDone: () => {} }) }));
    const k = html(true);
    expect(hasKanji(k)).toBe(false);
    expect(k).toContain("おてほんと おなじ えいごは どれ？");
    expect(k).toContain("listen-model");
    expect(k).toContain("🔊 ①");
    expect(k).toContain("🔊 またね。");
    const g5 = html(false);
    expect(g5).toContain("「初めまして。」は どれ？");
    expect(g5).not.toContain("listen-model");
  });

  it("まとめの ふきだしの かわりは ばめんごと", () => {
    expect(recapBubbleFallback({ section: "intro" } as never, 450)).toBe("きょうの まとめだよ！ Lesson 450");
    expect(recapBubbleFallback({ section: "conversation" } as never, 450)).toBe("つぎは「かいわ」だよ！");
    expect(recapBubbleFallback({ section: "outro" } as never, 450)).toBe("きょうも よく がんばったね！");
    expect(recapBubbleFallback({ section: "words", en: "dog" } as never, 450)).toBe("🔊 よく きいてね！");
    expect(src("src/components/recap/RecapPlayer.tsx")).toContain("recapBubbleFallback(seg, script.lessonNo)");
  });

  it("おくれなかった さいごの きろくを 端末に のこす（6時間・ほかの 子・ほかの レッスンは つかわない）", () => {
    const now = 1_800_000_000_000;
    const v = { ref: "r1", lessonNo: 12, logs: [], speedBest: 0.5, quizScore: 1, conversationFinished: true, startedAt: now - 1_000_000, at: now - 1000 };
    expect(parseLessonUnsent(JSON.stringify(v), { ref: "r1", lessonNo: 12 }, now)?.startedAt).toBe(now - 1_000_000);
    expect(parseLessonUnsent(JSON.stringify(v), { ref: "r2", lessonNo: 12 }, now)).toBeNull();
    expect(parseLessonUnsent(JSON.stringify(v), { ref: "r1", lessonNo: 13 }, now)).toBeNull();
    expect(parseLessonUnsent(JSON.stringify({ ...v, at: now - LESSON_UNSENT_MS - 1 }), { ref: "r1", lessonNo: 12 }, now)).toBeNull();
    expect(parseLessonUnsent("{bad", { ref: "r1", lessonNo: 12 }, now)).toBeNull();
    const p = src("src/components/lesson/LessonPlayer.tsx");
    expect(p).toMatch(/else saveLessonUnsent\(\{ ref: resumeId\.ref, lessonNo: lesson\.lessonNo/);
    expect(p.match(/clearLessonUnsent\(resumeId\.ref\)/g)?.length).toBe(3);
    expect(p).toContain("const u = loadLessonUnsent({ ref: resumeId.ref, lessonNo: lesson.lessonNo });");
  });

  it("電波が もどった ときの やりなおしは 毎回・しょうかんは 読みなおし・かいわの チャンクは カード", () => {
    const o = src("src/components/common/OnlineRetry.tsx");
    expect(o).not.toContain("once: true");
    expect(o).toContain('window.addEventListener("online", h);');
    const g = src("src/app/gacha/page.tsx");
    expect(g).toContain("if (stale.current) {");
    expect(g).toContain("stale.current = true; setMsg(LOST_REPLY_JA)");
    expect(g).toContain('document.addEventListener("visibilitychange", h);');
    // loop142: next/dynamic を やめ、カードの「もういちど」で ページを 読みなおさず また よむ
    expect(src("src/components/lesson/LessonPlayer.tsx")).toContain("if (failed) return <ConversationUnavailable onDone={props.onDone} onRetry={() => { manual.current = true; setTryNo((n) => n + 1); }} />;"); // loop144: 読みなおしは「もういちど」だけ
  });
});
