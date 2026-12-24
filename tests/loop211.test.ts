/**
 * 改善ループ 211:
 *  1. ループ 210 の のこり: s0 の「Good morning」→「Hello」（おはなしに あさの 場面が ない 53 レッスン）・L1155 s6（司会の 文）・L981 s6（ビリモが おばあちゃんを えんじる）
 *  2. ランダム 25 レッスン（こたえの だんで きめつけない 16・先生が いわない 黒板 17・L455 にっき・L1063 としょかんの まど）
 *  3. あたらしい みかた: きまった 声が 子どもの こえを きいた／すがたを 見たと いう（フォニックスの Your turn の あとの「Wonderful reading!」など 14・tpr 8・wrap 2・1年の 字幕 5）
 *  L130／L177／L202／L258 は あさの 場面 なので Good morning を のこす。L337 は ループ 172・182・198 の 文 なので さわらない。
 */
import { execFileSync } from "node:child_process";
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
import { scriptMs, TEACHER_MAX_MS, TEACHER_MIN_MS, unknownSlideItems } from "@/lib/teacher/timing";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS, OPS_LEFT, OPS_RANDOM } from "../scripts/loop211-content.mjs";

const lesson = (n: number) => getLesson(n)!;
type Op = [number, string, unknown, unknown];
const tprOf = (n: number) => (lesson(n) as unknown as { tpr: { action?: string }[] }).tpr;
const seg = (n: number, i: number) => lesson(n).teacher!.segments[i];

describe("ループ 211: ないよう", () => {
  it("スクリプトを もう いちど うごかしても なにも かわらない（まえの ループ 164・172・180・182・198・210 も）", () => {
    for (const f of ["loop211", "loop210", "loop198", "loop182", "loop180", "loop172", "loop164"])
      expect(execFileSync(process.execPath, [`scripts/${f}-content.mjs`, "--dry"], { encoding: "utf8" }), f).toMatch(/dry: 0 かえた/);
  });

  it("どの 黒板も unknownSlideItems に とおる・先生の じかんも はんいの なか", () => {
    const ns = [...new Set((OPS as Op[]).filter(([, p]) => p.startsWith("teacher.")).map(([n]) => n))];
    expect(ns.length).toBeGreaterThan(80);
    for (const n of ns) {
      expect(unknownSlideItems(lesson(n)), `L${n}`).toEqual([]);
      const ms = scriptMs(lesson(n).teacher!);
      expect(ms, `L${n}`).toBeLessThanOrEqual(TEACHER_MAX_MS);
      expect(ms, `L${n}`).toBeGreaterThanOrEqual(TEACHER_MIN_MS);
    }
  });

  it("1・2年（L1〜400）の かえた 字幕と tpr に 漢字が ない・英語字幕に かなが ない・mix の かたちは のこる", () => {
    for (const [n, path] of OPS as Op[]) {
      const keys = path.split(".");
      if (keys[0] === "tpr") {
        if (n <= 400) expect(tprOf(n)[Number(keys[1])].action, `L${n} ${path}`).not.toMatch(/[\u4e00-\u9fff]/);
        continue;
      }
      if (keys[0] !== "teacher") continue;
      const s = lesson(n).teacher!.segments[Number(keys[2])];
      if (/subtitleEn$/.test(path)) expect(s.subtitleEn, `L${n} ${path}`).not.toMatch(/[\u3040-\u30ff]/);
      if (s.lang === "mix") expect(s.say, `L${n} ${path}`).toMatch(/[\u3040-\u30ff]/);
      if (n > 400 || !/subtitleJa$/.test(path)) continue;
      expect(s.subtitleJa, `L${n} ${path}`).not.toMatch(/[\u4e00-\u9fff]/);
    }
  });

  it("s0 の Good morning → Hello（あさの 場面や めあての ことばは のこる）", () => {
    const ns = [...new Set((OPS_LEFT as Op[]).filter(([, p]) => p === "teacher.segments.0.say").map(([n]) => n))];
    expect(ns.length).toBeGreaterThanOrEqual(50);
    for (const n of ns) expect(seg(n, 0).say, `L${n}`).not.toMatch(/Good morning/);
    for (const n of [3, 21, 25, 47, 130, 150, 177, 202, 258]) expect(seg(n, 0).say, `L${n}`).toMatch(/Good morning/);
    expect(seg(1155, 6).say).toContain("I say, Beep!");
    expect(seg(981, 6).say).toContain("Birimo plays Grandma Tomo.");
  });

  it("きまった 声が きいた／見たと いわない・こたえの だんで きめつけない", () => {
    for (const n of [373, 374, 378, 389, 405, 433, 457, 460, 465, 470, 516, 520, 575, 965])
      expect(seg(n, 10).say, `L${n}`).not.toMatch(/Wonderful reading|Nice ears|Perfect rhythm|じょうずに いえたね|かんぺき/);
    expect(seg(606, 12).say).not.toContain("Now I can see you");
    for (const [n, i] of [[80, 10], [587, 12]]) expect(seg(n, i).say, `L${n}`).toContain("I bet you look great!");
    expect(seg(337, 19).say).toContain("You sound like a real English speaker!");
    const answers = (OPS_RANDOM as Op[]).filter(([, p, , to]) => p.endsWith(".say") && typeof to === "string" && /Did you get it\?/.test(to));
    expect(answers.length).toBeGreaterThanOrEqual(12);
    for (const [n, p] of answers) expect(seg(n, Number(p.split(".")[2])).say, `L${n}`).toContain("Did you get it?");
    expect((OPS_RANDOM as Op[]).filter(([, p]) => p.endsWith("slide.items")).length).toBeGreaterThanOrEqual(15);
    expect(lesson(88).teacher!.segments[18].say).toContain("You got it!");
  });
});
