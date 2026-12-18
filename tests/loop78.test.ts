import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";

// 改善ループ 78: 内容レビュー（findings-39・findings-37）で のこって いた 日本語 2つ。声の ない 日本語 だけ（声の 文の ハッシュは まえと 同じ）
describe("L1161 の 2 本ゆび（2 分の 2 → 分数に よめた）", () => {
  const world = readFileSync("content/curriculum/worlds/world-39.json", "utf8");

  it("からだを うごかそう（tpr）と その 字幕は「2 分だから、ゆびを 2 本」", () => {
    expect(world).not.toContain("2 分の 2 本ゆび");
    expect(world).toContain("\"ja\": \"2 分だから、ゆびを 2 本 見せて！\"");
    expect(world).toContain("からだを うごかそう！ 2 分だから、ゆびを 2 本 見せて！ たかく！");
  });
});

describe("L1106 the real hero は ヒーロー（主人公 は つぎの L1107 で main character の いみ）", () => {
  const world = readFileSync("content/curriculum/worlds/world-37.json", "utf8");

  it("会話の やくが ヒーロー", () => {
    expect(world).toContain("さんせい。でも ほんとうの ヒーローは テスだと 思う。ヤギに やさしかったから。");
    expect(world).not.toContain("ほんとうの 主人公は テス");
    expect(world).toContain("\"titleJa\": \"おなじ お話、ちがう 主人公\"");
  });
});
