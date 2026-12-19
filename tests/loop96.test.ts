import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";

// 改善ループ 96: 内容レビュー（findings-NN.md）の 1票の しらせで、L201 いこうの 先生の 声（say）に のこって いた
// 機械が 読みまちがえる 文字（つくった つづり aw-t・zhun・Tur-non・Een・NOL・Say sul、ローマ字 Itadakimasu、小文字 1字の l・t's、
// ～ing など）と、かなで まよう 日本語。声は tts:generate で つくりなおす（--reserve 20000）。
const w = (n: number) => readFileSync(`content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`, "utf8");

describe("先生の 声で 読みまちがえる 文字（L201〜）", () => {
  const cases: [number, string, string][] = [
    // [world, もう ない 文, いまの 文]
    [7, "T, oa, s, t, toast. T, ea, ch, teach. C, oa, ch, coach. Your turn! Read, toast", "T, oh, s, t, toast. T, ee, ch, teach."], // L207（say。字幕は つづりの まま）
    [9, "Er, ir, ur, all the same!", "E R, I R, U R, all the same!"], // L253
    [10, "We eat it together at school. Itadakimasu! school lunch は", "We eat it together at school. いただきます！ school lunch は"], // L278
    [11, "A, sayed.", "A, say, ed."], // L308（英語だけの セグメント なので かなは つかわない）
    [11, "l は よまないよ。", "L は よまないよ。"], // L321
    [12, "Itadakimasu! lunch は", "いただきます！ lunch は"], // L3xx
    [13, "ch でも es!", "C H でも E S!"], // L367
    [13, "ends with iz?", "Which word gets an extra beat at the end?"], // L390（英語だけの セグメント）
    [16, "Aw-t", "Thought, caught. Ought. Rode, oh. Knew, ooh."], // L467〜470
    [17, "Zhun", "S I O N says the sound in television."], // L490・L495・L506 ほか
    [19, "Say sul.", "The T is silent. Whistle."], // L554
    [19, "by ～ing は 〜する ことで.", "by turning は まわす ことで."], // L570
    [21, "Tur-non", "Turnon! Turn off. Turnoff!"], // L624
    [24, "Een, like seen.", "Seen, with a long ee."], // L700
    [24, "Seen has a long een.", "Seen has a long ee sound."], // L696
    [27, "Stom-ach-ache.", "Head... ache. Stomach... ache."], // L785
    [36, "Make NOL strong.", "Make the second beat strong."], // L1067
    [37, "It ends in a s h.", "It ends in A S H."], // L1090
  ];
  it.each(cases)("world-%i: 「%s」→「%s」", (n, gone, now) => {
    // 声の 文（say）だけ を 見る（字幕は つづりを 見せる ため のこす ものが ある）
    const says = [...w(n).matchAll(/"say": "((?:[^"\\]|\\.)*)"/g)].map((m) => m[1]).join("\n");
    expect(says).not.toContain(gone);
    expect(says).toContain(now);
  });

  it("小文字 1字の「l は よまないよ」は 声の 文に ない（L321 ほか）", () => {
    for (const n of [11, 12]) expect(w(n)).not.toMatch(/"say": "[^"]*\bl は よまないよ/);
  });
});

describe("かなで まよう 日本語（L140〜L1129）", () => {
  const cases: [number, string, string][] = [
    [5, '"ja": "ふん"', '"ja": "〜ふん"'], // L140（うんち に よめる）
    [5, '"ja": "はな"', '"ja": "おはな"'], // L147（はな ＝ 鼻）
    [10, "1にちじゅう", "いちにちじゅう"], // L273
    [10, "みて、りょうせん！", "みて、りょうしさんの ふね！"], // L299
    [14, "市場の なぞなぞたいかいへ ようこそ！", "いちばの なぞなぞたいかいへ ようこそ！"], // L416（タイトルの 市場は そのまま）
    [18, "1ぽずつ", "いっぽずつ"], // L527
    [38, "ううん、いいです。わたしには", "ううん、けっこうです。わたしには"], // L1129（No, thank you）
  ];
  it.each(cases)("world-%i: 「%s」→「%s」", (n, gone, now) => {
    const t = w(n);
    expect(t).not.toContain(gone);
    expect(t).toContain(now);
  });

  it("ひづけ「7がつ なのか」（L187）と ワールドの 名前「かんがえる灯台」は きまりどおり のこす", () => {
    expect(w(7)).toContain("たんじょうびは 7がつ なのか。");
    expect(w(28)).toContain("つぎは、かんがえる灯台へ！");
  });

  it("ロールプレイの なおしは 台本（scripts/roleplay）にも", () => {
    const rp = (n: number) => readFileSync(`scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`, "utf8");
    expect(rp(8)).toContain("What doesn't your town have?");
    expect(rp(10)).toContain("みて、りょうしさんの ふね！");
    // L324 の「What could you do because of her?」は could の レッスン（こたえが I could …）なので のこす
    expect(rp(11)).toContain("What could you do because of her?");
    expect(rp(18)).toContain("いっぽずつ");
    expect(rp(19)).toContain("ごみだと おもってた");
    expect(rp(38)).toContain("ううん、けっこうです。");
  });
});
