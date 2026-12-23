/**
 * 改善ループ 200:
 *  1. ループ 199 の 差分: きれい ＋ のこり（L85 nk・L1130 Frustrated・L435）＋ くりかえしの 黒板が 先生の 1文と ちがう 10 レッスン
 *  2. ランダム 25 レッスン: くりかえしの 黒板（L1199・L1090・L784・L1052・L1028・L696）・L449・L617 だれが・L1090 金の ページ
 *  3. あたらしい みかた「1つの レッスンの なかで じかん・きせつ・てんき・ばしょが くいちがわないか」: 136 → 0（なおし なし）
 */
import { execFileSync } from "node:child_process";
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
import { scriptMs, TEACHER_MAX_MS, TEACHER_MIN_MS, unknownSlideItems } from "@/lib/teacher/timing";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS } from "../scripts/loop200-content.mjs";

const lesson = (n: number) => getLesson(n)!;
const seg = (n: number, i: number) => lesson(n).teacher!.segments[i];
const KANJI = /[\u4e00-\u9fff]/;
type Op = [number, string, unknown, unknown];

describe("ループ 200: ないよう", () => {
  it("スクリプトを もう いちど うごかしても なにも かわらない（199・198 も）", () => {
    for (const f of ["loop200", "loop199", "loop198"])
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

  it("1・2年（L1〜400）の 字幕に 漢字が ない・en の say と subtitleEn が おなじ", () => {
    for (const n of ns) {
      if (n > 400) continue;
      for (const s of lesson(n).teacher!.segments) expect(s.subtitleJa ?? "", `L${n}`).not.toMatch(KANJI);
    }
    for (const [n, p] of OPS as Op[]) {
      if (!p.endsWith(".say")) continue;
      const s = seg(n, Number(p.split(".")[2]));
      if (s.lang === "en") expect(s.subtitleEn, `L${n} ${p}`).toBe(s.say);
    }
  });

  it("のこり: L85 nk の れい・L1130 はくは みっつ・L435 Throw it", () => {
    expect(seg(85, 9).slide!.items).toEqual(["ck", "ng", "nk", "duck", "ring", "pink"]);
    expect(seg(1130, 11).say).not.toContain("No extra e");
    expect(lesson(1130).phonics!.tipJa).not.toContain("よけいな e");
    expect(seg(435, 11).say).toBe(seg(435, 11).subtitleEn);
    expect(seg(435, 11).say).toContain("Throw it into the basket!");
  });

  it("ランダム: くりかえしの 黒板は 先生が いった 文（マイクの めあて）・だれが いったか", () => {
    expect(seg(1199, 14).slide!.items).toEqual(["A little sad, but excited, too."]);
    expect(seg(1090, 16).slide!.items).toEqual(["My room was so quiet that I could hear the clock."]);
    expect(seg(784, 17).slide!.items).toEqual(["Since Sunday."]);
    expect(seg(1090, 8).say).toContain("Paint pictures with your words.");
    expect(seg(617, 7).say).toContain("I say, Hmm. Then who ate the pie?");
  });
});
