import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";

// 改善ループ 75: L911 の「でんき」（biography）。かなの でんきは 子どもには 電気（L905・L919 の electricity）と よめる。
// 内容レビュー findings-31 の L911（1票）。声は 英語 だけなので かわらない
describe("L911 の でんき（伝記）", () => {
  const world = readFileSync("content/curriculum/worlds/world-31.json", "utf8");

  it("文・会話・場面の 日本語で ことばと わかる かたち（「でんき」）", () => {
    expect(world).not.toMatch(/(^|[^「])でんきは ある ひとの/m);
    expect(world).not.toMatch(/(^|[^「])でんきの とびら/m);
    expect(world).toContain("「でんき」は ある ひとの 一生の おはなしだよ。");
    expect(world).toContain("「でんき」の とびらの おくで");
  });

  it("電気の いみの でんき（でんきの あかり）は そのまま", () => {
    expect(world).toContain("\"ja\": \"でんきの あかり\"");
  });
});
