/**
 * 改善ループ 2: 先生の 文の「…, pause here, …」「However, pause. …」（声が "pause" と 読み、字幕にも 出る）を 本当の 間「...」に。
 *   npx tsx scripts/loop2-pause.ts [--write]
 * say と subtitleEn だけ。「Speak slowly, pause, look at the audience」（する ことの ならび）は そのまま。文字の おきかえ だけなので JSON の 形は かわらない。
 */
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

const WRITE = process.argv.includes("--write");
export const fixPause = (s: string): string => s
  .replace(/(?<!slowly), pause(?: here)?, /g, "... ")
  .replace(/(?<!slowly), pause(?: here)?\./g, "...");

let n = 0;
for (let w = 1; w <= 40; w++) {
  const file = path.join("content", "curriculum", "worlds", `world-${String(w).padStart(2, "0")}.json`);
  const raw = readFileSync(file, "utf8");
  const out = raw.replace(/"(say|subtitleEn)": "((?:[^"\\]|\\.)*)"/g, (m, k: string, v: string) => {
    const f = fixPause(v);
    if (f === v) return m;
    n++;
    if (k === "say") console.log(`W${w}: ${f}`);
    return `"${k}": "${f}"`;
  });
  if (WRITE && out !== raw) writeFileSync(file, out);
}
console.log(`${n} 欄${WRITE ? " を かいた" : "（--write で かく）"}`);
