/**
 * FINAL: 確認の スクリプトが とちゅうで とめられて のこった サーバー（next start）と 確認用 DB（docker の eq-check-db）を とめる。
 *
 *   npx tsx scripts/stop-check-servers.ts              # ポート 3400〜3499 で まって いる node を とめる ＋ eq-check-db を けす
 *   npx tsx scripts/stop-check-servers.ts --ports 3460,3461
 *
 * ポート 5432（ほかの プロジェクトの DB）には ぜったいに さわらない。node.exe 以外の プロセスは とめない。
 */
import { spawnSync } from "node:child_process";

const isWin = process.platform === "win32";
const arg = (name: string) => { const i = process.argv.indexOf(`--${name}`); return i >= 0 ? process.argv[i + 1] : undefined; };
const ports = arg("ports")?.split(",").map(Number) ?? Array.from({ length: 100 }, (_, i) => 3400 + i);
if (ports.includes(5432)) throw new Error("5432 は ほかの プロジェクト（さわらない）");

function listeners(): { port: number; pid: number }[] {
  if (!isWin) return [];
  const out = spawnSync("netstat", ["-ano", "-p", "tcp"], { encoding: "utf8" }).stdout ?? "";
  const res: { port: number; pid: number }[] = [];
  for (const line of out.split(/\r?\n/)) {
    const m = /^\s*TCP\s+\S+:(\d+)\s+\S+\s+LISTENING\s+(\d+)/.exec(line);
    if (m && ports.includes(Number(m[1]))) res.push({ port: Number(m[1]), pid: Number(m[2]) });
  }
  return res;
}
function imageOf(pid: number): string {
  const out = spawnSync("tasklist", ["/FI", `PID eq ${pid}`, "/FO", "CSV", "/NH"], { encoding: "utf8" }).stdout ?? "";
  return /^"([^"]+)"/.exec(out.trim())?.[1] ?? "";
}

// --orphans（--orphans-only）: 確認の とちゅうで のこった chrome-headless-shell（Playwright の）と、ログを 見る tail -f（Git Bash の tail.exe）を とめる。
// --orphans-only の ときは うごいて いる サーバー・DB には さわらない
if ((process.argv.includes("--orphans") || process.argv.includes("--orphans-only")) && isWin) {
  for (const img of ["chrome-headless-shell.exe", "tail.exe"]) {
    const r = spawnSync("taskkill", ["/IM", img, "/F"], { encoding: "utf8" });
    console.log(`${r.status === 0 ? "✔" : "-"} ${img}: ${(r.stdout ?? "").split(/\r?\n/).filter(Boolean).length} こ`);
  }
}
if (process.argv.includes("--orphans-only")) process.exit(0);
for (const { port, pid } of listeners()) {
  const img = imageOf(pid);
  if (img.toLowerCase() !== "node.exe") { console.log(`- ${port}: pid ${pid}（${img || "?"}）は node では ない ので のこす`); continue; }
  spawnSync("taskkill", ["/pid", String(pid), "/T", "/F"], { stdio: "ignore" });
  console.log(`✔ ${port}: node（pid ${pid}）を とめた`);
}
if (!process.argv.includes("--keep-db")) {
  const r = spawnSync("docker", ["ps", "-q", "--filter", "name=^eq-check-db$"], { encoding: "utf8" });
  if (r.status === 0 && r.stdout.trim()) {
    const rm = spawnSync("docker", ["rm", "-f", "eq-check-db"], { encoding: "utf8" });
    // 改善ループ 40: まえは けせなくても「けした」と 出て いた
    console.log(rm.status === 0 ? "✔ eq-check-db を けした" : `✖ eq-check-db を けせなかった（のこって いる）: ${(rm.stderr ?? "").trim().split(/\r?\n/)[0].slice(0, 160)}`);
  }
}
console.log("のこった 確認用 サーバー:", listeners().length);
