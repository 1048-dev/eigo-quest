/**
 * 改善ループ 164:
 *  1. 図書館 s1-16 の クイズの こたえ（6がつ に した のに こたえが「in July」のまま）
 *  2. リコは たまごが たべられない（L414 ロールプレイ・L415 かいわ）・L351 キコの こたえに My favorite food is
 *  3. L27 ビリモは およげない・クイズの B が「Your turn.」
 *  4. 1・2年の クイズ／こたえの 黒板（L91・L178・L337）
 *  5. L178 ロールプレイの ポイント（2）
 *  6. こたえの 黒板に ちがう 文（L415・L446・L844・L897・L1088・L1134・L1156）
 *  7. つぎの ワールドの 日本語の 名前を マップと おなじに
 *  8. まえの レッスンとの くいちがい（L54・L681・L1021・L1191・L1196・L1198）
 *  9. L301 えんそく  10. 黒板の「Birimo.」
 */
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
import { unknownSlideItems } from "@/lib/teacher/timing";

const lesson = (n: number) => getLesson(n)!;
const seg = (n: number, i: number) => lesson(n).teacher!.segments[i];
const text = (n: number) => JSON.stringify(lesson(n));
const stories = (n: number) => JSON.parse(readFileSync(`content/library/stories-${n}.json`, "utf8")).stories as { id: string; lines: { en: string; ja: string }[]; questions: { choices: string[]; answer: number }[] }[];
const rp = (w: number) => readFileSync(`scripts/roleplay/world-${String(w).padStart(2, "0")}.ts`, "utf8");
const world = (w: number) => readFileSync(`content/curriculum/worlds/world-${String(w).padStart(2, "0")}.json`, "utf8");

describe("ループ 164", () => {
  it("スクリプトを もう いちど うごかしても なにも かわらない（ループ 163 も）", () => {
    for (const f of ["scripts/loop163-content.mjs", "scripts/loop164-content.mjs"]) {
      expect(execFileSync(process.execPath, [f, "--dry"], { encoding: "utf8" }), f).toContain("dry: 0 かえた");
    }
  });

  it("図書館 s1-16: リコの たんじょうびは 6がつ → クイズの こたえも in June", () => {
    const s = stories(1).find((x) => x.id === "s1-16")!;
    const q = s.questions.find((x) => x.choices.includes("in June"))!;
    expect(q.choices[q.answer]).toBe("in June");
  });

  it("リコは たまごを たべない・L351 は My favorite food is fish", () => {
    const l415 = lesson(415).conversation!.lines;
    expect(l415[1]).toMatchObject({ speaker: "Haru", en: expect.stringContaining("rice, eggs and broccoli") });
    expect(l415[2]).toMatchObject({ speaker: "Riko", en: expect.stringContaining("rice balls") });
    expect(seg(415, 6).say).toContain("Haru says, My lunch box has rice, eggs");
    expect(seg(415, 7).say).toContain("Riko says, The tomatoes");
    expect(text(414)).toContain("But I can't eat eggs.");
    expect(rp(14)).not.toContain("Eggs are good for lots of people.");
    expect(text(351)).toContain("My favorite food is fish! I like strawberries, too!");
  });

  it("L27: ビリモは およげない・クイズの B は No, I can't.", () => {
    expect(text(27)).not.toContain("Splash, splash");
    expect(rp(1)).toContain("No, I can't! But I can fly!");
    expect(seg(27, 16).say).toContain("それとも No, I can't.");
    expect(seg(27, 16).slide!.items).toEqual(["Yes, I can.", "No, I can't."]);
  });

  it("L178: 1ポイント ＋ 1ポイント ＝ 2", () => {
    expect(text(178)).not.toContain("We have three!");
    expect(rp(6)).toContain("Look at the points! We have two!");
  });

  it("クイズ／こたえの 黒板", () => {
    expect(seg(91, 18).slide!.items).toEqual(["B", "D"]);
    expect(seg(91, 19).slide!.items).toEqual(["It's B."]);
    expect(seg(178, 18).slide!.items).toEqual(["A small g?", "A small y?"]);
    expect(seg(337, 19).slide!.items).toEqual(["banana"]); // run19 P7: 黒板に 強勢の しるしは つかわない
    expect(seg(446, 19).slide!.items).toEqual(["Yes, I am!"]);
    expect(seg(897, 18).slide!.items).toEqual(["An opinion."]);
    expect(seg(1088, 19).say).toContain("The wind was as cold as ice.");
    expect(seg(1134, 19).say).toContain("A quote is the exact words someone said.");
    expect(seg(1156, 18).slide!.items).toEqual(["no", "Take what you need, and leave some for others."]); // ループ 176 で "no" を たした
    for (const n of [27, 91, 178, 337, 415, 446, 591, 620, 681, 844, 897, 1088, 1134, 1156]) {
      expect(unknownSlideItems(lesson(n)), `L${n}`).toEqual([]);
    }
  });

  it("つぎの ワールドの 日本語の 名前は マップと おなじ", () => {
    for (const [w, bad] of [[13, "ワールド14、にぎやかな"], [18, "ガジェット こうぼう"], [19, "おまつりの しま"], [20, "おまつりの しま"], [32, "ひの島"], [35, "ディープシー"], [36, "ものがたりの 迷宮"], [38, "ラウンドテーブル"]] as const) {
      expect(world(w), `world-${w}`).not.toContain(bad);
    }
    expect(rp(35)).not.toContain("ディープシー");
  });

  it("まえの レッスンとの くいちがい", () => {
    expect(seg(54, 7).say).not.toContain("まえの レッスンで のった");
    expect(seg(681, 0).say).not.toContain("Remember our seed cups");
    expect(text(1021)).not.toContain("three new friends");
    expect(text(1191)).not.toContain("lost in the Labyrinth");
    expect(text(1196)).not.toContain("Strawberry soup from the Bustling Market");
    expect(text(1198)).not.toContain("At the World Round Table, I met Priya");
    expect(text(301)).not.toContain("りょこう、すごく");
  });
});
