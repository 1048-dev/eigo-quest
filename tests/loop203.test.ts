/**
 * 改善ループ 203:
 *  1. ループ 202 の src の なおしの のこり: 子どもが たずねる 場面（Ask your friend…・Ask me again!）では しつもんも こたえに のこす（L574・L608）
 *     L484 s16 の 黒板が さそう 人の ことば（Maybe next time!）→ Yes, I am. ／ No, I'm not.・L574 の 黒板・L1047 kiko → Kiko
 *  2. ランダム 25 レッスン: L811／L1037 字幕・L903／L1037 ロールプレイ
 *  3. あたらしい みかた「日本語の 字の まちがい」: 2にん → ふたり・300ぼん → 300ぽん・すきま・まね を → まねを
 */
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
import { scriptMs, TEACHER_MAX_MS, TEACHER_MIN_MS, unknownSlideItems } from "@/lib/teacher/timing";
import { speakAltsOf, speakTargetOf } from "@/lib/teacher/listenFirst";
import { matchSpeechAny } from "@/lib/speech/speechMatch";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS } from "../scripts/loop203-content.mjs";

const lesson = (n: number) => getLesson(n)!;
type Op = [number, string, unknown, unknown];
type Seg = Parameters<typeof speakAltsOf>[0];
const sg = (say: string, items: string[]) =>
  ({ kind: "repeat", lang: "en", say, subtitleEn: say, subtitleJa: "", pauseMs: 3000, slide: { title: "", items } }) as unknown as Seg;

describe("ループ 203: Your turn の えらぶ こたえ", () => {
  it("Ask の 場面では しつもんも こたえ・ask が なければ ループ 202 の まま", () => {
    expect(speakAltsOf(sg("Your turn! Ask me again!", ["Can you say that again?", "The screen froze."]))).toEqual([
      "Can you say that again?",
      "The screen froze.",
    ]);
    expect(speakAltsOf(sg("Your turn! How are you? I'm good.", ["How are you?", "I'm good."]))?.slice(0, 1)).toEqual(["I'm good."]); // ループ 224: きもちの こたえも あとに たす
  });

  it("L608 s17: Can you say that again? で いえた", () => {
    const alts = speakAltsOf(lesson(608).teacher!.segments[17] as Seg);
    expect(alts?.some((a) => /\?$/.test(a))).toBe(true);
  });

  it("L484 s16: こどもの こたえで いえた・さそう 人の ことばでは いえない", () => {
    const s = lesson(484).teacher!.segments[16];
    expect(s.slide!.items).toEqual(["Yes, I am.", "No, I'm not."]);
    const alts = speakAltsOf(s as Seg)!;
    const target = speakTargetOf(s as Seg)!;
    expect(matchSpeechAny(target, alts, ["yes I am"]).ok).toBe(true);
    expect(matchSpeechAny(target, alts, ["maybe next time"]).ok).toBe(false);
  });

  it("L574 s17 の 黒板は Shall we dance?・L1047 Kiko", () => {
    expect(lesson(574).teacher!.segments[17].slide!.items).toEqual(["Shall we dance?"]);
    expect(JSON.stringify(lesson(1047).teacher!.segments[10].slide!.items)).not.toContain('"kiko"');
  });
});

describe("ループ 203: ないよう", () => {
  it("スクリプトを もう いちど うごかしても なにも かわらない（202 も）", () => {
    for (const f of ["loop203", "loop202"])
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

  it("2にん／1にん・300ぼん が のこって いない（レッスンと ロールプレイ）", () => {
    for (const n of [480, 693, 790, 854, 897, 1024, 1182]) {
      const s = JSON.stringify(lesson(n));
      expect(s, `L${n}`).not.toMatch(/(^|[^0-9])[12]にん/);
      expect(s, `L${n}`).not.toContain("300ぼん");
    }
    for (const w of ["16", "27", "30", "35", "40"]) expect(readFileSync(`scripts/roleplay/world-${w}.ts`, "utf8"), w).not.toMatch(/[^0-9][12]にん/);
  });

  it("L1037 パー・チス・L903 Messages? Do you mean letters?", () => {
    expect(JSON.stringify(lesson(1037))).not.toContain("パー・チェス");
    expect(JSON.stringify(lesson(903))).not.toContain("I don't know that word!");
  });
});
