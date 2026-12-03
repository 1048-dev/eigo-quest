/**
 * run19: 絵文字の 確認（npm run check:emoji。check:all の「emoji」ステップ）。中みは scripts/lib/emojiCheck.ts。
 *
 *   npx tsx scripts/emoji-check.ts                 … ぜんぶ（seed 5 つ）
 *   npx tsx scripts/emoji-check.ts --seeds 1,2     … seed を かえる
 *   npx tsx scripts/emoji-check.ts --out <file>    … 問題を ぜんぶ ファイルに 書く
 *   npx tsx scripts/emoji-check.ts --timeout 600   … 時間制限（秒。既定 900）
 *
 * 問題が 1つでも あれば 終了コード 1。さいごに「CHECK-SUMMARY: …」を 出す。
 */
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { DEFAULT_SEEDS } from "./lib/dataCheck";
import { runEmojiChecks } from "./lib/emojiCheck";
import { installDeadline, timeoutArg } from "./lib/checkKit";

const ROOT = path.resolve(__dirname, "..");

async function main() {
  installDeadline(timeoutArg(900));
  const i = process.argv.indexOf("--seeds");
  const seeds = i >= 0 ? process.argv[i + 1].split(",").map(Number).filter(Number.isFinite) : [...DEFAULT_SEEDS];
  const t0 = Date.now();
  const r = await runEmojiChecks({ seeds, root: ROOT, progress: (m) => console.log(m) });
  const counts = Object.entries(r.counts).map(([k, v]) => `${k} ${v.toLocaleString("en-US")}`).join("・");
  const o = process.argv.indexOf("--out");
  if (o >= 0) {
    mkdirSync(path.dirname(process.argv[o + 1]), { recursive: true });
    writeFileSync(process.argv[o + 1], r.problems.join("\n") + "\n");
  }
  console.log("");
  for (const p of r.problems.slice(0, 80)) console.log(`  ✗ ${p}`);
  if (r.problems.length > 80) console.log(`  ✗ …ほか ${r.problems.length - 80}`);
  console.log(`${r.problems.length ? "✗" : "✓"} 絵文字: ${counts}・問題 ${r.problems.length}（${((Date.now() - t0) / 1000).toFixed(1)}s）`);
  console.log(`CHECK-SUMMARY: ${counts}・問題 ${r.problems.length}`);
  process.exit(r.problems.length ? 1 : 0);
}

main().catch((e) => {
  console.error("✗ 絵文字の 確認が とちゅうで 止まった:", e);
  process.exit(1);
});
