/**
 * run19: まえの 確認で のこった この リポジトリの `next start`（ポート 3100 いじょう）を 見つけて とめる。
 *
 * check:all・smoke-offline・e2e が とちゅうで おわると サーバーが のこる ことが あり、ポート 3100〜3103 に
 * DB に つながらない ふるい サーバーが いくつも いた。1 つ 数百 MB の メモリを つかう ので、のこりが ふえると
 * next build の ワーカーが「Zone Allocation failed - process out of memory」で おちた。
 *
 * とめる のは「この リポジトリの node_modules の next で start して いて、-p が 3100 いじょう」の node だけ
 * （ふだんの 手元の サーバー = ポート 3000 や ほかの プロジェクトには さわらない）。
 */
import { spawnSync } from "node:child_process";
import path from "node:path";

export interface StaleServer { pid: number; port: number; commandLine: string }

const ROOT = path.resolve(__dirname, "..", "..");

/** コマンドラインが「この リポジトリの next start -p <3100 いじょう>」なら ポートを かえす */
export function staleServerPort(commandLine: string, root = ROOT): number | null {
  // npx は "…\node_modules\.bin\\..\next\dist\bin\next" の ような パスで 立ちあげる → \\ と \.bin\..\ を まとめる
  const cl = commandLine.replace(/\//g, "\\").replace(/\\+/g, "\\").replace(/\\\.bin\\\.\.\\/gi, "\\").toLowerCase();
  const nextBin = path.join(root, "node_modules", "next").replace(/\//g, "\\").toLowerCase();
  if (!cl.includes(nextBin)) return null;
  if (!/\bnext(\.js)?"?\s+start\b/.test(cl)) return null;
  const m = /(?:-p|--port)[\s=]+(\d{2,5})\b/.exec(cl);
  const port = m ? Number(m[1]) : NaN;
  return port >= 3100 ? port : null;
}

export function findStaleServers(): StaleServer[] {
  if (process.platform !== "win32") return [];
  const r = spawnSync("powershell", [
    "-NoProfile", "-NonInteractive", "-Command",
    "Get-CimInstance Win32_Process -Filter \"Name='node.exe'\" | Select-Object ProcessId,CommandLine | ConvertTo-Json -Compress",
  ], { encoding: "utf8", timeout: 60_000 });
  if (r.status !== 0 || !r.stdout.trim()) return [];
  let rows: { ProcessId: number; CommandLine: string | null }[];
  try {
    const j = JSON.parse(r.stdout) as typeof rows | (typeof rows)[number];
    rows = Array.isArray(j) ? j : [j];
  } catch { return []; }
  const out: StaleServer[] = [];
  for (const row of rows) {
    if (!row.CommandLine || row.ProcessId === process.pid) continue;
    const port = staleServerPort(row.CommandLine);
    if (port != null) out.push({ pid: row.ProcessId, port, commandLine: row.CommandLine });
  }
  return out;
}

/** 見つけた サーバーを とめて、とめた 数を かえす */
export function killStaleServers(log: (s: string) => void = console.log): number {
  const found = findStaleServers();
  for (const s of found) {
    log(`  🧹 のこって いた next start（ポート ${s.port}・pid ${s.pid}）を とめる`);
    spawnSync("taskkill", ["/pid", String(s.pid), "/T", "/F"], { stdio: "ignore", timeout: 30_000 });
  }
  return found.length;
}
