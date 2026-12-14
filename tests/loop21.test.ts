import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { stopPendingMapArt } from "@/components/map/WorldMap";

const src = (f: string) => readFileSync(path.join(__dirname, "..", f), "utf8");

/** テストは node（DOM が ない）→ 絵の 要素の ふり */
function fakeEl(tag: string, attrs: Record<string, string>, complete = false) {
  const a = { ...attrs };
  return {
    tagName: tag.toUpperCase(),
    complete,
    getAttribute: (k: string) => a[k] ?? null,
    removeAttribute: (k: string) => { delete a[k]; },
    attrs: a,
  };
}

describe("改善ループ 21: マップから でる とき まだ とどいて いない 絵を とめる", () => {
  it("とどいて いない <image>・<img> だけ href / src を はずす（出て いる 絵は そのまま）", () => {
    const pending = fakeEl("image", { href: "/art/props/fern-a.webp" });
    const pendingImg = fakeEl("img", { src: "/art/monsters/sm/mon-019.webp", srcset: "x 1x" });
    const doneImg = fakeEl("img", { src: "/art/monsters/sm/mon-044.webp" }, true);
    const empty = fakeEl("image", {});
    const root = { querySelectorAll: () => [pending, pendingImg, doneImg, empty] } as unknown as ParentNode;
    expect(stopPendingMapArt(root)).toBe(2);
    expect(pending.attrs.href).toBeUndefined();
    expect(pendingImg.attrs.src).toBeUndefined();
    expect(pendingImg.attrs.srcset).toBeUndefined();
    expect(doneImg.attrs.src).toBe("/art/monsters/sm/mon-044.webp");
  });

  it("マップは リンクを おした とき・ステージを おした とき に とめる。しゅっぱつ 以外の リンクと「かわる」は さきよみ しない", () => {
    const map = src("src/components/map/WorldMap.tsx");
    expect(map).toContain("useStopMapArtOnLeave(nearRef)");
    expect(map).toMatch(/stopPendingMapArt\(\);\s*\n\s*if \(n\.type === "LESSON"\) return router\.push/);
    expect(map).toContain("!leavingMap && es.some");
    const page = src("src/app/map/page.tsx");
    for (const h of ['href="/library"', 'href="/stickers"', 'href="/yearly"', 'href="/arena"', "href={`/recap/"]) {
      expect(page).toContain(`<Link prefetch={false} ${h}`);
    }
    // しゅっぱつ！ は さきよみ する まま（レッスンの ページの 入口）
    expect(page).toMatch(/<Link className=\{`btn shrink-0[^>]*\n\s*href=\{cur\.type === "LESSON"/);
    expect(src("src/components/account/AccountBar.tsx")).toContain('<Link href="/who" prefetch={false}');
  });
});
