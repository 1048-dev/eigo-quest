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

  it("電気の いみの でんき は そのまま", () => {
    expect(world).toContain("もし でんきが なかったら どう なる？");
    expect(world).toContain("まえの かいは でんきの ない せかいを そうぞう したね。");
  });
});
