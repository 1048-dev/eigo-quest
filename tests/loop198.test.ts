/**
 * 改善ループ 198:
 *  1. ループ 197 の 差分: きれい ＋ のこり（L152 n〜z・L227 hero・L1058 ひかり・L76 だれが・L61／L72／L80 字幕）
 *  2. ランダム 25 レッスン: L1187 英語・だれが いったか（L637・L981・L86）・L205 字幕・黒板（L1089・L739）
 *  3. あたらしい みかた「先生の 英語が 学年に むずかしすぎないか」: 1〜3年の むずかしい ことば 14
 */
import { execFileSync } from "node:child_process";
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
import { scriptMs, TEACHER_MAX_MS, TEACHER_MIN_MS, unknownSlideItems } from "@/lib/teacher/timing";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS } from "../scripts/loop198-content.mjs";

const lesson = (n: number) => getLesson(n)!;
const seg = (n: number, i: number) => lesson(n).teacher!.segments[i];
const KANJI = /[\u4e00-\u9fff]/;
type Op = [number, string, unknown, unknown];

describe("ループ 198: ないよう", () => {
  it("スクリプトを もう いちど うごかしても なにも かわらない（197・172・184 も）", () => {
    for (const f of ["loop198", "loop197", "loop184", "loop172"])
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

  it("のこり: L152 は n〜z の もじ・L227 ビリモが こたえる・L1058 ひかり・L61／L72／L80 字幕", () => {
    const l152 = JSON.stringify(lesson(152).conversation) + JSON.stringify(lesson(152).teacher);
    expect(l152).not.toMatch(/small [jl]\b/);
    expect(seg(152, 18).slide!.items).toEqual(["y", "v"]);
    expect(seg(227, 7).say).toContain("My hero is Ms. Emma!");
    expect(JSON.stringify(lesson(1058))).not.toContain("しんかいの 光");
    for (const [n, i] of [[61, 6], [72, 5], [80, 4]]) expect(seg(n, i).subtitleEn, `L${n}`).toBe(seg(n, i).say);
  });

  it("ランダム: L1187 英語・だれが いったか・L205 字幕", () => {
    expect(JSON.stringify(lesson(1187).conversation)).not.toContain("what do you see when you're twenty");
    expect(seg(637, 7).say).toContain("Kiko says,");
    expect(seg(981, 7).say).toContain("Grandma Tomo says,");
    expect(seg(86, 6).say).toContain("Riko says,");
    expect(seg(205, 6).subtitleEn).not.toContain("Today, I say, I'm a vet");
  });

  it("むずかしい ことば: 1〜3年の 先生の 英語から きえた", () => {
    const gone: [number, string][] = [
      [314, "future selves"], [381, "keep a chat alive"], [224, "Which word fits?"], [284, "get around"],
      [368, "spider trap"], [254, "Describe a country"], [337, "native speaker"], [367, "forehead"],
      [459, "squint"], [513, "Flick your wrist"], [566, "You're stuck"],
    ];
    for (const [n, w] of gone) expect(JSON.stringify(lesson(n).teacher), `L${n}`).not.toContain(w);
    expect(JSON.stringify(lesson(314).conversation!.lines)).not.toContain("future selves");
  });
});
