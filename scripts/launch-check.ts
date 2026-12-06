/**
 * FINAL 8: 公開の 準備が できて いるか（外の サービスの スイッチ）を 見る。値は 表示しない（OK／要確認／未設定 だけ）。
 *
 *   npx vercel@latest env pull .env.production.local --environment production   # 本番の 環境変数を 手元に（git には 入らない）
 *   npm run launch:check -- --env-file .env.production.local
 *   npm run launch:check                                                         # デスクトップの ひみつファイル
 *
 * 本番では 運営ページ /admin の「つながりの状態」にも 同じ ものが 出る。
 */
import { existsSync, readFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { argOf } from "./lib/checkServer";
import { integrationStatus, integrationSummary } from "../src/lib/admin/integrations";

function readEnvFile(file: string): Record<string, string> {
  const S: Record<string, string> = {};
  for (const line of readFileSync(file, "utf8").split(/\r?\n/)) {
    const m = /^([A-Z][A-Z0-9_]*)=(.*)$/.exec(line.trim());
    if (m) S[m[1]!] = m[2]!.trim().replace(/^"(.*)"$/, "$1").replace(/\\n$/, "");
  }
  return S;
}

const file = argOf("env-file") ?? path.join(os.homedir(), "Desktop", "eigo-quest-secrets.txt");
if (!existsSync(file)) {
  console.error(`ファイルが ありません: ${path.basename(file)}`);
  process.exit(1);
}
const env = { ...readEnvFile(file), NODE_ENV: "production" };
const rows = integrationStatus(env);
const mark = { ok: "OK    ", warn: "要確認", off: "未設定" } as const;
console.log(`公開の 準備（${path.basename(file)}）`);
for (const r of rows) console.log(`  ${mark[r.level]}  ${r.labelJa}: ${r.detailJa}${r.todo && r.level !== "ok" ? `  → OWNER-TODO「${r.todo}」` : ""}`);
const s = integrationSummary(rows);
console.log(`OK ${s.ok}・要確認 ${s.warn}・未設定 ${s.off}（手順: docs/final/OWNER-TODO.md）`);
