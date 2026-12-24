/**
 * 改善ループ 208:
 *  1. ループ 207 の のこり: こたえの だんで「Great ears!」「Great memory!」「Sharp eyes!」「よく きけたね」と きめつけない（1〜3年 ＋ L857／L902／L926／L929／L728）・L1005 黒板
 *  2. ランダム 25 レッスン: 黒板と 声（L1131／L1140／L836／L747／L743）・字幕の 名前（L9／L19／L218）・L38 字幕
 *  3. あたらしい みかた「ひとりで できない きょうしつの さしず」（となりの 人・partner・ペア → せんせい／ビリモ／おうちの 人／エアー）
 */
import { execFileSync } from "node:child_process";
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
import { scriptMs, TEACHER_MAX_MS, TEACHER_MIN_MS, unknownSlideItems } from "@/lib/teacher/timing";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS, OPS_LEFTOVER, OPS_SUB } from "../scripts/loop208-content.mjs";

const lesson = (n: number) => getLesson(n)!;
type Op = [number, string, unknown, unknown];

describe("ループ 208: ないよう", () => {
  it("スクリプトを もう いちど うごかしても なにも かわらない（まえの ループ 181・182・183・184・207 も）", () => {
    for (const f of ["loop208", "loop207", "loop184", "loop183", "loop182", "loop181"])
      expect(execFileSync(process.execPath, [`scripts/${f}-content.mjs`, "--dry"], { encoding: "utf8" }), f).toMatch(/dry: 0 かえた/);
  });

  it("どの 黒板も unknownSlideItems に とおる・先生の じかんも はんいの なか", () => {
    const ns = [...new Set((OPS as Op[]).map(([n]) => n))];
    expect(ns.length).toBeGreaterThan(70);
    for (const n of ns) {
      expect(unknownSlideItems(lesson(n)), `L${n}`).toEqual([]);
      const ms = scriptMs(lesson(n).teacher!);
      expect(ms, `L${n}`).toBeLessThanOrEqual(TEACHER_MAX_MS);
      expect(ms, `L${n}`).toBeGreaterThanOrEqual(TEACHER_MIN_MS);
    }
  });

  it("1・2年（L1〜400）の かえた 字幕に 漢字が ない・英語字幕に かなが ない", () => {
    for (const [n, path] of OPS as Op[]) {
      const i = Number(path.split(".")[2]);
      const s = lesson(n).teacher!.segments[i];
      if (/subtitleEn$/.test(path)) expect(s.subtitleEn, `L${n} ${path}`).not.toMatch(/[\u3040-\u30ff]/);
      if (n > 400 || !/subtitleJa$/.test(path)) continue;
      expect(s.subtitleJa, `L${n} ${path}`).not.toMatch(/[\u4e00-\u9fff]/);
    }
  });

  it("こたえの だんで「Great ears!」「Great memory!」「Sharp eyes!」と きめつけない", () => {
    const segs = new Set<string>();
    for (const [n, path] of OPS_LEFTOVER as Op[]) if (/\.say$/.test(path)) segs.add(`${n}:${path.split(".")[2]}`);
    expect(segs.size).toBeGreaterThanOrEqual(50);
    for (const k of segs) {
      const [n, i] = k.split(":").map(Number);
      const s = lesson(n).teacher!.segments[i];
      expect(s.say, k).not.toMatch(/Great ears|Great memory|Sharp eyes|Super listening|Great listening|You're so brave|よく きけたね|よく おぼえて いたね|よく みてたね|さすが/);
    }
    expect(lesson(857).teacher!.segments[19].say).toContain("Did you hear it?");
  });

  it("ひとりでも できる さしず（L354／L263／L310）・黒板の 文は そのまま", () => {
    expect((OPS_SUB as Op[]).length).toBeGreaterThan(40);
    expect(lesson(354).teacher!.segments[11].say).not.toContain("となりの ひと");
    expect(lesson(354).teacher!.segments[11].slide!.items).toContain("Ask your partner.");
    expect(lesson(263).teacher!.segments[0].say).not.toContain("Grab a partner");
    expect(lesson(310).teacher!.segments[12].say).toContain("エアーで");
    expect(lesson(1131).teacher!.segments[6].slide!.items).toContain("She never got annoyed when I fell off my bike.");
  });
});
