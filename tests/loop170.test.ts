/**
 * 改善ループ 170:
 *  1. L1132 Your turn の 黒板が つぎの クイズの こたえを みせて いた
 *  2〜4. こたえの 黒板 = 先生の いう こたえ（くいちがい・my/he・ごほうびの 文）
 *  5. クイズの 黒板 = A・B（L632・L806・L513・L1136）
 *  6. L450 クイズの さいしょで こたえを いって いた
 *  7. 字幕: L291・L339
 *  8. ロールプレイ: L596 ビリモの おもいで・L265・L762
 *  9. L902 used to の せつめい
 */
import { execFileSync } from "node:child_process";
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
import { unknownSlideItems } from "@/lib/teacher/timing";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS } from "../scripts/loop170-content.mjs";

const lesson = (n: number) => getLesson(n)!;
const seg = (n: number, i: number) => lesson(n).teacher!.segments[i];
const board = (n: number, i: number) => seg(n, i).slide!.items;
const turns = (n: number) => lesson(n).conversation!.rolePlay!.turns;
const norm = (s: string) => s.toLowerCase().replace(/[’]/g, "'").replace(/[.!?,]+$/g, "");

/** こたえの 黒板: 先生が その セグメントで いう 文 */
const ANS_SAY: [number, number][] = [
  [429, 19], [851, 19], [755, 19], [924, 19], [1136, 19], [518, 18], [878, 19], [609, 19], [610, 19], [617, 19], [619, 19],
  [616, 19], [588, 19], [592, 19], [659, 19], [386, 18], [1070, 19], [935, 19], [940, 19], [1008, 18], [1005, 18], [534, 18],
  [864, 19], [1078, 20], [1103, 19], [341, 19], [1086, 19],
];
const QUIZ: [number, number][] = [[632, 18], [806, 18], [513, 17], [1136, 18]];

describe("ループ 170", () => {
  it("スクリプトを もう いちど うごかしても なにも かわらない（ループ 168・169 も）", () => {
    for (const f of ["scripts/loop168-content.mjs", "scripts/loop169-content.mjs", "scripts/loop170-content.mjs"]) {
      expect(execFileSync(process.execPath, [f, "--dry"], { encoding: "utf8" }), f).toContain("dry: 0 かえた");
    }
  });

  it("どの 黒板も unknownSlideItems に とおる", () => {
    for (const n of new Set((OPS as [number][]).map(([n]) => n))) expect(unknownSlideItems(lesson(n)), `L${n}`).toEqual([]);
  });

  it("L1132: Your turn の 黒板に つぎの クイズの こたえが ない", () => {
    expect(board(1132, 17)).toEqual(["Why ～?"]); // ループ 233: マイクが 先生の 文を まって いた → わく
    expect(board(1132, 18)).toContain("How did you feel at that moment?");
  });

  it("こたえの 黒板は 先生が いう こたえ", () => {
    for (const [n, i] of ANS_SAY) {
      const say = norm(seg(n, i).say);
      for (const it of board(n, i)) expect(say, `L${n}[${i}] ${it}`).toContain(norm(it));
    }
    expect(board(760, 19)).toEqual(["Are you confused? ― Yes, I am!"]);
    expect(board(1086, 19)).toEqual(["the problem", "Something goes wrong."]);
    expect(JSON.stringify(board(609, 19))).not.toContain("my bed");
    expect(JSON.stringify(board(610, 19))).not.toContain("dark here");
  });

  it("クイズの 黒板は A・B を 先生の いう じゅんばんで みせる", () => {
    for (const [n, i] of QUIZ) {
      const items = board(n, i);
      expect(items.length, `L${n}`).toBe(2);
      const say = norm(seg(n, i).say);
      const a = say.indexOf(norm(items[0]));
      const b = say.indexOf(norm(items[1]), a + 1);
      expect(a, `L${n} ${JSON.stringify(items)}`).toBeGreaterThanOrEqual(0);
      expect(a, `L${n}`).toBeLessThan(b);
    }
    expect(JSON.stringify(board(632, 18))).not.toContain("What kind of book");
  });

  it("L450: クイズの まえに こたえ B を いわない", () => {
    const s = seg(450, 17);
    const before = s.say.slice(0, s.say.indexOf("A, "));
    expect(before).not.toContain("Riko and Kiko are dancing");
    expect(s.subtitleEn).toBe(s.say);
    expect(s.subtitleJa).toContain("ステージの");
  });

  it("字幕: L291 は say と おなじ・L339 は 声の つづり（Byoo・vay）を ださない", () => {
    expect(seg(291, 19).subtitleEn).toBe("It's B! Let's clean the beach. The word Let's invites your friends. You're a beach hero!");
    expect(seg(339, 9).subtitleEn).not.toMatch(/Byoo|vay|sil\./);
    expect(seg(339, 9).say).toContain("Byoo");
  });

  it("ロールプレイ: L596・L265・L762", () => {
    expect(turns(596)[3].partner.en).toContain("bananas at the market");
    expect(JSON.stringify(turns(265))).not.toContain("cold and sweet");
    const t762 = JSON.stringify(turns(762));
    expect(t762).not.toContain("out of the dark");
    expect(t762).not.toContain("the dark part");
  });

  it("L902: used to の れいが「いまも する こと」に ならない", () => {
    const s = seg(902, 8);
    expect(s.say).toContain("People used to walk to faraway towns.");
    expect(s.say).not.toContain("People walk. People used to walk.");
    expect(s.subtitleEn).toBe(s.say);
  });
});
