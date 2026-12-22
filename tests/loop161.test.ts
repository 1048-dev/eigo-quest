/**
 * 改善ループ 161:
 *  1. L979・L980 の 目標（goalJa）を ループ 160 の ロールプレイに あわせる
 *  2. L792「What have you done for a long time?」→「What's something you've done for a long time?」
 *  3. L1127「How do you feel?」→「Totally!」が あわない
 *  4. L839・L840 おもちは soft and chewy（あまく ない）
 *  5. 人の しょうかいは「こちらは」（ワールド 7）
 *  6. クイズの 黒板が こたえを みせて いた（L200・L1057）・レッスン名 だけ（L929）→ A と B
 *  7. こたえ・Your turn の 黒板（L660・L739・L939・L792・L1199・L1117）・だれの ことばか（L451・L638）・L40 the の スライド・half の かな
 */
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
import { spokenInSegment, unknownSlideItems } from "@/lib/teacher/timing";
import { silentOf } from "@/lib/curriculum/w27Phonics";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { QUIZ_BOARDS } from "../scripts/loop161-content.mjs";

const lesson = (n: number) => getLesson(n)!;
const seg = (n: number, i: number) => lesson(n).teacher!.segments[i];
const text = (n: number) => JSON.stringify(lesson(n));
const words = (s: string) => s.toLowerCase().replace(/[^a-z0-9' ]+/g, " ").replace(/\s+/g, " ").trim();

describe("ループ 161", () => {
  it("スクリプトを もう いちど うごかしても なにも かわらない", () => {
    expect(execFileSync(process.execPath, ["scripts/loop161-content.mjs", "--dry"], { encoding: "utf8" })).toContain("dry: 0 かえた");
  });

  it("テストが import しても ないようを かきかえない（main の ときだけ うごく）", () => {
    for (const f of ["scripts/loop160-content.mjs", "scripts/loop161-content.mjs"]) {
      expect(readFileSync(f, "utf8"), f).toMatch(/if \(process\.argv\[1\] && import\.meta\.url === pathToFileURL\(process\.argv\[1\]\)\.href\) main\(\);/);
    }
    // import された あとも ループ 161 の 黒板の まま（まえは loop160 の import で 小文字に もどって いた）
    expect(seg(1199, 17).slide!.items![0]).toBe("Yes, it's the end.");
  });

  it("L979・L980 の 目標は ロールプレイと あう（エンバーの やく では ない）", () => {
    const g979 = lesson(979).conversation!.aiTask.goalJa;
    expect(g979).toMatch(/^キコが おべんとうばこを わすれた 子の やくを するよ。/);
    expect(g979).not.toContain("エンバー");
    const g980 = lesson(980).conversation!.aiTask.goalJa;
    expect(g980).toMatch(/^ビリモと いっしょに/);
    expect(g980).not.toContain("エンバー");
  });

  it("L792: しぜんな しつもん", () => {
    for (const n of [791, 792, 793]) expect(text(n), `L${n}`).not.toContain("What have you done for a long time?");
    expect(text(792)).toContain("What's something you've done for a long time?");
    expect(lesson(792).conversation!.aiTask.targetExpressions.join(" ")).toContain("What's something you've done for a long time?");
  });

  it("L1127: Totally! に あう ことば", () => {
    const t = lesson(1127).conversation!.rolePlay!.turns[3];
    expect(t.partner.en).toContain("It was so worth it! Don't you think?");
    expect(t.answers.map((a) => a.en)).toContain("Totally! I'm on cloud nine.");
  });

  it("L839・L840: おもちは soft and chewy・ちょくやく しない", () => {
    for (const n of [839, 840]) {
      expect(text(n), `L${n}`).not.toMatch(/soft and sweet|やわらかくて あまい|おこめの ケーキ|おこめの おかし/i);
    }
    expect(text(839)).toContain("because it's soft and chewy");
  });

  it("ワールド 7: 人の しょうかいは「こちらは」", () => {
    for (let n = 181; n <= 210; n++) expect(text(n), `L${n}`).not.toMatch(/"これは (しんゆうの )?〇〇。"/);
    expect(lesson(200).conversation!.rolePlay!.turns[0].answers[0].ja).toBe("こちらは しんゆうの 〇〇。");
  });

  it("クイズの 黒板は A と B（こたえを さきに みせない）", () => {
    for (const [n, i] of QUIZ_BOARDS as [number, number][]) {
      const s = seg(n, i);
      expect(s.slide!.items, `L${n} s${i}`).toHaveLength(2);
      for (const it of s.slide!.items!) expect(` ${words(s.say)} `).toContain(` ${words(it)} `);
    }
    expect(seg(200, 18).slide!.items).toEqual(["This is Kiko. She can dance well.", "This is Kiko. He can dance well."]);
  });

  it("こたえ・Your turn の 黒板 ＝ 先生が いう 文", () => {
    expect(seg(660, 19).slide!.items![0]).toBe("courage");
    expect(seg(739, 19).slide!.items).toEqual(["A carrot!"]);
    expect(seg(939, 19).say).not.toContain("ears");
    expect(seg(939, 19).slide!.items).toEqual(["To keep warm.", "They share their heat."]);
    expect(seg(939, 17).slide!.items).toEqual(["I wear a thick coat to keep warm."]);
    expect(seg(792, 17).slide!.items).toEqual(["I've drawn pictures since I was six!"]);
    expect(seg(1199, 17).slide!.items![0]).toBe("Yes, it's the end.");
    expect(seg(1117, 19).slide!.items![1]).toBe("Never play again.");
    for (const n of [40, 200, 451, 638, 660, 739, 792, 929, 939, 1057, 1117, 1199]) expect(unknownSlideItems(lesson(n)), `L${n}`).toEqual([]);
  });

  it("だれの ことばか わかる・おはなしに ない ばめんを いわない", () => {
    expect(seg(451, 7).say).toContain("And I say, Maybe a thousand years ago.");
    expect(seg(638, 7).say).toContain("Birimo says, He wanted to control the storms.");
    expect(seg(638, 7).say).not.toContain("cape");
    for (const k of ["say", "subtitleEn"] as const) expect(seg(638, 7)[k]).toBe(seg(638, 7).say);
  });

  it("L40: the の スライドに i の おとを まぜない・half は アメリカの おと", () => {
    expect(seg(40, 7).slide!.items).toEqual(["the", "the snack", "the shop"]);
    expect(silentOf("half")!.kana).toBe("ハフ");
    expect(spokenInSegment("the snack", seg(40, 7).say, "phonics")).toBe(true);
    expect(spokenInSegment("the shop", seg(40, 7).say, "words")).toBe(false);
  });
});
