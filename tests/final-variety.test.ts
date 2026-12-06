/**
 * FINAL 5（PLAN Work list 5）: 1〜4年の あそびかたの へんか・ボス クイズショー・シール・はじめての ひとこと
 */
import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { getLesson, itemsInRange, itemsOfLesson, LESSONS } from "@/lib/curriculum";
import { buildLessonFlow, type LessonStep } from "@/lib/curriculum/questions";
import { emmaSaysRounds, lessonVariety, QUIZ_SHOW_TITLE, VARIETY_LAST_LESSON } from "@/lib/curriculum/variety";
import { canPicture } from "@/lib/curriculum/emoji";
import { emojiKey } from "@/lib/curriculum/choiceMeaning";
import { LessonResponseSchema } from "@/lib/api/contracts";
import { STEP_HINTS } from "@/components/lesson/LessonGames";
import { GUIDE_SLIDES } from "@/components/common/FirstTimeGuide";
import { buildStickerIndex } from "../scripts/lib/stickerIndex";

const KANJI = /[㐀-鿿豈-﫿々〆]/u;
const step = <K extends LessonStep["kind"]>(n: number, kind: K) => buildLessonFlow(getLesson(n)!).find((s) => s.kind === kind) as Extract<LessonStep, { kind: K }>;

describe("FINAL 5: あそびかたの まわしかた", () => {
  it("ステップの じゅんばんと 数は かわらない（ゲート・ロボットの ため）", () => {
    for (const n of [1, 2, 3, 5, 10, 233, 400, 401, 799, 800, 801, 1200]) {
      const kinds = buildLessonFlow(getLesson(n)!).map((s) => s.kind);
      expect(kinds.slice(0, 4)).toEqual(["teacher_video", "flashcards", "tpr", "phonics"]);
      expect(kinds).toContain("quiz");
    }
  });

  it("L1 と 5・6年（L801〜）は いつもの かたち", () => {
    for (const n of [1, 801, 900, 1200]) {
      expect(lessonVariety(n)).toEqual({ cards: "cards", tpr: "drill", quiz: "check" });
      expect(step(n, "flashcards").game).toBeUndefined();
      expect(step(n, "tpr").game).toBeUndefined();
      expect(step(n, "quiz").show).toBeUndefined();
    }
  });

  it("1〜4年は おなじ かたちが 3日 いじょう つづかない・どの あそびかたも でる", () => {
    const sig = (n: number) => { const v = lessonVariety(n); return `${v.cards}/${v.tpr}/${v.quiz}`; };
    for (let n = 2; n <= VARIETY_LAST_LESSON - 2; n++) expect(new Set([sig(n), sig(n + 1), sig(n + 2)]).size).toBeGreaterThan(1);
    const all = Array.from({ length: VARIETY_LAST_LESSON }, (_, i) => lessonVariety(i + 1));
    for (const c of ["cards", "mystery", "find"]) expect(all.some((v) => v.cards === c)).toBe(true);
    for (const q of ["check", "quiz_show", "treasure", "boss_show"]) expect(all.some((v) => v.quiz === q)).toBe(true);
    expect(all.filter((v) => v.tpr === "emma_says").length).toBeGreaterThan(300);
  });

  it("find は え に できて えが かさならない ことばが 3〜6 こ（たりない ときは いつもの カード）", () => {
    let finds = 0;
    for (const l of LESSONS.filter((x) => x.lessonNo <= VARIETY_LAST_LESSON)) {
      const s = step(l.lessonNo, "flashcards");
      if (s.game !== "find") continue;
      finds++;
      const items = itemsOfLesson(l);
      const its = s.findIds!.map((id) => items.find((i) => i.id === id)!);
      expect(its.length).toBeGreaterThanOrEqual(3);
      expect(its.length).toBeLessThanOrEqual(6);
      expect(its.every((i) => canPicture(i) && s.itemIds.includes(i.id))).toBe(true);
      expect(new Set(its.map((i) => emojiKey(i.emoji))).size).toBe(its.length);
    }
    expect(finds).toBeGreaterThan(150);
  });

  it("エマせんせいが いったら: めいれいが 2つ いじょう・さいしょは エマせんせい・ひっかけ 1つ いじょう", () => {
    for (const l of LESSONS.filter((x) => x.lessonNo <= VARIETY_LAST_LESSON)) {
      const s = step(l.lessonNo, "tpr");
      if (s.game !== "emma_says") continue;
      expect(s.itemIds.length).toBeGreaterThanOrEqual(2);
      const r = emmaSaysRounds(s.itemIds, l.lessonNo);
      expect(r[0].who).toBe("emma");
      expect(r.some((x) => x.who === "birimo")).toBe(true);
      expect(r.filter((x) => x.who === "emma").map((x) => x.id).sort()).toEqual([...s.itemIds].sort());
    }
  });

  it("ボス クイズショー（5かいめ）: この 5かいの ことばから・きょうの ことばも 入る・問題の 数は おなじ", () => {
    for (const n of [5, 10, 200, 395, 400, 405, 800]) {
      const q = step(n, "quiz");
      expect(q.show).toBe("boss_show");
      const range = new Set([...itemsInRange(n - 4, n)].map((i) => i.id));
      const today = new Set(itemsOfLesson(getLesson(n)!).map((i) => i.id));
      expect(q.questions.length).toBe(8);
      expect(q.questions.every((x) => range.has(x.itemId))).toBe(true);
      expect(q.questions.some((x) => today.has(x.itemId))).toBe(true);
      expect(q.questions.some((x) => !today.has(x.itemId))).toBe(true);
    }
  });

  it("サーバーの 返事の 形（contracts）を とおる", () => {
    for (const n of [2, 3, 4, 5, 6]) {
      const lesson = getLesson(n)!;
      const parsed = LessonResponseSchema.parse({ lesson, teacher: { name: "Ms. Emma", nameJa: "エマ先生" }, items: itemsOfLesson(lesson), steps: buildLessonFlow(lesson) });
      const fc = parsed.steps.find((s) => s.kind === "flashcards");
      expect(fc && "game" in fc ? fc.game : undefined).toBe(step(n, "flashcards").game);
    }
  });
});

describe("FINAL 5: シール・はじめての ひとこと（かな だけ）", () => {
  it("content/stickers.json が 最新・L1〜800 ぜんぶ・L400 までは 漢字なし", () => {
    const rows = buildStickerIndex();
    const file = readFileSync(path.resolve(__dirname, "..", "content", "stickers.json"), "utf8").replace(/\r\n/g, "\n");
    expect(file).toBe(JSON.stringify(rows) + "\n");
    expect(rows.length).toBe(VARIETY_LAST_LESSON);
    for (const [n, , , ja] of rows) if (n <= 400) expect(ja).not.toMatch(KANJI);
  });

  it("ひとこと・チュートリアル・クイズの 見出しは かな", () => {
    for (const t of [...Object.values(STEP_HINTS), ...GUIDE_SLIDES.map((s) => s.text), ...Object.values(QUIZ_SHOW_TITLE)]) expect(t).not.toMatch(KANJI);
  });

  it("新しい 画面の 文に 漢字が ない（L400 までの 子も みる）", () => {
    for (const f of ["src/components/lesson/LessonGames.tsx", "src/components/common/FirstTimeGuide.tsx", "src/app/stickers/page.tsx"]) {
      const src = readFileSync(path.resolve(__dirname, "..", f), "utf8");
      // コメント・import を のぞいた JSX の 文字だけ
      const text = src.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, "").replace(/^import .*$/gm, "");
      const jaStrings = text.match(/["'`>][^"'`<>{}]*[ぁ-んァ-ヶ][^"'`<>{}]*["'`<]/g) ?? [];
      for (const s of jaStrings) expect(s, `${f}: ${s}`).not.toMatch(KANJI);
    }
  });
});
