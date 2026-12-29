/**
 * 改善ループ 194:
 *  1. ループ 193 の 差分: きれい ＋「あなたの ばん」で 先生の れいと 黒板が ちがう のこり（65・4年 world-26・L794 for three minutes ⇔ since Monday・L1073 octopus ⇔ giant squid・L845 ほか → 先生が いう 文を 黒板に）
 *  2. ランダム 25 レッスン ＋ のこり: L846・L903・L1148・L1168 黒板・L659 キコが じぶんで きいて じぶんで こたえる・L1061 Coral Library／ひかる さお・L253 字幕の くりかえし
 *  3. あたらしい みかた「先生の ぶんぽうの せつめい」: L392 Questions use any（ぜったいでは ない）・L830 made of ⇔ made from・L414 rice は かぞえない・L698 Short vowel?・L712 in-・L369 -es
 */
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
import { scriptMs, TEACHER_MAX_MS, TEACHER_MIN_MS, unknownSlideItems } from "@/lib/teacher/timing";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS, OPS_LEFTOVER, RP_OPS } from "../scripts/loop194-content.mjs";

const lesson = (n: number) => getLesson(n)!;
const seg = (n: number, i: number) => lesson(n).teacher!.segments[i];
const KANJI = /[\u4e00-\u9fff]/;
type Op = [number, string, unknown, unknown];
const block = (w: number, n: number) => {
  const t = readFileSync(`scripts/roleplay/world-${String(w).padStart(2, "0")}.ts`, "utf8");
  return t.slice(t.indexOf(`L(${n},`), t.indexOf(`L(${n + 1},`));
};

describe("ループ 194: ないよう", () => {
  it("スクリプトを もう いちど うごかしても なにも かわらない（193・182・170 も）", () => {
    for (const f of ["loop194", "loop193", "loop182", "loop170"])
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

  it("「あなたの ばん」の あたらしい 黒板は その セグメントで 先生が いう 文", () => {
    const boards = (OPS_LEFTOVER as Op[]).filter(([, p, from]) => from === null && /^teacher\.segments\.\d+\.slide\.items$/.test(p));
    expect(boards.length).toBeGreaterThanOrEqual(60);
    const norm = (s: string) => s.toLowerCase().replace(/[’]/g, "'");
    for (const [n, p] of boards) {
      const s = seg(n, Number(p.split(".")[2]));
      for (const it of s.slide!.items as string[]) expect(norm(s.say), `L${n}`).toContain(norm(it.split("～")[0].replace(/[.!?]$/, "").trim()));
    }
  });

  it("1・2年（L1〜400）の 字幕・日本語・ロールプレイに 漢字が ない", () => {
    for (const n of ns.filter((n) => n <= 400)) {
      for (const s of lesson(n).teacher!.segments) expect(s.subtitleJa ?? "", `L${n}`).not.toMatch(KANJI);
      for (const e of lesson(n).school?.expressions ?? []) expect(e.ja ?? "", `L${n}`).not.toMatch(KANJI);
      for (const t of lesson(n).school?.testPoints ?? []) expect(String(t), `L${n}`).not.toMatch(KANJI);
    }
    for (const [, n, , to] of RP_OPS as [number, number, string, string][]) if (n <= 400) expect(to, `L${n}`).not.toMatch(KANJI);
  });

  it("ぶんぽうの せつめい: L392 たいてい any・L830 made of・L414 rice・L698・L369", () => {
    expect(seg(392, 8).say).toContain("Most questions use any.");
    expect(seg(392, 8).subtitleEn).toContain("Most questions use any.");
    expect(seg(392, 8).subtitleJa).toContain("たいてい any");
    expect(seg(830, 8).say).toContain("Made of tells the material.");
    expect(seg(830, 8).say).not.toContain("made from");
    for (const i of [8, 19]) {
      expect(seg(414, i).say, `s${i}`).toContain("We don't count rice");
      expect(seg(414, i).subtitleEn, `s${i}`).toBe(seg(414, i).say);
      expect(seg(414, i).subtitleJa, `s${i}`).toContain("かぞえない");
    }
    expect(seg(698, 9).say).toContain("Does the vowel turn short?");
    expect(String(lesson(369).school!.testPoints![1])).not.toContain("ce・ge・ss・zz で おわる ことばの -es");
  });

  it("ランダム: L659 ハルが きいて キコが こたえる・L1061 Coral Library／ひかる さお・L253・L846", () => {
    const c = lesson(659).conversation!.lines;
    expect(c[0].en).toContain("What's it about?");
    expect(c[1].en).not.toContain("What's it about?");
    expect(seg(659, 6).say).toContain("What's it about? Kiko says, Yes!");
    expect(JSON.stringify(lesson(1061).conversation!.lines)).not.toContain("Research Center");
    expect(block(36, 1061)).not.toContain("ひかる ルアー");
    expect(seg(253, 0).subtitleJa).not.toContain("りょこうポスターを つくろう。りょこうポスターを つくろう");
    // ループ 240: 黒板は ～ の わく（じぶんの 文で マイクが とおる）・先生の れいは say の なか
    expect(seg(846, 17).say).toContain("Drawing is fun");
  });
});
