/**
 * 改善ループ 182:
 *  1. 3年の こたえ 31（L401〜507: 先生が こたえの 文を いう・L474 の say に 日本語が まざって いた）
 *  2. ループ 181 の のこり（L1185・L1025・L989・L929・L1137・L214・L1089 の 黒板と 先生の ことば）
 *  3. ランダム 25 レッスン: 黒板に 先生が いわない 行（L1153・L593・L1121・L1057・L433・L689・L896・L97）
 *  4. 先生の ことばを 黒板に あわせる（L745 カラスの りゆう・L977・L801・L896・L97・L428）
 *  5. 2年の 字幕に おなじ 日本語が 2かい（L305・L337・L219）
 */
import { execFileSync } from "node:child_process";
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
import { scriptMs, TEACHER_MAX_MS, TEACHER_MIN_MS, unknownSlideItems } from "@/lib/teacher/timing";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS } from "../scripts/loop182-content.mjs";

const lesson = (n: number) => getLesson(n)!;
const seg = (n: number, i: number) => lesson(n).teacher!.segments[i];
const norm = (s: string) => s.toLowerCase().replace(/[’]/g, "'").replace(/[.!?,]+$/g, "");
const KANJI = /[\u4e00-\u9fff]/;
const JA = /[\u3040-\u30ff\u4e00-\u9fff]/;

describe("ループ 182: ないよう", () => {
  it("スクリプトを もう いちど うごかしても なにも かわらない（181・172 も）", () => {
    for (const f of ["loop182", "loop181", "loop172"])
      expect(execFileSync(process.execPath, [`scripts/${f}-content.mjs`, "--dry"], { encoding: "utf8" }), f).toMatch(/dry: 0 かえた/);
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

  it("3年の こたえ: 先生が こたえの 文を いう（英語だけ）", () => {
    const answers = (OPS as [number, string, unknown, unknown][]).filter(([n, p]) => n >= 401 && n <= 507 && n !== 433 && p.endsWith(".slide.items"));
    expect(answers.length).toBe(31);
    for (const [n, p] of answers) {
      const a = seg(n, Number(p.split(".")[2]));
      expect(a.say, `L${n}`).toMatch(/^It's [AB]! /);
      expect(a.say, `L${n}`).not.toMatch(JA);
      expect(a.subtitleEn, `L${n}`).toBe(a.say);
      expect(a.subtitleJa, `L${n}`).toMatch(/^こたえは [AB]！/);
      expect(a.subtitleJa!.slice(5, 6), `L${n}`).toBe(a.say.slice(5, 6));
      for (const item of a.slide!.items) expect(a.say.toLowerCase(), `L${n}`).toContain(norm(item));
    }
    expect(seg(474, 19).say).not.toMatch(JA);
  });

  it("ループ 181 の のこり", () => {
    expect(seg(1089, 12).say).not.toContain("only the ice");
    expect(seg(989, 7).say).toContain("I'm playing Ember!");
    expect(seg(214, 8).slide!.items).toEqual(["It's between the bank and the bookstore."]);
    const b929 = seg(929, 7).slide!.items.join(" ");
    expect(b929.match(/so old/g)).toHaveLength(1);
    expect(seg(1137, 7).say).toContain("I promise I will.");
    expect(seg(1185, 22).slide!.items).toContain("courage");
  });

  it("先生の ことばと 黒板", () => {
    expect(seg(745, 7).say).toContain("Crow feathers look blue in the lamp light.");
    expect(seg(977, 7).say).toContain("Because we need to hear");
    expect(seg(801, 7).say).toContain("You can talk to us.");
    expect(seg(896, 7).say).toContain("I think gonna sounds cool");
    expect(seg(97, 18).slide!.items).toEqual(["How many stars?", "Blue squares, please."]);
    expect(seg(1153, 7).say).toContain("Wait, really? Do they eat the beans even if");
  });

  it("2年の 字幕に おなじ 日本語が 2かい ない", () => {
    expect(seg(305, 0).subtitleJa).not.toContain("かんせい させよう");
    expect(seg(305, 11).subtitleJa!.match(/アルバムを みせて/g)).toHaveLength(1);
    expect(seg(337, 19).subtitleJa!.match(/はつおん|ひびき/g)).toHaveLength(1);
    expect(seg(219, 8).subtitleJa).not.toContain("いつでも Here you are");
  });
});
