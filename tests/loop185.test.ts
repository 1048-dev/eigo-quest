/**
 * 改善ループ 185:
 *  1. ループ 184 の のこり: L450 s8・L942 s7／s8・2〜3年の せつめいの 黒板（L216〜L401 s8）・L777／L778・L724 s8 と 5・6年の こたえ
 *  2. ランダム 25 レッスン: L1091 なぞなぞ・L667 だれの ことば・L888 s8・黒板に あるのに いわない
 *  3. あたらしい みかた「だれが いったか」: L591 s7（クイズの こたえを いわない）・L39／L56／L43／L38／L41／L67／L50／L82／L109
 */
import { execFileSync } from "node:child_process";
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
import { scriptMs, TEACHER_MAX_MS, TEACHER_MIN_MS, unknownSlideItems } from "@/lib/teacher/timing";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS } from "../scripts/loop185-content.mjs";

const lesson = (n: number) => getLesson(n)!;
const seg = (n: number, i: number) => lesson(n).teacher!.segments[i];
const KANJI = /[\u4e00-\u9fff]/;
type Op = [number, string, unknown, unknown];

describe("ループ 185: ないよう", () => {
  it("スクリプトを もう いちど うごかしても なにも かわらない（184 も）", () => {
    for (const f of ["loop185", "loop184"])
      expect(execFileSync(process.execPath, [`scripts/${f}-content.mjs`, "--dry"], { encoding: "utf8" }), f).toMatch(/dry: 0 かえた/);
  });

  const ns = [...new Set((OPS as Op[]).map(([n]) => n))];

  it("どの 黒板も unknownSlideItems に とおる・先生の じかんも はんいの なか", () => {
    const bad: Record<number, string[]> = {};
    for (const n of ns) {
      const u = unknownSlideItems(lesson(n));
      if (u.length) bad[n] = u;
    }
    expect(bad).toEqual({});
    for (const n of ns) {
      const ms = scriptMs(lesson(n).teacher!);
      expect(ms, `L${n}`).toBeLessThanOrEqual(TEACHER_MAX_MS);
      expect(ms, `L${n}`).toBeGreaterThanOrEqual(TEACHER_MIN_MS);
    }
  });

  it("1・2年（L1〜400）の 字幕に 漢字が ない", () => {
    for (const n of ns.filter((n) => n <= 400)) for (const s of lesson(n).teacher!.segments) expect(s.subtitleJa ?? "", `L${n}`).not.toMatch(KANJI);
  });

  it("かえた 黒板に「Q ― A」の 1ぎょうが ない（L724・L1091）", () => {
    for (const [n, i] of [[724, 8], [1091, 7]]) for (const item of seg(n, i).slide?.items ?? []) expect(item, `L${n}`).not.toContain("―");
  });

  it("だれが いったか: クイズが たよる ことばを 声で いう", () => {
    expect(seg(591, 7).say).toContain("Her grandpa plays the big one.");
    expect(seg(39, 5).say).toContain("キコちゃん");
    expect(seg(109, 7).say).toContain("くまの リコちゃん");
    expect(seg(1091, 7).say).toContain("I have many pages, and I'm full of stories. What am I?");
    expect(seg(942, 7).slide!.items.join(" ")).not.toMatch(/^Yes!/);
    expect(seg(450, 8).say).toContain("Haru is flying a kite.");
    expect(seg(450, 8).say.match(/One person, is\./g)?.length ?? 0).toBeLessThanOrEqual(1);
  });
});
