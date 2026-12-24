/**
 * 改善ループ 210:
 *  1. ループ 209 の のこり: L294／L299「Did you hear it? せいかい！」・L298 wrap「Your voices were so clear!」・Pat your friend on the back（ひとりなら じぶんの かたを）
 *  2. ランダム 25 レッスン（こたえの だんで きめつけない 9 だん・先生が いわない 黒板 17）
 *  3. あたらしい みかた: つかわない どうぐ（クレヨン・えんぴつ・のり）を よういさせない（10 レッスン）・Good morning → Hello（7）・L146
 *  L88／L869 の「You got it!」「You are so right!」は レッスンの めあて なので のこす（ループ 207 の きめた こと）。
 */
import { execFileSync } from "node:child_process";
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
import { scriptMs, TEACHER_MAX_MS, TEACHER_MIN_MS, unknownSlideItems } from "@/lib/teacher/timing";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS, OPS_RANDOM } from "../scripts/loop210-content.mjs";

const lesson = (n: number) => getLesson(n)!;
type Op = [number, string, unknown, unknown];
const tprOf = (n: number) => (lesson(n) as unknown as { tpr: { action?: string }[] }).tpr;
const s0 = (n: number) => lesson(n).teacher!.segments[0];

describe("ループ 210: ないよう", () => {
  it("スクリプトを もう いちど うごかしても なにも かわらない（まえの ループ 179・199・207・208・209 も）", () => {
    for (const f of ["loop210", "loop209", "loop208", "loop207", "loop199", "loop179"])
      expect(execFileSync(process.execPath, [`scripts/${f}-content.mjs`, "--dry"], { encoding: "utf8" }), f).toMatch(/dry: 0 かえた/);
  });

  it("どの 黒板も unknownSlideItems に とおる・先生の じかんも はんいの なか", () => {
    const ns = [...new Set((OPS as Op[]).filter(([, p]) => p.startsWith("teacher.")).map(([n]) => n))];
    expect(ns.length).toBeGreaterThan(40);
    for (const n of ns) {
      expect(unknownSlideItems(lesson(n)), `L${n}`).toEqual([]);
      const ms = scriptMs(lesson(n).teacher!);
      expect(ms, `L${n}`).toBeLessThanOrEqual(TEACHER_MAX_MS);
      expect(ms, `L${n}`).toBeGreaterThanOrEqual(TEACHER_MIN_MS);
    }
  });

  it("1・2年（L1〜400）の かえた 字幕と tpr に 漢字が ない・英語字幕に かなが ない", () => {
    for (const [n, path] of OPS as Op[]) {
      const keys = path.split(".");
      if (keys[0] === "tpr") {
        if (n <= 400) expect(tprOf(n)[Number(keys[1])].action, `L${n} ${path}`).not.toMatch(/[\u4e00-\u9fff]/);
        continue;
      }
      if (keys[0] !== "teacher") continue;
      const s = lesson(n).teacher!.segments[Number(keys[2])];
      if (/subtitleEn$/.test(path)) expect(s.subtitleEn, `L${n} ${path}`).not.toMatch(/[\u3040-\u30ff]/);
      if (n > 400 || !/subtitleJa$/.test(path)) continue;
      expect(s.subtitleJa, `L${n} ${path}`).not.toMatch(/[\u4e00-\u9fff]/);
    }
  });

  it("こたえの だんで きめつけない・L88／L869 の めあての ことばは のこる", () => {
    for (const [n, i] of [[406, 19], [1087, 19], [739, 19], [942, 19], [173, 19], [234, 19], [554, 19], [908, 20], [1008, 18]])
      expect(lesson(n).teacher!.segments[i].say, `L${n}`).toMatch(/Did you (get|pick|guess)/);
    for (const n of [294, 299]) expect(lesson(n).teacher!.segments[19].say, `L${n}`).not.toContain("せいかい");
    expect(lesson(298).teacher!.segments[20].say).not.toContain("Your voices were so clear");
    expect(lesson(88).teacher!.segments[18].say).toContain("You got it!");
    expect((OPS_RANDOM as Op[]).filter(([, p]) => p.endsWith("slide.items")).length).toBeGreaterThanOrEqual(15);
  });

  it("つかわない どうぐを よういさせない・Pat your friend に ひとりの ときの ことば・Good morning → Hello", () => {
    for (const n of [159, 222, 314, 334, 320, 86, 63, 502, 724, 815])
      expect(s0(n).say, `L${n}`).not.toMatch(/crayons|pencils?( and|,)|markers|Grab your pens|page full of dots|かみと ペン/i);
    for (const n of [591, 756, 801]) expect(lesson(n).teacher!.segments[12].say, `L${n}`).toContain("or your own shoulder");
    expect(lesson(1130).teacher!.segments[13].say).toContain("or pat your own shoulder");
    expect(tprOf(705)[1].action).toContain("ひとりなら");
    for (const n of [35, 51, 63, 85, 131, 143, 161]) expect(s0(n).say, `L${n}`).not.toMatch(/Good morning/);
    expect(s0(146).say).toContain("Let's pretend it's morning.");
  });
});
