/**
 * run18 ステップ 4: 古い SVG の 小物を 絵に いれかえた（マップ・ガチャ・パレード）。
 */
import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { layoutStages } from "@/components/map/WorldMap";
import { CharacterParade } from "@/components/scene/CharacterParade";
import { PropImage } from "@/components/scene/PropImage";
import { propArt } from "@/lib/art/renderedArt";
import { WORLD_PROPS, propsOfWorld } from "@/lib/art/worldProps";

describe("run18 ワールドの 小物", () => {
  it("40 ワールド ぜんぶに 木が きまって いて、絵が ある", () => {
    for (let w = 1; w <= 40; w++) {
      const p = WORLD_PROPS[w];
      expect(p, `world ${w}`).toBeDefined();
      for (const k of p.trees) expect(propArt(k), k).toBeDefined();
      if (p.ground) expect(propArt(p.ground)).toBeDefined();
    }
    expect(propsOfWorld(41)).toEqual(WORLD_PROPS[1]);
  });
  it("町・海・空の ワールドに ジャングルの 木を つかわない", () => {
    for (const w of [2, 9, 10, 32, 36]) expect(propsOfWorld(w).trees).not.toContain("tree-jungle");
    expect(propsOfWorld(10).ground).toBeUndefined();
  });
});

describe("run18 マップの ならび", () => {
  it("ワールドが かわる ところで すきまが あく（ボスの 門と つぎの プレートが 重ならない）", () => {
    const list = [1, 1, 1, 2, 2].map((world) => ({ world }));
    const pts = layoutStages(list);
    expect(pts[1].y - pts[0].y).toBe(96);
    expect(pts[3].y - pts[2].y).toBe(196);
    // つぎの ワールドの プレート（y - 70 の 上はし 19）が ボスの ラベル（y + 52）より 下
    expect(pts[3].y - 70 - 19).toBeGreaterThan(pts[2].y + 52);
  });
});

describe("run18 小物の 絵", () => {
  it("PropImage は 絵が あれば image、なければ 予備の SVG", () => {
    expect(renderToStaticMarkup(<svg><PropImage k="chest-closed" w={50} /></svg>)).toContain('data-prop="chest-closed"');
    expect(renderToStaticMarkup(<svg><PropImage k="no-such" w={50} fallback={<circle r={1} />} /></svg>)).toContain("<circle");
  });
  it("パレードは 石の 舞台の 絵で、線の 魔法陣（A〜H の 文字）は 出ない", () => {
    const html = renderToStaticMarkup(<CharacterParade />);
    expect(html).toContain('data-prop="stage-floor"');
    expect(html).not.toMatch(/>H<\/text>/);
  });
});
