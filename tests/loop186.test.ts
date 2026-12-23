/**
 * 改善ループ 186:
 *  1. ループ 185 の のこり: L878（help me）・L103（キコが じぶんで こたえない）・L635（本の なまえ）・L925／L1059 の 黒板
 *  2. ランダム 25 レッスン: 黒板に あるのに いわない（L571・L1134・L980・L834・L1197 ほか）・L524 こたえの かたち
 *  3. あたらしい みかた「先生が みて と いう ものが 画面に ある か」: L439／L812・L175・L339・greet の 絵文字
 */
import { execFileSync } from "node:child_process";
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
import { scriptMs, TEACHER_MAX_MS, TEACHER_MIN_MS, unknownSlideItems } from "@/lib/teacher/timing";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS } from "../scripts/loop186-content.mjs";

const lesson = (n: number) => getLesson(n)!;
const seg = (n: number, i: number) => lesson(n).teacher!.segments[i];
const KANJI = /[\u4e00-\u9fff]/;
type Op = [number, string, unknown, unknown];

describe("ループ 186: ないよう", () => {
  it("スクリプトを もう いちど うごかしても なにも かわらない（185・170 も）", () => {
    for (const f of ["loop186", "loop185", "loop170"])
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

  it("のこり: L878 は help me・L103 は キコが あてさせる・L635 は この レッスンの 本", () => {
    expect(seg(878, 19).say).toContain("Mistakes help me learn.");
    expect(seg(878, 19).slide!.items).toEqual(["Mistakes help me learn."]);
    expect(seg(103, 5).say).not.toContain("What's this?");
    expect(JSON.stringify(lesson(635))).not.toContain("The Shy Dragon");
    expect(seg(524, 19).say).toMatch(/^It's B! /);
  });

  it("先生が「みて」と いう ものが 画面に ある", () => {
    expect(seg(439, 3).say).not.toContain("apples");
    expect(seg(812, 2).say).not.toContain("apples");
    expect(seg(175, 4).say).not.toContain("A cat!");
    expect(seg(646, 0).slide!.emoji).toBe("😢");
    expect(seg(139, 0).slide!.emoji).toBe("🕰️");
  });
});
