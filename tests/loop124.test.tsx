/**
 * 改善ループ 124: はじめの 1か月の 3年・5年の 子と、2年の おわりの 子の 画面。
 */
import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { choiceSetClass } from "@/components/test/QuestionView";
import { DashboardResponseSchema } from "@/lib/api/contracts";
import { computeMastery, weakSkillsOf } from "@/lib/domain/mastery";
import type { MemoryState } from "@/lib/domain/types";
import { ALL_ITEMS, getLesson } from "@/lib/curriculum";
import { buildLessonFlow } from "@/lib/curriculum/questions";
import { companionLine } from "@/lib/game/companion";
import { RARITY_STYLE } from "@/lib/game/monsters";
import { offlineDashboard } from "@/lib/offline";

const read = (f: string) => readFileSync(f, "utf8").replace(/\r\n/g, "\n");

describe("改善ループ 124: ステータスの「のびしろ」", () => {
  const now = new Date("2026-12-22T09:00:00+09:00");
  const items = ALL_ITEMS.filter((i) => i.lessonNo <= 5);
  /** たんごの 項目だけ こたえた 子（ほかの 項目は まだ きかれて いない）。wrong = まちがえた 回数 */
  const kid = (wrong: number) => {
    const memories = new Map(items.filter((i) => i.skills.includes("VOCABULARY")).map((i) => [i.id, {
      itemId: i.id, stability: 3, difficulty: 5, reviewCount: 4, lapses: wrong, accuracyEwma: 1 - wrong / 4, lastReviewedAt: now,
    } as unknown as MemoryState]));
    return computeMastery({ introducedItems: items, memories, recentResponses: [], totalItemCount: ALL_ITEMS.length, now });
  };
  it("ぜんぶ 正解の 子には「のびしろ」と いわない（まえは まだ きかれて いない 力を いって いた）。まちがえた 子には いう", () => {
    const perfect = kid(0);
    expect(Object.values(perfect.scores).some((s) => s < 50)).toBe(true); // きかれて いない 力の 点は ひくい
    expect(weakSkillsOf(perfect, { farthestLesson: 5 })).toEqual([]);
    expect(weakSkillsOf(kid(2), { farthestLesson: 5 })).toContain("VOCABULARY");
    expect(weakSkillsOf(kid(2), { farthestLesson: 5 })).not.toContain("WRITING");
  });
  it("にがてが ない ときの ことば: こまった 顔に しない・アリーナに さそわない・かなに 漢字は ない", () => {
    for (const kana of [true, false]) for (const streakDays of [1, 12]) {
      const l = companionLine({ playerName: "カイ", streakDays, coins: 0, lessonsCleared: 12, weakestSkill: null, status: true, kana });
      expect(l.mood).toBe("happy");
      expect(l.text).not.toMatch(/アリーナ|のびしろ/);
      if (kana) expect(l.text).not.toMatch(/[一-龠]/);
    }
  });
  it("API の 形: weakSkill が なくても・へんでも null", () => {
    const base = offlineDashboard();
    expect(DashboardResponseSchema.parse({ ...base, weakSkill: "PHONICS" }).weakSkill).toBe("PHONICS");
    expect(DashboardResponseSchema.parse({ ...base, weakSkill: undefined }).weakSkill).toBeNull();
    expect(read("src/app/dashboard/page.tsx")).toContain("d.lessonsCompleted > 0 ? d.weakSkill : null");
  });
});

describe("改善ループ 124: 選択肢の 大きさ", () => {
  it("1つの 問題の 文字の 選択肢は ぜんぶ おなじ 大きさ・絵は 大きい まま", () => {
    const size = choiceSetClass(["はい、どうぞ。", "ありがとう！", "えんぴつだよ。", "これ なあに？"]);
    expect(new Set(["はい、どうぞ。", "これ なあに？"].map(size)).size).toBe(1);
    expect(size("これ なあに？")).toContain("text-sm");
    expect(choiceSetClass(["はる", "なつ"])("はる")).toBe("text-2xl");
    expect(choiceSetClass(["🍰", "🐶"])("🍰")).toContain("text-4xl");
    // 1列に なる ときは 18px
    expect(choiceSetClass(["🏃 はしって。", "👣 つまさきを さわって。"])("🏃 はしって。")).toContain("max-[380px]:text-lg");
  });
  it("L1〜60 の クイズ・スピードの どの 問題も 大きさは 1つ", () => {
    let n = 0;
    for (let l = 1; l <= 60; l++) for (const s of buildLessonFlow(getLesson(l)!)) {
      const qs = ("questions" in s ? s.questions : "rounds" in s ? (s.rounds as { questions: unknown[] }[]).flatMap((r) => r.questions) : []) as { choices?: { label: string }[] }[];
      for (const q of qs) {
        const labels = (q.choices ?? []).map((c) => c.label).filter((x) => /[\p{L}\p{N}]/u.test(x) && !/\u20E3/.test(x));
        if (!labels.length) continue;
        n++;
        expect(new Set(labels.map(choiceSetClass(q.choices!.map((c) => c.label)))).size, `L${l} ${labels.join(" / ")}`).toBe(1);
      }
    }
    expect(n).toBeGreaterThan(100);
  });
});

describe("改善ループ 124: 画面の ことばと 改行", () => {
  it("としょかん: ひらいて いない おはなしは ステージごとに 3つ まで・「・やく」で 行を はじめない", () => {
    const s = read("src/app/library/page.tsx");
    expect(s).toContain("const LOCKED_SHOWN = 3;");
    expect(s).toContain(".slice(0, LOCKED_SHOWN)");
    expect(s + read("src/components/yearly/YearlyView.tsx")).not.toMatch(/>・やく/);
  });
  it("見出し: ステージを 出さない・日本語の 題は ひとかたまり・ボスの 名前は 1 行", () => {
    expect(read("src/components/lesson/LessonPlayer.tsx")).not.toContain("ステージ${lesson.stage}");
    // loop139: まとめの 題は かなモードの ため contentJaForChild を とおした titleJa
    for (const [f, v] of [["lesson/LessonPlayer", "lesson\\.titleJa"], ["recap/RecapPlayer", "titleJa"]])
      expect(read(`src/components/${f}.tsx`)).toMatch(new RegExp(`inline-block text-base[^>]*>\\{${v}\\}`));
    expect(read("src/components/test/TestRunner.tsx")).toContain('<span className="whitespace-nowrap">「アンブラ・ドラゴン」</span>');
  });
  it("block の ボタンは よこ いっぱい・図鑑に 中学の 漢字（召喚・希少・英雄）を 出さない", () => {
    expect(read("src/app/globals.css")).toContain(".btn.block { display: block; }");
    expect(Object.values(RARITY_STYLE).map((r) => r.gradeJa).join()).not.toMatch(/[希雄常種]/);
    expect(read("src/app/gacha/page.tsx")).not.toMatch(/召喚の神殿|図鑑"|されるビリ！", /);
  });
});
