/**
 * 改善ループ 157:
 *  1. ループ 156 で 声だけ なおした ヒント（hiss・these）・こたえの 黒板が クイズと ちがう（L988・L457・L1122）
 *  2. クイズの 黒板で こたえが わかる（L139・L1118・L1161）・へんな 字幕（L452・L784・L287）
 *  3. L1127 ロールプレイの といかけ（Totally! に あう Was it worth it?）
 *  4. おわりの「s」の せつめい（うごきの s・class/tennis の s）・soft g・y の はじめ
 *  5. 「いつも」の きまりに みえる ヒント（2つに する・tch・ea・magic e・have・oes）
 */
import { execFileSync } from "node:child_process";
import { readFileSync, readdirSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { ALL_ITEMS } from "@/lib/curriculum";
import { endingQuestion, endingSWhy, w10Question } from "@/lib/curriculum/questions";
import { Y3_LABEL, Y3_WHY } from "@/lib/curriculum/w15Phonics";
import { unknownSlideItems } from "@/lib/teacher/timing";
import type { LessonDef } from "@/lib/domain/types";

const src = (p: string) => readFileSync(p, "utf8");
type Seg = { say: string; subtitleJa?: string; slide?: { items?: string[] } };
type Lesson = { lessonNo: number; phonics?: { tipJa?: string }; teacher: { segments: Seg[] }; conversation?: { rolePlay?: { turns: { partner: { en: string; ja: string }; answers: { en: string }[] }[] } } };
const lessons = new Map<number, Lesson>();
for (const f of readdirSync("content/curriculum/worlds").filter((x) => x.endsWith(".json"))) {
  const j = JSON.parse(src(`content/curriculum/worlds/${f}`));
  for (const l of (j.lessons ?? j) as Lesson[]) lessons.set(l.lessonNo, l);
}
const seg = (n: number, i: number) => lessons.get(n)!.teacher.segments[i];
const tip = (n: number) => lessons.get(n)!.phonics!.tipJa!;

describe("スクリプト", () => {
  it("もう いちど ながしても かわらない", () => {
    expect(execFileSync(process.execPath, ["scripts/loop157-content.mjs", "--dry"], { encoding: "utf8" })).toContain("0 かえた");
  });
});

describe("1・2. 黒板と 字幕", () => {
  it("ヒントが 声と おなじ（hiss スー・these ズィーズ）", () => {
    expect(tip(58)).toContain("「スー」");
    expect(tip(58)).not.toContain("シュー");
    expect(tip(168)).toContain("ズィーズ");
  });
  it("こたえの 黒板が クイズの 文", () => {
    expect(seg(988, 18).say).toContain("I promise to check my flashlight.");
    expect(seg(988, 19).slide!.items).toEqual(["I promise to"]);
    expect(seg(457, 19).slide!.items).toEqual(["wrote"]);
    expect(seg(1122, 18).slide!.items).toEqual(["I didn't mean to."]);
  });
  it("クイズの 黒板は 2つの 選択肢 だけ（こたえが わからない）", () => {
    expect(seg(139, 18).slide!.items).toEqual(["It's morning in London.", "It's night in London."]);
    expect(seg(1118, 19).slide!.items).toEqual(["Give lots of ideas.", "Nod and let them finish."]);
    expect(seg(1161, 18).slide!.items).toEqual(["Whole sentences.", "Just key words."]);
  });
  it("なおした レッスンの 黒板は ぜんぶ 先生が いう ことば（unknownSlideItems が 0）", () => {
    for (const n of [139, 457, 988, 1118, 1122, 1161]) expect(unknownSlideItems(lessons.get(n) as unknown as LessonDef), `L${n}`).toEqual([]);
  });
  it("字幕の 日本語", () => {
    expect(seg(452, 6).subtitleJa).not.toContain("しらべ した");
    expect(seg(452, 10).subtitleJa).not.toContain("しらべして");
    expect(seg(784, 8).subtitleJa).toContain("きのうから はじまって");
    expect(seg(287, 16).subtitleJa).toBe("「たべてみて！」");
  });
});

describe("3. L1127 ロールプレイ", () => {
  it("といかけが こたえに あう（json と roleplay の ts）", () => {
    const t = lessons.get(1127)!.conversation!.rolePlay!.turns[3];
    expect(t.partner.en).toContain("Was it worth it?");
    expect(t.partner.en).not.toContain("How do you feel");
    expect(t.answers[0].en).toContain("Totally!");
    expect(src("scripts/roleplay/world-38.ts")).toContain("You were right. Was it worth it?");
  });
});

describe("4. せつめいの きまり", () => {
  it("うごきの s は「ふたつ いじょう」と いわない・class の s は ことばの いちぶ", () => {
    expect(endingSWhy("likes", 390)).toContain("he・she");
    expect(endingSWhy("likes", 390)).not.toContain("ふたつ");
    expect(endingSWhy("class", 135)).toContain("ことばの いちぶ");
    expect(endingSWhy("tennis", 148)).toContain("ことばの いちぶ");
    expect(endingSWhy("dogs", 133)).toContain("ふたつ いじょう");
    expect(endingSWhy("has", 387)).toContain("have の かたち");
  });
  it("ぜんぶの ことばで「ふたつ いじょう」は ふくすうの なまえ だけ", () => {
    for (const it of ALL_ITEMS) {
      const q = endingQuestion(it, () => 0.3);
      if (!q || q.answer !== "s" || !q.explanationJa.includes("ふたつ")) continue;
      expect(it.lessonNo, it.text).toBeLessThan(361);
      expect(it.text).not.toMatch(/(ss|is|us)$/);
    }
  });
  it("soft g は「おおい」・get の ような とくべつな ことばは「とくべつ」", () => {
    let soft = 0;
    for (const it of ALL_ITEMS) {
      const q = w10Question(it, () => 0.3);
      if (!q || !q.explanationJa.includes(" の g は")) continue;
      if (q.explanationJa.includes("「ジ」（")) { soft++; expect(q.explanationJa).toContain("ことが おおい"); }
      else if (/g[eiy]/.test(it.text.toLowerCase())) expect(q.explanationJa).toContain("とくべつ");
    }
    expect(soft).toBeGreaterThan(0);
  });
  it("y の はじめ: ラベルと せつめいが yard の「ヤ」と ぶつからない", () => {
    expect(Y3_LABEL["イェ"]).toContain("ヤ");
    expect(Y3_WHY["イェ"]).not.toMatch(/はじめの y は「イェ」/);
    expect(src("src/lib/curriculum/phonicsQ/w15.ts")).toContain("の はじめの y は yes の y の なかま");
  });
});

describe("5. 「いつも」に みえる ヒント", () => {
  it("ヒントが ことが おおい・れいがい つき", () => {
    expect(tip(276)).toContain("get・give・girl");
    for (const n of [278, 279, 347, 376, 191, 194, 282, 151, 161]) expect(tip(n), `L${n}`).toContain("ことが おおい");
    expect(tip(313)).toContain("help → helper");
    expect(tip(318)).toContain("tall → tallest");
    expect(tip(203)).toContain("how・now");
    expect(tip(700)).not.toContain("いつも");
    expect(tip(696)).toContain("「ゴン」");
  });
  it("つづりの せつめい（tch・oes・have）", () => {
    expect(src("src/lib/curriculum/phonicsQ/w13.ts")).toContain("と かく ことが おおいよ。");
    expect(src("src/lib/curriculum/w14Phonics.ts")).toContain("piano → pianos");
    expect(src("src/lib/curriculum/w24Phonics.ts")).toContain("「～した ことが ある」の have / has");
  });
});
