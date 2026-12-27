/**
 * 改善ループ 219: ElevenLabs の クレジットが もどった（owner-notes 2026-12-25）→ 声が かわる なおしを あてて 声を つくった
 *  1. ループ 211 の OPS_LATER 257（tests/loop211 で みる）
 *  2. ループ 212〜218 の VOICE-LATER: L・t の はぐき（1・2年の 声の 日本語）・L395／L401 some・L376 short vowel・L771 コーラ・黒板 4・subtitleEn の こたえ 3・L310 ロールプレイ・talk.json の キャラ
 */
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
import { scriptMs, TEACHER_MAX_MS, TEACHER_MIN_MS, unknownSlideItems } from "@/lib/teacher/timing";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS, VOICE_OPS } from "../scripts/loop219-content.mjs";

type Op = [number, string, unknown, unknown];
const lesson = (n: number) => getLesson(n)!;
const seg = (n: number, i: number) => lesson(n).teacher!.segments[i];
const KANJI = /[\u4e00-\u9fff]/;

describe("ループ 219: 声が かわる なおし", () => {
  it("スクリプトを もう いちど うごかしても なにも かわらない", () => {
    expect(execFileSync(process.execPath, ["scripts/loop219-content.mjs", "--dry"], { encoding: "utf8" })).toMatch(/dry: 0 かえた/);
  });

  it("かえた レッスンの 黒板と 先生の じかん", () => {
    const ns = [...new Set((OPS as Op[]).filter(([, p]) => p.startsWith("teacher.")).map(([n]) => n))];
    expect(ns.length).toBeGreaterThan(40);
    for (const n of ns) {
      expect(unknownSlideItems(lesson(n)), `L${n}`).toEqual([]);
      const ms = scriptMs(lesson(n).teacher!);
      expect(ms, `L${n}`).toBeLessThanOrEqual(TEACHER_MAX_MS);
      expect(ms, `L${n}`).toBeGreaterThanOrEqual(TEACHER_MIN_MS);
    }
  });

  it("L・t の したは「はの うら」で なく はぐき（声も 字幕も）・1・2年に 漢字 なし", () => {
    for (const [n, i] of [[2, 9], [21, 7], [25, 7], [57, 7], [96, 9], [107, 9], [112, 8], [127, 9], [132, 9]]) {
      const s = seg(n, i);
      expect(s.say, `L${n}`).not.toContain("はの うら");
      expect(s.say, `L${n}`).toContain("はぐき");
      expect(s.subtitleJa ?? "", `L${n}`).not.toContain("はの うら");
    }
    for (const [n, path] of VOICE_OPS as Op[]) {
      if (n > 400 || !path.endsWith("Ja") && !path.endsWith("say")) continue;
      const v = path.split(".").reduce<any>((o, k) => o?.[k], lesson(n));
      expect(KANJI.test(String(v)), `L${n} ${path}`).toBe(false);
    }
  });

  it("ないようの なおし", () => {
    expect(seg(395, 8).say).toContain("Some eggs!");
    expect(seg(401, 8).say).toContain("are じゃなくて is");
    expect(seg(376, 9).say).toContain("A short vowel");
    expect(seg(771, 6).say).toContain("Cora brought");
    expect(seg(1104, 6).slide!.items).toContain("Wow, it sounds so different!");
    expect(seg(413, 18).subtitleEn).not.toMatch(/Thirty/);
  });

  it("talk.json の キャラが きまり（ループ 163）どおり", () => {
    const talk = readFileSync("content/library/talk.json", "utf8");
    expect(talk).toContain("I want to be a singer");
    expect(talk).not.toContain("I want to be a writer");
    expect(talk).toContain('"en": "I like ramen."');
  });

  it("ロールプレイ L310: うれしかったのは キコ", () => {
    expect(readFileSync("scripts/roleplay/world-11.ts", "utf8")).toContain("Yes! Kiko was so happy!");
  });
});
