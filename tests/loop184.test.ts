/**
 * 改善ループ 184:
 *  1. 1・2年の こたえ（L1〜400）: 先生が こたえを いう 29・黒板は いう ことば だけ 18（L231 は こたえが library）
 *  2. ループ 183 の のこり: L605 s19（字幕と say が ちがう）・L660 s19・L514 s19 と 4年の こたえの 黒板 11
 *  3. ランダム 25 レッスン: L1087 Oren は おとこのこ・L1097・L1188・L806・L429・L1043・L971・L978・L724 の 黒板
 */
import { execFileSync } from "node:child_process";
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
import { scriptMs, TEACHER_MAX_MS, TEACHER_MIN_MS, unknownSlideItems } from "@/lib/teacher/timing";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS, OPS_GRADE12 } from "../scripts/loop184-content.mjs";

const lesson = (n: number) => getLesson(n)!;
const seg = (n: number, i: number) => lesson(n).teacher!.segments[i];
const norm = (s: string) => s.toLowerCase().replace(/[’]/g, "'").replace(/[.!?,]+$/g, "");
const KANJI = /[\u4e00-\u9fff]/;
type Op = [number, string, unknown, unknown];

describe("ループ 184: ないよう", () => {
  it("スクリプトを もう いちど うごかしても なにも かわらない（183・170 も）", () => {
    for (const f of ["loop184", "loop183", "loop170"])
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

  it("1・2年の こたえ: 先生が こたえを いい、黒板は いう ことば だけ", () => {
    const answers = (OPS_GRADE12 as Op[]).filter(([, p]) => p.endsWith(".subtitleJa"));
    expect(answers.length).toBe(29);
    const boards = (OPS_GRADE12 as Op[]).filter(([, p]) => p.endsWith(".slide.items"));
    for (const [n, p] of [...answers, ...boards]) {
      const a = seg(n, Number(p.split(".")[2]));
      expect(a.say, `L${n}`).toMatch(/^It's [AB]! /);
      for (const item of a.slide?.items ?? []) expect(a.say.toLowerCase(), `L${n}`).toContain(norm(item));
    }
    for (const [n, p] of answers) {
      const a = seg(n, Number(p.split(".")[2]));
      expect(a.subtitleJa, `L${n}`).toMatch(/^こたえは [AB]！/);
      expect(a.subtitleJa!.slice(5, 6), `L${n}`).toBe(a.say.slice(5, 6));
      expect(a.say.startsWith(a.subtitleEn!), `L${n}`).toBe(true);
    }
    expect(seg(231, 19).slide!.items.join(" ")).toContain("library");
    expect(seg(388, 18).say).toMatch(/\bbridge\b/i);
  });

  it("ループ 183 の のこり と ランダムの 黒板", () => {
    expect(seg(605, 19).subtitleEn).toBe(seg(605, 19).say);
    expect(seg(514, 19).say).toContain("A blue whale is heavier than an elephant.");
    expect(seg(1087, 6).say).not.toContain("Oren was scared");
    expect(seg(1087, 6).say).toContain("The girl was scared.");
  });
});
