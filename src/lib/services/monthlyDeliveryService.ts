/**
 * 月ごとの学習レポート（PDF）を LINE で届けるサービス層。
 *
 *  1. お子さまごとに「学習レポート（1ページ）」と「これから進む 20 レッスンの 1か月ワークブック」を用意する
 *     run16 A: ファイルの置き場所（Vercel Blob など）は 使わない。
 *       - 学習レポートは 置かない。リンクを ひらいた ときに その場で 作る（/d/<token>/report。トークンと 家を 確かめてから）
 *       - ワークブックは デプロイに 入れた しずかな ファイル（/workbooks/month-NN.pdf。src/lib/report/workbooks.ts）
 *  2. ダウンロード用のランダムなトークンを作り、DB（ReportDelivery）には SHA-256 だけを入れる（30日で期限切れ）
 *  3. 保護者の LINE（Parent.lineUserId）に Flex メッセージ（名前・要約・「PDFをひらく」）を push する
 *     キーが無い・dry-run のときは送らず、outbox フォルダにメッセージと PDF を書く
 *
 * 呼び出し元: npm run line:monthly（scripts/line-monthly.ts）と、おうちの方ページの「今月のPDFを今すぐ送る」。
 */
import { randomUUID } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import type { Prisma } from "@prisma/client";
import { attemptCountsForStreak } from "@/lib/domain/coins";
import { prisma } from "@/lib/db";
import { hashToken, isWellFormedToken, newToken } from "@/lib/auth/session";
import { localDate } from "@/lib/domain/dates";
import { acquireLock } from "@/lib/auth/rateLimit";
import { buildMonthlyReport, monthDayRange, monthOf, previousMonth, reportAsOf, withSavedSummary, type MonthlyReport, type ReportSummary } from "@/lib/report/monthlyReport";
import { renderReportPdf, type ReportRenderer } from "@/lib/report/pdf";
import { staticWorkbook, workbookFor, workbookPackFromPath, workbookUrl, type WorksheetProvider } from "@/lib/report/workbooks";
import { isValidKey } from "@/lib/storage/types";
import { buildMonthlyFlexMessage, canPush, downloadUrl, lineMessagingConfig, pushMessage, type LineMessagingConfig } from "@/lib/line/messaging";
import { computeUserMastery, finalBossPassed, loadLearnedWords, loadLessonDays } from "@/lib/services/progressService";

export const DELIVERY_TTL_MS = 30 * 86_400_000;
/** 「今すぐ送る」: 前回から10分はあける・24時間に3回まで */
export const SEND_NOW_COOLDOWN_MS = 10 * 60_000;
export const SEND_NOW_DAILY_MAX = 3;
const DAY_MS = 86_400_000;
const DRY_RUN_BASE_URL = "http://localhost:3000";

export type DeliveryFileId = "report" | "worksheets";
export interface DeliveryFile {
  id: DeliveryFileId;
  labelJa: string;
  /**
   * report: "on-demand"（run16 から。ひらいた ときに 作る）。run15 までの 行は 置き場所の キー（reports/<保護者ID>/…。もう 読まない）
   * worksheets: /workbooks/month-NN.pdf（run16 から）。run15 までの 行は worksheets/monthly/month-NN.pdf
   */
  path: string;
  /** ダウンロードするときのファイル名（ASCII） */
  filename: string;
  bytes: number;
}

export const ON_DEMAND_REPORT_PATH = "on-demand";

export interface DeliveryDeps {
  renderReport?: ReportRenderer;
  worksheets?: WorksheetProvider;
  fetchImpl?: (input: string, init?: RequestInit) => Promise<Response>;
  env?: Record<string, string | undefined>;
  log?: (line: string) => void;
}

export function outboxDir(env: Record<string, string | undefined> = process.env): string {
  return path.resolve(env.LINE_OUTBOX_DIR?.trim() || path.join(process.cwd(), ".data", "line-outbox"));
}

// ---------------------------------------------------------------------------
// レポートの材料を集める
// ---------------------------------------------------------------------------
/** loop136: すぎた 月の 連続・最長連続を 数えなおす ときに 見る さいしょの 日（アプリより まえ ＝ ぜんぶ） */
export const STUDY_HISTORY_START = "2024-01-01";

/** createdAt: PDF の「作成日」（ほんとうに つくった・送った 日）。now は きろくを 見る さいごの 時（すぎた 月は その 月の おわり） */
export async function buildReportForChild(childId: string, month: string, now = new Date(), createdAt?: Date): Promise<MonthlyReport | null> {
  const child = await prisma.user.findUnique({
    where: { id: childId },
    select: { id: true, nickname: true, streakDays: true, longestStreak: true, lastStudyDate: true },
  });
  if (!child) return null;
  const today = localDate(now);
  // 改善ループ 130: すぎた 月の 連続日数は べんきょうした 日から 数えなおす
  const pastMonth = !!child.lastStudyDate && child.lastStudyDate > today;
  // loop136: すぎた 月は はじめから 見る（まえは 120日 だけ → 5〜6月の 40日 連続が 11月の レポートで「最長 6日」に へった）
  const from = pastMonth ? STUDY_HISTORY_START : `${month}-01`;
  const range = monthDayRange(month);
  const [{ result, completedLessons }, words, attemptsAll, lessonDays] = await Promise.all([
    computeUserMastery(childId, now),
    loadLearnedWords(childId),
    // loop131: テストだけの 日も 連続に 入る（touchStreak）→ すぎた 月は まえの 120日の テストの 日も 見る
    prisma.testAttempt.findMany({ where: { userId: childId, takenOn: { gte: from < range.gte ? from : range.gte, lte: range.lte } }, select: { assessmentId: true, passed: true, takenOn: true, source: true, score: true } }),
    loadLessonDays(childId, from, today),
  ]);
  const attempts = attemptsAll.filter((a) => a.takenOn >= range.gte);
  // loop132: 連続に なる テストの 日だけ（てきとうに おした アリーナ・おちた おたからは 入れない）
  const testDaysBefore = attemptsAll.filter((a) => a.takenOn < range.gte && attemptCountsForStreak(a)).map((a) => a.takenOn);
  const studyDaysBefore = testDaysBefore.length ? new Set([...(lessonDays ?? []), ...testDaysBefore]) : lessonDays;
  // 改善ループ 43: now より あとの きろくは 入れない。まえは リンクを 20日 あとに ひらくと、その日までの レッスンで 作られ、
  // ページの 数・いっしょに とどいた ワークブックの 番号と PDF が ちがって いた
  const until = <K,>(m: ReadonlyMap<K, string>) => new Map([...m].filter(([, day]) => day <= today));
  return buildMonthlyReport({ child, month, completedLessons: until(completedLessons), attempts: attempts.filter((a) => a.takenOn <= today), lessonDays: studyDaysBefore, finalBossPassed: await finalBossPassed(childId, until(completedLessons).size, today), mastery: result, words: until(words), now, createdAt });
}

interface PreparedPackage {
  deliveryId: string;
  token: string;
  childId: string;
  summary: ReportSummary;
  files: DeliveryFile[];
  /** dry-run の outbox に PDF を 書く ため（本番では PDF を 作らない） */
  report: MonthlyReport;
}

async function preparePackage(
  parentId: string, child: { id: string }, month: string, trigger: "MONTHLY" | "MANUAL", batchId: string, now: Date, deps: DeliveryDeps,
): Promise<PreparedPackage | null> {
  // 改善ループ 130: 1日の 朝（とどかなければ 2・3日）に つくっても、その 月の おわり までの きろく（保護者ページの PDF と おなじ 数）
  const report = await buildReportForChild(child.id, month, reportAsOf(month, now), now);
  if (!report) return null;
  // レポートの PDF は ここでは 作らない・置かない（リンクを ひらいた ときに 作る。バイト数は わからない ので 0）
  const files: DeliveryFile[] = [
    { id: "report", labelJa: `${report.monthLabelJa}の 学習レポート（1ページ）`, path: ON_DEMAND_REPORT_PATH, filename: `eigo-quest-report-${month}.pdf`, bytes: 0 },
  ];
  let ws: { url: string; bytes: number } | null = null;
  try {
    ws = await (deps.worksheets ?? staticWorkbook)(report.pack);
  } catch (e) {
    // ワークブックが用意できなくても レポートだけは届ける
    console.warn(`[report] 1か月ワークブック No.${report.pack} を確認できませんでした（${(e as Error)?.name ?? "Error"}）`);
  }
  if (ws && workbookPackFromPath(ws.url) === report.pack) {
    files.push({
      id: "worksheets",
      labelJa: `1か月ワークブック No.${report.pack}（Lesson ${report.packStart}〜${report.packEnd}）`,
      path: ws.url,
      filename: `eigo-quest-month-${String(report.pack).padStart(2, "0")}-workbook.pdf`,
      bytes: ws.bytes,
    });
  }
  const summary: ReportSummary = {
    childName: report.childName, month: report.month, monthLabelJa: report.monthLabelJa,
    lessonsThisMonth: report.lessonsThisMonth, studyDaysThisMonth: report.studyDaysThisMonth, testsPassedThisMonth: report.testsPassedThisMonth,
    streakDays: report.streakDays, longestStreak: report.longestStreak, overall: report.overall,
    lessonsDone: report.lessonsDone, totalLessons: report.totalLessons, world: report.world, worldNameJa: report.worldNameJa,
    stage: report.stage, stageNameJa: report.stageNameJa, level: report.level, schoolLineJa: report.schoolLineJa, wordsLearned: report.wordsLearned, wordsThisMonth: report.wordsThisMonth,
    pack: report.pack, packStart: report.packStart, packEnd: report.packEnd,
    mastery: report.mastery, weakSkills: report.weakSkills, weakItems: report.weakItems,
    // loop145: コメントも（にがてと あわせる）
    commentJa: report.commentJa,
  };
  const token = newToken();
  const row = await prisma.reportDelivery.create({
    data: {
      parentId, childId: child.id, childName: report.childName, month, trigger, batchId,
      tokenHash: hashToken(token), expiresAt: new Date(now.getTime() + DELIVERY_TTL_MS),
      files: files as unknown as Prisma.InputJsonValue, summary: summary as unknown as Prisma.InputJsonValue, status: "PENDING", createdAt: now,
    },
    select: { id: true },
  });
  return { deliveryId: row.id, token, childId: child.id, summary, files, report };
}

// ---------------------------------------------------------------------------
// 1人の保護者に届ける
// ---------------------------------------------------------------------------
export type ParentDeliveryStatus = "sent" | "dry-run" | "failed" | "skipped";
export interface ParentDeliveryResult {
  parentId: string;
  status: ParentDeliveryStatus;
  /** skipped / failed / dry-run の理由（"NO_CHILDREN" | "NOT_LINKED" | "NOT_FRIEND" | "DISABLED" | "ALREADY_SENT" | "NOT_YET_REGISTERED" | "NOT_CONFIGURED" | "DRY_RUN_FLAG" | "HTTP_400: ..." など） */
  reason?: string;
  month: string;
  children: { childId: string; childName: string; url: string; files: DeliveryFile[] }[];
  /** dry-run で書いた フォルダ */
  outboxPath?: string;
}

export async function deliverToParent(
  parentId: string,
  opts: { month: string; trigger: "MONTHLY" | "MANUAL"; dryRun?: boolean; force?: boolean; allowUnlinkedDryRun?: boolean; now?: Date; deps?: DeliveryDeps },
): Promise<ParentDeliveryResult> {
  const now = opts.now ?? new Date();
  const deps = opts.deps ?? {};
  const { month, trigger } = opts;
  const base: ParentDeliveryResult = { parentId, status: "skipped", month, children: [] };
  const cfg = lineMessagingConfig(deps.env);
  const real = !opts.dryRun && canPush(cfg);

  const parent = await prisma.parent.findUnique({ where: { id: parentId }, select: { id: true, lineUserId: true, lineFriend: true, lineMonthlyEnabled: true } });
  if (!parent) return { ...base, reason: "NOT_FOUND" };
  if (trigger === "MONTHLY" && !parent.lineMonthlyEnabled && !opts.force) return { ...base, reason: "DISABLED" };
  if (!parent.lineUserId && (real || !opts.allowUnlinkedDryRun)) return { ...base, reason: "NOT_LINKED" };
  if (real && parent.lineFriend === false) return { ...base, reason: "NOT_FRIEND" };

  let children = await prisma.user.findMany({ where: { parentId }, select: { id: true, nickname: true, createdAt: true }, orderBy: { createdAt: "asc" } });
  if (children.length === 0) return { ...base, reason: "NO_CHILDREN" };
  if (trigger === "MONTHLY" && !opts.force) {
    // 改善ループ 48: その月が おわってから 登録した子に「レッスン 0回」の レポートを送らない（1/2 に登録 → 1/3 に 12月分が届いていた）。
    // おためしの きろくを ひきついで その月の レッスンが ある子には送る（おうちの方の ページの「先月」と おなじ きまり）
    const isNew = (c: { createdAt: Date }) => monthOf(c.createdAt) > month;
    const fresh = children.filter(isNew).map((c) => c.id);
    if (fresh.length > 0) {
      const rows = await prisma.lessonProgress.findMany({ where: { userId: { in: fresh }, status: "COMPLETED", completedOn: monthDayRange(month) }, select: { userId: true } });
      const studied = new Set(rows.map((r) => r.userId));
      children = children.filter((c) => !isNew(c) || studied.has(c.id));
      if (children.length === 0) return { ...base, reason: "NOT_YET_REGISTERED" };
    }
    const sent = await prisma.reportDelivery.findMany({ where: { parentId, month, trigger: "MONTHLY", status: "SENT" }, select: { childId: true } });
    const done = new Set(sent.map((s) => s.childId));
    children = children.filter((c) => !done.has(c.id));
    if (children.length === 0) return { ...base, reason: "ALREADY_SENT" };
  }

  const batchId = randomUUID();
  const packages: PreparedPackage[] = [];
  for (const c of children) {
    const p = await preparePackage(parentId, c, month, trigger, batchId, now, deps);
    if (p) packages.push(p);
  }
  if (packages.length === 0) return { ...base, reason: "NO_CHILDREN" };

  const baseUrl = cfg.baseUrl ?? DRY_RUN_BASE_URL;
  const items = packages.map((p) => ({ summary: p.summary, url: downloadUrl(baseUrl, p.token) }));
  const message = buildMonthlyFlexMessage(items);
  const childrenOut = packages.map((p, i) => ({ childId: p.childId, childName: p.summary.childName, url: items[i]!.url, files: p.files }));
  const ids = packages.map((p) => p.deliveryId);

  if (real) {
    const r = await pushMessage(cfg, parent.lineUserId!, [message], { fetchImpl: deps.fetchImpl, retryKey: batchId });
    if (r.ok) {
      await prisma.reportDelivery.updateMany({ where: { id: { in: ids } }, data: { status: "SENT", sentAt: now } });
      return { ...base, status: "sent", children: childrenOut };
    }
    await prisma.reportDelivery.updateMany({ where: { id: { in: ids } }, data: { status: "FAILED", error: r.reason } });
    return { ...base, status: "failed", reason: r.reason, children: childrenOut };
  }

  const reason = opts.dryRun ? "DRY_RUN_FLAG" : "NOT_CONFIGURED";
  let outboxPath: string | undefined;
  try {
    outboxPath = await writeOutbox({ parentId, to: parent.lineUserId, message, packages, reason, cfg, now, deps });
  } catch (e) {
    // サーバーレス（ファイルを書けない）でも「今すぐ送る」のリンクは返す
    console.warn(`[line-monthly] outbox に書けませんでした（${(e as NodeJS.ErrnoException)?.code ?? (e as Error)?.name ?? "Error"}）`);
  }
  await prisma.reportDelivery.updateMany({ where: { id: { in: ids } }, data: { status: "DRY_RUN" } });
  return { ...base, status: "dry-run", reason, children: childrenOut, outboxPath };
}

/** outbox に 書く PDF: レポートは その場で 作る・ワークブックは この パソコンの public/workbooks から 読む（無ければ とばす） */
async function outboxFileBytes(f: DeliveryFile, report: MonthlyReport, deps: DeliveryDeps): Promise<Uint8Array | null> {
  if (f.id === "report") return (await (deps.renderReport ?? renderReportPdf)(report)).bytes;
  const pack = workbookPackFromPath(f.path);
  if (pack == null) return null;
  try {
    return new Uint8Array(await readFile(path.join(process.cwd(), "public", workbookUrl(pack))));
  } catch {
    return null;
  }
}

/** dry-run: LINE に送るはずだったメッセージ（message.json）と PDF のコピーを outbox に書く */
async function writeOutbox(a: {
  parentId: string; to: string | null; message: unknown; packages: PreparedPackage[]; reason: string; cfg: LineMessagingConfig; now: Date; deps: DeliveryDeps;
}): Promise<string> {
  const stamp = a.now.toISOString().replace(/[:.]/g, "-");
  const dir = path.join(outboxDir(a.deps.env), `${stamp}-${a.parentId}`);
  await mkdir(dir, { recursive: true });
  const copied: string[] = [];
  for (const [i, p] of a.packages.entries()) {
    for (const f of p.files) {
      const data = await outboxFileBytes(f, p.report, a.deps);
      if (!data) continue;
      const name = `${i + 1}-${f.id === "report" ? "report" : f.filename.replace(/^eigo-quest-/, "")}`.replace(/\.pdf$/, "") + ".pdf";
      await writeFile(path.join(dir, name), data);
      copied.push(name);
    }
  }
  const payload = {
    mode: "dry-run",
    reasonJa: a.reason === "DRY_RUN_FLAG" ? "--dry-run が指定されたため送信していません" : "LINE_MESSAGING_CHANNEL_ACCESS_TOKEN または APP_BASE_URL が未設定のため送信していません",
    request: { method: "POST", url: "https://api.line.me/v2/bot/message/push", body: { to: a.to ?? "(LINE 未連携)", messages: [a.message] } },
    files: copied,
    createdAt: a.now.toISOString(),
  };
  await writeFile(path.join(dir, "message.json"), JSON.stringify(payload, null, 2), "utf8");
  return dir;
}

// ---------------------------------------------------------------------------
// 毎月の一斉配信（npm run line:monthly）
// ---------------------------------------------------------------------------
export interface MonthlyRunOptions {
  dryRun?: boolean;
  parentId?: string;
  /** "YYYY-MM"。省略時は先月（毎月1日に実行する想定） */
  month?: string;
  /** 送信ずみ・配信オフでも送る */
  force?: boolean;
  now?: Date;
  deps?: DeliveryDeps;
  /** これを すぎたら 次の保護者へ進まずに やめる（ミリ秒の時刻。cron の時間切れ対策。のこりは次の実行で送る） */
  deadline?: number;
  /** 進みぐあい（保護者1人ごと） */
  onProgress?: (p: { done: number; total: number; last: ParentDeliveryResult }) => void;
}

export interface MonthlyRunSummary {
  month: string;
  mode: "live" | "dry-run";
  results: ParentDeliveryResult[];
  purged: number;
  /** 時間切れで まだ見ていない保護者の数（0 なら全員） */
  remaining: number;
}

export async function runMonthlyDelivery(opts: MonthlyRunOptions = {}): Promise<MonthlyRunSummary> {
  const now = opts.now ?? new Date();
  const deps = opts.deps ?? {};
  const month = opts.month ?? previousMonth(monthOf(now));
  const live = !opts.dryRun && canPush(lineMessagingConfig(deps.env));
  const purged = await purgeExpiredDeliveries(now);
  const parents = opts.parentId
    ? [{ id: opts.parentId }]
    : await prisma.parent.findMany({ where: { lineUserId: { not: null }, lineMonthlyEnabled: true }, select: { id: true }, orderBy: { createdAt: "asc" } });
  const results: ParentDeliveryResult[] = [];
  for (const p of parents) {
    if (opts.deadline && Date.now() > opts.deadline) break;
    try {
      results.push(await deliverToParent(p.id, { month, trigger: "MONTHLY", dryRun: opts.dryRun, force: opts.force, allowUnlinkedDryRun: !!opts.parentId, now, deps }));
    } catch (e) {
      const err = e as { name?: string; code?: string } | null;
      results.push({ parentId: p.id, status: "failed", reason: `${err?.name ?? "Error"}${err?.code ? ` (${err.code})` : ""}`, month, children: [] });
    }
    opts.onProgress?.({ done: results.length, total: parents.length, last: results[results.length - 1]! });
  }
  return { month, mode: live ? "live" : "dry-run", results, purged, remaining: parents.length - results.length };
}

// ---------------------------------------------------------------------------
// おうちの方ページ: 設定・状態・今すぐ送る
// ---------------------------------------------------------------------------
export interface LineMonthlyStatus {
  linked: boolean;
  /** 公式アカウントを友だち追加しているか（null = まだ わからない） */
  friend: boolean | null;
  enabled: boolean;
  /** LINE へ本当に送れる設定か（false なら dry-run） */
  messagingConfigured: boolean;
  lastSentAt: string | null;
  /** 次に「今すぐ送る」を押せる時刻（null = いつでも） */
  nextAllowedAt: string | null;
}

/** 「今すぐ送る」の回数制限（DB で数えるので サーバーが複数台・再起動でも効く） */
export async function sendNowAllowedAt(parentId: string, now = new Date()): Promise<Date | null> {
  const rows = await prisma.reportDelivery.findMany({
    where: { parentId, trigger: "MANUAL", createdAt: { gte: new Date(now.getTime() - DAY_MS) } },
    select: { batchId: true, createdAt: true },
    orderBy: { createdAt: "asc" },
  });
  const batches = new Map<string, Date>();
  for (const r of rows) if (!batches.has(r.batchId)) batches.set(r.batchId, r.createdAt);
  const times = [...batches.values()].sort((a, b) => a.getTime() - b.getTime());
  let allowed = 0;
  const last = times.at(-1);
  if (last) allowed = Math.max(allowed, last.getTime() + SEND_NOW_COOLDOWN_MS);
  if (times.length >= SEND_NOW_DAILY_MAX) allowed = Math.max(allowed, times[times.length - SEND_NOW_DAILY_MAX]!.getTime() + DAY_MS);
  return allowed > now.getTime() ? new Date(allowed) : null;
}

export async function getLineMonthlyStatus(parentId: string, now = new Date(), env: Record<string, string | undefined> = process.env): Promise<LineMonthlyStatus> {
  const [p, last, next] = await Promise.all([
    prisma.parent.findUnique({ where: { id: parentId }, select: { lineUserId: true, lineFriend: true, lineMonthlyEnabled: true } }),
    prisma.reportDelivery.findFirst({ where: { parentId, status: "SENT" }, orderBy: { createdAt: "desc" }, select: { sentAt: true } }),
    sendNowAllowedAt(parentId, now),
  ]);
  return {
    linked: !!p?.lineUserId,
    friend: p?.lineFriend ?? null,
    enabled: p?.lineMonthlyEnabled ?? true,
    messagingConfigured: canPush(lineMessagingConfig(env)),
    lastSentAt: last?.sentAt?.toISOString() ?? null,
    nextAllowedAt: next?.toISOString() ?? null,
  };
}

export async function setLineMonthlyEnabled(parentId: string, enabled: boolean): Promise<void> {
  await prisma.parent.update({ where: { id: parentId }, data: { lineMonthlyEnabled: enabled } });
}

/** 「今すぐ送る」を同時に2回動かさないための ロックの長さ（落ちても この時間で とける） */
const SEND_NOW_LOCK_MS = 5 * 60_000;

export type SendNowResult =
  | { ok: true; result: ParentDeliveryResult }
  | { ok: false; reason: "RATE_LIMITED"; retryAfterSec: number }
  | { ok: false; reason: "BUSY" | "NOT_LINKED" | "NOT_FRIEND" | "NO_CHILDREN" | "FAILED"; detail?: string };

/**
 * 「今月のPDFを今すぐ送る」（今月のここまでの分）。配信のオン/オフに関係なく送る（本人が頼んだので）。
 * LINE の送信が設定されていないときは dry-run（outbox に書く）。LINE と連携していなければ送れない。
 */
export async function sendNowForParent(parentId: string, now = new Date(), deps: DeliveryDeps = {}): Promise<SendNowResult> {
  // ロックは DB に置く（サーバーが何台あっても 同じ保護者の「今すぐ送る」は1つずつ）。DB が使えないときは このサーバーの中だけ
  const release = await acquireLock("send-now", parentId, SEND_NOW_LOCK_MS);
  if (!release) return { ok: false, reason: "BUSY" };
  try {
    const allowedAt = await sendNowAllowedAt(parentId, now);
    if (allowedAt) return { ok: false, reason: "RATE_LIMITED", retryAfterSec: Math.ceil((allowedAt.getTime() - now.getTime()) / 1000) };
    const r = await deliverToParent(parentId, { month: monthOf(now), trigger: "MANUAL", now, deps });
    if (r.status === "sent" || r.status === "dry-run") return { ok: true, result: r };
    if (r.status === "failed") return { ok: false, reason: "FAILED", detail: r.reason };
    if (r.reason === "NOT_FRIEND" || r.reason === "NO_CHILDREN") return { ok: false, reason: r.reason };
    return { ok: false, reason: "NOT_LINKED" };
  } finally {
    await release();
  }
}

// ---------------------------------------------------------------------------
// ダウンロード（/d/<token>）
// ---------------------------------------------------------------------------
export interface DeliveryView {
  id: string;
  parentId: string;
  childId: string;
  childName: string;
  month: string;
  summary: ReportSummary | null;
  files: DeliveryFile[];
  expiresAt: Date;
  /** 送った とき（レポートは この 時点の ようすで 作る。30日の あいだ 何度 ひらいても 同じ 中身） */
  createdAt: Date;
}

function parseFiles(raw: unknown): DeliveryFile[] {
  if (!Array.isArray(raw)) return [];
  return raw.flatMap((f) => {
    const x = f as Partial<DeliveryFile> | null;
    if (!x || (x.id !== "report" && x.id !== "worksheets") || typeof x.path !== "string") return [];
    return [{ id: x.id, path: x.path, labelJa: String(x.labelJa ?? ""), filename: String(x.filename ?? `${x.id}.pdf`), bytes: Number(x.bytes) || 0 }];
  });
}

function parseSummary(raw: unknown): ReportSummary | null {
  const s = raw as Partial<ReportSummary> | null;
  return s && typeof s === "object" && typeof s.childName === "string" ? (s as ReportSummary) : null;
}

/** トークン → 配信。形がおかしい・見つからない・期限切れは null（どれかは区別しない） */
export async function findDeliveryByToken(token: unknown, now = new Date()): Promise<DeliveryView | null> {
  if (!isWellFormedToken(token)) return null;
  const row = await prisma.reportDelivery.findUnique({
    where: { tokenHash: hashToken(token) },
    select: { id: true, parentId: true, childId: true, childName: true, month: true, summary: true, files: true, expiresAt: true, createdAt: true },
  });
  if (!row || row.expiresAt.getTime() <= now.getTime()) return null;
  return {
    id: row.id, parentId: row.parentId, childId: row.childId, childName: row.childName, month: row.month,
    summary: parseSummary(row.summary), files: parseFiles(row.files), expiresAt: row.expiresAt, createdAt: row.createdAt,
  };
}

export type ResolvedDeliveryFile =
  | { kind: "report"; file: DeliveryFile }
  | { kind: "workbook"; file: DeliveryFile; pack: number; url: string };

/**
 * その配信のファイルだけを返す（ほかの id・おかしな 場所は null）。
 *  - report: "on-demand"（run16 から）か、run15 までの その家の キー（reports/<保護者ID>/…）だけ。中身は 置き場所から 読まず、その場で 作る
 *  - worksheets: /workbooks/month-NN.pdf（run15 までの worksheets/monthly/month-NN.pdf も）で、デプロイに ある No. だけ
 */
export function deliveryFileFor(view: DeliveryView, fileId: string): ResolvedDeliveryFile | null {
  const file = view.files.find((f) => f.id === fileId);
  if (!file) return null;
  if (file.id === "report") {
    const ok = file.path === ON_DEMAND_REPORT_PATH || (isValidKey(file.path) && file.path.startsWith(`reports/${view.parentId}/`));
    return ok ? { kind: "report", file } : null;
  }
  if (file.id === "worksheets") {
    const pack = workbookPackFromPath(file.path);
    const w = pack == null ? null : workbookFor(pack);
    return w ? { kind: "workbook", file, pack: w.pack, url: w.url } : null;
  }
  return null;
}

/** 送った ときの 要約（古い 記録に ない 項目は のぞく） */
function savedNumbers(s: ReportSummary | null): Partial<ReportSummary> {
  return Object.fromEntries(Object.entries(s ?? {}).filter(([, v]) => v !== undefined && v !== null && !(Array.isArray(v) && v.some((x) => !x || typeof x !== "object"))));
}

/**
 * loop143: 保護者ページで すぎた 月の レポートを ひらく とき、その 月に おくった レポートの 数（連続・思い出せる 割合・力の バー・にがて）。
 * まえは いまの 記憶で 計算しなおし、LINE で とどいた PDF と ちがった。おくって いない・期限で きえた 月は {}（いままでどおり 計算）
 */
export async function savedReportNumbers(childId: string, month: string): Promise<Partial<ReportSummary>> {
  // loop144: 月の とちゅうの「今すぐ送る」（MANUAL）・とどかなかった（FAILED・DRY_RUN・PENDING）は つかわない（月の とちゅうの 数に なる）
  const row = await prisma.reportDelivery.findFirst({ where: { childId, month, trigger: "MONTHLY", status: "SENT" }, orderBy: { createdAt: "desc" }, select: { summary: true } }).catch(() => null);
  const s = parseSummary(row?.summary);
  if (!s) return {};
  // 名前は いまの 名前（あとで かえた ときも）
  const { childName: _name, ...rest } = savedNumbers(s);
  void _name;
  return rest;
}

/**
 * 学習レポートの PDF を その場で 作る（置き場所に 置かない）。
 * トークンの あとで もう一度 「その子が いまも その家の 子か」を 確かめる（ちがう・消えた → null = 404）。
 * 中身は 送った とき（createdAt）の ようす。
 */
export async function renderDeliveryReport(view: DeliveryView, deps: Pick<DeliveryDeps, "renderReport"> = {}): Promise<Uint8Array | null> {
  const child = await prisma.user.findUnique({ where: { id: view.childId }, select: { parentId: true } });
  if (!child || child.parentId !== view.parentId) return null;
  const report = await buildReportForChild(view.childId, view.month, reportAsOf(view.month, view.createdAt), view.createdAt);
  if (!report) return null;
  // 送った ときに のこした 数（連続日数・思い出せる 割合 など、あとから 計算しなおせない もの）は それを つかう
  return (await (deps.renderReport ?? renderReportPdf)(withSavedSummary(report, savedNumbers(view.summary)))).bytes;
}

/**
 * 期限切れの配信を消す（DB の 行だけ。run16 から PDF は どこにも 置かない）。
 * run15 までに Vercel Blob へ 置いた レポートは ストアが とめられて いて 消せない（docs/run16/PROGRESS.md）。
 */
export async function purgeExpiredDeliveries(now = new Date()): Promise<number> {
  const { count } = await prisma.reportDelivery.deleteMany({ where: { expiresAt: { lt: now } } });
  return count;
}

/** お子さまを消すとき: その子の配信（リンク）を消す。PDF は 置いていない ので 消す ものは ほかに ない */
export async function deleteDeliveriesForChildren(tx: Prisma.TransactionClient, childIds: string[]): Promise<void> {
  if (childIds.length === 0) return;
  await tx.reportDelivery.deleteMany({ where: { childId: { in: childIds } } });
}

// ---------------------------------------------------------------------------
// webhook: 友だち追加・ブロック
// ---------------------------------------------------------------------------
/** 友だち状態を記録する。LINE は同じイベントを再送したり順番が入れかわったりするので、新しいイベントだけで上書きする */
export async function recordFriendEvent(lineUserId: string, follow: boolean, at: Date): Promise<number> {
  const { count } = await prisma.parent.updateMany({
    where: { lineUserId, OR: [{ lineFriendChangedAt: null }, { lineFriendChangedAt: { lt: at } }] },
    data: { lineFriend: follow, lineFriendChangedAt: at },
  });
  return count;
}
