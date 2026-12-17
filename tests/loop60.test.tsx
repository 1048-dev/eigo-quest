/**
 * 改善ループ 60
 *  - アリーナ: 「リスニング」は ぜんぶ きく もんだい・「ひっき」は 半分 いじょうが 書く もんだい（まえは 12もんに 1つ くらい）
 *  - ボスを たおしたら、アリーナが ひらいた ことも 出す
 *  - シールちょう: シールの ない L801〜810 の ますを ワールド27 に 出さない
 */
import { describe, expect, it, vi } from "vitest";
import { readFileSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import { ASSESSMENTS, getAssessment, getItem } from "@/lib/curriculum";
import { audioKeyOf, buildTestQuestions, toPublic, type Question } from "@/lib/curriculum/questions";
import { offlineTestSubmit } from "@/lib/offline/tests";
import { TestRunner, type TestRunnerInitial } from "@/components/test/TestRunner";
import type { MemoryState } from "@/lib/domain/types";

vi.mock("next/navigation", () => ({ usePathname: () => "/test", useRouter: () => ({ push: () => {}, replace: () => {} }) }));

const NOW = new Date("2026-12-18T09:00:00+09:00");
const ARENAS = ASSESSMENTS.filter((a) => a.kind === "ARENA");
const LISTEN = ["listen_choose", "tpr_reflex", "phonics_sound"];
const spells = (qs: Question[]) => qs.filter((q) => q.type === "spell").length;

describe("アリーナの モード", () => {
  it("リスニング: どの アリーナでも 12もん ぜんぶ きく もんだい（サーバー・電波なし）", () => {
    for (const a of ARENAS) for (const memories of [new Map<string, MemoryState>(), undefined]) {
      const qs = buildTestQuestions(a, { seed: 3, memories, now: NOW, arenaMode: "LISTENING" });
      expect(qs.length, a.id).toBe(a.questionCount);
      expect(qs.filter((q) => !LISTEN.includes(q.type)).map((q) => q.type), a.id).toEqual([]);
    }
  }, 120_000);

  it("ひっき（3年 いじょう）: 半分 いじょうが 書く もんだい。のこりは 文を えらぶ もんだい", () => {
    for (const a of ARENAS.filter((x) => x.rangeEnd > 400)) for (const memories of [new Map<string, MemoryState>(), undefined]) {
      const qs = buildTestQuestions(a, { seed: 3, memories, now: NOW, arenaMode: "WRITING" });
      expect(qs.length, a.id).toBe(a.questionCount);
      expect(spells(qs), a.id).toBeGreaterThanOrEqual(a.questionCount / 2);
      expect(qs.every((q) => q.type === "spell" || q.type === "expression_choose"), a.id).toBe(true);
      if (a.rangeEnd <= 800) expect(qs.filter((q) => q.type === "spell").every((q) => getItem(q.itemId)?.kind === "WORD"), a.id).toBe(true);
    }
  }, 120_000);

  it("あそんで いる あいだに 記憶が かわっても、おなじ 問題で さいてん する（askedKeys）", () => {
    for (const id of ["arena-391-420", "arena-1-810"]) for (const arenaMode of ["LISTENING", "WRITING"] as const) {
      const a = getAssessment(id)!;
      const asked = buildTestQuestions(a, { seed: 8, memories: new Map(), now: NOW, arenaMode });
      const later = new Map(asked.map((q) => [q.itemId, { itemId: q.itemId, stability: 60, difficulty: 3, ewma: 1, reviewCount: 5, lapses: 0, lastReviewedAt: NOW, nextReviewAt: NOW } as unknown as MemoryState]));
      expect(buildTestQuestions(a, { seed: 8, memories: later, now: NOW, arenaMode, askedKeys: asked.map((q) => audioKeyOf(q.itemId)) })).toEqual(asked);
    }
  });

  it("ミックス・はつおん・まとめ・ボスの 問題は かわらない（えらぶ もとは 範囲の ぜんぶ）", () => {
    const a = getAssessment("arena-1-30")!;
    const kinds = (arenaMode: "MIXED" | "SPEAKING") => new Set([1, 2, 3].flatMap((seed) => buildTestQuestions(a, { seed, memories: new Map(), now: NOW, arenaMode })).map((q) => getItem(q.itemId)?.kind));
    expect(kinds("MIXED").size).toBe(4);
    expect(kinds("SPEAKING").size).toBe(4);
  });
});

describe("ボスの けっか", () => {
  const html = (id: string, unlocksLesson: number | null) => {
    const a = getAssessment(id)!;
    const qs = buildTestQuestions(a, { seed: 1 });
    const result = { ...offlineTestSubmit(a.id, { seed: 1, answers: qs.map((q) => ({ questionId: q.id, value: q.answer })) }), offline: false, unlocksLesson };
    const session = { assessment: a, seed: 1, questions: qs.map(toPublic) } as unknown as TestRunnerInitial["session"];
    return renderToStaticMarkup(<TestRunner assessmentId={id} initial={{ session, result }} />);
  };
  it("ボスを たおす → アリーナも ひらいた。まとめ・もう すすんだ 子の おさらいでは 出ない", () => {
    expect(html("boss-1-30", 31)).toContain("ふくしゅうアリーナも ひらいた");
    expect(html("boss-1-30", null)).not.toContain("アリーナも ひらいた");
    expect(html("mini-1-5", 6)).not.toContain("アリーナも ひらいた");
  });
});

describe("シールちょう", () => {
  it("ますは シールの ある レッスン（L800）まで・数の わける かずも おなじ", () => {
    // 画面は よみこみの あとで 描くので、ソースで たしかめる
    const src = readFileSync("src/app/stickers/page.tsx", "utf8");
    expect(src).toContain(".filter((n) => n <= VARIETY_LAST_LESSON)");
    expect(src).toContain("{have}/{slots.length}");
  });
});
