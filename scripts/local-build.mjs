/**
 * 改善ループ 32: 手元の next build。メモリ不足で プロセスが おちた ときだけ、すこし まって やりなおす（さいだい 3回）。
 *
 * この PC（メモリ 8 GB・C: の あき 3 GB）では、ほかの アプリが うごいて いると コンパイルの プロセスが 0xC0000409 で おちる ことが ある
 * （おなじ コードを もういちど ビルドすると とおる）。コードの まちがい（型・コンパイルの エラー）は やりなおさず、そのまま 失敗に する。
 * Vercel の ビルド（scripts/vercel-build.mjs）は つかわない。
 */
import { spawn } from "node:child_process";
import { pathToFileURL } from "node:url";

/**
 * やりなおす ごとの ヒープの 上限（MB）。大きいと V8 が ごみを あつめずに つかいつづけ、この PC では Windows の メモリが なくなる。
 * 小さすぎると ヒープの 中で たりなく なる → 小さい ほうから ためす
 */
const HEAPS = [2560, 3072, 4096];
/** メモリ不足で おちた しるし（3221226505 = 0xC0000409・134 = abort） */
export const outOfMemory = (log) => /exited with code: (3221226505|134)\b|Zone Allocation failed|heap out of memory|Array buffer allocation failed/i.test(log);

const build = (heap) => new Promise((done) => {
  let log = "";
  const args = [`--max-old-space-size=${heap}`, "--max-semi-space-size=16", "node_modules/next/dist/bin/next", "build"];
  const p = spawn(process.execPath, args, { stdio: ["ignore", "pipe", "pipe"], windowsHide: true });
  p.stdout.on("data", (b) => { log += b; process.stdout.write(b); });
  p.stderr.on("data", (b) => { log += b; process.stderr.write(b); });
  p.on("close", (code) => done({ code: code ?? 1, log: code === 3221226505 ? `${log}\nexited with code: ${code}` : log }));
});

async function main() {
  for (let i = 1; ; i++) {
    const { code, log } = await build(HEAPS[i - 1]);
    if (code === 0) process.exit(0);
    if (i >= HEAPS.length || !outOfMemory(log)) process.exit(1);
    console.log(`\n⚠ メモリ不足で ビルドが おちた → 20秒 まって やりなおす（${i + 1}/${HEAPS.length} 回め・ヒープ ${HEAPS[i]} MB）\n`);
    await new Promise((r) => setTimeout(r, 20_000));
  }
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await main();
