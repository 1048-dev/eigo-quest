import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";

// 改善ループ 77: L926「でんきを よもう」の でんき（biography）。L919〜920 の electricity（でんき）の すぐ あとなので、
// かなだけでは 電気と よめる。ループ 75（L911）と おなじく「でんき」と かぎかっこ。声は かわらない
describe("L926 の でんき（伝記）", () => {
  const world = readFileSync("content/curriculum/worlds/world-31.json", "utf8");
  const titles = readFileSync("content/curriculum/titles.json", "utf8");
  const roleplay = readFileSync("scripts/roleplay/world-31.ts", "utf8");

  it("タイトル・文・場面・ロールプレイで ことばと わかる かたち", () => {
    for (const t of [world, titles]) expect(t).toContain("\"titleJa\": \"「でんき」を よもう\"");
    expect(world).not.toMatch(/(^|[^「『])でんきを よん/m);
    expect(world).not.toMatch(/ステラ・モスの でんき/);
    expect(world).toContain("「でんき」を よんでね。かのじょの いちばん 大きな こんなんは なんだった？");
    expect(world).toContain("「『でんき』を よんでね。");
    expect(roleplay).not.toMatch(/[^「]でんきを よんで ください/);
    expect(roleplay).toContain("ステラ・モスの「でんき」。");
  });

  it("電気の いみの でんき は そのまま（L926）", () => {
    expect(world).toContain("もし でんきが なかったら どう なる？");
    expect(world).toContain("まえの かいは でんきの ない せかいを そうぞう したね。");
  });
});

// 改善ループ 77: world-33 の かなだけで ちがう いみに よめる ことば。
// ちかく（crust）は 近く と よめる（L965「ちきゅうの ちかくは ゆっくり うごいて いる」・プレート（ちかくの 大きな かけら））。
// す（vinegar）は 巣 と よめる（ループ 76 の「すを つくるよ」と おなじ）。声の ない 日本語 だけ
describe("world-33 の ちかく（地殻）と す（酢）", () => {
  const world = readFileSync("content/curriculum/worlds/world-33.json", "utf8");
  const roleplay = readFileSync("scripts/roleplay/world-33.ts", "utf8");

  it("L962・L965・L966 の ちかくは ことばと わかる かたち", () => {
    for (const t of [world, roleplay]) {
      expect(t).not.toMatch(/ちきゅうの ちかくは/);
      expect(t).not.toMatch(/(^|[^「『])ちかくの とても (大きな|おおきな) かけら/m);
    }
    // ループ 273: 「」の 中では『ちかく』
    expect(world).toMatch(/いちばん うすい そうは どれ？ ― [「『]ちかく[」』]だよ。りんごの かわみたいなんだ。/);
    expect(world).toContain("ちきゅうの「ちかく」は ゆっくり うごいて いるんだ。");
    expect(world).toContain("\"ja\": \"プレート（ちきゅうの そとがわの 大きな かけら）\"");
    // 近く の いみの ちかく は そのまま
    expect(world).toContain("がっこうの ちかく だよ。");
  });

  it("L963 の す（vinegar）は すっぱい ものと わかる", () => {
    expect(world).toContain("\"ja\": \"す（りょうりに つかう すっぱい えき）\"");
    for (const t of [world, roleplay]) expect(t).not.toMatch(/(^|[^い] )すを ゆっくり/m);
    expect(world).toContain("すっぱい すを ゆっくり いれて。");
  });
});
