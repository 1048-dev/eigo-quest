/**
 * 改善ループ 118（PLAN「Update Dec 20 Emma motion」A の のこり）: クイズで こたえた あと の エマ先生（EmmaReact）。
 */
import { describe, expect, it } from "vitest";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { getLesson } from "@/lib/curriculum";
import { buildLessonFlow, type Question } from "@/lib/curriculum/questions";
import { emmaReactionPool } from "@/lib/teacher/emmaPose";
import { EMMA_BUST, EmmaReact, emmaReactPose } from "@/components/lesson/EmmaReact";
import { QuizRun } from "@/components/lesson/LessonSteps";

const ROOT = process.cwd();
const quizOf = (n: number): Question[] => {
  const s = buildLessonFlow(getLesson(n)!).find((x) => x.kind === "quiz") as { questions: Question[] } | undefined;
  return s!.questions;
};

describe("改善ループ 118: クイズの あとの エマ先生", () => {
  it("せいかい → ほめる ポーズ・まちがい → おしい！／がんばれ（つづけて おなじ 絵に ならない）", () => {
    for (let i = 0; i < 12; i++) {
      expect(emmaReactionPool(true)).toContain(emmaReactPose(true, i));
      expect(["so_close", "encourage", "calm_smile"]).toContain(emmaReactPose(false, i)); // 改善ループ 126: しずかな えがお
      expect(emmaReactPose(true, i)).not.toBe(emmaReactPose(true, i + 1));
      expect(emmaReactPose(false, i)).not.toBe(emmaReactPose(false, i + 1));
    }
  });

  it("切りぬきの 四角は 立ち絵（470×800）の なか・ポーズの 絵は ぜんぶ ある", async () => {
    expect(EMMA_BUST.x + EMMA_BUST.size).toBeLessThanOrEqual(470);
    expect(EMMA_BUST.y + EMMA_BUST.size).toBeLessThanOrEqual(800);
    for (const p of [...emmaReactionPool(true), ...emmaReactionPool(false)]) {
      const f = path.join(ROOT, "public", "art", "characters", `emma-${p}.webp`);
      expect(existsSync(f), p).toBe(true);
      const m = await sharp(f).metadata();
      expect([m.width, m.height], p).toEqual([470, 800]);
    }
  });

  it("EmmaReact は 四角の なかに 立ち絵を ずらして 出す", () => {
    const html = renderToStaticMarkup(createElement(EmmaReact, { ok: false, seed: 0, size: 66 }));
    expect(html).toContain('data-pose="so_close"');
    expect(html).toContain("/art/characters/emma-so_close.webp");
    expect(html).toContain("width:66px");
    expect(html).toContain("width:94px"); // 470 × 66/330
    expect(html).toContain("left:-14px"); // 70 × 66/330
  });

  it("クイズ（QuizRun）の ⭕・❌ の よこに エマ先生が 出る", () => {
    const qs = quizOf(5);
    const ng = renderToStaticMarkup(createElement(QuizRun, { questions: qs, onDone: () => {}, initial: { index: 1, flash: { ok: false, explain: "こたえは X" } } }));
    expect(ng).toContain('data-testid="emma-react"');
    expect(ng).toContain('data-pose="encourage"'); // index 1 → 2 つめ
    expect(ng).toContain("❌ こたえは X");
    expect(ng).toContain('data-testid="quiz-go-on"');
    const ok = renderToStaticMarkup(createElement(QuizRun, { questions: qs, onDone: () => {}, initial: { index: 0, flash: { ok: true, explain: "" } } }));
    expect(ok).toContain('data-pose="clap"');
    expect(ok).toContain("⭕ せいかい！");
    const none = renderToStaticMarkup(createElement(QuizRun, { questions: qs, onDone: () => {}, initial: { index: 0 } }));
    expect(none).not.toContain("emma-react");
    // こたえる まえに 2 まい（せいかい clap・まちがい so_close）を さきに よむ
    expect(none).toMatch(/<link rel="preload"[^>]*href="\/art\/characters\/emma-clap\.webp"/);
    expect(none).toMatch(/<link rel="preload"[^>]*href="\/art\/characters\/emma-so_close\.webp"/);
    expect(none).not.toContain("emma-cheer.webp");
  });

  it("話す 口の 絵: point_up・present を たして 9 ポーズ（話す 時間の 約 93%）", async () => {
    const { EMMA_MOUTH } = await import("@/lib/art/emmaMouthManifest");
    const { hasEmmaMouth } = await import("@/lib/teacher/emmaMouth");
    expect(hasEmmaMouth("point_up")).toBe(true);
    expect(hasEmmaMouth("present")).toBe(true);
    expect(Object.keys(EMMA_MOUTH).length).toBe(10); // 改善ループ 126: picture_card
    const html = renderToStaticMarkup(createElement((await import("@/components/teacher/EmmaAnimated")).EmmaPhoto, { gesture: "talk", pool: ["present"], seed: 0, talking: true, getViseme: () => "a" as never }));
    expect(html).toContain("/art/characters/mouth/emma-present-a.webp");
  });

  it("LessonSteps の 3 か所（ListenPicks・PassageReading・QuizRun）で つかう", () => {
    const src = readFileSync(path.join(ROOT, "src/components/lesson/LessonSteps.tsx"), "utf8");
    expect(src.match(/<EmmaReact /g)?.length).toBe(3);
  });
});
