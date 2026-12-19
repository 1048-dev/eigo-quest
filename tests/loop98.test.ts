import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";

// 改善ループ 98: 内容レビュー（findings-NN.md）の 1票・客観（OBJ）の のこり。
// 声は tts:generate で つくる（--reserve 20000）。台本 scripts/roleplay にも おなじ 文。
const w = (n: number) => readFileSync(`content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`, "utf8");
const rp = (n: number) => readFileSync(`scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`, "utf8");

describe("内容レビューの のこり（ループ 98）", () => {
  it.each([4, 5, 7])("world-%i: Now I ask you! → My turn to ask!（L119・L139・L205）", (n) => {
    for (const t of [w(n), rp(n)]) {
      expect(t).not.toContain("Now I ask you!");
      expect(t).toContain("My turn to ask!");
    }
  });

  it("L434: 青チームが かってる と いった あとに「いまは どっち？」と きかない", () => {
    const t = w(15);
    expect(t).not.toContain("Now the blue team is winning! Who's winning now?");
    expect(t).toContain("Now the blue team is winning! Pull, red team!");
    expect(t).not.toContain("いまは どっち？");
    expect(t).not.toContain("everyone の ような 複合語");
    // ロールプレイの こたえ「Who's winning now?」は のこす（子が きく 文）
    expect(t).toContain("\"en\": \"Who's winning now?\"");
  });

  it("L870: プレゼントを もつのは ペル船長（He が アンカーに よめない）", () => {
    const t = w(29);
    expect(t).not.toContain("Anchor! He can keep it forever.");
    expect(t).toContain("A painting of Anchor! Captain Pell can keep it forever.");
    expect(t).toContain("ああ、カの ことだね！"); // L849
    // L849 の ハルの 文は この レッスンの 目あての 文 なので かえない
    expect(t).toContain("\"en\": \"That's true, but I don't like the bugs.\"");
  });

  it("L562: あいての リコは キコの きかい（そらに え）を じぶんの と いわない", () => {
    for (const t of [w(19), rp(19)]) {
      expect(t).not.toContain("Mine can paint pictures in the sky.");
      expect(t).toContain("Mine can fold my clothes. Now you ask me!");
    }
  });

  it("L801: Hold your hands together（だれかと 手を つなぐ いみに しない）", () => {
    const t = w(27);
    expect(t).not.toMatch(/[Hh]old your hands(?! together)/);
    expect(t).toContain("Hold your hands together. You feel worried.");
  });

  it("L828: かいわでは さきに マフラーを 見つける（目あての 文は そのまま）", () => {
    const t = w(28);
    expect(t).toContain("There's the scarf! Look! A baby bird is sleeping in it.");
    expect(t).toContain("\"en\": \"Look! A baby bird is sleeping in it.\""); // school.expressions など
  });

  it("L892: gotta の もとの かたちは have got to", () => {
    const t = w(30);
    expect(t).not.toContain("かく ときは got to");
    expect(t).not.toContain("In writing, use got to");
    expect(t).toContain("かく ときは have got to・kind of と かこう。");
  });

  it("L1134: 引用符は “ ”（アメリカ英語）", () => {
    const t = w(38);
    expect(t).not.toContain("'I never gave up,'");
    expect(t).toContain("“I never gave up,” she told me.");
    expect(rp(38)).toContain("“I never gave up,” she told me.");
  });
});
