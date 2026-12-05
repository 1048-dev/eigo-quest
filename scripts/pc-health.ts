/**
 * FINAL: PC の ようす（あいて いる メモリ と、メモリを たくさん つかって いる プロセス 上位）。夜の 長い 確認の とちゅうで 見る。
 *   npx tsx scripts/pc-health.ts [--top 15]
 * よむ だけ（なにも とめない）。
 */
import { spawnSync } from "node:child_process";
import os from "node:os";

const top = Number(process.argv[process.argv.indexOf("--top") + 1]) || 15;
console.log(`メモリ: あき ${(os.freemem() / 1e9).toFixed(2)} GB / ${(os.totalmem() / 1e9).toFixed(1)} GB`);
if (process.platform === "win32") {
  const out = spawnSync("tasklist", ["/FO", "CSV", "/NH"], { encoding: "utf8" }).stdout ?? "";
  const byName = new Map<string, { n: number; kb: number }>();
  for (const line of out.split(/\r?\n/)) {
    const m = /^"([^"]+)","(\d+)","[^"]*","\d+","([\d,.\s]+)\s*K"/.exec(line);
    if (!m) continue;
    const kb = Number(m[3].replace(/[^\d]/g, ""));
    const e = byName.get(m[1]) ?? { n: 0, kb: 0 };
    e.n++; e.kb += kb;
    byName.set(m[1], e);
  }
  // --node: node.exe の 1 つずつ（メモリ・pid・コマンド の さいしょ）
  if (process.argv.includes("--node")) {
    const ps = spawnSync("powershell", ["-NoProfile", "-Command",
      "Get-CimInstance Win32_Process -Filter \"Name='node.exe'\" | ForEach-Object { '{0}|{1}|{2}|{3}' -f $_.ProcessId, $_.ParentProcessId, [int]($_.WorkingSetSize/1MB), $_.CommandLine }"], { encoding: "utf8" }).stdout ?? "";
    for (const l of ps.split(/\r?\n/).filter(Boolean)) {
      const [pid, ppid, mb, ...cmd] = l.split("|");
      console.log(`node pid ${pid}（親 ${ppid}）${mb.padStart(5)} MB  ${cmd.join("|").replace(/\s+/g, " ").slice(0, 160)}`);
    }
  }
  for (const [name, e] of [...byName].sort((a, b) => b[1].kb - a[1].kb).slice(0, top)) console.log(`${(e.kb / 1024).toFixed(0).padStart(6)} MB  ${String(e.n).padStart(3)}こ  ${name}`);
}
