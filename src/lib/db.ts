import { PrismaClient } from "@prisma/client";

const g = globalThis as unknown as { prisma?: PrismaClient; dbHealth?: { up: boolean; at: number; lastUpAt?: number } };

let client: PrismaClient | undefined = g.prisma;
function getClient(): PrismaClient {
  if (!client) {
    // schema.prisma の directUrl（マイグレーション用）が未設定でも アプリは動くように（使うのは DATABASE_URL だけ）
    if (!process.env.DIRECT_URL && process.env.DATABASE_URL) process.env.DIRECT_URL = process.env.DATABASE_URL;
    // トランザクションの 時間を ながめに（きまりの 5 秒だと 重い ときに P2028 で きろくが オフラインに なる）
    client = new PrismaClient({ transactionOptions: { maxWait: 10_000, timeout: 20_000 } });
    if (process.env.NODE_ENV !== "production") g.prisma = client;
  }
  return client;
}

/** Prisma クライアント（最初に使われたときに作る。import しただけでは接続しない） */
export const prisma = new Proxy({} as PrismaClient, {
  get(_t, prop) {
    const c = getClient() as unknown as Record<string | symbol, unknown>;
    const v = c[prop];
    return typeof v === "function" ? (v as (...a: unknown[]) => unknown).bind(c) : v;
  },
});

const HEALTH_TTL_UP_MS = 30_000; // つながっていたら30秒は再確認しない
const HEALTH_TTL_DOWN_MS = 5_000; // つながらなかったら5秒後にまた試す（DBが起動したらすぐ戻る）
const HEALTH_TIMEOUT_MS = 1_500;
// run20: プロセスで さいしょの 確認は 接続の じゅんび（Prisma の エンジン・TLS）で おそい。1.5 秒で きると
// 起動 直後（Vercel の コールドスタート・重い PC）に「アカウント機能を利用できません」が 5 秒 でて 登録が とおらない
const HEALTH_TIMEOUT_COLD_MS = 6_000;
const HEALTH_SLOW_GRACE_MS = 120_000; // 2分 いないに つながって いたら、おそい だけ とみなす

/**
 * DBにつながるかを素早く確認する（結果は短時間キャッシュ）。
 * PostgreSQL が止まっていると Prisma は接続を数秒待ってしまうので、
 * 1.5秒で見切りをつけて、API はすぐにオフライン用データを返せるようにする。
 */
export async function isDbUp(): Promise<boolean> {
  if (!process.env.DATABASE_URL) return false;
  const now = Date.now();
  const h = g.dbHealth;
  if (h && now - h.at < (h.up ? HEALTH_TTL_UP_MS : HEALTH_TTL_DOWN_MS)) return h.up;
  let up = false;
  let slow = false;
  try {
    up = await Promise.race([
      getClient().$queryRaw`SELECT 1`.then(() => true),
      new Promise<boolean>((resolve) => setTimeout(() => { slow = true; resolve(false); }, h ? HEALTH_TIMEOUT_MS : HEALTH_TIMEOUT_COLD_MS)),
    ]);
  } catch {
    up = false;
    slow = false;
  }
  // run15: さっきまで つながって いたのに 返事が おそい だけ（サーバーが 重い とき）は「止まった」と きめない。
  // 本当の 処理に まかせ、つながらない エラーなら markDbDown() で オフラインに なる（きろくが だまって きえない ように）
  if (!up && slow && h?.lastUpAt && now - h.lastUpAt < HEALTH_SLOW_GRACE_MS) {
    g.dbHealth = { up: true, at: now, lastUpAt: h.lastUpAt };
    return true;
  }
  g.dbHealth = { up, at: now, lastUpAt: up ? now : h?.lastUpAt };
  return up;
}

/** DBの処理中にエラーが起きたら「つながっていない」と記録し、次のリクエストはすぐオフラインにする */
export function markDbDown() {
  g.dbHealth = { up: false, at: Date.now() };  // lastUpAt も けす（本当に 止まった ときは すぐ オフライン）
}
