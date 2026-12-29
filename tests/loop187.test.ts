/**
 * 改善ループ 187:
 *  1. ループ 186 の 差分と のこり: L747（クイズが こたえを いわない）・L436／L533（え を そうぞう）・L533 s4 two dancers・L1087・L646・L648・L125・L757
 *  2. ランダム 25 レッスン: L1051・L865・L520・L1110・L110・L634 ほか（黒板の 文を 先生が いう）
 *  3. あたらしい みかた「子どもに ふさわしい か」: L370 パパ・ママが いない 子にも・L281 ほかの 国の たべものを funny と いわない
 */
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
import { scriptMs, TEACHER_MAX_MS, TEACHER_MIN_MS, unknownSlideItems } from "@/lib/teacher/timing";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS } from "../scripts/loop187-content.mjs";

const lesson = (n: number) => getLesson(n)!;
const seg = (n: number, i: number) => lesson(n).teacher!.segments[i];
const KANJI = /[\u4e00-\u9fff]/;
type Op = [number, string, unknown, unknown];

describe("ループ 187: ないよう", () => {
  it("スクリプトを もう いちど うごかしても なにも かわらない（186 も）", () => {
    for (const f of ["loop187", "loop186"])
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
    for (const n of ns) for (const s of lesson(n).teacher!.segments) if (s.lang === "en") expect(s.subtitleEn ?? s.say, `L${n}`).toBe(s.say);
  });

  it("のこり: L747 クイズが こたえを いわない・L533 は りんごで ない・L1087 は 本を もたない", () => {
    expect(seg(747, 18).say).toMatch(/^Quiz time! Where is the girl with two left shoes\? A, /);
    expect(seg(747, 8).say).toContain("bottom left corner");
    expect(seg(533, 4).say).not.toContain("apples");
    expect(seg(1087, 2).say).not.toContain("holding up my book");
    expect(seg(757, 7).slide!.items![0]).toContain("you mean, I'm excited."); // ループ 234: まがった 引用符を とった
  });

  it("ランダム: 黒板の 文を 先生が いう（L1051・L865・L520・L1110）", () => {
    expect(seg(1051, 15).say).toContain("Everything is getting darker!");
    expect(seg(865, 6).say).toContain("We asked Captain Pell");
    expect(seg(520, 7).say).toContain("And I like soccer.");
    expect(seg(1110, 6).say).toContain("Welcome to the Storytelling Festival!");
  });

  it("子どもに ふさわしい: L370 は じぶんの パパ・ママを きめつけない・L281 は funny で ない", () => {
    expect(JSON.stringify(lesson(370).conversation)).not.toContain("Tell me about your dad!");
    expect(JSON.stringify(lesson(370).conversation)).not.toContain("tell me about your mom!");
    expect(readFileSync("scripts/roleplay/world-13.ts", "utf8")).not.toContain("Tell me about your dad!");
    expect(JSON.stringify(lesson(281))).not.toContain("look funny and yummy");
  });
});
