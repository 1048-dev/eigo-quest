/**
 * 改善ループ 195:
 *  1. ループ 194 の 差分: きれい ＋ 字幕の くりかえし 9（L228・L357 ほか）＋ こたえの 黒板を 先生が よむ（L455・L501・L539・L88・L1077）
 *  2. ランダム 25 レッスン: 「あなたの ばん」の 黒板（L640・L627・L1027・L1193・L904）・くりかえしの 黒板（L1193・L1054）
 *  3. あたらしい みかた「レッスンの めあてと ほんとうに ならう こと」: testPoints（L930・L959・L960・L990・L1020 ほか）・grammar・recap・goalJa
 */
import { execFileSync } from "node:child_process";
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
import { scriptMs, TEACHER_MAX_MS, TEACHER_MIN_MS, unknownSlideItems } from "@/lib/teacher/timing";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS, OPS_RANDOM } from "../scripts/loop195-content.mjs";

const lesson = (n: number) => getLesson(n)!;
const seg = (n: number, i: number) => lesson(n).teacher!.segments[i];
const KANJI = /[\u4e00-\u9fff]/;
type Op = [number, string, unknown, unknown];

describe("ループ 195: ないよう", () => {
  it("スクリプトを もう いちど うごかしても なにも かわらない（194・189 も）", () => {
    for (const f of ["loop195", "loop194", "loop189"])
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

  it("1・2年（L1〜400）の 字幕・testPoints・grammar・goalJa に 漢字が ない", () => {
    for (const n of ns.filter((n) => n <= 400)) {
      const l = lesson(n);
      for (const s of l.teacher!.segments) expect(s.subtitleJa ?? "", `L${n}`).not.toMatch(KANJI);
      for (const t of l.school?.testPoints ?? []) expect(String(t), `L${n}`).not.toMatch(KANJI);
      expect(l.conversation?.aiTask?.goalJa ?? "", `L${n}`).not.toMatch(KANJI);
    }
  });

  it("字幕の くりかえしが ない（L228・L357・L253 ほか）", () => {
    for (const [n, i] of [[228, 12], [242, 11], [245, 11], [247, 11], [253, 11], [254, 12], [297, 7], [325, 5], [357, 0]] as const) {
      const ja = seg(n, i).subtitleJa ?? "";
      const half = ja.slice(0, Math.floor(ja.length / 2)).trim();
      expect(half.length > 0 && ja.split(half).length > 2, `L${n} s${i}: ${ja}`).toBe(false);
    }
  });

  it("こたえの 文を 先生が いう（L455・L501・L539・L88・L1077）", () => {
    expect(seg(455, 19).say).toContain("we weren't scared");
    expect(seg(501, 19).say).toContain("people saw pictures in the stars");
    expect(seg(539, 18).say).toContain("The lake is as blue as the sky.");
    expect(seg(88, 18).say).toContain("Yes, I do. I play tennis.");
    expect(seg(1077, 7).say).toContain("even in the deepest trench");
    for (const [n, i] of [[455, 19], [501, 19], [539, 18], [88, 18], [1077, 7]] as const)
      expect(seg(n, i).subtitleEn, `L${n}`).toContain(seg(n, i).say.split(". ")[1].slice(0, 12));
  });

  it("ランダム: 新しい 黒板は その セグメントで 先生が いう 文", () => {
    const norm = (s: string) => s.toLowerCase().replace(/[’]/g, "'");
    for (const [n, p] of OPS_RANDOM as Op[]) {
      const s = seg(n, Number(p.split(".")[2]));
      for (const it of s.slide!.items as string[]) expect(norm(s.say), `L${n}`).toContain(norm(it.split("～")[0].replace(/[.!?]$/, "").trim()));
    }
  });

  it("めあて: ならわない ことばを testPoints・goalJa に かかない", () => {
    expect(String(lesson(930).school!.testPoints![0])).not.toContain("had already");
    expect(String(lesson(960).school!.testPoints![0])).not.toContain("hardly ever");
    expect(String(lesson(990).school!.testPoints![0])).not.toContain("unless");
    expect(String(lesson(1020).school!.testPoints![0])).not.toContain("Would you mind");
    expect(String(lesson(375).school!.testPoints![1])).toContain("gets, washes, studies, goes");
    expect(String(lesson(345).school!.testPoints![0])).not.toContain("What time と Where");
    expect(lesson(53).conversation!.aiTask!.goalJa).not.toContain("Wait!");
    expect(lesson(959).conversation!.aiTask!.goalJa).not.toContain("As a result");
  });
});
