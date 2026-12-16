/**
 * 改善ループ 32: 手元の next build の コマンド（check:all・E2E・qa-play で おなじ もの）。
 * メモリ 8 GB の PC では Node の ヒープの 上限が 約 2 GB に なり、コンパイルが とちゅうで おちた（JavaScript heap out of memory）→ 4 GB に。
 * メモリ不足で おちた ときだけ やりなおす（scripts/local-build.mjs）。Vercel の ビルド（scripts/vercel-build.mjs）は つかわない。
 */
export const NEXT_BUILD: [string, ...string[]] = ["node", "scripts/local-build.mjs"];
