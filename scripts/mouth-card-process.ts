/**
 * 改善ループ 117（PLAN「Update Dec 20 Emma motion」D）: フォニックスの 口の カード（正面の アップ）を サイト用に。
 *   .motion-art/raw/characters/mouthcard-<音>.jpg → public/art/phonics/mouth/<音>.webp（240×240・口が まんなか）
 *   npx tsx scripts/mouth-card-process.ts [--check]   # --check: docs/final/art/mouth-cards-loop117.jpg（一覧）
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
  const keys = readdirSync(RAW).filter((f) => /^mouthcard-[a-z]+\.jpg$/.test(f)).map((f) => f.slice(10, -4)).sort();
  const tiles: Buffer[] = [];
  for (const k of keys) {
    const src = path.join(RAW, `mouthcard-${k}.jpg`);
    const m = await sharp(src).metadata();
    // はなの した〜あご: 口は だいたい まんなかより すこし 上。よこ 76%・たて 76% を 切りだす
    const w = Math.round(m.width! * 0.76), h = Math.round(m.height! * 0.76);
    const left = Math.round((m.width! - w) / 2), top = Math.round(m.height! * 0.1);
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
      .toFile(path.join(ROOT, "docs", "final", "art", "mouth-cards-loop117.jpg"));
    console.log("一覧: docs/final/art/mouth-cards-loop117.jpg");
  }
}
main().catch((e) => { console.error(e); process.exit(1); });
