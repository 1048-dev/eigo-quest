/**
 * スクリーンショットを 1まいに ならべる（目で 見る 用）。
 *   npx tsx scripts/contact-sheet.ts <フォルダー> <出力.png> [--match -view] [--cols 4] [--w 380]
 */
import { readdirSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";
import { argOf } from "./lib/checkServer";

async function main() {
  const [dir, out] = process.argv.slice(2);
  const cols = Number(argOf("cols", "4"));
  const w = Number(argOf("w", "380"));
  const files = readdirSync(dir).filter((f) => f.endsWith(".png") && f.includes(argOf("match", "-view")!)).sort();
  if (!files.length) throw new Error(`絵が ない: ${dir}`);
  const shots = await Promise.all(files.map((f) => sharp(path.join(dir, f)).resize({ width: w }).png().toBuffer({ resolveWithObject: true })));
  const h = Math.max(...shots.map((s) => s.info.height));
  await sharp({ create: { width: cols * (w + 8), height: Math.ceil(shots.length / cols) * (h + 8), channels: 3, background: "#ffffff" } })
    .composite(shots.map((s, i) => ({ input: s.data, left: (i % cols) * (w + 8), top: Math.floor(i / cols) * (h + 8) })))
    .png().toFile(out);
  console.log(files.map((f, i) => `${i + 1}:${f}`).join(" "));
}
main().catch((e) => { console.error(e); process.exit(1); });
