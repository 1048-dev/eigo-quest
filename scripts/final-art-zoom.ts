/**
 * FINAL 6: 切りぬいた 絵を こい 色の 上に 原寸で のせて ふち（白い もや・影の のこり）を 目で 見る（.final-art/look/）。
 *   npx tsx scripts/final-art-zoom.ts birimo-excited emma-nod ...
 */
import { mkdirSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";

const OUT = path.join(process.cwd(), ".final-art", "look");
mkdirSync(OUT, { recursive: true });
(async () => {
  for (const key of process.argv.slice(2)) {
    const src = path.join(process.cwd(), "public", "art", "characters", `${key}.webp`);
    const m = await sharp(src).metadata();
    await sharp({ create: { width: m.width!, height: m.height!, channels: 3, background: "#1e2a4a" } })
      .composite([{ input: src }]).png().toFile(path.join(OUT, `${key}.png`));
    console.log(`.final-art/look/${key}.png`);
  }
})();
