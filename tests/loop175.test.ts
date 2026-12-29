/**
 * 改善ループ 175:
 *  1. ロールプレイが レッスンと くいちがう（L552 はしる ひと・L191 キコの きょうか・L115 スカンク・L426 こうま）
 *  2. L1157 先生の こたえの 文が こわれて いた
 *  3〜4. 6年の こたえ: 先生が こたえの 文を いう・黒板が こたえ
 *  5. TPR の ことば: れっしゃに とびのる・火に ちかづく（L691・L1101）
 *  6. foot spring → foot bath（L793・L798）・Show me float. → Show me how you float.（L666）
 *  7〜8. こどもが みる ことば（モンスターの 二つ名・アリーナ・おたから・のびしろ）
 *  9. Your turn の 黒板・字幕の 英語・ループ 174 の よぶんな くうはく
 */
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
import { unknownSlideItems } from "@/lib/teacher/timing";
import { MONSTERS } from "@/lib/game/monsters";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS, DEEP_OPS } from "../scripts/loop175-content.mjs";

const lesson = (n: number) => getLesson(n)!;
const seg = (n: number, i: number) => lesson(n).teacher!.segments[i];
const board = (n: number, i: number) => seg(n, i).slide!.items;
const turns = (n: number) => JSON.stringify(lesson(n).conversation!.rolePlay!.turns);
const norm = (s: string) => s.toLowerCase().replace(/[’]/g, "'").replace(/[.!?,]+$/g, "");

/** こたえの セグメント（ひとつ まえが クイズ）: 黒板の どれかが クイズの こたえの 文で、先生が いう */
const ANSWERS: [number, number][] = [[1053, 19], [1043, 19], [1153, 18], [1074, 19], [1078, 20], [1100, 18], [1132, 19], [1157, 18], [1173, 19], [1099, 18], [1143, 19]];

describe("ループ 175", () => {
  it("スクリプトを もう いちど うごかしても なにも かわらない（170・173・174 も）", () => {
    for (const f of ["170", "173", "174", "175"].map((n) => `scripts/loop${n}-content.mjs`)) {
      expect(execFileSync(process.execPath, [f, "--dry"], { encoding: "utf8" }), f).toContain("dry: 0 かえた");
    }
  });

  it("どの 黒板も unknownSlideItems に とおる", () => {
    const ns = new Set([...(OPS as [number][]).map(([n]) => n), ...(DEEP_OPS as [number][]).map(([n]) => n)]);
    for (const n of ns) expect(unknownSlideItems(lesson(n)), `L${n}`).toEqual([]);
  });

  it("こたえの 黒板に クイズの こたえが あり、先生が その セグメントで いう", () => {
    for (const [n, i] of ANSWERS) {
      const say = norm(seg(n, i).say);
      const quiz = seg(n, i - 1).slide!.items.map(norm);
      if (n !== 1053) expect(board(n, i).some((b) => quiz.includes(norm(b))), `L${n} board`).toBe(true); // L1053 は こたえを ふくむ レッスンの 文
      for (const it of board(n, i)) expect(say, `L${n}[${i}] ${it}`).toContain(norm(it));
      expect(seg(n, i).subtitleEn).toBe(seg(n, i).say);
    }
    expect(seg(1157, 18).say).not.toContain("If everyone turned, we would save.");
  });

  it("ロールプレイが レッスンと あう", () => {
    expect(turns(552)).toContain("Haru is running in the workshop");
    expect(turns(552)).not.toContain("Riko is running");
    expect(turns(191)).not.toContain("I like art! I like drawing!");
    expect(turns(115)).not.toContain("Yes! A panda!");
    expect(turns(426)).not.toContain("It's sleeping!");
  });

  it("TPR・ことばの えいご", () => {
    expect(JSON.stringify(lesson(691))).not.toContain("Jump on the train");
    expect(JSON.stringify(lesson(691))).not.toContain("とびのって");
    expect(JSON.stringify(lesson(1101)).toLowerCase()).not.toContain("lean in close to the fire");
    expect(lesson(1101).tpr[1].emoji).toBe("👂");
    for (const n of [793, 798]) expect(JSON.stringify(lesson(n)).toLowerCase(), `L${n}`).not.toContain("foot spring");
    expect(lesson(793).vocab.some((v) => v.en === "foot bath")).toBe(true);
    expect(JSON.stringify(lesson(666))).not.toMatch(/show me (float|sink)/i);
    expect(JSON.stringify(lesson(1179))).not.toContain("card down like");
    const stickers = readFileSync("content/stickers.json", "utf8");
    expect(stickers.toLowerCase()).not.toContain("foot spring");
  });

  it("字幕と 黒板の こまかい ところ", () => {
    expect(board(959, 18)).toEqual(["I turn off the faucet."]);
    // ループ 236: 黒板は れいぶん → わく「～, because ～!」（マイクが れいぶんを またない）。れいぶんは say に のこる
    expect(board(1141, 16)).toEqual(["～, because ～!"]);
    expect(norm(seg(1141, 16).say)).toContain("oceania, because i love the sea");
    expect(seg(621, 8).subtitleEn).toBe(seg(621, 8).say);
    expect(seg(737, 17).subtitleEn).toBe(seg(737, 17).say);
    expect(seg(1183, 20).subtitleJa).toContain("たもつから");
    for (const [n, i] of [[1028, 19], [1062, 19], [1118, 20], [1160, 18], [1185, 21]] as const) {
      expect(seg(n, i).subtitleJa, `L${n}`).not.toMatch(/。 /);
    }
  });

  it("こどもが みる ことば: 二つ名・アリーナ・おたから・のびしろ", () => {
    const kana = MONSTERS.map((m) => m.titleKana).join("\n");
    expect(kana).not.toMatch(/すべる|まとう/);
    const terra = MONSTERS.filter((m) => m.element === "terra").map((m) => m.titleJa);
    expect(terra.length).toBeGreaterThan(0);
    for (const t of terra) expect(t, t).toMatch(/^大地/);
    expect(readFileSync("src/lib/domain/coins.ts", "utf8")).not.toMatch(/本日の満額回数おわり|アリーナ周回ボーナス/);
    expect(readFileSync("src/lib/domain/treasureAlert.ts", "utf8")).not.toContain("だぞ！");
    expect(readFileSync("src/lib/game/companion.ts", "utf8")).not.toContain("のびしろ");
  });
});
