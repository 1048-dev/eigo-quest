/**
 * 改善ループ 40: ディスクの あきを 見ながら、おもい 確認（QA・check:all・ビルド）を うごかす。
 *
 *   node scripts/disk-guard.mjs --min 700 --log .tmp/guard.csv -- npx tsx scripts/qa-play.ts --skip-build …
 *
 *  - 1秒ごとに あきを はかり、--log に 時刻・ディスク・メモリ（MB）を 書く（かわった ときと 30秒ごと）
 *  - あきが --min（MB）を 下回ったら、じぶんが はじめた プロセスだけ とめる（ほかの アプリには さわらない）→ 終了コード 75
 *    確認用の サーバーと DB が のこる ことが ある ので、そのあとに npx tsx scripts/stop-check-servers.ts
 * なぜ: この PC は C: が ぎりぎりで、オーナーの ほかの しごと（動画の 書き出し）も おなじ ディスクを つかう。
 * ループ 40 で QA の はじまりの とき 2.9 GB → 81 MB まで へった（とめたら 2.5 GB に もどった）。
 */
import { spawn, spawnSync } from "node:child_process";
import { appendFileSync, statfsSync, writeFileSync } from "node:fs";
import os from "node:os";
import { pathToFileURL } from "node:url";

export const GUARD_EXIT = 75;

export function parseArgs(argv) {
  const at = argv.indexOf("--");
  if (at < 0 || at === argv.length - 1) throw new Error("つかいかた: node scripts/disk-guard.mjs [--min MB] [--log file] -- コマンド …");
  const opts = argv.slice(0, at);
  const get = (k, d) => { const i = opts.indexOf(`--${k}`); return i >= 0 ? opts[i + 1] : d; };
  const min = Number(get("min", "700"));
  if (!(min > 0)) throw new Error("--min は 0 より 大きい 数（MB）");
  return { min, log: get("log", ""), cmd: argv.slice(at + 1) };
}

export const freeDiskMb = (dir = process.cwd()) => { const s = statfsSync(dir); return Math.round((s.bavail * s.bsize) / 1048576); };

function main() {
  const { min, log, cmd } = parseArgs(process.argv.slice(2));
  const isWin = process.platform === "win32";
  const first = freeDiskMb();
  if (first < min) { console.error(`disk-guard: はじめから あきが ${first} MB（${min} MB より 少ない）→ はじめない`); process.exit(GUARD_EXIT); }
  if (log) writeFileSync(log, "time,disk_mb,ram_mb\n");
  const child = spawn(cmd[0], cmd.slice(1), { stdio: "inherit", shell: isWin });
  let low = first, last = first, lastAt = 0, stopped = false;
  const timer = setInterval(() => {
    const mb = freeDiskMb();
    low = Math.min(low, mb);
    if (log && (Math.abs(mb - last) >= 50 || Date.now() - lastAt > 30_000)) {
      appendFileSync(log, `${new Date().toTimeString().slice(0, 8)},${mb},${Math.round(os.freemem() / 1048576)}\n`);
      last = mb; lastAt = Date.now();
    }
    if (mb >= min || stopped) return;
    stopped = true;
    console.error(`disk-guard: あき ${mb} MB（${min} MB より 少ない）→ とめる`);
    if (isWin) spawnSync("taskkill", ["/pid", String(child.pid), "/T", "/F"], { stdio: "ignore", timeout: 30_000 });
    else child.kill("SIGTERM");
  }, 1000);
  child.on("exit", (code) => {
    clearInterval(timer);
    console.log(`disk-guard: ディスクの あき はじめ ${first} MB・いちばん 少ない とき ${low} MB・おわり ${freeDiskMb()} MB`);
    process.exit(stopped ? GUARD_EXIT : code ?? 1);
  });
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) main();
