/**
 * FINAL 8: バックアップ（scripts/db-backup.ts）を 手元の DB に もどす。本番には もどせない（localhost・5432 以外 だけ）。
 *
 *   npm run db:restore -- --from <バックアップの フォルダ> --url postgresql://eigo:eigo@127.0.0.1:5544/eigo_restore
 *   （暗号化 してある ときは 環境変数 BACKUP_PASSPHRASE か --secrets <ひみつファイル>）
 *
 * 1. もどす 先に マイグレーションを 流す（prisma migrate deploy。空の DB で よい）
 * 2. 1つの トランザクションで: 外部キーの チェックを 一時的に 止めて（session_replication_role = replica）表ごとに createMany
 * 3. 表ごとの 行数を manifest と くらべる
 * 本番で こまった ときは: この スクリプトで 手元に もどして 中身を たしかめ、必要な 行だけ 運営者が 本番に 入れなおす
 *（本番の DB を まるごと 上書きする 手順は docs/final/BACKUP.md。かならず 本番の 新しい バックアップを とってから）。
 */
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { gunzipSync } from "node:zlib";
import { Prisma, PrismaClient } from "@prisma/client";
import { argOf } from "./lib/checkServer";
import { assertLocalRestoreTarget, decryptBuffer, describeDbUrl, reviveRow, type FieldInfo } from "./lib/dbBackup";

function delegateName(model: string): string {
  return model.charAt(0).toLowerCase() + model.slice(1);
}

function passphraseFrom(): string {
  const env = process.env.BACKUP_PASSPHRASE?.trim();
  if (env) return env;
  const file = argOf("secrets");
  if (file && existsSync(file)) {
    for (const line of readFileSync(file, "utf8").split(/\r?\n/)) {
      const m = /^BACKUP_PASSPHRASE=(.*)$/.exec(line.trim());
      if (m) return m[1]!.trim().replace(/^"(.*)"$/, "$1");
    }
  }
  return "";
}

async function main() {
  const from = argOf("from");
  const url = argOf("url");
  if (!from || !url) throw new Error("--from <フォルダ> と --url <手元の DB> が 必要です");
  assertLocalRestoreTarget(url);
  const manifest = JSON.parse(readFileSync(path.join(from, "manifest.json"), "utf8")) as { encrypted: boolean; tables: Record<string, { rows: number; file: string; sha256: string }> };
  const passphrase = manifest.encrypted ? passphraseFrom() : "";
  if (manifest.encrypted && !passphrase) throw new Error("暗号化 されて います。BACKUP_PASSPHRASE を 入れてください");
  console.log(`[db:restore] ${from} → ${describeDbUrl(url)}`);

  const mig = spawnSync(process.platform === "win32" ? "npx.cmd" : "npx", ["prisma", "migrate", "deploy"], {
    cwd: path.resolve(__dirname, ".."),
    env: { ...process.env, DATABASE_URL: url, DIRECT_URL: url },
    encoding: "utf8",
    shell: process.platform === "win32",
    timeout: 300_000,
  });
  if (mig.status !== 0) throw new Error(`マイグレーションに 失敗: ${(mig.stderr || mig.stdout || "").slice(-400)}`);

  const db = new PrismaClient({ datasources: { db: { url } } });
  const models = Prisma.dmmf.datamodel.models;
  const loaded: Record<string, unknown[]> = {};
  for (const model of models) {
    const t = manifest.tables[model.name];
    if (!t) continue;
    let data: Buffer = readFileSync(path.join(from, t.file));
    if (createHash("sha256").update(data).digest("hex") !== t.sha256) throw new Error(`${t.file} の SHA-256 が manifest と ちがいます（こわれて いる）`);
    if (manifest.encrypted) data = decryptBuffer(data, passphrase);
    const text = gunzipSync(data).toString("utf8");
    const fields = model.fields as unknown as FieldInfo[];
    loaded[model.name] = text.split("\n").filter(Boolean).map((l) => reviveRow(JSON.parse(l) as Record<string, unknown>, fields));
  }
  try {
    await db.$transaction(async (tx) => {
      await tx.$executeRaw`SET LOCAL session_replication_role = replica`;
      for (const model of models) {
        const rows = loaded[model.name];
        if (!rows?.length) continue;
        const d = (tx as unknown as Record<string, { createMany: (a: unknown) => Promise<{ count: number }> }>)[delegateName(model.name)]!;
        for (let i = 0; i < rows.length; i += 1000) await d.createMany({ data: rows.slice(i, i + 1000) });
      }
    }, { timeout: 30 * 60_000, maxWait: 30_000 });
    let bad = 0;
    for (const model of models) {
      const t = manifest.tables[model.name];
      if (!t) continue;
      const d = (db as unknown as Record<string, { count: () => Promise<number> }>)[delegateName(model.name)]!;
      const n = await d.count();
      const ok = n === t.rows;
      if (!ok) bad++;
      console.log(`  ${ok ? "OK" : "NG"} ${model.name}: ${n}/${t.rows}`);
    }
    if (bad) throw new Error(`${bad} 表の 行数が ちがいます`);
    console.log("[db:restore] おわり: 行数は ぜんぶ manifest と おなじ");
  } finally {
    await db.$disconnect();
  }
}

main().catch((e) => {
  const msg = String((e as Error)?.message ?? e).replace(/postgres(ql)?:\/\/\S+/g, "<db-url>");
  console.error(`[db:restore] 失敗: ${msg}`);
  process.exit(1);
});
