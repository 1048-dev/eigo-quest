/**
 * 改善ループ 119（PLAN「Update Dec 20 Emma motion」A「ばめんで ポーズを えらぶ」）:
 * エマ先生の 上半身（EmmaBust）を うごこう（EmmaSays）・テストの けっか・まちがいの れんしゅうの おわり・ちからだめしの けっか にも。
 */
import { describe, expect, it } from "vitest";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { emmaSaysRounds } from "@/lib/curriculum/variety";
import { pickEmmaPose } from "@/lib/teacher/emmaPose";
import { EMMA_SAYS_TURN_POOL, EmmaBust, EmmaResult, emmaResultLine, emmaResultPool } from "@/components/lesson/EmmaReact";
import { EmmaSays } from "@/components/lesson/LessonGames";

const ROOT = process.cwd();
const read = (f: string) => readFileSync(path.join(ROOT, f), "utf8");

describe("改善ループ 119: エマ先生の ポーズを ほかの ばしょにも", () => {
  it("あたらしい なかまの ポーズの 絵は ぜんぶ ある（470×800）", async () => {
    for (const p of new Set([...EMMA_SAYS_TURN_POOL, ...emmaResultPool(true), ...emmaResultPool(false), "idle" as const])) {
      const f = path.join(ROOT, "public", "art", "characters", `emma-${p}.webp`);
      expect(existsSync(f), p).toBe(true);
      const m = await sharp(f).metadata();
      expect([m.width, m.height], p).toEqual([470, 800]);
    }
  });

  it("けっかの ひとことは かな だけ（1〜2 年生）・ごうかく と まだ で ちがう", () => {
    for (const ok of [true, false]) expect(emmaResultLine(ok)).not.toMatch(/[\u4e00-\u9fff]/);
    expect(emmaResultLine(true)).not.toBe(emmaResultLine(false));
    for (const f of ["src/components/test/WrongPractice.tsx", "src/components/yearly/YearlyView.tsx"]) {
      for (const m of read(f).matchAll(/<EmmaResult[^>]*line=\{?([^/]*)\/>/g)) expect(m[1], f).not.toMatch(/[\u4e00-\u9fff]/);
    }
  });

  it("EmmaResult: ごうかく → よろこぶ・まだ → はげます（seed で かわる）", () => {
    for (let s = 0; s < 8; s++) {
      const ok = renderToStaticMarkup(createElement(EmmaResult, { passed: true, seed: s }));
      expect(ok).toContain(`data-pose="${pickEmmaPose(emmaResultPool(true), s)}"`);
      expect(ok).toContain(emmaResultLine(true));
      const ng = renderToStaticMarkup(createElement(EmmaResult, { passed: false, seed: s }));
      expect(["encourage", "so_close"].some((p) => ng.includes(`data-pose="${p}"`))).toBe(true);
    }
    expect(renderToStaticMarkup(createElement(EmmaResult, { passed: true, seed: 0, line: "ぜんぶ いえたね！" }))).toContain("ぜんぶ いえたね！");
  });

  it("EmmaBust: dim で うすく・絵が なければ fallback", () => {
    expect(renderToStaticMarkup(createElement(EmmaBust, { pose: "idle", dim: true }))).toContain("opacity-25 grayscale");
    expect(renderToStaticMarkup(createElement(EmmaBust, { pose: "idle" }))).not.toContain("grayscale");
  });

  it("うごこう: エマ先生の ばん → ゆびを たてる なかま・ビリモの ばん → うすい idle・おわり → cheer", () => {
    const items = [["t1", "Stand up.", "たって"], ["t2", "Sit down.", "すわって"], ["t3", "Jump.", "ジャンプ"]].map(([id, text, ja]) => ({ id, text, ja, emoji: "🙆" })) as never as Parameters<typeof EmmaSays>[0]["items"];
    const rounds = emmaSaysRounds(items.map((i) => i.id), 3);
    const props = (round: number) => ({ items, lessonNo: 3, actions: {}, onDone: () => {}, initial: { round } });
    const ei = rounds.findIndex((x) => x.who === "emma");
    const bi = rounds.findIndex((x) => x.who !== "emma");
    expect(ei).toBeGreaterThanOrEqual(0);
    expect(bi).toBeGreaterThanOrEqual(0);
    const e = renderToStaticMarkup(createElement(EmmaSays, props(ei)));
    expect(e).toContain('data-testid="emma-says-emma"');
    expect(e).toContain(`data-pose="${pickEmmaPose(EMMA_SAYS_TURN_POOL, ei)}"`);
    expect(e).not.toMatch(/data-testid="emma-says-emma"[^>]*grayscale/);
    // こたえた あとの 2 まいを さきに よむ
    expect(e).toMatch(/<link rel="preload"[^>]*emma-/);
    const b = renderToStaticMarkup(createElement(EmmaSays, props(bi)));
    expect(b).toMatch(/data-testid="emma-says-emma" data-pose="idle" class="[^"]*opacity-25 grayscale/);
    const done = renderToStaticMarkup(createElement(EmmaSays, props(rounds.length)));
    expect(done).toContain('data-testid="emma-says-done"');
    expect(done).toContain("/art/characters/emma-cheer.webp");
  });

  it("クイズの ⭕／❌ の 文に data-quiz-flash（E2E・prod-verify の ロボットが 数える。ループ 118 で <p class=card mt-3> が なくなり 0 問 に なった）", async () => {
    const { QuizRun } = await import("@/components/lesson/LessonSteps");
    const { buildLessonFlow } = await import("@/lib/curriculum/questions");
    const { getLesson } = await import("@/lib/curriculum");
    const qs = (buildLessonFlow(getLesson(5)!).find((x) => x.kind === "quiz") as unknown as { questions: never[] }).questions;
    for (const ok of [true, false]) {
      const html = renderToStaticMarkup(createElement(QuizRun, { questions: qs, onDone: () => {}, initial: { index: 0, flash: { ok, explain: "X" } } }));
      expect(html).toMatch(new RegExp(`<p data-quiz-flash="[^"]*"[^>]*>${ok ? "⭕ せいかい！" : "❌ X"}`));
    }
    expect(read("scripts/lib/e2eRobot.ts")).toContain("p[data-quiz-flash]");
  });

  it("/lesson の さいしょの JS を かるく: かいわ と 口の カードは べつの チャンク（さきに しずかに よむ・retryImport）", () => {
    const player = read("src/components/lesson/LessonPlayer.tsx");
    expect(player).not.toMatch(/^import \{ ConversationStep \}/m);
    expect(player).toContain('retryImport(() => import("@/components/lesson/ConversationStep"))');
    expect(player).toMatch(/setTimeout\(\(\) => void loadConversation\(\)/);
    const steps = read("src/components/lesson/LessonSteps.tsx");
    expect(steps).not.toMatch(/^import \{ MouthCard \}/m);
    expect(steps).toContain('retryImport(() => import("@/components/lesson/MouthCard"))');
  });

  it("テストの けっか・れんしゅうの おわり・ちからだめしの けっか で つかう", () => {
    expect(read("src/components/test/TestRunner.tsx")).toMatch(/<EmmaResult passed=\{result\.passed\}/);
    expect(read("src/components/test/WrongPractice.tsx")).toContain("<EmmaResult passed");
    expect(read("src/components/yearly/YearlyView.tsx")).toContain("<EmmaResult passed");
  });
});
