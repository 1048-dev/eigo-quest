/**
 * 改善ループ 16:
 *  - シールちょう: あたらしい 3 ワールドだけ ひらく（ボタンで ぜんぶ）・えらんだ シールの ことばは 画面の 上に のこる（sticky）
 *  - としょかん: いまの ステージを いちばん 上に・まだ ひらいて いない つぎの ステージは さいご
 *  - 確認用 DB: Docker が おそい とき もういちど まつ（embedded に うつって 5544 で とまらない）
 */
import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const read = (f: string) => readFileSync(path.join(process.cwd(), f), "utf8");

describe("改善ループ 16: シールちょう", () => {
  const src = read("src/app/stickers/page.tsx");
  it("はじめは あたらしい 3 ワールド・のこりは ボタン", () => {
    expect(src).toMatch(/const SHOW_WORLDS = 3;/);
    expect(src).toContain("allWorlds.slice(0, SHOW_WORLDS)");
    expect(src).toContain('data-testid="stickers-more"');
  });
  it("えらんだ シールの ことばは sticky（下の ほうで タップしても 見える）", () => {
    const tag = src.slice(src.lastIndexOf("<p", src.indexOf('data-testid="sticker-picked"')), src.indexOf('data-testid="sticker-picked"'));
    expect(tag).toMatch(/\bsticky\b/);
    expect(tag).toMatch(/\btop-2\b/);
  });
});

describe("改善ループ 16: としょかんの ステージの じゅん", () => {
  // page.tsx と おなじ ならべかた
  const order = (stages: number[], openStage: number) => [...stages.filter((st) => st <= openStage).reverse(), ...stages.filter((st) => st === openStage + 1)];
  it("いまの ステージが さいしょ・つぎ（まだ）は さいご", () => {
    expect(order([1, 2, 3, 4, 5], 3)).toEqual([3, 2, 1, 4]);
    expect(order([1, 2, 3, 4, 5], 1)).toEqual([1, 2]);
    expect(order([1, 2, 3, 4, 5], 5)).toEqual([5, 4, 3, 2, 1]);
  });
  it("page.tsx が その ならべかたを つかう", () => {
    expect(read("src/app/library/page.tsx")).toContain("[...stages.filter((st) => st <= openStage).reverse(), ...stages.filter((st) => st === openStage + 1)]");
  });
});

describe("改善ループ 16: 確認用 DB", () => {
  it("Docker が おそくて 5544 が ふさがって いる ときは もういちど 90秒 まつ", () => {
    const src = read("scripts/lib/checkDb.ts");
    expect(src).toContain("async function dockerUsable()");
    expect(src).toContain("dockerWorks(90_000)");
    expect(src).toContain("(await dockerUsable())");
  });
});
