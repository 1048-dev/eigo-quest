/**
 * 改善ループ 202:
 *  1. ループ 201 の src の なおし: 「Your turn」の えらぶ こたえ（speakAltsOf）が phonics の「ぜんぶ よもう」（約 1,050）にも ついて
 *     1つの ことばで いえた に なって いた → repeat だけ。先生の しつもん（How are you?）は こたえに しない
 *  2. ランダム 25 レッスン: L585 ロールプレイの しつもん・L585／L565 字幕
 *  3. あたらしい みかた「なまえの ある 人の かれ／かのじょ・家族・ペット」: L717 ハルくんの 妹 → リコちゃん・L842 リコちゃんの ねこ・L647・L363・L1087
 */
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
import { scriptMs, TEACHER_MAX_MS, TEACHER_MIN_MS, unknownSlideItems } from "@/lib/teacher/timing";
import { speakAltsOf } from "@/lib/teacher/listenFirst";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS } from "../scripts/loop202-content.mjs";

const lesson = (n: number) => getLesson(n)!;
type Op = [number, string, unknown, unknown];
const sg = (kind: string, say: string, items: string[]) =>
  ({ kind, lang: "en", say, subtitleEn: say, subtitleJa: "", pauseMs: 3000, slide: { title: "", items } }) as unknown as Parameters<typeof speakAltsOf>[0];

describe("ループ 202: Your turn の えらぶ こたえ", () => {
  it("phonics の「Your turn!」は ぜんぶ よむ（えらぶ こたえ なし）", () => {
    expect(speakAltsOf(sg("phonics", "Your turn! shut, shin, shot.", ["shut", "shin", "shot"]))).toBeUndefined();
    expect(speakAltsOf(sg("words", "Your turn!", ["cat", "dog"]))).toBeUndefined();
  });

  it("しつもん ＋ こたえ → こたえ だけ・ぜんぶ しつもん → そのまま", () => {
    expect(speakAltsOf(sg("repeat", "Your turn! How are you? I'm good.", ["How are you?", "I'm good."]))?.slice(0, 1)).toEqual(["I'm good."]); // ループ 224: きもちの こたえも あとに たす
    expect(speakAltsOf(sg("repeat", "Your turn!", ["Yes, I do.", "No, I don't."]))).toEqual(["Yes, I do.", "No, I don't."]);
    expect(speakAltsOf(sg("repeat", "Your turn! Ask me.", ["Can you swim?", "Do you like dogs?"]))).toEqual(["Can you swim?", "Do you like dogs?"]);
  });

  it("ほんものの レッスン: L63 の phonics に えらぶ こたえ なし", () => {
    const segs = lesson(63).teacher!.segments;
    for (const s of segs) if (s.kind === "phonics") expect(speakAltsOf(s as Parameters<typeof speakAltsOf>[0])).toBeUndefined();
  });
});

describe("ループ 202: ないよう", () => {
  it("スクリプトを もう いちど うごかしても なにも かわらない（201 も）", () => {
    for (const f of ["loop202", "loop201"])
      expect(execFileSync(process.execPath, [`scripts/${f}-content.mjs`, "--dry"], { encoding: "utf8" }), f).toMatch(/dry: 0 かえた/);
  });

  const ns = [...new Set((OPS as Op[]).map(([n]) => n))];

  it("どの 黒板も unknownSlideItems に とおる・先生の じかんも はんいの なか", () => {
    const bad: Record<number, string[]> = {};
    for (const n of ns) {
      const u = unknownSlideItems(lesson(n));
      if (u.length) bad[n] = u;
    }
    expect(bad).toEqual({});
    for (const n of ns) {
      const ms = scriptMs(lesson(n).teacher!);
      expect(ms, `L${n}`).toBeLessThanOrEqual(TEACHER_MAX_MS);
      expect(ms, `L${n}`).toBeGreaterThanOrEqual(TEACHER_MIN_MS);
    }
  });

  it("L717: ハルくんは 妹の いない 子 → 妹に かう のは リコちゃん", () => {
    const l = lesson(717);
    const lines = l.conversation!.lines;
    expect(lines.find((x) => x.en.includes("for my sister"))!.speaker).toBe("Riko");
    const s6 = l.teacher!.segments[6];
    expect(s6.say).toContain("Riko says, Good idea. I'll buy this for my sister.");
    expect(s6.say).toBe(s6.subtitleEn);
    expect(s6.subtitleJa).not.toContain("ハルくん「いいね");
  });

  it("L842: ペットの いない リコちゃんは「next to me」と いわない", () => {
    const s = JSON.stringify(lesson(842));
    expect(s).not.toContain("sleep quietly next to me");
    expect(readFileSync("scripts/roleplay/world-29.ts", "utf8")).not.toContain("sleep quietly next to me");
  });

  it("L647: ルル（おんなの子）を he と よまない・L363 の 文法・L1087 の めあて", () => {
    expect(JSON.stringify(lesson(647))).not.toContain("Lulu was cold, so he made a fire.");
    expect(lesson(363).school!.grammar).not.toContain("She loves");
    expect(JSON.stringify(lesson(1087))).not.toContain("「Oren was cold.」");
  });

  it("L585: ロールプレイの しつもんが こたえと くいちがわない", () => {
    expect(JSON.stringify(lesson(585))).not.toContain("After we make lanterns, what are we going to do?");
  });
});
