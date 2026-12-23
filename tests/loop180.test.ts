/**
 * 改善ループ 180:
 *  1. L641 クイズの 黒板に A・B（こたえが 見えない）・3. L641 さいしょに エンバーの なまえ
 *  2. L544 みぎに まわすのは ただしい（Oops, too tight!）
 *  4. 2年の 字幕に おなじ 日本語が 2かい（L214・L259・L296・L322）
 *  5・6. L838・L791 の へんな 英語
 *  7・8. 6年・5年の こたえ 20（先生が こたえの 文を いう）
 *  9. レッスンの クイズで おなじ ことばを 2かい きかない（vocab と phonics の rabbit）
 */
import { execFileSync } from "node:child_process";
import { describe, expect, it } from "vitest";
import { getItem, getLesson } from "@/lib/curriculum";
import { buildLessonFlow } from "@/lib/curriculum/questions";
import { scriptMs, TEACHER_MAX_MS, TEACHER_MIN_MS, unknownSlideItems } from "@/lib/teacher/timing";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS } from "../scripts/loop180-content.mjs";

const lesson = (n: number) => getLesson(n)!;
const seg = (n: number, i: number) => lesson(n).teacher!.segments[i];
const norm = (s: string) => s.toLowerCase().replace(/[’]/g, "'").replace(/[.!?,]+$/g, "");
const KANJI = /[\u4e00-\u9fff]/;

describe("ループ 180: ないよう", () => {
  it("スクリプトを もう いちど うごかしても なにも かわらない（179 も）", () => {
    expect(execFileSync(process.execPath, ["scripts/loop180-content.mjs", "--dry"], { encoding: "utf8" })).toMatch(/dry: 0 かえた/);
    expect(execFileSync(process.execPath, ["scripts/loop179-content.mjs", "--dry"], { encoding: "utf8" })).toMatch(/dry: 0 かえた/);
  });

  const ns = [...new Set((OPS as [number][]).map(([n]) => n))];

  it("どの 黒板も unknownSlideItems に とおる・先生の じかんも はんいの なか", () => {
    for (const n of ns) {
      expect(unknownSlideItems(lesson(n)), `L${n}`).toEqual([]);
      const ms = scriptMs(lesson(n).teacher!);
      expect(ms, `L${n}`).toBeLessThanOrEqual(TEACHER_MAX_MS);
      expect(ms, `L${n}`).toBeGreaterThanOrEqual(TEACHER_MIN_MS);
    }
  });

  it("1・2年（L1〜400）の 字幕に 漢字が ない", () => {
    for (const n of ns.filter((n) => n <= 400)) for (const s of lesson(n).teacher!.segments) expect(s.subtitleJa ?? "", `L${n}`).not.toMatch(KANJI);
  });

  it("L641 の クイズの 黒板は A と B・はじめに エンバー", () => {
    expect(seg(641, 18).slide!.items).toEqual(["Yes, they did.", "No, nobody knew his name."]);
    expect(seg(641, 0).say).toContain("The dragon is Ember!");
    expect(seg(641, 0).say).not.toContain("brand new book");
  });

  it("L544 は みぎに まわしたら きつすぎ・L838・L791", () => {
    expect(seg(544, 12).say).toContain("Oops, too tight!");
    expect(seg(838, 9).say).not.toContain("In We eat");
    expect(seg(791, 2).say).not.toContain("Your home is in a place");
    for (const [n, i] of [[544, 12], [838, 9], [791, 2]]) expect(seg(n, i).subtitleEn).toBe(seg(n, i).say);
  });

  it("字幕に おなじ 日本語が 2かい ならばない", () => {
    expect(seg(214, 12).subtitleJa).not.toContain("ゆびを ひっかけて ひっぱって");
    expect(seg(259, 11).subtitleJa).not.toContain("ひげを なでて");
    expect(seg(296, 0).subtitleJa).not.toContain("ていあん スピーチ だよ");
    expect(seg(322, 1).subtitleJa).not.toMatch(/ていねいに.*ていねいに/);
  });

  it("5・6年の こたえ: 先生が こたえの 文を いう", () => {
    const list = [[1007, 18], [1036, 19], [1037, 19], [1073, 20], [1105, 19], [1164, 19], [1174, 19], [1200, 18], [1098, 19], [1155, 18],
      [814, 19], [822, 18], [823, 19], [826, 19], [829, 19], [847, 19], [872, 19], [893, 19], [982, 19], [984, 19]] as const;
    for (const [n, i] of list) {
      const q = seg(n, i - 1), a = seg(n, i);
      const letter = /^It's ([AB])/.exec(a.say)![1];
      const items = q.slide!.items;
      const opts = items.length === 3 ? items.slice(1) : items;
      expect(opts, `L${n}`).toHaveLength(2);
      const ans = norm(opts[letter === "A" ? 0 : 1]);
      expect(a.say.toLowerCase(), `L${n}`).toContain(ans);
      expect(a.subtitleEn, `L${n}`).toBe(a.say);
    }
  });
});

describe("ループ 180: レッスンの クイズで おなじ ことばを 2かい きかない", () => {
  it("L16・L18・L101・L103・L104・L144・L389・L432・L549・L551", () => {
    for (const n of [16, 18, 101, 103, 104, 144, 389, 432, 549, 551]) {
      for (const seed of [1, 2, 3, 7, 42]) {
        const quiz = buildLessonFlow(lesson(n), seed).find((s) => s.kind === "quiz") as { questions: { itemId: string }[] };
        const texts = quiz.questions.map((q) => getItem(q.itemId)!.text.trim().toLowerCase());
        expect(new Set(texts).size, `L${n} seed ${seed}`).toBe(texts.length);
      }
    }
  });
});
