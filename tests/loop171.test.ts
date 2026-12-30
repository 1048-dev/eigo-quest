/**
 * 改善ループ 171:
 *  1. クイズの 黒板が こたえを みせて いた → A・B（L582・L567・L573・L159・L345）
 *  2〜4. こたえの 黒板 = 先生の いう こたえ（my/he・くいちがい・ごほうびの 文 → 先生が こたえを いう）
 *  5〜6. Your turn・くりかえしの 黒板 = 先生が その セグメントで いう 文
 *  7. めあて（L420）: 先生が 黒板の 文型を ぜんぶ いう
 *  9〜10. ロールプレイ: L753「Me too!」・L596 さいごの パンケーキ
 */
import { execFileSync } from "node:child_process";
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
import { unknownSlideItems } from "@/lib/teacher/timing";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS } from "../scripts/loop171-content.mjs";

const lesson = (n: number) => getLesson(n)!;
const seg = (n: number, i: number) => lesson(n).teacher!.segments[i];
const board = (n: number, i: number) => seg(n, i).slide!.items;
const turns = (n: number) => lesson(n).conversation!.rolePlay!.turns;
const norm = (s: string) => s.toLowerCase().replace(/[’]/g, "'").replace(/[.!?,]+$/g, "");

/** 黒板の どの 文も、先生が その セグメントで いう */
const SAID: [number, number][] = [
  [159, 19], [345, 19], [483, 18], [424, 19], [795, 19], [312, 19], [990, 19], [283, 19], [762, 19], [1176, 19], [405, 19],
  [335, 19], [1060, 19], [1055, 18], [1040, 19], [1115, 19], [1120, 19], [1150, 18], [1178, 19], [1136, 17], [806, 17],
  [762, 17], [1192, 18], [1019, 14], [1019, 15], [1103, 14], [1103, 15], [1192, 16], [1192, 17],
];
const QUIZ: [number, number][] = [[582, 18], [567, 18], [573, 18], [159, 18], [345, 18]];

describe("ループ 171", () => {
  it("スクリプトを もう いちど うごかしても なにも かわらない（ループ 170 も）", () => {
    for (const f of ["scripts/loop170-content.mjs", "scripts/loop171-content.mjs"]) {
      expect(execFileSync(process.execPath, [f, "--dry"], { encoding: "utf8" }), f).toContain("dry: 0 かえた");
    }
  });

  it("どの 黒板も unknownSlideItems に とおる", () => {
    for (const n of new Set((OPS as [number][]).map(([n]) => n))) expect(unknownSlideItems(lesson(n)), `L${n}`).toEqual([]);
  });

  it("黒板の 文は 先生が その セグメントで いう 文", () => {
    for (const [n, i] of SAID) {
      const say = norm(seg(n, i).say);
      for (const it of board(n, i)) {
        if (it === "4,000") continue;
        if (it.includes("～")) continue; // ループ 241: L806 は ～ の わく（じぶんの 文で マイクが とおる・読まれない）
        expect(say, `L${n}[${i}] ${it}`).toContain(norm(it));
      }
    }
    expect(JSON.stringify(board(483, 18))).not.toContain("my brother");
    expect(board(1192, 16)).toEqual(["Can you keep her busy?"]);
  });

  it("クイズの 黒板は A・B を 先生の いう じゅんばんで（～ で こたえを みせない）", () => {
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

  it("ごほうびの こたえ: 先生が こたえの 文を いう（字幕も おなじ）", () => {
    for (const [n, i, a] of [
      [1055, 18, "Where did you find that?"], [1040, 19, "not everyone has a phone"], [1115, 19, "Cloudy with some sunshine."],
      [1120, 19, "Let them finish."], [1150, 18, "Moreover adds another strong point."], [1178, 19, "Her friends practiced with her"],
      [345, 19, "Get up, then go to school."],
    ] as [number, number, string][]) {
      const s = seg(n, i);
      expect(s.say, `L${n}`).toContain(a);
      expect(s.subtitleEn, `L${n}`).toContain(a);
    }
    expect(seg(345, 19).subtitleJa).not.toMatch(/[\u4e00-\u9fff]/);
  });

  it("めあて: L420 は 先生が 黒板の 文型（あじ も）を ぜんぶ いう", () => {
    expect(board(420, 1)[0]).toContain("It tastes");
    expect(seg(420, 1).say).toContain("Say how it tastes.");
    expect(seg(420, 1).say).not.toContain("four sentences");
    expect(seg(420, 1).subtitleEn).toBe(seg(420, 1).say);
  });

  it("ロールプレイ: L753・L596", () => {
    const t753 = JSON.stringify(turns(753));
    expect(t753).toContain("I want to choose fairly. How about you?");
    expect(t753).not.toContain("I want to choose fairly. What do you think?");
    expect(t753).toContain("Me too! Let's have an audition.");
    const t596 = JSON.stringify(turns(596));
    expect(t596).not.toContain("five pancakes");
    expect(t596).toContain("I ate so many bananas!");
  });
});
