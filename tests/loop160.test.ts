/**
 * 改善ループ 160:
 *  1. クイズの 黒板が 選択肢と かんけい ない 1語（"height"・"flashlight"…）や、えらぶ まえに こたえを みせて いた → A と B
 *  2. こたえ・「Your turn」の 黒板 ＝ 先生が いう 文（L1062・L1117・L687）
 *  3. ロールプレイ: ワールド 33 の「Let's pretend I'm Ember」が はなしと ぎゃく（L979・L980）・L620 の「So ～ didn't」・L1158 の faucet
 *  4. vocab の 絵文字が ちがう ものを みせて いた（rail 🛤️・capsule 💊・nail 📌・driver 🧑‍✈️ …）
 *  5. L718 ハルは イタリア・L721／L586 だれの ことばか・L958 -ease・L1027 recess・L490 スターフォール
 */
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
import { unknownSlideItems } from "@/lib/teacher/timing";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { QUIZ_BOARDS, quizChoices } from "../scripts/loop160-content.mjs";

const lesson = (n: number) => getLesson(n)!;
const seg = (n: number, i: number) => lesson(n).teacher!.segments[i];
const words = (s: string) => s.toLowerCase().replace(/[^a-z0-9' ]+/g, " ").replace(/\s+/g, " ").trim();

describe("ループ 160", () => {
  it("スクリプトを もう いちど うごかしても なにも かわらない", () => {
    expect(execFileSync(process.execPath, ["scripts/loop160-content.mjs", "--dry"], { encoding: "utf8" })).toContain("dry: 0 かえた");
  });

  it("quizChoices: Or・Think!・どっちかな を のぞく", () => {
    expect(quizChoices("Final quiz! What do you say? A, Let's start today! Or B, I recommend this book. どっち？")).toEqual(["Let's start today!", "I recommend this book."]);
    expect(quizChoices("Quiz time! What is it? A, a carrot. B, a banana. Think!")).toEqual(["a carrot", "a banana"]);
    expect(quizChoices("No choices here.")).toBeNull();
  });

  it("クイズの 黒板は 先生が よむ A と B（かんけい ない 1語・さきに こたえを みせない）", () => {
    for (const [n, i] of QUIZ_BOARDS as [number, number][]) {
      const s = seg(n, i);
      const items = s.slide!.items!;
      expect(items, `L${n} s${i}`).toHaveLength(2);
      for (const it of items) expect(` ${words(s.say)} `, `L${n} s${i} ${it}`).toContain(` ${words(it)} `);
    }
    expect(seg(687, 19).slide!.items).toEqual(["We measure the plants.", "We measured the plants."]);
    expect(seg(721, 18).slide!.items).not.toContain("flashlight");
    // L1199・L1196 は こたえ（B）だけを みせて いた
    expect(seg(1199, 17).slide!.items).toHaveLength(2);
    expect(seg(1196, 19).slide!.items).toEqual(["OK.", "No way! What did it taste like?"]);
  });

  it("こたえ・Your turn の 黒板 ＝ 先生が その セグメントで いう 文", () => {
    expect(seg(1062, 19).slide!.items).toEqual(["The deep sea needs our help."]); // ループ 174 // まえは「It's a detail.」（こたえは A ＝ main point と ぎゃく に みえた）
    expect(seg(1117, 20).slide!.items).toEqual(["One mistake doesn't stop the music.", "Being nervous is normal."]); // ループ 163: こたえ A も
    expect(seg(687, 18).slide!.items).toEqual(["I ～ every day!"]); // ループ 229: わく（れいぶんだと じぶんの 文が「もういちど」）
    for (const n of [687, 721, 1062, 1117, 1196, 1199, 584, 718, 586, 300, 841, 1185]) expect(unknownSlideItems(lesson(n)), `L${n}`).toEqual([]);
  });

  it("ロールプレイ: ごっこの やくが はなしと あう・ねらいの 文の かたち", () => {
    const t979 = lesson(979).conversation!.rolePlay!.turns;
    expect(t979[0].partner.en).toMatch(/^Let's pretend I forgot my lunch box\./);
    expect(t979[0].partner.ja).toMatch(/^わたしが おべんとうばこを わすれた ことに しよう。/);
    expect(t979[4].partner.en).toMatch(/^Let's switch back! Later,/);
    expect(JSON.stringify(lesson(979).conversation!.rolePlay)).not.toContain("Ember");
    const t980 = lesson(980).conversation!.rolePlay!.turns;
    expect(t980[0].partner.en).toMatch(/^We're the hosts of the drill today!/);
    expect(t980[0].partner.ja).not.toContain("エンバー");
    const s620 = JSON.stringify(lesson(620).conversation!.rolePlay);
    expect(s620).toContain("So you and Kiko didn't eat the pie!");
    const s1158 = JSON.stringify(lesson(1158).conversation!.rolePlay);
    expect(s1158).not.toContain("Your faucet will save");
    expect(s1158).toContain("If everyone in our class turns off the faucet");
    // ロールプレイの 台本（scripts/roleplay）も おなじ
    expect(readFileSync("scripts/roleplay/world-33.ts", "utf8")).toContain("Let's pretend I forgot my lunch box. We're on the playground");
    expect(readFileSync("scripts/roleplay/world-21.ts", "utf8")).toContain("So you and Kiko didn't eat the pie!");
    expect(readFileSync("scripts/roleplay/world-39.ts", "utf8")).toContain("Great! That will save so much water.");
  });

  it("vocab と ことばの スライドの 絵文字が いみと あう", () => {
    const want: [number, string, string][] = [
      [464, "rail", "🔊"], [503, "capsule", "🚀"], [554, "nail", "🔩"], [376, "net", "🐟"], [525, "hunter", "🦉"], [675, "fall", "⬇️"],
      [818, "leaf", "🍃"], [873, "driver", "🚌"], [1094, "wagon", "🐴"], [450, "live show", "🎤"], [1166, "street light", "💡"],
    ];
    for (const [n, en, e] of want) {
      const l = lesson(n);
      expect(l.vocab.find((v) => v.en === en)?.emoji, `L${n} ${en}`).toBe(e);
      const slide = l.teacher!.segments.find((s) => s.kind === "words" && s.slide?.items?.length === 1 && s.slide.items[0] === en);
      expect(slide?.slide?.emoji, `L${n} ${en} の スライド`).toBe(e);
    }
  });

  it("L718・L721・L586・L958・L1027・L490", () => {
    expect(seg(718, 17).say).toContain("I want to visit Italy someday!");
    expect(seg(718, 17).subtitleJa).toContain("イタリア");
    expect(seg(718, 17).slide!.items).toEqual(["I haven't been abroad yet. I want to visit ～ someday!"]); // ループ 234: Your turn は わく
    expect(seg(721, 7).say).toMatch(/^Riko asks, Kiko, you have a flashlight/);
    expect(seg(721, 7).subtitleJa).toMatch(/^リコちゃん「/);
    expect(seg(586, 7).say).toContain("I say, Yes! The food stands");
    expect(seg(586, 7).subtitleJa).toContain("わたし「あるよ！");
    expect(lesson(958).phonics!.tipJa).toContain("この ことばの -ease は「イース」");
    expect(JSON.stringify(lesson(1027))).not.toMatch(/break time/i);
    expect(JSON.stringify(lesson(490))).not.toContain("ほしふる てんきよほう");
  });
});
