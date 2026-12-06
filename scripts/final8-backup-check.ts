/**
 * FINAL 8: バックアップ → もどし の 確認（使いすての DB・ポート 5544。本番には つながない）。
 *
 *   npx tsx scripts/final8-backup-check.ts
 *
 * 1. 使いすての DB を 起動・migrate・seed（デモの 保護者 つき）＋ 課金・エラーの 行を 足す
 * 2. npm run db:backup -- --env（暗号化あり）→ .tmp/final8b/backups/<日時>
 * 3. おなじ サーバーの べつの DB（eigo_restore）に npm run db:restore
 * 4. 表ごとの 行数（restore が 確かめる）と、保護者・エラーの 行の 中身（日付・JSON）が おなじか
 */
import { spawnSync } from "node:child_process";
import { readdirSync } from "node:fs";
import path from "node:path";
import { PrismaClient } from "@prisma/client";
import { CHECK_DB_CONTAINER, prepareCheckDb, startCheckDb } from "./lib/checkDb";
import { installDeadline, isWin } from "./lib/checkKit";

const OUT = path.resolve(".tmp/final8b/backups");
const PASS = "final8-check-passphrase";

function run(args: string[], env: Record<string, string>) {
  const r = spawnSync("npx", args, { env: { ...process.env, ...env }, stdio: "inherit", shell: isWin, timeout: 600_000 });
  if (r.status !== 0) throw new Error(`npx ${args.join(" ")} に 失敗（${r.status}）`);
}

async function main() {
  // ぜんたいで 20分。こえたら 使いすての DB の コンテナを けして おわる
  installDeadline(1200, () => { spawnSync("docker", ["rm", "-f", CHECK_DB_CONTAINER], { stdio: "ignore", timeout: 60_000 }); });
  process.env.SEED_DEMO_PARENT = "1";
  const db = await startCheckDb();
  let failed = 0;
  const check = (ok: boolean, label: string) => {
    console.log(`${ok ? "OK" : "NG"} ${label}`);
    if (!ok) failed++;
  };
  try {
    prepareCheckDb(db.url, { seed: true });
    const src = new PrismaClient({ datasources: { db: { url: db.url } } });
    const now = new Date("2026-12-06T03:04:05.678Z");
    const parent = await src.parent.findFirst({ where: { email: "demo-parent@example.com" } });
    if (!parent) throw new Error("デモの 保護者が いない");
    await src.parent.update({ where: { id: parent.id }, data: { trialEndsAt: now, settings: { dailyLessonLimits: { x: 2 } } } });
    await src.errorEvent.create({ data: { fingerprint: "f".repeat(24), day: "2026-12-06", source: "server", scope: "api:test", name: "Error", message: "テスト", count: 3, firstAt: now, lastAt: now } });
    await src.$executeRaw`DROP DATABASE IF EXISTS eigo_restore`;
    await src.$executeRaw`CREATE DATABASE eigo_restore`;
    const before = { parents: await src.parent.count(), users: await src.user.count(), lessons: await src.lesson.count() };
    await src.$disconnect();

    run(["tsx", "scripts/db-backup.ts", "--env", "--out", OUT], { BACKUP_DATABASE_URL: db.url, BACKUP_PASSPHRASE: PASS });
    const dir = readdirSync(OUT).filter((n) => /^\d{4}-/.test(n)).sort().pop()!;
    const files = readdirSync(path.join(OUT, dir));
    check(files.includes("manifest.json") && files.filter((f) => f.endsWith(".jsonl.gz.enc")).length >= 20, `バックアップ ${files.length} ファイル（暗号化）`);

    const restoreUrl = db.url.replace("/eigo_check", "/eigo_restore");
    run(["tsx", "scripts/db-restore.ts", "--from", path.join(OUT, dir), "--url", restoreUrl], { BACKUP_PASSPHRASE: PASS });

    const dst = new PrismaClient({ datasources: { db: { url: restoreUrl } } });
    const p2 = await dst.parent.findUnique({ where: { id: parent.id } });
    check(p2?.email === parent.email && p2?.passwordHash === parent.passwordHash, "保護者の メール・パスワードの ハッシュ");
    check(p2?.trialEndsAt?.toISOString() === now.toISOString(), "日付（trialEndsAt）");
    check(JSON.stringify(p2?.settings) === JSON.stringify({ dailyLessonLimits: { x: 2 } }), "JSON（settings）");
    const e2 = await dst.errorEvent.findFirst({ where: { scope: "api:test" } });
    check(e2?.count === 3 && e2.message === "テスト", "エラーの きろく");
    check((await dst.parent.count()) === before.parents && (await dst.user.count()) === before.users && (await dst.lesson.count()) === before.lessons, `行数 保護者 ${before.parents}・学習者 ${before.users}・レッスン ${before.lessons}`);
    await dst.$disconnect();

    // まちがった 合い言葉では もどせない
    const bad = spawnSync("npx", ["tsx", "scripts/db-restore.ts", "--from", path.join(OUT, dir), "--url", restoreUrl], { env: { ...process.env, BACKUP_PASSPHRASE: "wrong" }, encoding: "utf8", shell: isWin, timeout: 300_000 });
    check(bad.status !== 0, "ちがう 合い言葉では もどせない");
    // 本番・5432 には もどせない
    const prod = spawnSync("npx", ["tsx", "scripts/db-restore.ts", "--from", path.join(OUT, dir), "--url", "postgresql://u:p@db.example.com:5432/postgres"], { env: process.env, encoding: "utf8", shell: isWin, timeout: 120_000 });
    check(prod.status !== 0 && /localhost/.test(prod.stderr), "本番（localhost 以外）には もどせない");
  } finally {
    await db.stop();
  }
  console.log(failed ? `NG ${failed} 件` : "ぜんぶ OK");
  process.exit(failed ? 1 : 0);
}

main().catch((e) => {
  console.error(String((e as Error)?.message ?? e).replace(/postgres(ql)?:\/\/\S+/g, "<db-url>"));
  process.exit(1);
});
