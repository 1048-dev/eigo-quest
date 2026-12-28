/**
 * 改善ループ 221: QA（としょかんの 英語・先生の 英語の 文法）で 見つけた なおし
 *  1. としょかん s3-07: まどの そばで めが でたのは ハルの まめ（水なしの キコの まめと まざらない）
 *  2. L618 s1「during a long time」・L466 s0「I think it's a story.」（いしは おはなし では ない）
 *  3. L381・L383・L390 tpr: 文の とちゅうの 大文字
 */
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
import { scriptMs, TEACHER_MAX_MS, TEACHER_MIN_MS, unknownSlideItems } from "@/lib/teacher/timing";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS } from "../scripts/loop221-content.mjs";

type Op = [number, string, unknown, unknown];
const lesson = (n: number) => getLesson(n)!;
const seg = (n: number, i: number) => lesson(n).teacher!.segments[i];
const KANJI = /[\u4e00-\u9fff]/;

describe("ループ 221", () => {
  it("スクリプトを もう いちど うごかしても なにも かわらない", () => {
    expect(execFileSync(process.execPath, ["scripts/loop221-content.mjs", "--dry"], { encoding: "utf8" })).toMatch(/dry: 0 かえた/);
  });

  it("かえた レッスンの 黒板と 先生の じかん・1・2年に 漢字 なし・say と subtitleEn が おなじ", () => {
    const ns = [...new Set((OPS as Op[]).map(([n]) => n))];
    for (const n of ns) {
      expect(unknownSlideItems(lesson(n)), `L${n}`).toEqual([]);
      const ms = scriptMs(lesson(n).teacher!);
      expect(ms, `L${n}`).toBeLessThanOrEqual(TEACHER_MAX_MS);
      expect(ms, `L${n}`).toBeGreaterThanOrEqual(TEACHER_MIN_MS);
    }
    for (const [n, path] of OPS as Op[]) {
      const i = Number(path.split(".")[2]);
      expect(seg(n, i).say, `L${n} s${i}`).toBe(seg(n, i).subtitleEn);
      if (n > 400) continue;
      expect(KANJI.test(seg(n, i).subtitleJa ?? ""), `L${n} s${i}`).toBe(false);
    }
  });

  it("文の とちゅうに 大文字の どうし が ない（L381・L383・L390）", () => {
    for (const [n, i] of [[381, 11], [381, 12], [383, 11], [390, 12]]) {
      expect(seg(n, i).say, `L${n} s${i}`).not.toMatch(/[a-z], (Nod|Look|Point|Give|Take)\b|Now Tap/);
    }
  });

  it("L618・L466 の 英語", () => {
    expect(seg(618, 1).say).toContain("Say what happened while you were doing something.");
    expect(seg(618, 1).say).not.toContain("during a long time");
    expect(seg(466, 0).say).toContain("Look at this big old stone. There's a story on it.");
    expect(seg(466, 0).subtitleJa).toContain("おはなしが かいて あるよ");
  });

  it("としょかん s3-07: めが でたのは ハルの まめ（英語と 日本語）", () => {
    const s = readFileSync("content/library/stories-3.json", "utf8");
    expect(s).toContain("On day three, Haru's bean by the window had a small green shoot.");
    expect(s).toContain("まどの そばの ハルの まめから");
    expect(s).not.toContain("On day three, the bean by the window");
  });
});
