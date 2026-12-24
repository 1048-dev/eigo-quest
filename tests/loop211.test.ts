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
import { OPS, OPS_LATER, OPS_LEFT } from "../scripts/loop211-content.mjs";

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
    expect(ns.length).toBeGreaterThan(15);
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
    expect(ns.length).toBeGreaterThanOrEqual(8);
    for (const n of ns) expect(seg(n, 0).say, `L${n}`).not.toMatch(/Good morning/);
    for (const n of [3, 21, 25, 47, 130, 150, 177, 202, 258]) expect(seg(n, 0).say, `L${n}`).toMatch(/Good morning/);
  });

  it("きまった 声が 見たと いわない・こたえの だんで きめつけない（声が できた ぶん）", () => {
    for (const [n, i] of [[69, 19], [71, 18], [224, 19]]) expect(seg(n, i).say, `L${n}`).toContain("Did you get it?");
    expect(seg(80, 10).say).toContain("I bet you look great!");
    expect(seg(108, 13).say).not.toContain("Great job freezing");
    expect(seg(337, 19).say).toContain("You sound like a real English speaker!");
    expect(lesson(88).teacher!.segments[18].say).toContain("You got it!");
  });

  it("OPS_LATER（クレジット まち）は まだ あてて いない・あとで そのまま あてられる", () => {
    expect((OPS_LATER as Op[]).length).toBeGreaterThan(200);
    const cur = new Map<string, unknown>();
    const get = (n: number, path: string) => {
      const k = n + "|" + path;
      if (!cur.has(k)) cur.set(k, path.split(".").reduce<any>((o, key) => o?.[key], lesson(n)));
      return cur.get(k);
    };
    for (const [n, path, from, to] of OPS_LATER as Op[]) {
      const v = get(n, path);
      if (from === null) { cur.set(n + "|" + path, to); continue; }
      expect(typeof v === "string" && v.includes(from as string), `L${n} ${path}`).toBe(true);
      cur.set(n + "|" + path, (v as string).replace(from as string, to as string));
    }
    expect(seg(1155, 6).say).not.toContain("I say, Beep!");
    for (const n of [373, 460, 965]) expect(seg(n, 10).say, `L${n}`).not.toContain("Did you say them all?");
  });
});
