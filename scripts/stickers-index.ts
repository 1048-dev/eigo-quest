/**
 * FINAL 5: シールちょう（/stickers）の 一覧を つくる。
 *   npx tsx scripts/stickers-index.ts          … content/stickers.json を つくりなおす
 *   npx tsx scripts/stickers-index.ts --check  … 最新か だけ（tests/final-variety.test.ts も おなじ ことを みる）
 * シールは L1〜800（1〜4年）の レッスンごとに 1まい（src/lib/curriculum/variety.ts の pickStickerItem）。
 */
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { buildStickerIndex } from "./lib/stickerIndex";

const OUT = path.resolve(__dirname, "..", "content", "stickers.json");
const text = JSON.stringify(buildStickerIndex()) + "\n";
if (process.argv.includes("--check")) {
  const cur = (() => { try { return readFileSync(OUT, "utf8").replace(/\r\n/g, "\n"); } catch { return ""; } })();
  if (cur !== text) { console.error("✗ content/stickers.json が ふるい（npx tsx scripts/stickers-index.ts）"); process.exit(1); }
  console.log("✓ content/stickers.json は 最新");
} else {
  writeFileSync(OUT, text);
  console.log(`✓ content/stickers.json（${JSON.parse(text).length} まい）`);
}
