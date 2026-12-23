/**
 * 改善ループ 191:
 *  1. ループ 190 の 差分: きれい（L215 の すきま だけ）＋「あなたの ばん」で 黒板と 先生の かず・なまえが ぶつかる 15（L994・L694・L702 ほか → 先生が いう 文を 黒板に）
 *  2. ランダム 25 レッスン: 「あなたの ばん」の 黒板 7（L944・L974・L1098・L844・L816・L805・L682）・L107・L958／L959・L696・L357（ほしい）・L91・ロールプレイ L294
 *  3. あたらしい みかた「ロールプレイの ながれ」: どの えらびも つぎの セリフに つながる（L415・L1142・L1162・L824・L727・L410・L1102・L414・L1075・L1097）
 */
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
import { scriptMs, TEACHER_MAX_MS, TEACHER_MIN_MS, unknownSlideItems } from "@/lib/teacher/timing";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS, RP_OPS } from "../scripts/loop191-content.mjs";

const lesson = (n: number) => getLesson(n)!;
const seg = (n: number, i: number) => lesson(n).teacher!.segments[i];
const KANJI = /[\u4e00-\u9fff]/;
type Op = [number, string, unknown, unknown];
const block = (w: number, n: number) => {
  const t = readFileSync(`scripts/roleplay/world-${String(w).padStart(2, "0")}.ts`, "utf8");
  return t.slice(t.indexOf(`L(${n},`), t.indexOf(`L(${n + 1},`));
};

describe("ループ 191: ないよう", () => {
  it("スクリプトを もう いちど うごかしても なにも かわらない（190・189 も）", () => {
    for (const f of ["loop191", "loop190", "loop189"])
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

  it("あたらしい 黒板は その セグメントで 先生が いう 文（L107 は 会話の 文）", () => {
    const boards = (OPS as Op[]).filter(([n, p, from]) => from === null && n !== 107 && /^teacher\.segments\.\d+\.slide\.items$/.test(p));
    expect(boards.length).toBeGreaterThanOrEqual(27);
    for (const [n, p] of boards) {
      const s = seg(n, Number(p.split(".")[2]));
      for (const it of s.slide!.items as string[]) expect(s.say.toLowerCase(), `L${n}`).toContain(it.replace(/[.!?]$/, "").toLowerCase());
    }
  });

  it("1・2年（L1〜400）の 字幕と ロールプレイの 日本語に 漢字が ない", () => {
    for (const n of ns.filter((n) => n <= 400)) for (const s of lesson(n).teacher!.segments) expect(s.subtitleJa ?? "", `L${n}`).not.toMatch(KANJI);
    for (const [, n, , to] of RP_OPS as [number, number, string, string][]) if (n <= 400) expect(to, `L${n}`).not.toMatch(KANJI);
  });

  it("かずが ぶつかって いた 黒板: L994・L998 の なかま・L1014・L944", () => {
    expect(JSON.stringify(seg(994, 16).slide!.items)).not.toContain("205");
    expect(JSON.stringify(seg(1014, 16).slide!.items)).toContain("Two adults and three children");
    expect(JSON.stringify(seg(944, 17).slide!.items)).not.toContain("South America");
    expect(seg(357, 7).subtitleJa).toContain("ケーキが ほしい！");
    expect(lesson(357).conversation!.lines[4].ja).toContain("ケーキが ほしい！");
    expect(seg(215, 0).subtitleJa).not.toContain("いるよ！きょうは");
  });

  it("ロールプレイの ながれ: つぎの セリフが どの えらびにも つながる（JSON にも はいった）", () => {
    expect(block(14, 415)).not.toContain('"Why is it healthy?"');
    expect(block(14, 415)).toContain("Why is a colorful lunch box healthy?");
    expect(block(39, 1142)).not.toContain("Just try to finish it all.");
    expect(block(39, 1162)).toContain("Today's topic is food waste.");
    expect(block(28, 824)).not.toContain("Why is walking good?");
    expect(block(25, 727)).toContain("Why do you think so?"); // レッスンの ひょうげんは のこす
    expect(block(10, 294)).not.toContain("Good eyes!");
    expect(JSON.stringify(lesson(415).conversation!.rolePlay)).toContain("Why is a colorful lunch box healthy?");
    expect(JSON.stringify(lesson(1075).conversation!.rolePlay)).toContain("The eyes! Let's ask the speaker.");
  });
});
