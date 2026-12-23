import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";

// 改善ループ 99: 内容レビュー（findings-NN.md）の 1票・日本語だけ（1年 L1〜L210）。声（segments の say）は かえない。
// ロールプレイは 台本 scripts/roleplay にも おなじ 文。
const w = (n: number) => readFileSync(`content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`, "utf8");
const rp = (n: number) => readFileSync(`scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`, "utf8");

describe("1年の ロールプレイの 日本語（ループ 99）", () => {
  it.each([
    [1, "みて！ わたしの バス！", "みて！ バスが きた！ バイバイ！"],
    [1, "やった！ きょうりょく！", "やった！ いっしょに やろう！"],
    [2, "こちらこそ、はじめまして。", "こちらこそ、よろしくね。"],
    [2, "ううん、いいよ。おなか いっぱい", "ううん、だいじょうぶ。おなか いっぱい！"],
    [2, "やった！ どうやって いく？", "やった！ なにで いく？"],
    [2, "キャンディーを どうぞ。", "ハッピーハロウィン！ はい、おかしを どうぞ。"],
    [3, "くさ みたいな！", "みどりが すき！ くさの いろ！"],
    [3, "ううん、いらない！", "ううん、だいじょうぶ！"],
    [4, "へんが 3つ あるよ！", "これは？ まっすぐな せんが 3ぼん あるよ！"],
    [4, "ヒントを ちょうだい。", "ヒントを ください。"],
    [4, "キコに これ、どうぞ！", "キコ、これ どうぞ！"],
    [5, "カードで あそぼう", "トランプを しよう。"],
    [5, "きいろい マーカー", "きいろの マーカー もってる？"],
    [6, "とまれの かんばんだよ。", "「とまれ」の ひょうしきだよ。"],
    [6, "あしたは おおきな ショー。", "あしたは はっぴょうかい。すごく どきどきする！"],
    [7, "\"えが じょうずだね。\"", "えを かくのが とくいだね。"],
  ])("world-%i: 「%s」→「%s」（JSON と 台本）", (n, before, after) => {
    for (const t of [w(n), rp(n)]) {
      expect(t).not.toContain(before);
      expect(t).toContain(after);
    }
  });

  it("どんな → 学んだ 文と おなじ「どの／なんの」（L34・L81・L82・L85）", () => {
    expect(w(2)).not.toContain("\"どんな どうぶつが すき？\"");
    expect(w(2)).toContain("\"ハルは どの どうぶつが すき？\"");
    expect(w(3)).not.toContain("\"どんな たべものが すき？\"");
    expect(w(3)).not.toContain("\"どんな スポーツが すき？\"");
  });

  it("うごき（tpr）と フォニックスの 日本語（L19・L145・L146・L172・L192）", () => {
    expect(w(1)).toContain("f は うえの はで したくちびるを");
    expect(w(5)).toContain("\"かりた ものを かえして。\"");
    expect(w(5)).toContain("\"ドンドン あしぶみ して。\"");
    expect(w(6)).toContain("\"いっぱい たべた おなかを ぽんぽん して。\"");
    expect(w(7)).toContain("\"かばんに つめて。\"");
  });

  it.each([
    [8, "いいえ、けっこうです。いくらですか？", "いいえ、だいじょうぶです。いくらですか？"],
    [8, "わたしは りょこうしゃ。", "こんにちは！ わたしは おきゃくさん。きみの まちには なにが ある？"],
    [9, "すばらしい はっぴょうかい！ とても ほこらしいよ！", "すばらしい はっぴょうかい！ よく がんばったね！"],
    [10, "\"すなはまを そうじしよう！\"", "ビーチを そうじしよう！"],
    [10, "\"それは いい かんがえ！\"", "それは いい アイデア！"],
    [13, "\"わたしも。\"", "わたしも すきじゃない。"],
    [14, "\"パンを ください。\"", "パンを もらえますか？"],
  ])("2年 world-%i: 「%s」→「%s」（JSON と 台本）", (n, before, after) => {
    for (const t of [w(n), rp(n)]) {
      expect(t).not.toContain(before);
      expect(t).toContain(after);
    }
  });

  it("2年の ことば・れいぶん・ヒントの 日本語（L229〜L369）", () => {
    expect(w(8)).not.toContain("\"ひとびと\"");
    expect(w(8)).toContain("\"おいしゃさん\"");
    expect(w(8)).toContain("\"ブロック（みちの ひとくぎり）\"");
    expect(w(9)).toContain("しゅくだいは ぜったい わすれないよね？");
    expect(w(10)).toContain("\"えほん\"");
    expect(w(10)).toContain("ウミガメは あぶない めに あっています。");
    expect(w(11)).toContain("リレーが たのしかったです。");
    expect(w(11)).toContain("big や hot みたいな みじかい ことばは");
    expect(w(12)).toContain("ことしは どうでしたか。― さいこうでした。");
    // L369 の れいぶんは ものがたりと おなじ twelve cats（ループ 188）なので 12ひき
    expect(w(13)).toContain("はい、すきです。ねこを 12ひき かっています！");
  });

  it("3年（L403〜L597）: かたい 日本語・ならった 訳と ちがう もの", () => {
    const t14 = w(14), t15 = w(15), t17 = w(17), t19 = w(19), t20 = w(20);
    expect(t14).not.toContain("しおを すこし くわえて");
    expect(t14).toContain("それから、しおを すこし いれて。");
    expect(t14).toContain("いちばは きょうが さいご。");
    expect(t15).toContain("なんにんかの 人が こうえんを そうじしています。");
    expect(t15).toContain("ながめの ことばの おわりの y は「イー」");
    expect(t17).toContain("スターフォール てんきよほうです。");
    expect(t17).toContain("one（ひとつ）と won（しあいに かった）");
    expect(t19).toContain("それから、ネジを まいて。");
    expect(t19).toContain("まず、サイコロを ふらなきゃ いけないよ。");
    expect(t20).toContain("いきたいけど、おかあさんの てつだいを しなきゃ いけないの。");
    expect(t20).toContain("らいねんも バナナが すきで いる つもりです！");
    expect(rp(14)).toContain("それから、チョコチップを いれて！");
    expect(rp(19)).toContain("はい！ この かなづちを つかっても いいですか？");
  });

  it("クラクションの「ブッブー」は アプリ ぜんたいで おなじ なので のこす（L104）", () => {
    expect(w(4)).toContain("\"きいて！ ブッブー！ なんだろう？\"");
  });
});
