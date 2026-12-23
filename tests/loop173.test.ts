/**
 * 改善ループ 173:
 *  1〜3. こたえの 黒板 ＝ 先生が いう こたえ（L166 Sleepy... の のこり・ごほうびの 文 → こたえ・先生が こたえを いう 5）
 *  4. おはなしの くいちがい（L999 コイン・L475 キコの しつもん・L475 リコの おもいで）
 *  5. クイズの 黒板は A・B（ひながた・セリフ なし）
 *  6. 字幕: こたえと もう 1つの ことばを「」で わける
 *  7. 1・2年の ロールプレイで まだ ならって いない ことば（swam・either・November・December・squirrel）
 *  9〜10. L189 ロールプレイ・L891 fact・L1164 Point
 */
import { execFileSync } from "node:child_process";
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
import { unknownSlideItems } from "@/lib/teacher/timing";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS } from "../scripts/loop173-content.mjs";

const lesson = (n: number) => getLesson(n)!;
const seg = (n: number, i: number) => lesson(n).teacher!.segments[i];
const board = (n: number, i: number) => seg(n, i).slide!.items;
const turns = (n: number) => JSON.stringify(lesson(n).conversation!.rolePlay!.turns);
const norm = (s: string) => s.toLowerCase().replace(/[’]/g, "'").replace(/[.!?,]+$/g, "");

const SAID: [number, number][] = [
  [166, 19], [1129, 19], [1065, 19], [285, 18], [300, 19], [317, 19], [535, 18], [540, 17],
  [1181, 20], [1183, 20], [1080, 19], [1029, 19], [999, 18],
];
const QUIZ: [number, number][] = [[248, 18], [122, 19], [535, 17], [540, 16]];

describe("ループ 173", () => {
  it("スクリプトを もう いちど うごかしても なにも かわらない", () => {
    expect(execFileSync(process.execPath, ["scripts/loop173-content.mjs", "--dry"], { encoding: "utf8" })).toContain("dry: 0 かえた");
  });

  it("どの 黒板も unknownSlideItems に とおる", () => {
    for (const n of new Set((OPS as [number][]).map(([n]) => n))) expect(unknownSlideItems(lesson(n)), `L${n}`).toEqual([]);
  });

  it("こたえの 黒板の 文は 先生が その セグメントで いう 文", () => {
    for (const [n, i] of SAID) {
      const say = norm(seg(n, i).say);
      for (const it of board(n, i)) expect(say, `L${n}[${i}] ${it}`).toContain(norm(it));
    }
    expect(board(1186, 20)).toEqual(["I hope to visit many countries someday."]);
    expect(board(1184, 20)).toEqual(["Could you say that again, please?"]);
    expect(board(1160, 18).join()).not.toContain("makes sense");
  });

  it("クイズの 黒板は A・B を 先生の いう じゅんばんで（～ なし）", () => {
    for (const [n, i] of QUIZ) {
      const items = board(n, i);
      expect(items.length, `L${n}`).toBe(2);
      expect(JSON.stringify(items), `L${n}`).not.toContain("～");
      const say = norm(seg(n, i).say);
      const a = say.indexOf(norm(items[0]));
      const b = say.indexOf(norm(items[1]), a + 1);
      expect(a, `L${n} ${JSON.stringify(items)}`).toBeGreaterThanOrEqual(0);
      expect(a, `L${n}`).toBeLessThan(b);
    }
  });

  it("おはなしの くいちがい と 字幕", () => {
    expect(seg(999, 5).say).not.toContain("coins");
    expect(seg(999, 6).say).toContain("Could we have some coins, too?");
    expect(seg(475, 7).say).toContain("When did you first meet Birimo?");
    expect(turns(475)).not.toContain("Last year! My mom helped me.");
    for (const [n, i] of [[160, 19], [76, 17], [127, 19], [128, 19], [164, 19], [165, 19], [169, 19]] as const) {
      expect(seg(n, i).subtitleJa, `L${n}`).toMatch(/^こたえは「/);
    }
    expect(seg(1192, 19).subtitleJa).toContain("パンケーキを うる ため");
    expect(seg(891, 2).say).toContain("It's not a fact.");
    expect(seg(1164, 8).slide!.title).toBe("Point");
  });

  it("1・2年の ロールプレイの こどもの こたえに まだ ならって いない ことば なし", () => {
    expect(turns(256)).not.toContain("I swam");
    expect(turns(260)).not.toContain("I swam");
    expect(turns(268)).not.toContain("I swam");
    expect(turns(83)).not.toContain("either");
    expect(turns(86)).not.toContain("either");
    expect(turns(210)).not.toContain("November");
    expect(turns(186)).not.toContain("December");
    expect(turns(106)).not.toContain("squirrel");
    expect(turns(189)).not.toContain("Let's sing a song!");
    expect(turns(189)).toContain("This is for you.");
  });
});
