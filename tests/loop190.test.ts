/**
 * 改善ループ 190:
 *  1. ループ 189 の 差分: きれい → おなじ もれ: クイズの 黒板が「～」の かた だけ（L193・L198・L211・L242・L291・L475・L481・L501・L505・L508・L510・L597・L952 → 先生が いう 2つの 文）
 *  2. ランダム 25 レッスン: L998 黒板（760びん・15ばん）・L298／L215 字幕の くりかえし・ロールプレイ L977（エンバーの まね を やめる）・L160（いちご）
 *  3. あたらしい みかた「字幕と 声の ずれ」: L450・L1116・L1118・L830（字幕だけ）
 */
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
import { scriptMs, TEACHER_MAX_MS, TEACHER_MIN_MS, unknownSlideItems } from "@/lib/teacher/timing";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS } from "../scripts/loop190-content.mjs";

const lesson = (n: number) => getLesson(n)!;
const seg = (n: number, i: number) => lesson(n).teacher!.segments[i];
const KANJI = /[\u4e00-\u9fff]/;
type Op = [number, string, unknown, unknown];
const block = (w: number, n: number) => {
  const t = readFileSync(`scripts/roleplay/world-${String(w).padStart(2, "0")}.ts`, "utf8");
  return t.slice(t.indexOf(`L(${n},`), t.indexOf(`L(${n + 1},`));
};

describe("ループ 190: ないよう", () => {
  it("スクリプトを もう いちど うごかしても なにも かわらない（189 も）", () => {
    for (const f of ["loop190", "loop189"])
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

  it("1・2年（L1〜400）の 字幕に 漢字が ない・say と subtitleEn の ことばが そろう（en の セグメント）", () => {
    for (const n of ns.filter((n) => n <= 400)) for (const s of lesson(n).teacher!.segments) expect(s.subtitleJa ?? "", `L${n}`).not.toMatch(KANJI);
    const words = (t: string) => t.toLowerCase().replace(/[^a-z'\- ]/g, " ").split(/\s+/).filter(Boolean);
    for (const [n, path] of OPS as Op[]) {
      const m = /^teacher\.segments\.(\d+)\.subtitleEn$/.exec(path);
      if (!m) continue;
      const s = seg(n, Number(m[1]));
      const said = new Set(words(s.say));
      // 「O-pe-nup」の ような よみかたの かきかたは のぞく
      const extra = words(s.subtitleEn ?? "").filter((w) => !said.has(w) && !w.includes("-"));
      expect(extra, `L${n} s${m[1]}`).toEqual([]);
    }
  });

  it("クイズの 黒板は 先生が いう 2つの 文（「～」の かた だけに しない）", () => {
    const quiz = (OPS as Op[]).filter(([, p, from]) => from === null && /^teacher\.segments\.\d+\.slide\.items$/.test(p));
    expect(quiz.length).toBeGreaterThanOrEqual(14);
    for (const [n, p] of quiz) {
      const i = Number(p.split(".")[2]);
      const items = seg(n, i).slide!.items as string[];
      expect(items.length, `L${n}`).toBeGreaterThanOrEqual(2);
      for (const it of items) {
        expect(it, `L${n}`).not.toContain("～");
        expect(seg(n, i).say, `L${n}`).toContain(it.replace(/\.$/, ""));
      }
    }
  });

  it("ランダム: L998 黒板・L298／L215 字幕・ロールプレイ L977／L160", () => {
    expect(JSON.stringify(seg(998, 16).slide!.items)).not.toContain("1120");
    expect(seg(298, 11).subtitleJa).not.toContain("むねを はって！ むねを はって！");
    expect(seg(298, 0).subtitleJa).not.toContain("リハーサル。リハーサル");
    expect(seg(215, 0).subtitleJa).not.toContain("まって いるよ！ たびびとさんが");
    expect(block(33, 977)).not.toContain("I'm Ember");
    const c977 = lesson(977).conversation!;
    expect(JSON.stringify(c977.rolePlay)).not.toContain("Ember");
    expect(c977.aiTask!.starterEn).toBe("The shaking stopped! Let's run outside!");
    expect(c977.aiTask!.goalJa).not.toContain("エンバーの やく");
    expect(block(6, 160)).toContain("OK! A big strawberry parfait!");
  });

  it("字幕と 声: L450・L1116・L1118・L830", () => {
    expect(seg(450, 4).subtitleEn).not.toContain("Like a live show");
    expect(seg(450, 4).subtitleJa).not.toContain("ライブショーの live");
    expect(seg(1116, 9).subtitleEn).toContain("Say UP strongly!");
    expect(seg(1118, 9).subtitleEn).toContain("like one word");
    expect(seg(830, 9).subtitleEn).toContain("the small word to is soft");
  });
});
