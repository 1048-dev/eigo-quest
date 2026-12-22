/**
 * 改善ループ 165:
 *  1. L1198 プリヤと あった ばしょ（ループ 164 で teacherScript だけ かえた のこり）
 *  2. ワールドの ふるい 名前（L960 ひの しま・ワールド 37 ものがたりの めいきゅう）
 *  3. L1021 レオは スキーも すき（L625）
 *  4. L1088・L844 の 日本語の 字幕（ループ 164 の のこり）
 *  5. L1087 こたえの 黒板
 *  6. クイズ／こたえの 黒板 13 レッスン
 *  7. 黒板の 大文字の 強勢の しるし（L767・L1154）
 *  8. ワールド 39 の マテオ → ティアゴ（ワールド 28 の メキシコの マテオと べつ）
 *  9. じじつ（L671 ゆげ・L1107 オオカミ・L1199 ながれぼし）
 * 10. L802 I can smell cake
 */
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
import { unknownSlideItems } from "@/lib/teacher/timing";

const lesson = (n: number) => getLesson(n)!;
const seg = (n: number, i: number) => lesson(n).teacher!.segments[i];
const text = (n: number) => JSON.stringify(lesson(n));
const file = (p: string) => readFileSync(p, "utf8");
const world = (w: number) => file(`content/curriculum/worlds/world-${String(w).padStart(2, "0")}.json`);
const rp = (w: number) => file(`scripts/roleplay/world-${String(w).padStart(2, "0")}.ts`);

describe("ループ 165", () => {
  it("スクリプトを もう いちど うごかしても なにも かわらない（ループ 164 も）", () => {
    for (const f of ["scripts/loop164-content.mjs", "scripts/loop165-content.mjs"]) {
      expect(execFileSync(process.execPath, [f, "--dry"], { encoding: "utf8" }), f).toContain("dry: 0 かえた");
    }
  });

  it("L1198: プリヤと あったのは ちえの 議事堂（どの フィールドも）", () => {
    expect(text(1198)).not.toContain("Round Table");
    expect(text(1198)).not.toContain("えんたくで");
    expect(lesson(1198).conversation!.lines[3].en).toContain("At the Hall of Wisdom, Priya and I were shy");
    expect(seg(1198, 7).subtitleJa).toContain("ちえの ぎじどうで");
  });

  it("ワールドの ふるい 名前が のこって いない", () => {
    expect(world(32)).not.toContain("ひの しま");
    expect(rp(32)).not.toContain("ひの しま");
    expect(world(37)).not.toContain("ものがたりの めいきゅう");
    expect(lesson(1021).teacherScript).toContain("loves skiing and soccer");
  });

  it("日本語の 字幕が say と あう（L1088・L844・L1087・L891・L898・L876）", () => {
    expect(seg(1088, 19).subtitleJa).toContain("風は こおりの ように つめたかった");
    expect(seg(844, 19).subtitleJa).toContain("Another reason is that");
    for (const [n, i] of [[1087, 19], [891, 19], [898, 18], [876, 19], [1107, 3], [1199, 3]] as const) {
      expect(seg(n, i).subtitleEn, `L${n}`).toBe(seg(n, i).say);
    }
  });

  it("クイズ／こたえの 黒板", () => {
    expect(seg(1087, 19).slide!.items).toEqual(["Oren's knees were shaking."]);
    expect(seg(891, 19).slide!.items).toEqual(["No, it's a smart guess with a reason."]);
    expect(seg(296, 18).slide!.items).toEqual(["Let's save the sea turtles.", "Sea turtles are in danger."]);
    expect(seg(506, 18).slide!.items).toEqual(["Yes, I am.", "Yes, I do."]);
    expect(seg(773, 18).slide!.items).toEqual(["Good luck!"]);
    expect(seg(869, 19).slide!.items).toEqual(["Pip's newsroom"]);
    expect(seg(898, 18).slide!.items).toEqual(["No, you fix them yourself."]);
    expect(seg(61, 18).slide!.items).toEqual(["Hola!"]);
    expect(seg(876, 19).slide).toMatchObject({ title: "Answer", items: ["A person who designs games."] });
    expect(seg(591, 19).slide!.items).toEqual(["Her grandpa plays the big one."]);
    expect(seg(1019, 19).slide!.items).toEqual(["Not at all."]);
    expect(seg(767, 19).slide!.items).toEqual(["Speak more slowly."]);
    for (const n of [61, 296, 415, 506, 555, 591, 767, 773, 802, 844, 869, 876, 891, 898, 1019, 1087, 1088, 1107, 1154, 1198, 1199]) {
      expect(unknownSlideItems(lesson(n)), `L${n}`).toEqual([]);
    }
  });

  it("黒板に 大文字の 強勢の しるしが ない（L767・L1154）", () => {
    for (const [n, i] of [[767, 9], [767, 10], [1154, 8]] as const) {
      for (const item of seg(n, i).slide!.items) expect(item, `L${n} seg ${i}`).not.toMatch(/\b(?!I\b)[A-Z]{2,}\b/);
    }
  });

  it("ワールド 39 の 南アメリカの 子は ティアゴ（マテオは ワールド 28 の メキシコの 子 だけ）", () => {
    expect(world(39)).not.toMatch(/Mateo|マテオ/);
    expect(rp(39)).not.toMatch(/Mateo|マテオ/);
    expect(text(1141)).toContain("Tiago");
    expect(world(28)).toContain("Mateo");
  });

  it("じじつの まちがい・L802", () => {
    expect(text(671)).not.toContain("ゆげ（すいじょうき）");
    expect(text(1107)).not.toContain("howls at the moon");
    expect(text(1199)).not.toContain("A star that flies");
    expect(text(802)).not.toContain("my nose smells cake");
    expect(lesson(802).conversation!.lines[5].en).toContain("But I can smell cake.");
  });
});
