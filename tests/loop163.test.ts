/**
 * 改善ループ 163:
 *  1. クイズの 黒板に A と B が ない（しつもん だけ・1語・こたえ「7:15」）→ A と B（L401〜 で 約 220）
 *  2. こたえの 黒板に こたえが ない（L736「answer」・L992・L1024・L576・L1117・L423・L932・L981）
 *  3. Your turn の 黒板 ＝ 先生の れいぶん（L423・L818・L932・L981・L1149）
 *  4. L1024 「金曜日だけ」は エマ先生の ことば・L1156 クイズの なかで こたえを いわない
 *  5〜10. キャラクターの せってい（キコの たんじょうび 12がつ ようか・リコ たまご／おんがく／パンダ／6がつ・
 *     ハル ラーメン／なつ／サッカーせんしゅ・キコ かしゅ／およげる・ビリモ パン／およげない）・図書館 s1-20・s4-08・s1-16
 */
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
import { unknownSlideItems } from "@/lib/teacher/timing";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { quizBoardFix, BOARD_SKIP } from "../scripts/loop163-content.mjs";

const lesson = (n: number) => getLesson(n)!;
const seg = (n: number, i: number) => lesson(n).teacher!.segments[i];
const text = (n: number) => JSON.stringify(lesson(n));
const stories = (n: number) => JSON.parse(readFileSync(`content/library/stories-${n}.json`, "utf8")).stories as { id: string; lines: { en: string; ja: string }[]; questions: { choices: string[]; answer: number }[] }[];
const rp = (w: number) => readFileSync(`scripts/roleplay/world-${String(w).padStart(2, "0")}.ts`, "utf8");

describe("ループ 163", () => {
  it("スクリプトを もう いちど うごかしても なにも かわらない（ループ 160〜162 も）", () => {
    for (const f of ["scripts/loop160-content.mjs", "scripts/loop161-content.mjs", "scripts/loop162-content.mjs", "scripts/loop163-content.mjs"]) {
      expect(execFileSync(process.execPath, [f, "--dry"], { encoding: "utf8" }), f).toContain("dry: 0 かえた");
    }
    expect(readFileSync("scripts/loop163-content.mjs", "utf8")).toMatch(/if \(process\.argv\[1\] && import\.meta\.url === pathToFileURL\(process\.argv\[1\]\)\.href\) main\(\);/);
  });

  it("L401〜 の クイズの 黒板に A と B が ある（つづり・きごうの 問題は べつ）", () => {
    const left: string[] = [];
    for (let n = 401; n <= 1200; n++) {
      if (BOARD_SKIP.has(n)) continue;
      lesson(n).teacher!.segments.forEach((s, i) => {
        if (quizBoardFix(s)) left.push(`L${n} s${i} ${JSON.stringify(s.slide?.items)}`);
      });
    }
    expect(left).toEqual([]);
    expect(seg(992, 18).slide!.items).toEqual(["fifteen", "fifty"]); // まえは こたえ「7:15」を 見せて いた
    expect(seg(409, 18).slide!.items).toEqual(["Yes, very.", "No, not at all."]);
    expect(seg(906, 18).slide!.items).toEqual(["1600", "one six zero zero", "sixteen hundred"]);
    expect(seg(763, 18).slide!.items).toEqual([",", "…"]);
    expect(seg(1044, 18).slide!.items).toEqual(["more plastic", "less plastic"]);
    expect(seg(1156, 17).say).not.toContain("Take what you need");
    expect(seg(1156, 18).say).toContain("Take what you need");
  });

  it("こたえの 黒板・Your turn の 黒板", () => {
    expect(seg(736, 18).slide!.items).toEqual(["It has keys, but it can't open a door.", "a piano", "a cat"]);
    expect(seg(736, 19).slide!.items).toEqual(["A piano!"]);
    expect(seg(1117, 20).say).toContain("One mistake doesn't stop the music.");
    expect(seg(932, 19).say).toContain("The dry air doesn't keep the heat in.");
    expect(seg(981, 19).say).toContain("Let's lift it together.");
    expect(seg(423, 17).slide!.items).toEqual(["Look! He's jumping.", "Look! She's dancing."]);
    expect(seg(1149, 16).slide!.items).toEqual(["It seems that many friends like soccer."]);
  });

  it("かえた 黒板は ぜんぶ レッスンの ことば か その セグメントで いう ことば（unknownSlideItems）", () => {
    for (const n of [188, 196, 312, 353, 409, 423, 576, 736, 818, 906, 932, 981, 992, 1018, 1024, 1044, 1117, 1134, 1149, 1156]) {
      expect(unknownSlideItems(lesson(n)), `L${n}`).toEqual([]);
    }
  });

  it("L1024: 「金曜日だけ」は エマ先生（I say）", () => {
    expect(seg(1024, 7).say).toContain("I say, That's a kind point. What if we choose our seats only on Fridays?");
    expect(seg(1024, 7).subtitleJa).toContain("わたし「やさしい 見かたね。");
  });

  it("キコ: たんじょうび 12がつ ようか・およげる・ゆめは かしゅ", () => {
    expect(text(188)).not.toContain("July 3rd?");
    expect(lesson(188).conversation!.lines[0].en).toBe("My birthday is December 8th.");
    expect(rp(9)).not.toContain("March third");
    const l196 = lesson(196).conversation!.lines;
    expect(l196[1]).toMatchObject({ speaker: "Birimo", en: "No, I can't. But I can row a boat!" });
    expect(l196[4]).toMatchObject({ speaker: "Kiko", en: "I can swim, too! Splash!" });
    expect(text(196)).not.toContain("Kiko can't swim");
    expect(lesson(312).conversation!.lines[4].en).toBe("I want to be a singer because I love music.");
    expect(lesson(313).conversation!.lines[2].en).toBe("I practice swimming every day. I want to be a fast swimmer!");
    expect(stories(4).find((s) => s.id === "s4-08")!.lines[0].en).not.toMatch(/always wanted/);
  });

  it("リコ: たまごが たべられない・すきな きょうかは おんがく・パンダ・たんじょうびは 6がつ", () => {
    expect(text(167)).not.toContain("I eat toast and eggs. I drink milk.");
    expect(rp(14)).not.toContain("Eggs are yummy, too.");
    expect(text(210)).not.toContain("My favorite subject is science. I have science");
    expect(rp(9)).not.toContain("the rabbit! So fluffy!");
    expect(stories(1).find((s) => s.id === "s1-16")!.lines[0].en).toBe("Riko's birthday is in June.");
  });

  it("ハル: ラーメン・なつ・サッカーせんしゅ／ビリモ: パン", () => {
    expect(text(382)).not.toContain("My favorite food is curry. What about you, Kiko?");
    expect(lesson(353).conversation!.lines[0].en).toBe("Why do you like winter, Kiko?");
    expect(lesson(353).conversation!.lines[1].speaker).toBe("Kiko");
    expect(rp(12)).not.toContain("Winter is my favorite season!");
    expect(rp(11)).not.toContain("I want to be a basketball player!");
    expect(rp(9)).not.toContain("My favorite food is cotton candy!");
  });

  it("図書館 My Dream（s1-20）の ゆめは ワールド 11 と おなじ・クイズの こたえも あう", () => {
    const s = stories(1).find((x) => x.id === "s1-20")!;
    const all = s.lines.map((l) => l.en).join(" ");
    for (const w of ["soccer player", "teacher", "singer", "baker"]) expect(all).toContain(w);
    expect(all).not.toMatch(/pilot|vet\b/);
    expect(s.questions.map((q) => q.choices[q.answer])).toEqual(["a soccer player", "She wants to teach children.", "a baker"]);
  });
});
