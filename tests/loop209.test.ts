/**
 * 改善ループ 209:
 *  1. ループ 208 の のこり: 4〜6年の こたえの だんで「Great ears!」「Super listening!」「よく きけたね」と きめつけない（OPS_LATER・51 だん）
 *  2. のこりの ほめことば（Super smart!／You found it!／You're so kind! など）・L348 こたえの 黒板
 *  3. ランダム 25 レッスン（こたえの だん・黒板と 声・L306 バトン）
 *  4. tpr[].action: ふたりで する うごきに「（ひとりなら …）」
 *  5. あたらしい みかた: きまった 声が 子どもの まわりを きめつける（L258／L256／L149／L22／L618／L684／L25）
 */
import { execFileSync } from "node:child_process";
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
import { scriptMs, TEACHER_MAX_MS, TEACHER_MIN_MS, unknownSlideItems } from "@/lib/teacher/timing";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS, OPS_LATER, OPS_PRAISE, OPS_TPR } from "../scripts/loop209-content.mjs";

const lesson = (n: number) => getLesson(n)!;
type Op = [number, string, unknown, unknown];
const tprOf = (n: number) => (lesson(n) as unknown as { tpr: { action?: string }[] }).tpr;

describe("ループ 209: ないよう", () => {
  it("スクリプトを もう いちど うごかしても なにも かわらない（まえの ループ 179・180・182・183・184・197 も）", () => {
    for (const f of ["loop209", "loop208", "loop197", "loop184", "loop183", "loop182", "loop180", "loop179"])
      expect(execFileSync(process.execPath, [`scripts/${f}-content.mjs`, "--dry"], { encoding: "utf8" }), f).toMatch(/dry: 0 かえた/);
  });

  it("どの 黒板も unknownSlideItems に とおる・先生の じかんも はんいの なか", () => {
    const ns = [...new Set((OPS as Op[]).filter(([, p]) => p.startsWith("teacher.")).map(([n]) => n))];
    expect(ns.length).toBeGreaterThan(90);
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

  it("4〜6年と のこりの こたえの だんで 1つの ちからを ほめて きめつけない", () => {
    const segs = new Set<string>();
    for (const [n, path] of [...OPS_LATER, ...OPS_PRAISE] as Op[]) if (/^teacher\.segments\.\d+\.say$/.test(path)) segs.add(`${n}:${path.split(".")[2]}`);
    expect(segs.size).toBeGreaterThanOrEqual(80);
    for (const k of segs) {
      const [n, i] = k.split(":").map(Number);
      const s = lesson(n).teacher!.segments[i];
      expect(s.say, k).not.toMatch(/Great ears|Great memory|Sharp eyes|Super listening|Great listening|Super smart|You're so smart|You're so kind!|よく きけたね|よく 聞けたね/);
    }
    expect(lesson(439).teacher!.segments[19].say).toContain("Did you find it?");
    expect(lesson(1157).teacher!.segments[18].subtitleJa).not.toContain("聞けたね");
    expect(lesson(348).teacher!.segments[19].slide!.items).toEqual(["I ate a little cake."]);
  });

  it("tpr の ふたりで する うごきに ひとりの ときの ことば・きまった 声が まわりを きめつけない", () => {
    expect((OPS_TPR as Op[]).length).toBeGreaterThanOrEqual(80);
    for (const [n, path] of OPS_TPR as Op[]) expect(tprOf(n)[Number(path.split(".")[1])].action, `L${n} ${path}`).toMatch(/ひとりなら|ひとりでも/);
    expect(tprOf(32)[0].action).toBe("となりの ひとと あくしゅする（ひとりなら エアーで）");
    expect(lesson(258).teacher!.segments[0].say).toContain("Let's pretend it's our first day back at school.");
    expect(lesson(256).teacher!.segments[0].say).not.toMatch(/(^|\. )Summer vacation is over\./);
    expect(lesson(306).teacher!.segments[12].say).not.toContain("となりの ひとに バトンを");
  });
});
