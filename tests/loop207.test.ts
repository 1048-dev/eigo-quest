/**
 * 改善ループ 207:
 *  1. ループ 206 の のこり: クイズの こたえの だんで「You got it!」「You remembered!」「よく きけたね」と きめつけない（54 だん）
 *  2. ランダム 25 レッスン: だれが こたえたか（L780）・黒板と 声（L750／L1040／L1004 ほか）・L1040 提案の よみ・L294／L104 きめつけ
 *  3. あたらしい みかた「たのみ・さそい → こたえ に 名前が ない」（L1122／L1142／L992／L1005／L985／L80／L147／L463／L163）
 */
import { execFileSync } from "node:child_process";
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
import { scriptMs, TEACHER_MAX_MS, TEACHER_MIN_MS, unknownSlideItems } from "@/lib/teacher/timing";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS, OPS_LEFTOVER } from "../scripts/loop207-content.mjs";

const lesson = (n: number) => getLesson(n)!;
type Op = [number, string, unknown, unknown];

describe("ループ 207: ないよう", () => {
  it("スクリプトを もう いちど うごかしても なにも かわらない（まえの ループ 177・181・183・184・197・198・199 も）", () => {
    for (const f of ["loop207", "loop206", "loop199", "loop198", "loop197", "loop184", "loop183", "loop181", "loop177"])
      expect(execFileSync(process.execPath, [`scripts/${f}-content.mjs`, "--dry"], { encoding: "utf8" }), f).toMatch(/dry: 0 かえた/);
  });

  it("どの 黒板も unknownSlideItems に とおる・先生の じかんも はんいの なか", () => {
    const ns = [...new Set((OPS as Op[]).map(([n]) => n))];
    expect(ns.length).toBeGreaterThan(60);
    for (const n of ns) {
      expect(unknownSlideItems(lesson(n)), `L${n}`).toEqual([]);
      const ms = scriptMs(lesson(n).teacher!);
      expect(ms, `L${n}`).toBeLessThanOrEqual(TEACHER_MAX_MS);
      expect(ms, `L${n}`).toBeGreaterThanOrEqual(TEACHER_MIN_MS);
    }
  });

  it("1・2年（L1〜400）の かえた 字幕に 漢字が ない", () => {
    for (const [n, path] of OPS as Op[]) {
      if (n > 400 || !/subtitleJa$/.test(path)) continue;
      const i = Number(path.split(".")[2]);
      expect(lesson(n).teacher!.segments[i].subtitleJa, `L${n} ${path}`).not.toMatch(/[\u4e00-\u9fff]/);
    }
  });

  it("こたえの だんで「You got it!」「You remembered!」と きめつけない（54 だん・L88 は レッスンの めあて なので のこす）", () => {
    const segs = new Set<string>();
    for (const [n, path] of OPS_LEFTOVER as Op[]) if (/\.say$/.test(path)) segs.add(`${n}:${path.split(".")[2]}`);
    expect(segs.size).toBeGreaterThanOrEqual(50);
    expect(segs.size).toBeLessThanOrEqual(60);
    for (const k of segs) {
      const [n, i] = k.split(":").map(Number);
      const s = lesson(n).teacher!.segments[i];
      expect(s.say, k).not.toMatch(/You('ve)? got it!|You remembered|You're right|You remember everything|よく きけたね|よく おぼえて いたね|よく みてたね/);
    }
    expect(lesson(88).teacher!.segments[18].say).toContain("Bingo! You got it!");
  });

  it("だれが こたえたか（L1122・L992・L780・L1005）・L1040 の よみ", () => {
    expect(lesson(1122).teacher!.segments[6].say).not.toContain("Puff asks Haru");
    expect(lesson(992).teacher!.segments[7].say).toContain("Birimo asks, May I see your passports, please? I say, Here you are.");
    expect(lesson(780).teacher!.segments[7].say).toContain("Haru says, Yes!");
    expect(lesson(1040).vocab![0].ja).not.toContain("（あん）");
  });
});
