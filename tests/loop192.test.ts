/**
 * 改善ループ 192:
 *  1. ループ 191 の 差分: きれい ＋「あなたの ばん」で 先生が「Say, X」と いうのに 黒板が べつの 文（30・L666 にんじん ⇔ apple ほか → 先生が いう 文を 黒板に）
 *  2. ランダム 25 レッスン: 「あなたの ばん」の 黒板（L893・L973・L1003・L1008）・L1008 こたえの 黒板・L160／L71 字幕・L345 エマが「My name is Riko.」・L612 ロールプレイ
 *  3. あたらしい みかた「クイズで まちがいの 選択肢も 正解」: L600／L27／L120 の 日本語・cap ⇔ ぼうし・food の 絵に 🥐 🧀
 */
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
import { meaningClash } from "@/lib/curriculum/choiceMeaning";
import { pictureClash } from "@/lib/curriculum/pictureClash";
import { scriptMs, TEACHER_MAX_MS, TEACHER_MIN_MS, unknownSlideItems } from "@/lib/teacher/timing";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS, RP_OPS } from "../scripts/loop192-content.mjs";

const lesson = (n: number) => getLesson(n)!;
const seg = (n: number, i: number) => lesson(n).teacher!.segments[i];
const KANJI = /[\u4e00-\u9fff]/;
type Op = [number, string, unknown, unknown];
const block = (w: number, n: number) => {
  const t = readFileSync(`scripts/roleplay/world-${String(w).padStart(2, "0")}.ts`, "utf8");
  return t.slice(t.indexOf(`L(${n},`), t.indexOf(`L(${n + 1},`));
};

describe("ループ 192: ないよう", () => {
  it("スクリプトを もう いちど うごかしても なにも かわらない（191・190・170 も）", () => {
    for (const f of ["loop192", "loop191", "loop190", "loop170"])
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

  it("あたらしい 黒板は その セグメントで 先生が いう 文（～ の まえ まで）", () => {
    const boards = (OPS as Op[]).filter(([, p, from]) => from === null && /^teacher\.segments\.\d+\.slide\.items$/.test(p));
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

  it("黒板・字幕: L666 にんじん・L1008・L345 エマ・L160 ほしい", () => {
    expect(JSON.stringify(seg(666, 17).slide!.items)).toContain("carrot");
    expect(JSON.stringify(seg(1008, 18).slide!.items)).not.toContain("A different one, please.");
    expect(seg(345, 10).say).not.toContain("My name is Riko.");
    expect(seg(345, 10).say).toContain("My name is Emma.");
    expect(seg(160, 7).subtitleJa).toContain("ほしい");
    expect(block(21, 612)).not.toContain("No, that's all. Thank you.");
    expect(JSON.stringify(lesson(612).conversation!.rolePlay)).toContain("The game starts at three. Got it!");
  });

  it("クイズで まちがいの 選択肢が 正解に みえない（L600・L27・L120・cap・food）", () => {
    expect(lesson(600).school!.expressions![1].ja).not.toBe("いっしょに おどりませんか？");
    expect(lesson(27).school!.expressions![1].ja).toContain("あなたは");
    expect(lesson(120).school!.expressions![2].ja).not.toBe(lesson(95).school!.expressions!.find((e) => e.en.startsWith("Here you are"))?.ja);
    expect(meaningClash("キャップ", "ぼうし")).not.toBeNull();
    expect(pictureClash("food", "🥐")).toBe(true);
    expect(pictureClash("food", "🧀")).toBe(true);
  });
});
