/**
 * FINAL 8: DB の バックアップ・もどし の 共通の 部品（純粋な 関数・テスト `tests/final-ops.test.ts`）。
 *  - ファイル: <Model>.jsonl.gz（1行 1レコード）。BACKUP_PASSPHRASE が あれば AES-256-GCM で 暗号化（<Model>.jsonl.gz.enc）
 *  - 暗号の 形: "EQB1" (4) | salt (16) | iv (12) | tag (16) | 本文。鍵 = scrypt(passphrase, salt, 32)
 *  - もどす 先は 手元の DB だけ（localhost／127.0.0.1・ポート 5432 以外）。本番には ぜったいに 書かない
 */
import { createCipheriv, createDecipheriv, randomBytes, scryptSync } from "node:crypto";

const MAGIC = Buffer.from("EQB1");

export function encryptBuffer(plain: Buffer, passphrase: string): Buffer {
  const salt = randomBytes(16);
  const iv = randomBytes(12);
  const key = scryptSync(passphrase, salt, 32);
  const c = createCipheriv("aes-256-gcm", key, iv);
  const body = Buffer.concat([c.update(plain), c.final()]);
  return Buffer.concat([MAGIC, salt, iv, c.getAuthTag(), body]);
}

export function decryptBuffer(data: Buffer, passphrase: string): Buffer {
  if (data.length < 48 || !data.subarray(0, 4).equals(MAGIC)) throw new Error("暗号化された バックアップの 形では ありません");
  const salt = data.subarray(4, 20);
  const iv = data.subarray(20, 32);
  const tag = data.subarray(32, 48);
  const key = scryptSync(passphrase, salt, 32);
  const d = createDecipheriv("aes-256-gcm", key, iv);
  d.setAuthTag(tag);
  return Buffer.concat([d.update(data.subarray(48)), d.final()]);
}

export interface FieldInfo {
  name: string;
  type: string; // Prisma の 型（String・Int・DateTime・Json・Boolean …）
  kind: string; // scalar | object | enum
  isList: boolean;
}

/** JSON から もどした 値を Prisma の 型に（DateTime は Date に） */
export function reviveRow(row: Record<string, unknown>, fields: FieldInfo[]): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (const f of fields) {
    if (f.kind === "object") continue;
    if (!(f.name in row)) continue;
    const v = row[f.name];
    if (v == null) out[f.name] = v;
    else if (f.type === "DateTime") out[f.name] = f.isList ? (v as string[]).map((x) => new Date(x)) : new Date(v as string);
    else if (f.type === "BigInt") out[f.name] = BigInt(v as string);
    else out[f.name] = v;
  }
  return out;
}

/** JSON に する（BigInt は 文字に） */
export function rowToJson(row: Record<string, unknown>): string {
  return JSON.stringify(row, (_k, v) => (typeof v === "bigint" ? v.toString() : v));
}

/** もどす 先が 手元の DB か（本番・ほかの プロジェクトの 5432 を こばむ） */
export function assertLocalRestoreTarget(url: string): void {
  let u: URL;
  try {
    u = new URL(url);
  } catch {
    throw new Error("もどす 先の URL の 形が ちがいます");
  }
  if (!["localhost", "127.0.0.1", "[::1]"].includes(u.hostname)) throw new Error("もどす 先は 手元の DB（localhost）だけです。本番には もどせません");
  if ((u.port || "5432") === "5432") throw new Error("ポート 5432 は ほかの プロジェクトの DB です（5544 などを つかう）");
}

/** バックアップ元の URL の 安全確認: 手元の 5432 は ほかの プロジェクト */
export function assertBackupSource(url: string): void {
  let u: URL;
  try {
    u = new URL(url);
  } catch {
    throw new Error("DATABASE_URL の 形が ちがいます");
  }
  if (["localhost", "127.0.0.1", "[::1]"].includes(u.hostname) && (u.port || "5432") === "5432") throw new Error("localhost:5432 は ほかの プロジェクトの DB です");
}

/** URL を ログに 出す ときの 形（ユーザー名・パスワードを 出さない） */
export function describeDbUrl(url: string): string {
  try {
    const u = new URL(url);
    return `${u.hostname}:${u.port || "5432"}${u.pathname}`;
  } catch {
    return "(不明)";
  }
}

/** pgbouncer（6543）では なく 直接の 接続（DIRECT_URL）を つかう。prisma の パラメータ pgbouncer は のぞく */
export function backupUrl(env: Record<string, string | undefined>): string | null {
  const raw = env.BACKUP_DATABASE_URL?.trim() || env.DIRECT_URL?.trim() || env.DATABASE_URL?.trim();
  if (!raw || raw.includes("${")) return env.DATABASE_URL?.trim() || null;
  return raw;
}
