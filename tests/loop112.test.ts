/**
 * 改善ループ 112: 内容レビューの 1票（consistency）から、ロールプレイが その レッスンの おはなしと あわない ところを なおした。
 * もとに もどらない ように みる。
 */
import { describe, expect, it } from "vitest";
import { LESSONS } from "@/lib/curriculum";

type Conv = { scene?: string; sceneJa?: string; rolePlay?: unknown; aiTask?: unknown };
const conv = (n: number) => (LESSONS.find((l) => l.lessonNo === n) as { conversation?: Conv }).conversation ?? {};
const rp = (n: number) => JSON.stringify([conv(n).rolePlay, conv(n).aiTask]);

describe("ループ 112: ロールプレイと おはなしの くいちがい", () => {
  it("まえの 文・ちがう 事実が のこって いない", () => {
    const gone: Array<[number, string]> = [
      [92, "B is for bear"], // リコの カードは N〜Z
      [105, "Close! It's a crab!"], // おしい＝Good try!
      [121, "Let's eat lunch!"], // afternoon は おひるの あと
      [207, "I'm good at math!"], // キコは え（math は ハル）
      [410, "sheep cookies"], // この ブロックの ことばは lamb
      [811, "rainbow bird"], // イリスは しろい つる
      [875, "made of solar panels"], // はっぱが ソーラーパネル
      [887, "Not too much!"], // おうちで きめる
      [962, "visiting my lab"], // はくぶつかん
      [1047, "From, The Children's Council"], // Best wishes,
    ];
    for (const [n, s] of gone) expect(rp(n), `L${n}`).not.toContain(s);
  });

  it("あたらしい 文と 日本語が あう", () => {
    expect(rp(92)).toContain("S is for sun!");
    expect(rp(92)).toContain("S は sun の S");
    expect(rp(207)).toContain("えを かくのが とくい");
    expect(rp(410)).toContain("こひつじの クッキー");
    expect(rp(811)).toContain("しろい つるの イリス");
    expect(rp(887)).toContain("It's different for every family.");
    expect(rp(962)).toContain("はくぶつかんに きて くれて");
    expect(conv(193).scene).toBe("Comparing schedules online");
    expect(conv(193).sceneJa).toBe("オンラインで じかんわり くらべ");
  });

  it("イリスの はじめの 文は ロールプレイと aiTask で おなじ", () => {
    const c = conv(811) as { rolePlay: { turns: Array<{ partner: { en: string } }> }; aiTask: { starterEn: string } };
    expect(c.aiTask.starterEn).toBe(c.rolePlay.turns[0].partner.en);
  });
});
