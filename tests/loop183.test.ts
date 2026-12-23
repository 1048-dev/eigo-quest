/**
 * 改善ループ 183:
 *  1. 3年の こたえ 20（L511〜599: 先生が こたえの 文を いう・L544 の「Yes, that's right!」は A の ことば だった）
 *  2. 4年の こたえ 30（L601〜800: 先生が こたえの 文を いう・黒板は その 文だけ）
 *  3. ランダム 25 レッスン: だれの ことばか わからない（L1001・L1169）・黒板に あるのに いわない（L572・L190・L779・L921・L858・L648・L736・L711・L392・L134・L77・L1105）
 *  4. ループ 182 の のこり: L1153 s17／s18・L97 ロールプレイは ビリモ・L1073 ハルが ルミに ならない
 *  5. 字幕の くりかえし（L268・L1169・L316）
 */
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
import { scriptMs, TEACHER_MAX_MS, TEACHER_MIN_MS, unknownSlideItems } from "@/lib/teacher/timing";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS, OPS_GRADE3, OPS_GRADE4 } from "../scripts/loop183-content.mjs";

const lesson = (n: number) => getLesson(n)!;
const seg = (n: number, i: number) => lesson(n).teacher!.segments[i];
const norm = (s: string) => s.toLowerCase().replace(/[’]/g, "'").replace(/[.!?,]+$/g, "");
const KANJI = /[\u4e00-\u9fff]/;
const JA = /[\u3040-\u30ff\u4e00-\u9fff]/;
type Op = [number, string, unknown, unknown];

describe("ループ 183: ないよう", () => {
  it("スクリプトを もう いちど うごかしても なにも かわらない（182・181 も）", () => {
    for (const f of ["loop183", "loop182", "loop181"])
      expect(execFileSync(process.execPath, [`scripts/${f}-content.mjs`, "--dry"], { encoding: "utf8" }), f).toMatch(/dry: 0 かえた/);
  });

  const ns = [...new Set((OPS as Op[]).map(([n]) => n))];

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

  for (const [name, ops, count] of [["3年", OPS_GRADE3, 20], ["4年", OPS_GRADE4, 30]] as const) {
    it(`${name}の こたえ: 先生が こたえの 文を いう（英語だけ）`, () => {
      const answers = (ops as Op[]).filter(([, p]) => p.endsWith(".subtitleJa"));
      expect(answers.length).toBe(count);
      for (const [n, p] of answers) {
        const a = seg(n, Number(p.split(".")[2]));
        expect(a.say, `L${n}`).toMatch(/^It's [AB]! /);
        expect(a.say, `L${n}`).not.toMatch(JA);
        expect(a.subtitleEn, `L${n}`).toBe(a.say);
        expect(a.subtitleJa, `L${n}`).toMatch(/^こたえは [AB]！/);
        expect(a.subtitleJa!.slice(5, 6), `L${n}`).toBe(a.say.slice(5, 6));
        for (const item of a.slide!.items) expect(a.say.toLowerCase(), `L${n}`).toContain(norm(item));
      }
      if (name === "3年") expect(seg(544, 19).say).not.toContain("Yes, that's right!");
    });
  }

  it("だれの ことばか わかる・黒板の 文を 先生が いう", () => {
    expect(seg(1001, 7).say).toContain("Birimo says, Let me check.");
    expect(seg(1001, 7).say).toContain("Seven to ten.");
    expect(seg(1169, 7).say).toContain("I'm playing the timer again!");
    expect(seg(572, 6).say).toContain("Would you like to come to the festival?");
    expect(seg(572, 7).say).toContain("I say, Sure!");
    expect(seg(190, 8).say).toContain("When is your birthday?");
    expect(seg(392, 19).say).toContain("Sorry, we don't have any cherries today.");
    expect(seg(134, 7).say).toContain("OK. Let's play on Sunday!");
    expect(seg(77, 6).say).toContain("No, I don't. I like yellow.");
  });

  it("ループ 182 の のこり: L1153・L97・L1073", () => {
    for (const i of [17, 18]) expect(seg(1153, i).say).not.toContain("try new vegetables");
    const w4 = readFileSync("scripts/roleplay/world-04.ts", "utf8");
    expect(w4).toContain('L(97, "birimo", [');
    expect(w4).not.toContain("Thanks, Haru!");
    const all36 = readFileSync("scripts/roleplay/world-36.ts", "utf8");
    const start = all36.indexOf("L(1073,");
    const w36 = all36.slice(start, all36.indexOf("\n  L(", start + 1));
    expect(w36).toContain("That's the end of my talk about giant squid.");
    expect(w36).not.toContain("pretend I'm Lumi");
    expect(w36).not.toContain("You're Lumi");
  });

  it("字幕に おなじ 日本語が 2かい ない", () => {
    expect(seg(268, 9).subtitleJa!.match(/アー/g)).toHaveLength(1);
    expect(seg(1169, 9).subtitleJa!.match(/「oth」/g)).toHaveLength(1);
    expect(seg(316, 0).subtitleJa!.match(/ちゅうが/g)).toHaveLength(1);
  });
});
