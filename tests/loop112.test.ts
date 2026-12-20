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

  it("子どもの こたえを わらわない・No! で きらない・あぶない ことを ほめない（kid の 1票）", () => {
    const gone: Array<[number, string]> = [
      [83, "Ha ha! Good try!"],
      [90, "Ha ha! Onions!"],
      [99, "Now give your card to me!"],
      [101, "No! It's a crab!"],
      [107, "Hello, kitty!"], // ブランド名に きこえる
      [111, "No, look! It's short! Ha ha!"],
      [204, "ちがうよ！ ヒント"],
      [207, "You're smart!"],
      [226, "I know that one!"],
      [245, "Ha ha! No!"],
      [333, "Let's run!"],
      [459, "Rainy days are boring."],
      [766, "No. Say it with feeling!"],
      [792, "lazy"],
      [879, "Good guess, but no!"],
      [994, "running to the gate"],
      [1045, "\"No. Would you mind"], // No, sorry. に（シミュレーターが Is that OK? の こたえは yes/no で はじまる ことを まつ）
      [1093, "Maybe just one tiny bite!"],
    ];
    for (const [n, s] of gone) expect(rp(n), `L${n}`).not.toContain(s);
    expect(rp(432)).toContain("The goalkeeper caught it! Nice try!");
    expect(rp(542)).toContain("let's ask a grown-up to help!");
  });

  it("イリスの はじめの 文は ロールプレイと aiTask で おなじ", () => {
    const c = conv(811) as { rolePlay: { turns: Array<{ partner: { en: string } }> }; aiTask: { starterEn: string } };
    expect(c.aiTask.starterEn).toBe(c.rolePlay.turns[0].partner.en);
  });
});
