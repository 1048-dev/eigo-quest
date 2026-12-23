/**
 * 改善ループ 174:
 *  1. ループ 173 の なおしの まちがい（L268 そこで なにを した？・L106 き に すむ のは とり）
 *  2〜4. こたえの 黒板 ＝ 先生が いう こたえ（ループ 173 の のこり・6年・4〜5年）
 *  5. L483 ハルは おにいちゃん
 *  6. おはなしの くいちがい（L881 まえの かい・L577 エマ先生・L785 ハルの すきな たべもの）
 *  7〜8. TPR: ほんとうに はしる・なげる・火・はさみ → その ばで／まね
 *  9. L345 ふりかえり
 */
import { execFileSync } from "node:child_process";
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
import { unknownSlideItems } from "@/lib/teacher/timing";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS } from "../scripts/loop174-content.mjs";

const lesson = (n: number) => getLesson(n)!;
const seg = (n: number, i: number) => lesson(n).teacher!.segments[i];
const board = (n: number, i: number) => seg(n, i).slide!.items;
const turns = (n: number) => JSON.stringify(lesson(n).conversation!.rolePlay!.turns);
const norm = (s: string) => s.toLowerCase().replace(/[’]/g, "'").replace(/[.!?,]+$/g, "");

/** こたえの 黒板: [lesson, こたえの セグメント]（ひとつ まえが クイズ） */
const SAID: [number, number][] = [
  [1160, 18], [1028, 19], [1068, 19], [1151, 18], [1104, 19], [1062, 19], [1118, 20], [1072, 19], [1187, 20], [1190, 20],
  [1110, 19], [1003, 18], [1159, 18], [1158, 18], [1185, 21], [1005, 18], [1186, 20], [865, 19], [881, 20], [945, 19],
  [961, 20], [1025, 19], [817, 19], [1018, 19],
];

describe("ループ 174", () => {
  it("スクリプトを もう いちど うごかしても なにも かわらない（158・160・170・173 も）", () => {
    for (const f of ["158", "160", "170", "173", "174"].map((n) => `scripts/loop${n}-content.mjs`)) {
      expect(execFileSync(process.execPath, [f, "--dry"], { encoding: "utf8" }), f).toContain("dry: 0 かえた");
    }
  });

  it("どの 黒板も unknownSlideItems に とおる", () => {
    for (const n of new Set((OPS as [number][]).map(([n]) => n))) expect(unknownSlideItems(lesson(n)), `L${n}`).toEqual([]);
  });

  it("こたえの 黒板の 文は 先生が その セグメントで いう（ごほうびの 文・べつの 文 では ない）", () => {
    for (const [n, i] of SAID) {
      const say = norm(seg(n, i).say);
      for (const it of board(n, i)) expect(say, `L${n}[${i}] ${it}`).toContain(norm(it.replace(/^7:15$/, "fifteen")));
      expect(board(n, i).join(), `L${n}`).not.toContain("It's B!");
    }
    // クイズの こたえの 文が 黒板に ある
    for (const [n, i] of [[1160, 18], [1028, 19], [1068, 19], [1151, 18], [1104, 19], [1072, 19], [1190, 20], [1003, 18], [1185, 21], [1005, 18]] as const) {
      const quiz = seg(n, i - 1).slide!.items.map(norm);
      expect(board(n, i).some((b) => quiz.includes(norm(b))), `L${n}`).toBe(true);
    }
  });

  it("ロールプレイと おはなし", () => {
    expect(turns(268)).toContain("I went swimming. It was fun!");
    expect(turns(106)).toContain("Oh! Hello, Bird!");
    expect(turns(106)).not.toContain("A rabbit!");
    expect(turns(577)).not.toContain("tell Ms. Emma");
    expect(turns(785)).not.toContain("He loves rice balls");
    expect(seg(881, 0).say).toContain("talked about future jobs");
    expect(JSON.stringify(lesson(483))).not.toContain("おとうと");
    expect(seg(999, 18).say.match(/Look again/g)?.length).toBe(1);
  });

  it("TPR: ひとりで へやの なかで できる（はしる・なげる・火・はさみ は その ばで／まね）", () => {
    const act = (n: number, i: number) => lesson(n).tpr[i].action;
    for (const [n, i] of [[431, 1], [904, 1], [702, 0], [937, 2], [522, 0]] as const) expect(act(n, i), `L${n}`).toContain("その ばで");
    for (const [n, i] of [[197, 2], [691, 3], [1101, 1], [919, 0], [1100, 0], [405, 1], [145, 0], [919, 1]] as const) expect(act(n, i), `L${n}`).toContain("まね");
    expect(act(919, 0)).not.toContain("マッチ");
    expect(act(1100, 0)).not.toContain("マッチ");
    expect(lesson(257).tpr[3].emoji).not.toBe("✂️");
    expect(act(257, 3)).not.toContain("はさみ");
    expect(act(998, 3)).toContain("エマ先生");
    expect(lesson(345).recap!.highlightsJa.join()).not.toContain("What time");
  });
});
