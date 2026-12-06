/**
 * FINAL 6（PLAN Work list 6）: 絵の なおし
 *   ビリモ（まんまるの マスコット）・エマせんせいの nod（サムズアップ → うなずく）・ガチャの 上の「A」「B」・1文字だけの かべ
 */
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";
import { describe, expect, it } from "vitest";
import { themeOfWorld } from "@/components/map/WorldMap";
import { WORLD_COUNT } from "@/lib/game/worlds";
import { ART_CHARACTERS } from "@/lib/art/artManifest";

const ROOT = process.cwd();
const read = (p: string) => readFileSync(path.join(ROOT, p), "utf8");

describe("FINAL 6: マップの かべの 文字", () => {
  it("どの ワールドも 1文字だけの かべが ない（さびしく 見えない）", () => {
    for (let w = 1; w <= WORLD_COUNT; w++) {
      for (const glyphs of themeOfWorld(w).glyphs) {
        expect(glyphs.join("").length, `W${w} ${JSON.stringify(glyphs)}`).toBeGreaterThanOrEqual(2);
      }
    }
  });
});

describe("FINAL 6: ガチャの 上の 絵", () => {
  it("ガチャの モンスターに「A」「B」の バッジを つけない", () => {
    const src = read("src/components/scene/HeroScene.tsx");
    const gacha = src.slice(src.indexOf("  gacha: ["), src.indexOf("  ranking: ["));
    expect(gacha).toContain("mon-019");
    expect(gacha).not.toMatch(/letter:/);
  });
});

describe("FINAL 6: ビリモと エマせんせいの 絵", () => {
  const prompts = read("docs/final/art/prompts.md");
  const line = (key: string) => prompts.split(/\r?\n/).find((l) => l.startsWith(`- \`${key}\`:`)) ?? "";

  it("ビリモの プロンプトは まるい 体・くちばし なし・いなずまの しっぽ なし", () => {
    const b = line("birimo-happy");
    expect(b).toMatch(/perfectly round/);
    expect(b).toMatch(/no beak/);
    expect(b).not.toMatch(/lightning/i);
    for (const m of ["excited", "worried", "sleepy", "cheer"]) expect(line(`birimo-${m}`)).toContain("[ref=birimo-happy]");
  });

  it("エマせんせいの nod は サムズアップ では ない", () => {
    expect(line("emma-nod")).toMatch(/No thumbs up/);
    expect(read("docs/run17/prompts.md")).toContain("emma-nod"); // もとの プロンプトは 記録として のこす
  });

  it("あたらしい 絵が ある・大きさが いままでと おなじ（ビリモ 512×512・エマ 470×800）", async () => {
    for (const m of ["happy", "excited", "worried", "sleepy", "cheer"]) {
      const f = path.join(ROOT, "public/art/characters", `birimo-${m}.webp`);
      expect(existsSync(f)).toBe(true);
      expect(ART_CHARACTERS.has(`birimo-${m}`)).toBe(true);
      const meta = await sharp(f).metadata();
      expect([meta.width, meta.height, meta.hasAlpha]).toEqual([512, 512, true]);
    }
    const e = await sharp(path.join(ROOT, "public/art/characters/emma-nod.webp")).metadata();
    expect([e.width, e.height, e.hasAlpha]).toEqual([470, 800, true]);
  });

  it("ビリモの 絵文字（🐣 🐤 🐥）を 画面で つかわない", () => {
    const files = ["src/components/characters/CharacterArt.tsx", "src/components/common/FirstTimeGuide.tsx", "src/lib/game/companion.ts"];
    for (const f of files) if (existsSync(path.join(ROOT, f))) expect(read(f), f).not.toMatch(/🐣|🐤|🐥/u);
  });
});
