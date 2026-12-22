/**
 * 改善ループ 117（PLAN「Update Dec 20 Emma motion」D）: フォニックスの 口の カード（正面の アップ）を サイト用に。
 *   .motion-art/raw/characters/mouthcard-<音>.jpg → public/art/phonics/mouth/<音>.webp（240×240・口が まんなか）
 *   npx tsx scripts/mouth-card-process.ts [--check]   # --check: docs/final/art/mouth-cards-loop126.jpg（一覧）
 * 改善ループ 126（PLAN「Update Dec 22 Emma fix」）: エマ先生の 3DCG アニメの 口（mc3d-<音>.jpg・目の した〜あご）が あれば そちらを つかう
 *   （まえの mouthcard-<音>.jpg は 本物の 人の 口に 見えて こわい・l は したが そとに 出て いた）。
 */
import { mkdirSync, readdirSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const RAW = path.join(ROOT, ".motion-art", "raw", "characters");
const OUT = path.join(ROOT, "public", "art", "phonics", "mouth");
const S = 240;

async function main() {
  mkdirSync(OUT, { recursive: true });
  const files = readdirSync(RAW);
  const keys = [...new Set(files.filter((f) => /^(mouthcard|mc3d)-[a-z]+\.jpg$/.test(f)).map((f) => f.replace(/^(mouthcard|mc3d)-/, "").slice(0, -4)))].sort();
  const tiles: Buffer[] = [];
  for (const k of keys) {
    const is3d = files.includes(`mc3d-${k}.jpg`);
    const src = path.join(RAW, is3d ? `mc3d-${k}.jpg` : `mouthcard-${k}.jpg`);
    const m = await sharp(src).metadata();
    // 3d: 目の した〜あご → 目を 入れず 口が まんなか（よこ たて 68%・上から 19%）。まえの: はなの した〜あご（76%・10%）
    const w = Math.round(m.width! * (is3d ? 0.68 : 0.76)), h = Math.round(m.height! * (is3d ? 0.68 : 0.76));
    const left = Math.round((m.width! - w) / 2), top = Math.round(m.height! * (is3d ? 0.19 : 0.1));
    const dst = path.join(OUT, `${k}.webp`);
    await sharp(src).extract({ left, top, width: w, height: Math.min(h, m.height! - top) }).resize(S, S, { fit: "cover" }).webp({ quality: 78, effort: 6 }).toFile(dst);
    console.log(`✔ ${k}.webp`);
    const label = Buffer.from(`<svg width="${S}" height="20"><rect width="100%" height="100%" fill="#111"/><text x="6" y="15" font-size="14" fill="#fff" font-family="sans-serif">${k}</text></svg>`);
    tiles.push(await sharp({ create: { width: S, height: S + 20, channels: 3, background: "#000" } }).composite([{ input: label, left: 0, top: 0 }, { input: await sharp(dst).png().toBuffer(), left: 0, top: 20 }]).png().toBuffer());
  }
  if (process.argv.includes("--check")) {
    const cols = 7, rows = Math.ceil(tiles.length / cols);
    await sharp({ create: { width: S * cols, height: (S + 20) * rows, channels: 3, background: "#000" } })
      .composite(tiles.map((t, i) => ({ input: t, left: (i % cols) * S, top: Math.floor(i / cols) * (S + 20) }))).jpeg({ quality: 82 })
      .toFile(path.join(ROOT, "docs", "final", "art", "mouth-cards-loop126.jpg"));
    console.log("一覧: docs/final/art/mouth-cards-loop126.jpg");
  }
}
main().catch((e) => { console.error(e); process.exit(1); });
