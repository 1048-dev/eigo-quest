/**
 * 改善ループ 206:
 *  1. ループ 205 の のこり ＋ ぜんぶの レッスンの スキャン「だれが こたえたか」（442 しるし → 46 だん: L454・L1003・L640 ほか）
 *  2. ランダム 25 レッスン: だれが いったか（L142・L60・L670・L107）・黒板と 声（L615・L853）・こたえの 黒板（L502・L60）
 *  3. あたらしい みかた「きまった 声が 子どもの けっかを きめつける」: クイズの こたえの だんの You win!／Ten points for you! → わるい 20
 */
import { execFileSync } from "node:child_process";
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
import { scriptMs, TEACHER_MAX_MS, TEACHER_MIN_MS, unknownSlideItems } from "@/lib/teacher/timing";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS } from "../scripts/loop206-content.mjs";

const lesson = (n: number) => getLesson(n)!;
type Op = [number, string, unknown, unknown];

describe("ループ 206: ないよう", () => {
  it("スクリプトを もう いちど うごかしても なにも かわらない（205・184 も）", () => {
    for (const f of ["loop206", "loop205", "loop184"])
      expect(execFileSync(process.execPath, [`scripts/${f}-content.mjs`, "--dry"], { encoding: "utf8" }), f).toMatch(/dry: 0 かえた/);
  });

  it("どの 黒板も unknownSlideItems に とおる・先生の じかんも はんいの なか", () => {
    const ns = [...new Set((OPS as Op[]).map(([n]) => n))];
    expect(ns.length).toBeGreaterThan(50);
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

  it("だれが こたえたか（L1003・L142・L60・L615）", () => {
    expect(lesson(1003).teacher!.segments[6].say).toContain("Mr. Lee says, Yes! It's Clock Tower Station.");
    expect(lesson(142).teacher!.segments[6].say).toContain("Riko says, Yes, I do.");
    expect(lesson(142).teacher!.segments[6].say).toContain("Haru says, I have a ruler.");
    expect(lesson(60).teacher!.segments[6].say).toContain("Birimo says, Yes, I can!");
    expect(lesson(615).teacher!.segments[7].say).toContain("Haru asks, Birimo, did you sort the letters? Birimo says,");
  });

  it("クイズの こたえで「You win!」「Ten points for you!」と きめつけない（なおした 20 だん）", () => {
    const fixed: [number, number][] = [[936, 19], [208, 19], [327, 19], [297, 19], [178, 19], [188, 19], [183, 19], [238, 19], [944, 19], [545, 19]];
    for (const [n, i] of fixed) {
      const s = lesson(n).teacher!.segments[i];
      expect(s.say, `L${n}`).not.toMatch(/You win!|You're the winner|First place for you|but not you/);
      expect(s.say, `L${n}`).toMatch(/If you got it|Did you get it\?/);
    }
    expect(lesson(327).teacher!.segments[19].subtitleJa).toContain("あたったら 10てん！");
  });
});
