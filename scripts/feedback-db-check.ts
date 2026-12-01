/**
 * run16 B: ご意見（Feedback）を 本物の PostgreSQL（ポート 5544・使いすて）で たしかめる。
 *   npm run check:feedback-db
 *  - prisma migrate deploy（新しい migration が 通るか）
 *  - saveFeedback: 保存・おなじ clientId は 1件・パスの クエリを けす・端末の 種類
 *  - listFeedback: あたらしい 順
 */
import { startCheckDb, prepareCheckDb } from "./lib/checkDb";
import { installDeadline, timeoutArg } from "./lib/checkKit";

// ぜんたいの時間制限（--timeout 秒。既定 300）
installDeadline(timeoutArg(300));

let failed = 0;
const ok = (cond: unknown, label: string) => {
  console.log(`${cond ? "OK" : "NG"}  ${label}`);
  if (!cond) failed++;
};

async function main() {
const db = await startCheckDb();
try {
  prepareCheckDb(db.url, { seed: false });
  process.env.DATABASE_URL = db.url;
  process.env.DIRECT_URL = db.url;
  const { prisma } = await import("../src/lib/db");
  const { saveFeedback, listFeedback } = await import("../src/lib/services/feedbackService");
  const IPHONE = "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) Mobile/15E148";

  const a = await saveFeedback(
    { clientId: "check-feedback-1", page: "lesson_end", path: "/lesson/5?x=1", lessonNo: 5, rating: 5, message: "たのしかった\n\nです" },
    { parentId: "p-check", userId: "u-check", userAgent: IPHONE },
  );
  ok(a.created, "1件目を 保存");
  const again = await saveFeedback({ clientId: "check-feedback-1", page: "lesson_end", rating: 1 }, { parentId: null, userId: null, userAgent: null });
  ok(!again.created, "おなじ clientId は 保存しない");
  await new Promise((r) => setTimeout(r, 20));
  const b = await saveFeedback({ clientId: "check-feedback-2", page: "parent", path: "/parent", message: "ログインが わかりにくい", device: "tablet" }, { parentId: null, userId: null, userAgent: null });
  ok(b.created, "2件目（評価なし・ログインなし）を 保存");

  const rows = await listFeedback();
  ok(rows.length === 2, `件数 2（${rows.length}）`);
  ok(rows[0]?.clientId === "check-feedback-2", "あたらしい 順");
  const first = rows.find((r) => r.clientId === "check-feedback-1");
  ok(first?.path === "/lesson/5" && first.device === "phone" && first.rating === 5 && first.message === "たのしかった\n\nです" && first.parentId === "p-check", "中身（パス・端末・評価・改行）");
  ok(rows.find((r) => r.clientId === "check-feedback-2")?.rating === null, "評価なしは null");
  await prisma.$disconnect();
} catch (e) {
  failed++;
  console.error("NG ", e instanceof Error ? e.message : e);
} finally {
  await db.stop();
}
console.log(failed ? `NG ${failed}` : "ぜんぶ OK");
process.exit(failed ? 1 : 0);
}

void main();
