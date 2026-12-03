import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { ART_PROPS } from "@/lib/art/propsManifest";
import { propArt } from "@/lib/art/renderedArt";
import { layoutCarvedGlyphs, RELIEF_PANELS, type ReliefVariant } from "@/lib/art/reliefPanels";
import { CarvedLetters, ReliefWallArt } from "@/components/scene/CarvedLetters";
import { THEMED_WORLDS, themeOfWorld } from "@/components/map/WorldMap";

const PROPS = [
  "relief-wall-a", "relief-wall-b", "crystal-sapphire", "crystal-amethyst", "crystal-emerald", "crystal-topaz", "fern-a", "fern-b",
  "tree-jungle", "tree-oak", "tree-pine", "tree-palm", "tree-sakura", "tree-cactus", "tree-coral", "tree-mushroom", "tree-skyrock",
  "tree-lantern", "tree-column", "chest-closed", "boss-gate", "summon-circle", "stage-floor",
];

describe("run18: 小物の 絵（public/art/props）", () => {
  it("一覧の 小物は ぜんぶ ファイルが あり、大きさが 入って いる", () => {
    expect(Object.keys(ART_PROPS).sort()).toEqual([...PROPS].sort());
    for (const key of PROPS) {
      const art = propArt(key);
      expect(art, key).toBeTruthy();
      expect(existsSync(path.join(process.cwd(), "public", art!.src)), art!.src).toBe(true);
      expect(art!.w).toBeGreaterThan(100);
      expect(art!.h).toBeGreaterThan(100);
    }
    expect(propArt("nothing")).toBeUndefined();
  });
});

describe("run18: レリーフの 彫った 文字（絵には 文字を かかせず アプリで 重ねる）", () => {
  const variants = Object.keys(RELIEF_PANELS) as ReliefVariant[];

  it("面の 位置は 絵の 中に おさまる", () => {
    for (const v of variants) {
      const p = RELIEF_PANELS[v];
      expect(p.x).toBeGreaterThan(0);
      expect(p.y).toBeGreaterThan(0);
      expect(p.x + p.w).toBeLessThan(1);
      expect(p.y + p.h).toBeLessThan(1);
    }
  });

  it("ぜんぶの ワールドの 文字が、どちらの かべでも 面から はみださず、読める 大きさ", () => {
    const W = 96; // マップでの かべの はば
    for (const v of variants) {
      const art = propArt(v)!;
      const h = (W * art.h) / art.w;
      const p = RELIEF_PANELS[v];
      const panel = { x: p.x * W, y: p.y * h, w: p.w * W, h: p.h * h };
      for (const w of THEMED_WORLDS) {
        for (const glyphs of themeOfWorld(w).glyphs) {
          const { fontSize, items } = layoutCarvedGlyphs(glyphs, panel);
          expect(items.map((i) => i.text)).toEqual(glyphs);
          // マップの 96 の かべで 6 より 小さいと スマホで つぶれる（いちばん ながい「research」「however」でも 6 以上）
          expect(fontSize, `${v} ${glyphs.join(" ")}`).toBeGreaterThanOrEqual(6);
          expect(fontSize).toBeLessThanOrEqual(panel.h * 0.64 + 1e-9);
          for (const it of items) {
            expect(it.x - it.width / 2).toBeGreaterThanOrEqual(panel.x - 1e-9);
            expect(it.x + it.width / 2).toBeLessThanOrEqual(panel.x + panel.w + 1e-9);
          }
        }
      }
    }
  });

  it("文字の かたまりは 左から じゅんに、重ならずに ならぶ", () => {
    const { items } = layoutCarvedGlyphs(["E", "F"], { x: 0, y: 0, w: 100, h: 40 });
    expect(items).toHaveLength(2);
    expect(items[0].x + items[0].width / 2).toBeLessThan(items[1].x - items[1].width / 2);
    expect(layoutCarvedGlyphs([], { x: 0, y: 0, w: 100, h: 40 }).items).toEqual([]);
  });

  it("かべの 絵 ＋ 正しい つづりの 文字を 出す（フィルターなし）・glow は 金の ふちどり", () => {
    const html = renderToStaticMarkup(<svg><ReliefWallArt glyphs={["have"]} glow /></svg>);
    expect(html).toContain('href="/art/props/relief-wall-a.webp"');
    expect(html).toContain('data-carved-letters="have"');
    expect(html.match(/>have<\/text>/g)?.length).toBe(5); // 光・影・みぞ・にじみ・金の ふち
    expect(html).not.toContain("filter=");
    expect(html).not.toMatch(/NaN|undefined|Infinity/);
    const plain = renderToStaticMarkup(<svg><CarvedLetters glyphs={["A", "B"]} panel={{ x: 0, y: 0, w: 60, h: 24 }} /></svg>);
    expect(plain.match(/<text/g)?.length).toBe(6);
    expect(plain).not.toContain("#ffd96a");
  });
});
