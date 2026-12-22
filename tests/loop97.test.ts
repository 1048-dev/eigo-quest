import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";

// 改善ループ 97: 内容レビュー（findings-NN.md）の 1票・客観（OBJ）で、英語（声）も かわる もの。
// ロールプレイ・かいわの すじが とおらない ところ（かぞえる 数が とぶ・よていと ちがう・まちがいを ほめる・こたえない など）。
// 声は tts:generate で つくる（--reserve 20000）。台本 scripts/roleplay にも おなじ 文。
const w = (n: number) => readFileSync(`content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`, "utf8");
const rp = (n: number) => readFileSync(`scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`, "utf8");

describe("ロールプレイ・かいわの すじ（ループ 97）", () => {
  const cases: [number, string, string, boolean][] = [
    // [world, もう ない 文, いまの 文, 台本にも ある]
    [3, "\"Twelve balls.\"", "Let's count! Thirteen balls.", true], // L73（つぎは 14 から）
    [16, "He was kind in the end.", "He was happy in the end.", true], // L479
    [19, "I don't have hair!", "Do I have to wear goggles? I'm a robot!", false], // L551
    [20, "We're going to swim in the sea.", "We're going to make lanterns.", true], // L585（ランタンの あと）
    [20, "Then, we swim.", "Then, we make lanterns.", true], // L585
    [24, "I want to go to Moon Lake. Which train goes there?", "I want to go to Rainbow Falls. Which train goes there?", true], // L701
    [25, "A chair? Good answer!", "A chair? That works, too!", true], // L736（ループ 167: いすも なぞなぞに あう → それも あってる）
    // L809 は 英語が この レッスンの 目標の 文 なので 日本語の「わたしも」の ほうを なおした（下の it）
    [28, "You tell me!", "In Finland? We take off our shoes, too!", true], // L812
    [31, "You have a good memory!", "It was built in 1600. Good question!", true], // L910
    [35, "everyone needs to feel safe.\",", "everyone needs to feel safe. And we have responsibilities, too.", false], // L1031（lines）
    [38, "Wait, really? Look up there", "Wait! Look up there", false], // L1140
    [39, "can't finish your banana", "If you don't want your banana", false], // L1163（たべかけは たなに おけない）
  ];
  it.each(cases)("world-%i: 「%s」→「%s」", (n, gone, now, inScript) => {
    const t = w(n);
    if (n === 35) {
      // L1031 の lines[3]（リコ）だけ。ほかの「〜feel safe.」（こたえ・ポスター）は そのまま
      expect(t).not.toContain("\"en\": \"For me, it's the right to be safe, because everyone needs to feel safe.\"");
    } else expect(t).not.toContain(gone);
    expect(t).toContain(now);
    if (inScript) {
      expect(rp(n)).not.toContain(gone);
      expect(rp(n)).toContain(now);
    }
  });

  it("日本語も あわせた", () => {
    expect(w(3)).toContain("かぞえよう！ 13こ。");
    expect(w(20)).toContain("ランタン！ おまつりに つかうんだね！");
    expect(w(20)).not.toContain("うん！ すなの おしろを つくろう！");
    expect(w(25)).toContain("いす？ それも あってる！");
    expect(w(28)).not.toContain("きみが こたえて！");
    expect(w(35)).toContain("それに、わたしたちには やくわりも あるよ。");
    expect(w(39)).not.toContain("食べきれなかったら");
  });

  it("L809: 目標の 文（I'm a little tired. You should rest.）は そのまま・日本語に「わたしも」が ない", () => {
    for (const t of [w(27), rp(27)]) {
      expect(t).toContain("I'm a little tired. You should rest. Let's both sit down.");
      expect(t).not.toContain("I'm a little tired, too. You should rest.");
      expect(t).toContain("わたし、ちょっと つかれた。おばあちゃんは");
      expect(t).not.toContain("わたしも ちょっと つかれた。おばあちゃんは");
    }
  });

  it("のこす もの: L188 の My birthday is July 3rd.（この レッスンの 目あての 文）", () => {
    expect(w(7)).toContain("My birthday is July 3rd.");
  });
});
