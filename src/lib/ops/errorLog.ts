/**
 * FINAL 8: エラーの きろく（サーバー・ブラウザ）。
 *
 *  1. ログ（Vercel の Runtime Logs）に 1行の JSON: {"level":"error","source","scope","name","code","message","fp"}
 *  2. DB の 表 ErrorEvent に「同じ エラー × 日本時間の 1日」で 1行（回数を 数える）。運営の /admin で 見る
 *  3. ERROR_WEBHOOK_URL が あれば（Slack／Discord の Incoming Webhook など）、同じ エラーは 1時間に 1回だけ 知らせる
 *
 * 個人情報を 入れない:
 *  - Prisma の エラーは 文（message）を のこさない（引数の 値＝こどもの こたえ・メールが 入る ことが ある）→ name と code だけ
 *  - ほかの 文も メールアドレス・URL の クエリ・長い 英数字（トークン）・電話番号を ふせいで 300 文字まで
 *  - IP・ユーザーエージェント・名前は 保存しない
 * きろくに 失敗しても よぶ がわには 何も 起きない（エラーの きろくで エラーに しない）。
 */
import { createHash } from "node:crypto";
import { after } from "next/server";
import { isDbUp, prisma } from "@/lib/db";
import { localDate } from "@/lib/domain/dates";

export type ErrorSource = "server" | "client";

export interface ErrorInfo {
  source: ErrorSource;
  scope: string;
  name: string;
  code: string | null;
  message: string | null;
  fingerprint: string;
}

const MAX_MESSAGE = 300;
const MAX_SCOPE = 80;

/** メール・URL の クエリ・トークンらしい 文字列・数字の ならび を ふせぐ */
export function scrubMessage(raw: string): string {
  return raw
    .replace(/[\w.+-]+@[\w-]+(\.[\w-]+)+/g, "<email>")
    .replace(/([?&#][\w.-]*=)[^\s&#"']+/g, "$1<v>")
    .replace(/\b(sk|rk|pk|whsec|re|Bearer)[_ ][\w-]{6,}/gi, "<secret>")
    .replace(/\b[A-Za-z0-9_-]{32,}\b/g, "<token>")
    .replace(/\b\d{6,}\b/g, "<num>")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, MAX_MESSAGE);
}

export function cleanScope(scope: string): string {
  return scope.replace(/[^\w:/[\]().-]/g, "_").slice(0, MAX_SCOPE) || "unknown";
}

function isPrismaError(name: string): boolean {
  return /^Prisma/.test(name);
}

export function describeError(source: ErrorSource, scope: string, e: unknown): ErrorInfo {
  const err = (e && typeof e === "object" ? e : { message: String(e) }) as { name?: unknown; code?: unknown; message?: unknown; constructor?: { name?: string } };
  const rawName = typeof err.name === "string" && err.name ? err.name : err.constructor?.name || "Error";
  const name = rawName.slice(0, 60);
  const code = typeof err.code === "string" || typeof err.code === "number" ? String(err.code).slice(0, 40) : null;
  const message = !isPrismaError(name) && typeof err.message === "string" && err.message ? scrubMessage(err.message) : null;
  const s = cleanScope(scope);
  const fingerprint = createHash("sha256").update(`${source}|${s}|${name}|${code ?? ""}|${message ?? ""}`).digest("hex").slice(0, 24);
  return { source, scope: s, name, code, message, fingerprint };
}

// ---------------------------------------------------------------------------
// 知らせ（webhook）: 同じ エラーは この サーバーで 1時間に 1回
// ---------------------------------------------------------------------------
const notified = new Map<string, number>();
const NOTIFY_INTERVAL_MS = 3_600_000;

export function webhookUrl(env: Record<string, string | undefined> = process.env): string | null {
  const v = env.ERROR_WEBHOOK_URL?.trim();
  if (!v) return null;
  try {
    const u = new URL(v);
    return u.protocol === "https:" ? u.toString() : null;
  } catch {
    return null;
  }
}

async function notify(info: ErrorInfo, now: number): Promise<void> {
  const url = webhookUrl();
  if (!url) return;
  const last = notified.get(info.fingerprint) ?? 0;
  if (now - last < NOTIFY_INTERVAL_MS) return;
  notified.set(info.fingerprint, now);
  if (notified.size > 500) notified.clear();
  const text = `[英語クエスト] ${info.source} エラー ${info.scope}: ${info.name}${info.code ? ` (${info.code})` : ""}${info.message ? ` — ${info.message}` : ""}`;
  try {
    // Slack は text、Discord は content を よむ
    await fetch(url, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ text, content: text }), signal: AbortSignal.timeout(5_000), cache: "no-store" });
  } catch {
    /* 知らせに 失敗しても むし */
  }
}

// ---------------------------------------------------------------------------
// DB に 1日 1行
// ---------------------------------------------------------------------------
type ErrorEventDelegate = {
  upsert: (args: unknown) => Promise<unknown>;
};

async function store(info: ErrorInfo, now: Date): Promise<void> {
  if (!(await isDbUp())) return;
  const delegate = (prisma as unknown as { errorEvent?: ErrorEventDelegate }).errorEvent;
  if (!delegate || typeof delegate.upsert !== "function") return;
  const day = localDate(now);
  await delegate.upsert({
    where: { fingerprint_day: { fingerprint: info.fingerprint, day } },
    create: { fingerprint: info.fingerprint, day, source: info.source, scope: info.scope, name: info.name, code: info.code, message: info.message, firstAt: now, lastAt: now },
    update: { count: { increment: 1 }, lastAt: now },
  });
}

/** DB に つながらない エラーの ときは DB に 書かない（書けないし、おそく なる） */
function isDbDownError(info: ErrorInfo): boolean {
  return /PrismaClientInitializationError|PrismaClientRustPanicError/.test(info.name) || ["P1001", "P1002", "P1008", "P1017", "P2024"].includes(info.code ?? "");
}

/**
 * エラーを きろくする。いつも すぐ もどる（DB と webhook は うしろで）。テストは flushErrorLog() で まつ。
 */
const pending = new Set<Promise<void>>();

export function logError(source: ErrorSource, scope: string, e: unknown, now = new Date()): ErrorInfo {
  const info = describeError(source, scope, e);
  try {
    console.error(JSON.stringify({ level: "error", source: info.source, scope: info.scope, name: info.name, code: info.code, message: info.message, fp: info.fingerprint }));
  } catch {
    /* むし */
  }
  if (process.env.ERROR_LOG_DB === "0") return info;
  const p: Promise<void> = Promise.resolve()
    .then(async () => {
      await Promise.all([isDbDownError(info) ? Promise.resolve() : store(info, now), notify(info, now.getTime())]);
    })
    .catch(() => undefined)
    .finally(() => { pending.delete(p); });
  pending.add(p);
  try {
    after(() => p); // サーバーレスでも 応答の あとまで 待って もらう
  } catch {
    /* リクエストの そと（テスト・スクリプト） */
  }
  return info;
}

export const logServerError = (scope: string, e: unknown) => logError("server", scope, e);

export async function flushErrorLog(): Promise<void> {
  while (pending.size > 0) await Promise.all([...pending]);
}

// ---------------------------------------------------------------------------
// 運営ページ用
// ---------------------------------------------------------------------------
export interface ErrorSummaryRow {
  source: string;
  scope: string;
  name: string;
  code: string | null;
  message: string | null;
  count: number;
  days: number;
  lastAt: string;
}

/** 直近 days 日の エラーを 同じ エラーごとに まとめる（回数の 多い 順・50件まで） */
export async function recentErrors(days = 7, now = new Date()): Promise<ErrorSummaryRow[]> {
  const delegate = (prisma as unknown as { errorEvent?: { findMany: (a: unknown) => Promise<Array<{ fingerprint: string; source: string; scope: string; name: string; code: string | null; message: string | null; count: number; lastAt: Date }>> } }).errorEvent;
  if (!delegate) return [];
  const rows = await delegate.findMany({ where: { lastAt: { gte: new Date(now.getTime() - days * 86_400_000) } }, orderBy: { lastAt: "desc" }, take: 2000 });
  const by = new Map<string, ErrorSummaryRow>();
  for (const r of rows) {
    const e = by.get(r.fingerprint);
    if (e) {
      e.count += r.count;
      e.days += 1;
      if (r.lastAt.toISOString() > e.lastAt) e.lastAt = r.lastAt.toISOString();
    } else {
      by.set(r.fingerprint, { source: r.source, scope: r.scope, name: r.name, code: r.code, message: r.message, count: r.count, days: 1, lastAt: r.lastAt.toISOString() });
    }
  }
  return [...by.values()].sort((a, b) => b.count - a.count || b.lastAt.localeCompare(a.lastAt)).slice(0, 50);
}

/** 30日より 前の きろくを 消す（毎日の cron から） */
export async function purgeOldErrors(now = new Date(), keepDays = 30): Promise<number> {
  const delegate = (prisma as unknown as { errorEvent?: { deleteMany: (a: unknown) => Promise<{ count: number }> } }).errorEvent;
  if (!delegate) return 0;
  const r = await delegate.deleteMany({ where: { lastAt: { lt: new Date(now.getTime() - keepDays * 86_400_000) } } });
  return r.count;
}
