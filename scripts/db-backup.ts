/**
 * FINAL 8: DB の バックアップ（読むだけ・本番に 書かない）。
 *
 *   npm run db:backup                               # デスクトップの eigo-quest-secrets.txt の DIRECT_URL（本番）
 *   npm run db:backup -- --secrets <path>
 *   npm run db:backup -- --env                      # いまの 環境変数（BACKUP_DATABASE_URL → DIRECT_URL → DATABASE_URL）
 *   npm run db:backup -- --out <フォルダ>            # 空なら <ホーム>/Documents/eigo-quest-backups/<日時>
 *   npm run db:backup -- --keep 8                   # のこす 数（古い ものから 消す。既定 8）
 *
 * - すべての 表を 1つの「読むだけ・REPEATABLE READ」の トランザクションで 読む（表どうしの 中身が ずれない）
 * - 表ごとに <Model>.jsonl.gz。BACKUP_PASSPHRASE（ひみつファイル か 環境変数）が あれば AES-256-GCM で 暗号化（.enc）
 * - manifest.json: 日時・表ごとの 行数・SHA-256・さいごの マイグレーション。もどす ときは scripts/db-restore.ts（手元の DB だけ）
 * - 接続文字列・パスワードは 表示しない。バックアップには メールアドレス・パスワードの ハッシュが 入る → 暗号化して 安全な 場所に
 */
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { gzipSync } from "node:zlib";
import { Prisma, PrismaClient } from "@prisma/client";
import { argOf } from "./lib/checkServer";
import { assertBackupSource, backupUrl, describeDbUrl, encryptBuffer, rowToJson } from "./lib/dbBackup";

const BATCH = 2000;

function readSecrets(file: string): Record<string, string> {
  const S: Record<string, string> = {};
  for (const line of readFileSync(file, "utf8").split(/\r?\n/)) {
    const m = /^([A-Z][A-Z0-9_]*)=(.*)$/.exec(line.trim());
    if (m) S[m[1]!] = m[2]!.trim().replace(/^"(.*)"$/, "$1");
  }
  return S;
}

async function main() {
  let env: Record<string, string | undefined> = process.env;
  if (!process.argv.includes("--env")) {
    const file = argOf("secrets") ?? path.join(os.homedir(), "Desktop", "eigo-quest-secrets.txt");
    if (!existsSync(file)) throw new Error("ひみつファイルが ありません（--secrets <path> か --env）");
    env = { ...readSecrets(file) };
  }
  const url = backupUrl(env);
  if (!url) throw new Error("DB の 接続文字列が ありません");
  assertBackupSource(url);
  const passphrase = env.BACKUP_PASSPHRASE?.trim() || process.env.BACKUP_PASSPHRASE?.trim() || "";
  const stamp = new Date().toISOString().replace(/[:.]/g, "-").slice(0, 19);
  const root = path.resolve(argOf("out") ?? path.join(os.homedir(), "Documents", "eigo-quest-backups"));
  const outDir = path.join(root, stamp);
  mkdirSync(outDir, { recursive: true });
  console.log(`[db:backup] ${describeDbUrl(url)} → ${outDir}${passphrase ? "（暗号化）" : "（暗号化なし: BACKUP_PASSPHRASE を ひみつファイルに 入れると 暗号化します）"}`);

  const db = new PrismaClient({ datasources: { db: { url } } });
  const models = Prisma.dmmf.datamodel.models;
  const manifest: { createdAt: string; source: string; encrypted: boolean; lastMigration: string | null; tables: Record<string, { rows: number; file: string; sha256: string }> } = {
    createdAt: new Date().toISOString(),
    source: describeDbUrl(url),
    encrypted: !!passphrase,
    lastMigration: null,
    tables: {},
  };
  try {
    await db.$transaction(async (tx) => {
      // 読むだけ（まちがって 書く ことが あっても DB が こばむ）
      await tx.$executeRaw`SET TRANSACTION READ ONLY`;
      try {
        const m = await tx.$queryRaw<{ migration_name: string }[]>`SELECT migration_name FROM "_prisma_migrations" WHERE finished_at IS NOT NULL ORDER BY finished_at DESC LIMIT 1`;
        manifest.lastMigration = m[0]?.migration_name ?? null;
      } catch {
        manifest.lastMigration = null;
      }
      for (const model of models) {
        // 本番の DB が この コードより 古い（まだ マイグレーションして いない 表・列が ある）ことが あるので、
        // Prisma の モデルでは なく「SELECT *」で 実際に ある 列を そのまま 読む。表の 名前は スキーマ由来（英数字だけ）
        const table = model.dbName ?? model.name;
        if (!/^\w+$/.test(table)) throw new Error(`表の 名前が へん: ${table}`);
        const exists = await tx.$queryRaw<{ t: string | null }[]>`SELECT to_regclass(${`public."${table}"`})::text AS t`;
        if (!exists[0]?.t) {
          console.log(`  ${model.name}: （この DB には まだ ない 表）`);
          continue;
        }
        const pk = model.primaryKey?.fields?.length ? model.primaryKey.fields : model.fields.filter((f) => f.isId).map((f) => f.name);
        const order = (pk.length ? pk : [model.fields.find((f) => f.kind === "scalar")!.name]).map((f) => {
          if (!/^\w+$/.test(f)) throw new Error(`列の 名前が へん: ${f}`);
          return `"${f}"`;
        }).join(", ");
        const lines: string[] = [];
        for (let skip = 0; ; skip += BATCH) {
          const rows = await tx.$queryRawUnsafe<Record<string, unknown>[]>(`SELECT * FROM "${table}" ORDER BY ${order} LIMIT ${BATCH} OFFSET ${skip}`);
          for (const r of rows) lines.push(rowToJson(r));
          if (rows.length < BATCH) break;
        }
        let data: Buffer = gzipSync(Buffer.from(lines.length ? `${lines.join("\n")}\n` : "", "utf8"));
        if (passphrase) data = encryptBuffer(data, passphrase);
        const file = `${model.name}.jsonl.gz${passphrase ? ".enc" : ""}`;
        writeFileSync(path.join(outDir, file), data);
        manifest.tables[model.name] = { rows: lines.length, file, sha256: createHash("sha256").update(data).digest("hex") };
        console.log(`  ${model.name}: ${lines.length} 行`);
      }
    }, { isolationLevel: Prisma.TransactionIsolationLevel.RepeatableRead, timeout: 15 * 60_000, maxWait: 30_000 });
  } finally {
    await db.$disconnect();
  }
  writeFileSync(path.join(outDir, "manifest.json"), JSON.stringify(manifest, null, 2));
  const total = Object.values(manifest.tables).reduce((n, t) => n + t.rows, 0);
  console.log(`[db:backup] おわり: ${Object.keys(manifest.tables).length} 表・${total} 行（manifest.json）`);

  // 古い バックアップを 消す（この スクリプトが 作った 日時の フォルダ だけ）
  const keep = Math.max(1, Number(argOf("keep") ?? 8) || 8);
  const dirs = readdirSync(root).filter((n) => /^\d{4}-\d{2}-\d{2}T\d{2}-\d{2}-\d{2}$/.test(n) && existsSync(path.join(root, n, "manifest.json")) && statSync(path.join(root, n)).isDirectory()).sort();
  for (const old of dirs.slice(0, Math.max(0, dirs.length - keep))) {
    rmSync(path.join(root, old), { recursive: true, force: true });
    console.log(`  古い バックアップを 消しました: ${old}`);
  }
}

main().catch((e) => {
  const msg = String((e as Error)?.message ?? e).replace(/postgres(ql)?:\/\/\S+/g, "<db-url>");
  console.error(`[db:backup] 失敗: ${msg}`);
  process.exit(1);
});
