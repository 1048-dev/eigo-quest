/**
 * 改善ループ 199:
 *  1. ループ 198 の 差分: きれい ＋ のこり（L365 gangway・まっすぐな "" → “ ”・びっくりマーク・L765 すきま・L80 だれの おみせ）
 *  2. ランダム 25 レッスン: 黒板と 声の ずれ（L1041・L1042・L782・L652）・L1130・L782 はいた・ロールプレイ L322
 *  3. あたらしい みかた「まえの レッスンの ふりかえりが ほんとうか」: L1176／L1177 The Lighthouse Cat・L1042 Last time
 */
import { execFileSync } from "node:child_process";
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
import { scriptMs, TEACHER_MAX_MS, TEACHER_MIN_MS, unknownSlideItems } from "@/lib/teacher/timing";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS } from "../scripts/loop199-content.mjs";

const lesson = (n: number) => getLesson(n)!;
const seg = (n: number, i: number) => lesson(n).teacher!.segments[i];
const KANJI = /[\u4e00-\u9fff]/;
type Op = [number, string, unknown, unknown];

describe("ループ 199: ないよう", () => {
  it("スクリプトを もう いちど うごかしても なにも かわらない（198・197 も）", () => {
    for (const f of ["loop199", "loop198", "loop197"])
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
      for (const l of lesson(n).conversation?.lines ?? []) expect(l.ja, `L${n}`).not.toMatch(KANJI);
    }
    for (const [n, p] of OPS as Op[]) {
      if (!p.endsWith(".say")) continue;
      const s = seg(n, Number(p.split(".")[2]));
      if (s.lang === "en") expect(s.subtitleEn, `L${n} ${p}`).toBe(s.say);
    }
  });

  it("のこり: L365 gangway が きえた・字幕に まっすぐな \" が ない・ビックリマーク なし・L80 ビリモの おみせ", () => {
    expect(JSON.stringify(lesson(365))).not.toContain("gangway");
    expect(lesson(365).tpr![0].en).toBe("Walk off the ship.");
    for (const n of [308, 776, 777, 778, 779, 780])
      for (const s of lesson(n).teacher!.segments) expect(s.subtitleJa ?? "", `L${n}`).not.toContain('"');
    expect(JSON.stringify(lesson(762))).not.toContain("ビックリマーク");
    expect(seg(80, 4).say).toContain("Haru comes to Birimo's shop.");
    expect(seg(80, 4).subtitleEn).toBe(seg(80, 4).say);
  });

  it("ランダム: くりかえしの 黒板は 先生が いった 文（マイクの めあて）", () => {
    expect(seg(1041, 15).slide!.items).toEqual(["On the one hand, people love animals."]);
    expect(seg(1042, 15).slide!.items).toEqual(["How about using reusable bags?"]);
    expect(seg(782, 15).slide!.items).toEqual(["I have a headache."]);
    expect(seg(652, 9).slide!.items).toContain("↘");
    expect(seg(1130, 13).say).toContain("Cheer up your friend with a pat on the back!");
    expect(lesson(782).phonics!.tipJa).not.toContain("（はいた）");
  });

  it("ふりかえり: リコの おはなしは The Lighthouse Cat・L1042 アマラは キツネに あいに いく", () => {
    for (const n of [1176, 1177]) {
      const s = JSON.stringify(lesson(n));
      expect(s, `L${n}`).not.toContain("Moon Fox");
      expect(s, `L${n}`).not.toContain("月の キツネ");
    }
    expect(seg(1176, 6).say).toContain("The Lighthouse Cat");
    expect(seg(1042, 0).say).toContain("visit foxes at a sanctuary");
    expect(seg(1042, 0).say).not.toContain("draw foxes");
  });
});
