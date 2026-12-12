/**
 * 改善ループ 13: PC の ようす（qa-play・e2e-check）。
 * ループ 2・7・9・12 で「2つの ブラウザが 同時に とまる」・ループ 12 の check:all で E2E の 2 ワールドと 確認用 DB（P1001）が 同時に
 * おちた。PC が いっしゅん 重い のか アプリ なのか わからなかった → 5秒ごとに CPU（ぜんぶの コア）・あいて いる メモリ・
 * この プロセスの おくれ（setInterval の ずれ）を とり、csv に のこす。失敗の きろくには その 前 3分を つける。
 */
import { appendFileSync, mkdirSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";

export interface PcSample { t: number; cpu: number; freeMb: number; lagMs: number }
const samples: PcSample[] = [];
const EVERY = 5000;

/** csv に 5秒ごとに 書く。もどりの 関数で とめる */
export function startPcLoad(csvFile: string): () => void {
  mkdirSync(path.dirname(csvFile), { recursive: true });
  writeFileSync(csvFile, "time,cpu%,freeMB,lagMs\n");
  let prev = os.cpus().map((c) => c.times);
  let last = Date.now();
  const timer = setInterval(() => {
    const now = Date.now();
    const cur = os.cpus().map((c) => c.times);
    let busy = 0;
    let all = 0;
    cur.forEach((c, i) => {
      const p = prev[i] ?? c;
      const idle = c.idle - p.idle;
      const tot = c.user - p.user + c.nice - p.nice + c.sys - p.sys + c.irq - p.irq + idle;
      busy += tot - idle;
      all += tot;
    });
    prev = cur;
    const s: PcSample = { t: now, cpu: all ? Math.round((busy / all) * 100) : 0, freeMb: Math.round(os.freemem() / 1048576), lagMs: Math.max(0, now - last - EVERY) };
    last = now;
    samples.push(s);
    if (samples.length > 2000) samples.shift();
    try { appendFileSync(csvFile, `${new Date(now).toISOString().slice(11, 19)},${s.cpu},${s.freeMb},${s.lagMs}\n`); } catch { /* きろくは おまけ */ }
  }, EVERY);
  timer.unref();
  return () => clearInterval(timer);
}

/** 前 ms の まとめ（1行） */
export function pcLoadNote(ms = 180_000): string {
  const recent = samples.filter((x) => x.t > Date.now() - ms);
  if (!recent.length) return "PC: きろく なし";
  const max = Math.max(...recent.map((x) => x.cpu));
  const minFree = Math.min(...recent.map((x) => x.freeMb));
  const lag = Math.max(...recent.map((x) => x.lagMs));
  return `PC（前 ${ms / 60000}分）: CPU さいだい ${max}%・あき メモリ さいしょう ${minFree} MB・おくれ さいだい ${lag} ms`;
}

/** 前 ms の 5秒ごとの 行 */
export function pcLoadLines(ms = 180_000): string {
  return samples.filter((x) => x.t > Date.now() - ms).map((x) => `${new Date(x.t).toISOString().slice(11, 19)} CPU ${x.cpu}% あき ${x.freeMb} MB おくれ ${x.lagMs} ms`).join("\n");
}
