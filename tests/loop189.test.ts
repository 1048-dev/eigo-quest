/**
 * 改善ループ 189:
 *  1. ループ 188 の 差分: きれい（なおし なし）
 *  2. ランダム 25 レッスン: L538／L465／L537／L539 クイズの 黒板（こたえの かたちだけ → A・B）・L934 フェンは いない（ビリモが フェンの まね）・
 *     L288 ほんとうの なまえじゃ なくて いい・L88 クイズの 黒板・ロールプレイ L341（6じはん）・L377（エプロンの おんなの ひと）・L415
 *  3. あたらしい みかた「日本語と 英語の いみの ずれ」: L1129（フィンも）・L596（ハルくんの ことば）
 */
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
import { scriptMs, TEACHER_MAX_MS, TEACHER_MIN_MS, unknownSlideItems } from "@/lib/teacher/timing";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS } from "../scripts/loop189-content.mjs";

const lesson = (n: number) => getLesson(n)!;
const seg = (n: number, i: number) => lesson(n).teacher!.segments[i];
const KANJI = /[\u4e00-\u9fff]/;
type Op = [number, string, unknown, unknown];
const block = (w: number, n: number) => {
  const t = readFileSync(`scripts/roleplay/world-${String(w).padStart(2, "0")}.ts`, "utf8");
  return t.slice(t.indexOf(`L(${n},`), t.indexOf(`L(${n + 1},`));
};

describe("ループ 189: ないよう", () => {
  it("スクリプトを もう いちど うごかしても なにも かわらない（188 も）", () => {
    for (const f of ["loop189", "loop188"])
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

  it("1・2年（L1〜400）の 字幕に 漢字が ない・say と subtitleEn が そろう（en の セグメント）", () => {
    for (const n of ns.filter((n) => n <= 400)) for (const s of lesson(n).teacher!.segments) expect(s.subtitleJa ?? "", `L${n}`).not.toMatch(KANJI);
    for (const [n, path] of OPS as Op[]) {
      const m = /^teacher\.segments\.(\d+)\./.exec(path);
      if (!m) continue;
      const s = seg(n, Number(m[1]));
      if (s.lang === "en") expect(s.subtitleEn ?? s.say, `L${n} s${m[1]}`).toBe(s.say);
    }
  });

  it("クイズの 黒板は A・B の 2つ（こたえの かたち だけに しない）", () => {
    for (const [n, i] of [[538, 17], [465, 18], [537, 18], [539, 17]] as const) {
      const items = seg(n, i).slide!.items as string[];
      expect(items, `L${n}`).toHaveLength(2);
      for (const it of items) expect(seg(n, i).say, `L${n}`).toContain(it.replace(/\.$/, ""));
    }
    expect(seg(88, 18).slide!.items).toEqual(["Do you like tennis?", "Yes, I do. I play tennis."]);
  });

  it("ランダム: L934 フェンは いない・L288 なまえ・ロールプレイ L341／L377／L415", () => {
    expect(seg(934, 6).say).not.toMatch(/^Fen /);
    expect(seg(934, 7).say).toContain("Birimo nods.");
    expect(seg(934, 7).say).not.toContain("Fen nods");
    expect(seg(288, 16).say).not.toContain("いわなくて いいよ");
    expect(block(12, 341)).toContain("I get up at six thirty!");
    expect(block(13, 377)).not.toContain("baker's apron");
    expect(block(14, 415)).not.toContain("Let's play contest!");
    expect(block(14, 415)).not.toContain("けんこう");
    expect(JSON.stringify(lesson(415).conversation!.rolePlay)).not.toContain("けんこう");
  });

  it("日本語と 英語の いみ: L1129 フィンも・L596 ハルくんの ことば", () => {
    expect(lesson(1129).conversation!.lines[2].ja).toContain("フィンも");
    expect(seg(596, 19).subtitleJa).toContain("ハルくん「");
  });
});
