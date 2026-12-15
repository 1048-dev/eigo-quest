/**
 * 改善ループ 24: 本番の ようすを よむだけ（READ ONLY の トランザクション・SELECT だけ）: エラーの きろく・ご意見・どこで 止まったか。
 *
 *   npx tsx scripts/loop24-prod-watch.ts [--days 4]
 *
 * 個人の 名前・メール・学習者の ID は 出さない（数と、ご意見の 本文だけ）。接続文字列は 出さない。
 */
import { existsSync, readFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { PrismaClient } from "@prisma/client";
import { argOf } from "./lib/checkServer";

const file = argOf("secrets") ?? path.join(os.homedir(), "Desktop", "eigo-quest-secrets.txt");
const days = Number(argOf("days", "4"));

async function main() {
  if (!existsSync(file)) throw new Error("ひみつファイルが ない");
  const S = Object.fromEntries(readFileSync(file, "utf8").split(/\r?\n/).flatMap((l) => { const m = l.match(/^\s*([A-Z0-9_]+)\s*[=:]\s*(.*?)\s*$/); return m ? [[m[1], m[2].replace(/^["']|["']$/g, "")]] : []; }));
  const url = S.DIRECT_URL || S.DATABASE_URL;
  if (!url) throw new Error("DIRECT_URL が ない");
  const db = new PrismaClient({ datasources: { db: { url } }, log: [] });
  const since = new Date(Date.now() - days * 86_400_000);
  try {
    await db.$transaction(async (tx) => {
      await tx.$executeRawUnsafe("SET TRANSACTION READ ONLY");
      const errs = await tx.errorEvent.findMany({ where: { lastAt: { gte: since } }, orderBy: { lastAt: "desc" }, take: 40 });
      console.log(`エラー（${days} 日）: ${errs.length} しゅるい`);
      for (const e of errs) console.log(`  ${e.lastAt.toISOString().slice(0, 16)} ×${e.count} ${e.source} ${e.scope} ${e.name} ${e.code ?? ""} ${(e.message ?? "").slice(0, 120)}`);
      const fb = await tx.feedback.findMany({ where: { createdAt: { gte: since } }, orderBy: { createdAt: "desc" }, take: 30, select: { createdAt: true, page: true, path: true, lessonNo: true, rating: true, message: true, device: true } });
      console.log(`ご意見: ${fb.length}`);
      for (const f of fb) console.log(`  ${f.createdAt.toISOString().slice(0, 16)} ${f.page} L${f.lessonNo ?? "-"} ★${f.rating ?? "-"} ${f.device} ${(f.message ?? "").slice(0, 160)}`);
      const kids = await tx.user.count({ where: { isTrial: false, parentId: { not: null } } });
      const done = await tx.lessonProgress.findMany({ where: { completedAt: { gte: since }, status: "COMPLETED" }, select: { lessonNo: true, user: { select: { isTrial: true } } } });
      console.log(`お子さま（登録）: ${kids}・クリア: 登録の 子 ${done.filter((d) => !d.user.isTrial).length}・おためし ${done.filter((d) => d.user.isTrial).length}`);
      const reach = await tx.lessonStepReach.groupBy({ by: ["kind"], where: { reachedAt: { gte: since }, user: { isTrial: false } }, _count: true });
      console.log(`登録の 子が 来た ステップ: ${reach.map((r) => `${r.kind} ${r._count}`).join("・") || "なし"}`);
    }, { timeout: 30_000, maxWait: 15_000 });
  } finally { await db.$disconnect(); }
}
main().then(() => process.exit(0), (e) => { console.error(`✖ ${(e as Error).name}: ${String((e as Error).message).replace(/postgres(ql)?:\/\/\S+/g, "***").slice(0, 300)}`); process.exit(1); });
