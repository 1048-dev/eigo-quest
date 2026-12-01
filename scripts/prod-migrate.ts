/**
 * run16 Final: 本番 Supabase に migration を 適用する（prisma migrate deploy・session pooler 経由）。
 *
 *   npm run db:deploy:prod                      # デスクトップの eigo-quest-secrets.txt を よむ
 *   npm run db:deploy:prod -- --status          # 適用の ようすを 見るだけ
 *   npm run db:deploy:prod -- --secrets <path>
 *
 * 接続文字列は DIRECT_URL（session pooler・5432）を DATABASE_URL と DIRECT_URL の 両方に わたす。
 * 出力の 中の postgres:// … は 伏せる。ひみつは 表示しない。
 */
import { spawnSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { argOf } from "./lib/checkServer";

const file = argOf("secrets") ?? path.join(os.homedir(), "Desktop", "eigo-quest-secrets.txt");
if (!existsSync(file)) {
  console.error("ひみつファイルが ない");
  process.exit(1);
}
const S: Record<string, string> = {};
for (const line of readFileSync(file, "utf8").split(/\r?\n/)) {
  const m = /^([A-Z][A-Z0-9_]*)=(.*)$/.exec(line.trim());
  if (m) S[m[1]] = m[2].trim().replace(/^"(.*)"$/, "$1");
}
const url = S.DIRECT_URL || S.DATABASE_URL;
if (!url) {
  console.error("DIRECT_URL が ない");
  process.exit(1);
}
const secrets = Object.entries(S).filter(([k, v]) => v.length >= 8 && k !== "APP_BASE_URL" && k !== "SUPABASE_REGION").map(([, v]) => v);
const mask = (s: string) => {
  let t = s;
  for (const v of secrets) t = t.split(v).join("***");
  return t.replace(/postgres(ql)?:\/\/\S+/g, "<db-url>");
};

const sub = process.argv.includes("--status") ? "status" : "deploy";
const r = spawnSync(process.platform === "win32" ? "npx.cmd" : "npx", ["prisma", "migrate", sub], {
  cwd: path.resolve(__dirname, ".."),
  env: { ...process.env, DATABASE_URL: url, DIRECT_URL: url },
  encoding: "utf8",
  shell: process.platform === "win32",
});
process.stdout.write(mask(r.stdout ?? ""));
process.stderr.write(mask(r.stderr ?? ""));
process.exit(r.status ?? 1);
