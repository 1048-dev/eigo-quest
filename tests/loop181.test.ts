/**
 * 改善ループ 181:
 *  1・2. 6年・5年の こたえ 23（先生が こたえの 文を いう）
 *  3. クイズの 黒板に A・B（L241・L289）・こたえが 見えない（L753）・L814／L877 の 黒板
 *  4. 黒板に あるのに 先生が いわない（L753・L657・L1089）・「やってみよう」の 黒板（L769・L881・L113）
 *  5. L89 ロールプレイ「10まい」に「じょうず！」・L103 かえる → カエル・L49 だれが いったか
 *  6. 2年の 字幕に おなじ 日本語が 2かい・L176 ランチルーム・L1078 書き手・L838
 */
import { execFileSync } from "node:child_process";
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
import { scriptMs, TEACHER_MAX_MS, TEACHER_MIN_MS, unknownSlideItems } from "@/lib/teacher/timing";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS } from "../scripts/loop181-content.mjs";

const lesson = (n: number) => getLesson(n)!;
const seg = (n: number, i: number) => lesson(n).teacher!.segments[i];
const norm = (s: string) => s.toLowerCase().replace(/[’]/g, "'").replace(/[.!?,]+$/g, "");
const KANJI = /[\u4e00-\u9fff]/;

describe("ループ 181: ないよう", () => {
  it("スクリプトを もう いちど うごかしても なにも かわらない（180・172 も）", () => {
    for (const f of ["loop181", "loop180", "loop172"])
      expect(execFileSync(process.execPath, [`scripts/${f}-content.mjs`, "--dry"], { encoding: "utf8" }), f).toMatch(/dry: 0 かえた/);
  });

  const ns = [...new Set([...(OPS as [number][]).map(([n]) => n), 89, 103])];

  it("どの 黒板も unknownSlideItems に とおる・先生の じかんも はんいの なか", () => {
    for (const n of ns) {
      expect(unknownSlideItems(lesson(n)), `L${n}`).toEqual([]);
      const ms = scriptMs(lesson(n).teacher!);
      expect(ms, `L${n}`).toBeLessThanOrEqual(TEACHER_MAX_MS);
      expect(ms, `L${n}`).toBeGreaterThanOrEqual(TEACHER_MIN_MS);
    }
  });

  it("1・2年（L1〜400）の 字幕に 漢字が ない", () => {
    for (const n of ns.filter((n) => n <= 400)) for (const s of lesson(n).teacher!.segments) expect(s.subtitleJa ?? "", `L${n}`).not.toMatch(KANJI);
  });

  it("5・6年の こたえ: 先生が こたえの 文を いう", () => {
    const list = [[1006, 18], [1010, 18], [1016, 19], [1027, 19], [1047, 19], [1071, 19], [1082, 17], [1085, 18], [1112, 20], [1154, 18], [1182, 20],
      [820, 19], [824, 19], [830, 19], [852, 19], [860, 19], [885, 20], [902, 19], [904, 20], [913, 19], [980, 19], [986, 19], [989, 19]] as const;
    for (const [n, i] of list) {
      const a = seg(n, i);
      expect(a.say, `L${n}`).toMatch(/^It's [AB]! /);
      expect(a.subtitleEn, `L${n}`).toBe(a.say);
      for (const item of a.slide!.items) expect(a.say.toLowerCase(), `L${n}`).toContain(norm(item));
    }
  });

  it("クイズの 黒板は A と B（こたえが 見えない）", () => {
    expect(seg(241, 18).slide!.items).toEqual(["I'm good at draw.", "I'm good at drawing."]);
    expect(seg(289, 18).slide!.items).toEqual(["It's fun for children.", "Hello, Uncle."]);
    expect(seg(753, 18).slide!.items.join(" ")).not.toContain("forgot");
    expect(seg(814, 18).slide!.items[1]).toBe("Oops! My rice fell!");
    expect(seg(877, 18).slide!.items[1]).toBe("Firefighters do.");
  });

  it("黒板の ことばを 先生が いう", () => {
    expect(seg(753, 6).say).toContain("She's brave and kind.");
    expect(seg(753, 7).say).toContain("You too, Birimo? Then let's have an audition!");
    expect(seg(657, 7).say).toContain("What great endings! Riko, what's your ending?");
    expect(seg(1089, 8).say).toContain("Haru says, I think Crash is better!");
    expect(seg(113, 16).slide!.items).toContain("It's strong.");
  });

  it("L89・L103・L49", () => {
    const turns = JSON.stringify(lesson(89).conversation!.rolePlay);
    expect(turns).not.toContain("Ten! Good counting!");
    expect(turns).toContain("Let's count again. Twelve!");
    expect(JSON.stringify(lesson(103))).not.toContain("かえる");
    expect(lesson(103).titleJa).toBe("カエルかな？");
    expect(seg(49, 5).say).not.toContain("せんせいが いったよ");
  });

  it("字幕の 小さな なおし", () => {
    expect(seg(176, 7).subtitleJa).not.toContain("きゅうしょくしつ");
    expect(seg(1078, 0).subtitleJa).not.toContain("作家");
    expect(seg(838, 9).subtitleJa).not.toContain("よわく");
    expect(seg(241, 0).subtitleJa!.match(/ようこそ/g)).toHaveLength(1);
    expect(seg(353, 17).subtitleJa!.match(/どんな りゆう/g)).toHaveLength(1);
    expect(seg(257, 12).subtitleJa!.match(/チョキ/g)).toHaveLength(2);
  });
});
