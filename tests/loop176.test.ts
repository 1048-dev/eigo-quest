/**
 * 改善ループ 176:
 *  1. おたからの おしらせ: 2かいめ（progressService）だけ「～だぞ！」の まま だった
 *  2. 6年の こたえ: 先生が こたえの 文を いう・黒板が こたえ（L1156・L1163・L1149・L1152・L1191・L1196・L1177・L1058）
 *  3. TPR: L912「やねに のぼって」→ はしごを のぼる まね・L806／L228 の 日本語も まね
 *  4. L157 ロールプレイの ハルは プリン
 *  5. L741 どうぶつを かんがえるのは 先生
 *  6. L634 violinist は -er／-or と おなじ おとでは ない
 *  7. 黒板が 先生の 文と ちがう（L634・L987・L262・L912）
 *  8〜10. シール: いみの きれはし・え・おなじ ことばの かさなり
 */
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
import { unknownSlideItems } from "@/lib/teacher/timing";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS, DEEP_OPS } from "../scripts/loop176-content.mjs";

const lesson = (n: number) => getLesson(n)!;
const seg = (n: number, i: number) => lesson(n).teacher!.segments[i];
const board = (n: number, i: number) => seg(n, i).slide!.items;
const norm = (s: string) => s.toLowerCase().replace(/[’]/g, "'").replace(/[.!?,]+$/g, "");
const stickers = JSON.parse(readFileSync("content/stickers.json", "utf8")) as [number, string, string, string][];

const ANSWERS: [number, number][] = [[1156, 18], [1163, 19], [1149, 18], [1152, 18], [1191, 18], [1196, 20], [1177, 19], [1058, 17]];

describe("ループ 176", () => {
  it("スクリプトを もう いちど うごかしても なにも かわらない（159・163・164・175 も）", () => {
    for (const f of ["159", "163", "164", "175", "176"].map((n) => `scripts/loop${n}-content.mjs`)) {
      expect(execFileSync(process.execPath, [f, "--dry"], { encoding: "utf8" }), f).toMatch(/dry: 0 かえた|: 0\b/);
    }
  });

  it("どの 黒板も unknownSlideItems に とおる", () => {
    const ns = new Set([...(OPS as [number][]).map(([n]) => n), ...(DEEP_OPS as [number][]).map(([n]) => n)]);
    for (const n of ns) expect(unknownSlideItems(lesson(n)), `L${n}`).toEqual([]);
  });

  it("おたからの おしらせは どこでも ビリモの ことば", () => {
    expect(readFileSync("src/lib/services/progressService.ts", "utf8")).not.toContain("みたいだぞ");
  });

  it("6年の こたえ: 黒板に クイズの こたえ、先生が その 文を いう", () => {
    for (const [n, i] of ANSWERS) {
      const say = norm(seg(n, i).say);
      const quiz = seg(n, i - 1).slide!.items.map(norm);
      expect(board(n, i).some((b) => quiz.includes(norm(b))), `L${n} board`).toBe(true);
      expect(quiz.some((q) => say.includes(q)), `L${n} say has answer`).toBe(true);
      for (const it of board(n, i)) expect(say, `L${n}[${i}] ${it}`).toContain(norm(it));
      expect(seg(n, i).subtitleEn).toBe(seg(n, i).say);
    }
  });

  it("TPR は まね・ロールプレイ・先生の 文", () => {
    expect(JSON.stringify(lesson(912))).not.toContain("Climb onto the roof");
    expect(JSON.stringify(lesson(912))).not.toContain("やねに のぼって");
    expect(lesson(806).tpr[2].ja).toContain("まね");
    expect(lesson(228).tpr[3].ja).toContain("まね");
    const rp157 = JSON.stringify(lesson(157).conversation!.rolePlay!.turns[1]);
    expect(rp157).not.toMatch(/ice cream|jelly/i);
    expect(seg(741, 16).say).toContain("I'm thinking of an animal");
    expect(seg(634, 10).say).not.toContain("They sound alike");
    expect(lesson(634).phonics!.tipJa).toContain("er と or");
  });

  it("黒板が 先生の 文と おなじ", () => {
    expect(board(634, 18)).toEqual(["Thanks. I'll borrow it today.", "It's really funny."]);
    expect(board(987, 18)).toEqual(["the stairs", "the elevator"]);
    expect(board(262, 18)).toEqual(["I ate shaved ice.", "I eat shaved ice every day."]);
    for (const [n, i] of [[987, 17], [912, 16]] as const) expect(norm(seg(n, i).say), `L${n}`).toContain(norm(board(n, i)[0]));
  });

  it("シール: いみの きれはし・え・かさなり", () => {
    const row = (n: number) => stickers.find((r) => r[0] === n)!;
    expect(row(229)[3]).toBe("びょうき");
    expect(row(126)[3]).toBe("あめ");
    expect(row(641)[3]).toBe("ねむって いる");
    expect(row(318)[1]).toBe("🏀");
    expect(lesson(105).vocab[3].emoji).toBe("🔘");
    expect(row(643)[2]).not.toContain("Carry a friend");
    // ことばは ワールドを こえて かさならない（ほかに こうほが ない 回 だけ）
    const words = new Set(stickers.map((r) => r[2].toLowerCase()));
    expect(words.size).toBeGreaterThanOrEqual(600);
    expect(stickers.filter((r) => r[2].toLowerCase() === "friend").length).toBeLessThanOrEqual(6);
    const look = stickers.filter((r) => r[2] === "Look! Stop! Come here! Go!");
    expect(look.length).toBeLessThanOrEqual(1);
  });
});
