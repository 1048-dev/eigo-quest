/**
 * 改善ループ 196:
 *  1. ループ 195 の 差分: きれい ＋ のこり（L609 grammar・L4／L114 goalJa・L959 砂漠・L78／L171 ロールプレイ）
 *  2. ランダム 25 レッスン: こたえの 文（L481）・だれが いったか（L455・L481）・黒板（L854・L591・L255・L860・L831・L878・L1105）
 *  3. あたらしい みかた「フォニックスが アメリカ英語で ただしいか」: was／want（L306・L303・L351・SIGHT_TIP）・auto-（L871・L875）・A＝エイ（L900）・フォニックスの 黒板 13
 */
import { execFileSync } from "node:child_process";
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
import { SIGHT_TIP } from "@/lib/curriculum/w11Phonics";
import { scriptMs, TEACHER_MAX_MS, TEACHER_MIN_MS, unknownSlideItems } from "@/lib/teacher/timing";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS, OPS_SUB } from "../scripts/loop196-content.mjs";

const lesson = (n: number) => getLesson(n)!;
const seg = (n: number, i: number) => lesson(n).teacher!.segments[i];
const KANJI = /[\u4e00-\u9fff]/;
type Op = [number, string, unknown, unknown];

describe("ループ 196: ないよう", () => {
  it("スクリプトを もう いちど うごかしても なにも かわらない（195・194 も）", () => {
    for (const f of ["loop196", "loop195", "loop194"])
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

  it("1・2年（L1〜400）の 字幕・tipJa・goalJa に 漢字が ない", () => {
    for (const n of ns.filter((n) => n <= 400)) {
      const l = lesson(n);
      for (const s of l.teacher!.segments) expect(s.subtitleJa ?? "", `L${n}`).not.toMatch(KANJI);
      expect(l.phonics?.tipJa ?? "", `L${n}`).not.toMatch(KANJI);
      expect(l.conversation?.aiTask?.goalJa ?? "", `L${n}`).not.toMatch(KANJI);
    }
    expect(String(lesson(959).school!.testPoints![0])).not.toContain("砂漠");
  });

  it("フォニックス: was／want は アメリカ英語（「オ」でも「ウォント」でも ない）", () => {
    expect(seg(306, 9).say).toContain("like the U in cup");
    expect(seg(306, 9).subtitleEn).toContain("like the U in cup");
    for (const n of [303, 306, 351]) expect(lesson(n).phonics!.tipJa, `L${n}`).not.toMatch(/ウォント|「オ」に ちかい/);
    for (const k of ["was", "what", "want"]) expect(SIGHT_TIP[k], k).not.toMatch(/ウォント|「オ」/);
    for (const n of [871, 875]) expect(lesson(n).phonics!.tipJa, `L${n}`).not.toContain("オートウ");
    expect(lesson(900).phonics!.tipJa).toContain("エイ・アイ");
  });

  it("フォニックスの 黒板は その セグメントで 先生が いう", () => {
    const norm = (s: string) => s.toLowerCase().replace(/[’“”"]/g, (c) => (c === "’" ? "'" : "")).replace(/[.,!?]/g, "");
    for (const [n, p, , to] of OPS_SUB as Op[]) {
      if (!p.endsWith("slide.items")) continue;
      const s = seg(n, Number(p.split(".")[2]));
      for (const it of to as string[]) {
        if (it.startsWith("-")) continue;
        expect(norm(s.say), `L${n} ${it}`).toContain(norm(it));
      }
    }
  });

  it("ランダム: こたえの 文・だれが いったか", () => {
    expect(seg(481, 18).say).toContain("I'm going to find the brightest star");
    expect(seg(455, 6).say).toContain("Haru says");
    expect(seg(481, 7).say).toContain("I say");
  });

  it("ロールプレイ: L78 の いろ・L171 の ハムが つじつまが あう", () => {
    const t78 = JSON.stringify(lesson(78).conversation!.rolePlay);
    expect(t78).toContain("Birimo mixed red and white");
    expect(t78).not.toContain("Blue and yellow make green");
    const t171 = JSON.stringify(lesson(171).conversation!.rolePlay);
    expect(t171).not.toContain("Ham or cheese?");
    expect(lesson(609).school!.grammar).not.toContain("Next to the");
  });
});
