/**
 * 改善ループ 193:
 *  1. ループ 192 の 差分: きれい ＋「あなたの ばん」で 先生の「You could say／For example」と 黒板が ちがう（32・L842 うさぎ ⇔ dogs・L849 冬 ⇔ 夏 ほか → 先生が いう 文を 黒板に）
 *  2. ランダム 25 レッスン ＋ のこり: L915 黒板 3・L644 とつぜんの the cat・L1128 more easily・L361 あたらしい ちず・L777／L740／L1170 黒板・ロールプレイ L20／L47／L227／L740
 *  3. あたらしい みかた「図書館／ちからだめしの クイズ」: 300 + 141 もん きれい・ステージ 2 の 書く もんだいで 月〜木ようびが キーワードに ない
 */
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
import { scriptMs, TEACHER_MAX_MS, TEACHER_MIN_MS, unknownSlideItems } from "@/lib/teacher/timing";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS, OPS_LEFTOVER, RP_OPS } from "../scripts/loop193-content.mjs";

const lesson = (n: number) => getLesson(n)!;
const seg = (n: number, i: number) => lesson(n).teacher!.segments[i];
const KANJI = /[\u4e00-\u9fff]/;
type Op = [number, string, unknown, unknown];
const block = (w: number, n: number) => {
  const t = readFileSync(`scripts/roleplay/world-${String(w).padStart(2, "0")}.ts`, "utf8");
  return t.slice(t.indexOf(`L(${n},`), t.indexOf(`L(${n + 1},`));
};

describe("ループ 193: ないよう", () => {
  it("スクリプトを もう いちど うごかしても なにも かわらない（192・191・170 も）", () => {
    for (const f of ["loop193", "loop192", "loop191", "loop170"])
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
    expect(boards.length).toBeGreaterThanOrEqual(30);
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
    }
    for (const [, n, , to] of RP_OPS as [number, number, string, string][]) if (n <= 400) expect(to, `L${n}`).not.toMatch(KANJI);
  });

  it("黒板・字幕: L842 うさぎ・L849 冬・L644 a cat・L1128 more easily・L915", () => {
    expect(JSON.stringify(seg(842, 17).slide!.items)).toContain("rabbits");
    expect(JSON.stringify(seg(849, 17).slide!.items)).toContain("Winter");
    expect(seg(644, 7).say).toContain("a cat was waiting there");
    expect(seg(644, 7).say).not.toContain("the cat was waiting there");
    expect(seg(1128, 7).say).toContain("find friends more easily");
    expect(seg(1128, 7).subtitleEn).toBe(seg(1128, 7).say);
    expect(seg(915, 14).slide!.items).toHaveLength(2);
    expect(JSON.stringify(seg(915, 19).slide!.items)).toContain("famous for");
  });

  it("ロールプレイ: L20 I like・L47・L740 はんぶん・L227 he／she", () => {
    expect(block(1, 20)).toContain("I like apples.");
    expect(block(2, 47)).not.toContain("It's in the box, too!");
    expect(block(25, 740)).not.toContain("I'm a big, tall clock! You get a point!");
    expect(block(8, 227)).toContain("Use he or she!");
    expect(JSON.stringify(lesson(20).conversation!.rolePlay)).toContain("I like sandwiches.");
  });

  it("ちからだめし ステージ 2: どの ようびを 書いても キーワードに なる", () => {
    const raw = readFileSync("content/yearly/stage-2.json", "utf8").toLowerCase();
    const line = raw.split("\n").find((l) => l.includes('"keywords"') && l.includes("saturday"))!;
    for (const d of ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"]) expect(line).toContain(`"${d}"`);
  });
});
