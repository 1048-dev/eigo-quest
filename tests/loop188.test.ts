/**
 * 改善ループ 188:
 *  1. ループ 187 の 差分と のこり: L797 ロールプレイ（ハルは じぶんの はなし・まんが）・L367（しって いる おばあちゃん・ビリモの サンドイッチ）・L294・L702・L65・L70・L1110 字幕
 *  2. ランダム 25 レッスン: L1038 クイズの なまえ（Riko）・L448 クイズの 黒板・せつめいの 黒板を 先生の ことばに（L590・L612・L709 ほか）
 *  3. あたらしい みかた「数の つじつま」: L369 ねこの かず（ものがたりは 12ひき → れいぶんも twelve）
 */
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
import { scriptMs, TEACHER_MAX_MS, TEACHER_MIN_MS, unknownSlideItems } from "@/lib/teacher/timing";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS } from "../scripts/loop188-content.mjs";

const lesson = (n: number) => getLesson(n)!;
const seg = (n: number, i: number) => lesson(n).teacher!.segments[i];
const KANJI = /[\u4e00-\u9fff]/;
type Op = [number, string, unknown, unknown];

describe("ループ 188: ないよう", () => {
  it("スクリプトを もう いちど うごかしても なにも かわらない（187 も）", () => {
    for (const f of ["loop188", "loop187"])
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
    // かえた セグメント だけ（L1038 s9 の「Make HAPS strong」など もとからの ちがいは のこす）
    for (const [n, path] of OPS as Op[]) {
      const m = /^teacher\.segments\.(\d+)\./.exec(path);
      if (!m) continue;
      const s = seg(n, Number(m[1]));
      if (s.lang === "en") expect(s.subtitleEn ?? s.say, `L${n} s${m[1]}`).toBe(s.say);
    }
  });

  it("のこり: L797 は トトの まねを しない・L367 は しって いる おばあちゃん・L294 字幕は 1かい", () => {
    const rp27 = readFileSync("scripts/roleplay/world-27.ts", "utf8");
    const b797 = rp27.slice(rp27.indexOf("L(797,"), rp27.indexOf("L(798,"));
    expect(b797).not.toContain("pretend I'm Toto");
    expect(JSON.stringify(lesson(797).conversation)).not.toContain("played games until midnight");
    const rp13 = readFileSync("scripts/roleplay/world-13.ts", "utf8");
    expect(rp13).not.toContain("Tell me about your grandma!");
    expect(JSON.stringify(lesson(367).conversation)).toContain("Birimo's sandwich");
    expect(seg(294, 9).subtitleJa!.match(/ew は「ウー」/g)).toHaveLength(1);
    expect(seg(702, 10).subtitleEn).not.toContain("Nt, nt.");
  });

  it("ランダム: L1038 クイズは リコ・L448 クイズの 黒板は 2つ", () => {
    expect(seg(1038, 18).say).toContain("Riko wants a garden");
    expect(seg(1038, 18).say).not.toContain("Amara");
    expect(seg(448, 18).slide!.items).toEqual(["in my picture", "In my picture"]);
  });

  it("数の つじつま: L369 の ねこは どこでも 12ひき", () => {
    const t = JSON.stringify(lesson(369));
    expect(t).not.toContain("five cats");
    expect(t).not.toContain("5ひき");
    expect(lesson(369).school!.expressions[1].en).toBe("Yes, she does. She has twelve cats!");
    expect(seg(369, 15).say).toBe("Yes, she does. She has twelve cats!");
  });
});
