/**
 * 改善ループ 168:
 *  1〜4. クイズの 黒板: こたえを みせない・A・B の じゅんばん・A・B を のせる・よまない もじ
 *  5. こたえの 黒板 = こたえ（L1077・L350・L370・L399・L430・L440。先生も こたえを いう）
 *  6. Your turn の 黒板 = 先生の いう れいぶん（18 レッスン）
 *  7〜9. ロールプレイ: L693 かたみち・L1077・L440・L685・L738 as tall as
 *  10. L609 messy・L459 字幕・L955 🚰・L106 ガサガサ
 */
import { execFileSync } from "node:child_process";
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
import { unknownSlideItems } from "@/lib/teacher/timing";

const lesson = (n: number) => getLesson(n)!;
const seg = (n: number, i: number) => lesson(n).teacher!.segments[i];
const board = (n: number, i: number) => seg(n, i).slide!.items;
const turns = (n: number) => lesson(n).conversation!.rolePlay!.turns;

/** クイズの 黒板: A・B が 先生の いう じゅんばんで ならぶ */
const QUIZ: [number, number][] = [
  [147, 19], [1137, 18], [144, 18], [467, 18], [473, 18], [513, 17], [756, 18], [757, 18], [759, 18], [806, 18], [994, 17],
  [333, 18], [369, 18], [376, 18], [380, 18], [370, 18], [399, 18], [427, 18], [675, 18], [682, 18], [280, 18], [142, 18],
  [381, 18], [403, 18], [420, 17],
];

describe("ループ 168", () => {
  it("スクリプトを もう いちど うごかしても なにも かわらない（ループ 167 も）", () => {
    for (const f of ["scripts/loop167-content.mjs", "scripts/loop168-content.mjs"]) {
      expect(execFileSync(process.execPath, [f, "--dry"], { encoding: "utf8" }), f).toContain("dry: 0 かえた");
    }
  });

  it("クイズの 黒板は A・B を 先生の いう じゅんばんで みせる（こたえ だけ では ない）", () => {
    for (const [n, i] of QUIZ) {
      const items = board(n, i);
      expect(items.length, `L${n}`).toBe(2);
      const say = seg(n, i).say.toLowerCase().replace(/[’]/g, "'");
      const from = Math.max(0, say.search(/\ba, /));
      const pos = items.map((it) => say.indexOf(it.toLowerCase().replace(/[.!?,]+$/g, "").replace(/, ～$/, ""), from));
      // ことば だけの 黒板（rock／bridge）と ゲート番号は 声と 字が ちがう ので じゅんばん だけ べつに みる
      if (pos.every((p) => p >= 0)) expect(pos[0], `L${n} ${JSON.stringify(items)}`).toBeLessThan(pos[1]);
    }
    expect(board(994, 17)).toEqual(["41C", "23B"]); // ループ 241: "Gate 41C" は 声で さいごに 読まれた → ゲート番号 だけ
    expect(board(1137, 18)).toEqual(["two s's", "two p's"]);
  });

  it("こたえの 黒板は こたえ（先生も その 文を いう）", () => {
    expect(board(1077, 20)[0]).toBe("Even in the deepest trench.");
    expect(seg(1077, 20).subtitleEn).toBe(seg(1077, 20).say);
    expect(board(350, 19)).toEqual(["I saw many stars at camp. It was beautiful."]);
    expect(board(370, 19)).toEqual(["Yes, he does."]);
    expect(board(430, 19)).toEqual(["The lambs are jumping."]);
    expect(board(440, 19)).toEqual(["I think she's kind."]);
    for (const n of [430, 440]) expect(seg(n, 19).subtitleEn, `L${n}`).toBe(seg(n, 19).say);
  });

  it("どの 黒板も その セグメントで いう ことば（unknownSlideItems）", () => {
    const lessons = [...new Set([...QUIZ.map(([n]) => n), 1077, 350, 430, 440,
      179, 684, 733, 847, 967, 1061, 1144, 1145, 693, 695, 953, 934, 1161, 749, 1017, 1092, 361, 365])];
    for (const n of lessons) expect(unknownSlideItems(lesson(n)), `L${n}`).toEqual([]);
    expect(board(693, 17)).toEqual(["Three round-trip tickets to Moon Lake, please."]);
    expect(board(953, 17)[0]).not.toContain("～");
  });

  it("ロールプレイの つじつま", () => {
    // L693: この たびは かたみち（スター・ステーションで おわる）
    expect(JSON.stringify(turns(693).at(-1))).not.toContain("round-trip");
    // L1077: t3 で えらんで いても「もう 1つ アイデア」と いわない
    expect(turns(1077).at(-1)!.partner.en).not.toContain("one more idea");
    expect(turns(440)[0].answers[0].reply.en).toBe("OK! Show me!");
    expect(JSON.stringify(turns(685))).not.toContain("Me neither!");
    expect(JSON.stringify(turns(738))).not.toContain("taller than a house");
    expect(turns(106)[0].partner.ja).toContain("ガサガサ");
  });

  it("L609 messy・L459 字幕・L955 🚰", () => {
    expect(lesson(609).conversation!.lines[6].en).toBe("Ha ha! Birimo, your room is so messy!");
    expect(seg(459, 18).subtitleEn).toBe(seg(459, 18).say);
    expect(lesson(955).vocab[2].emoji).toBe("🚰");
  });
});
