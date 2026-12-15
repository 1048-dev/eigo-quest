/**
 * ログインセッション（DB）。
 *  - トークン: 32バイトの乱数（base64url）。cookie にだけ入れる
 *  - DB にはトークンの SHA-256 だけを保存（DB が漏れてもトークンは復元できない）
 *  - 有効期限つき。期限切れのセッションは読んだときに消す
 *  - rotate: 新しいトークンに入れ替えて古いものを消す（パスワード変更時など 安全のための ときだけ）
 *  - extend: つかって いる あいだは 1日に 1回 期限を のばす。トークンは かえない
 */
import { createHash, randomBytes } from "node:crypto";
import { prisma } from "@/lib/db";

export const SESSION_TTL_MS = 30 * 86_400_000; // 30日
export const SESSION_EXTEND_AFTER_MS = 86_400_000; // 1日たったら 期限を のばす
export const PIN_UNLOCK_MS = 10 * 60_000; // 保護者PINを入れてから（改善ループ 6: さいごに「おうちの方」エリアを使ってから）10分は開けたまま
/** つかって いる あいだは 時間を のばす。1分に 1回だけ 書く */
const PIN_TOUCH_AFTER_MS = 60_000;

export interface SessionRecord {
  id: string;
  parentId: string;
  tokenHash: string;
  selectedChildId: string | null;
  pinVerifiedAt: Date | null;
  /** 「暗証番号を忘れた」で LINE の本人確認をした時刻（古い行・テストでは無いことがある） */
  lineReauthAt?: Date | null;
  expiresAt: Date;
  createdAt: Date;
}

const TOKEN_RE = /^[A-Za-z0-9_-]{43}$/;

export function newToken(): string {
  return randomBytes(32).toString("base64url");
}

export function hashToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

export function isWellFormedToken(token: unknown): token is string {
  return typeof token === "string" && TOKEN_RE.test(token);
}

export async function createSession(
  parentId: string,
  opts: { selectedChildId?: string | null; pinVerifiedAt?: Date | null } = {},
  now = new Date(),
): Promise<{ token: string; session: SessionRecord }> {
  const token = newToken();
  const session = await prisma.session.create({
    data: {
      parentId,
      tokenHash: hashToken(token),
      selectedChildId: opts.selectedChildId ?? null,
      pinVerifiedAt: opts.pinVerifiedAt ?? null,
      expiresAt: new Date(now.getTime() + SESSION_TTL_MS),
      createdAt: now,
    },
  });
  return { token, session };
}

/** トークンからセッションを読む。形式違い・存在しない・期限切れは null（期限切れは消す） */
export async function readSession(token: string | null | undefined, now = new Date()): Promise<SessionRecord | null> {
  if (!isWellFormedToken(token)) return null;
  const session = await prisma.session.findUnique({ where: { tokenHash: hashToken(token) } });
  if (!session) return null;
  if (session.expiresAt.getTime() <= now.getTime()) {
    await prisma.session.deleteMany({ where: { id: session.id } });
    return null;
  }
  return session;
}

/** 新しいトークンに入れ替える（選んだ子ども・PIN の状態は引きつぐ）。古いトークンはすぐ使えなくなる */
export async function rotateSession(
  token: string | null | undefined,
  now = new Date(),
): Promise<{ token: string; session: SessionRecord } | null> {
  const old = await readSession(token, now);
  if (!old) return null;
  const next = newToken();
  const [, session] = await prisma.$transaction([
    prisma.session.deleteMany({ where: { id: old.id } }),
    prisma.session.create({
      data: {
        parentId: old.parentId,
        tokenHash: hashToken(next),
        selectedChildId: old.selectedChildId,
        pinVerifiedAt: old.pinVerifiedAt,
        lineReauthAt: old.lineReauthAt ?? null,
        expiresAt: new Date(now.getTime() + SESSION_TTL_MS),
        createdAt: now,
      },
    }),
  ]);
  return { token: next, session };
}

export async function destroySession(token: string | null | undefined): Promise<void> {
  if (!isWellFormedToken(token)) return;
  await prisma.session.deleteMany({ where: { tokenHash: hashToken(token) } });
}

/** その保護者のセッションをすべて消す（exceptId だけ残す）。パスワード変更時に他の端末をログアウトさせる */
export async function destroyOtherSessions(parentId: string, exceptId?: string): Promise<void> {
  await prisma.session.deleteMany({ where: { parentId, ...(exceptId ? { id: { not: exceptId } } : {}) } });
}

/** 期限切れのセッションを掃除する（ログイン時についでに呼ぶ） */
export async function purgeExpiredSessions(parentId: string, now = new Date()): Promise<void> {
  await prisma.session.deleteMany({ where: { parentId, expiresAt: { lte: now } } });
}

export function needsExtension(session: Pick<SessionRecord, "expiresAt">, now = new Date()): boolean {
  return session.expiresAt.getTime() - now.getTime() <= SESSION_TTL_MS - SESSION_EXTEND_AFTER_MS;
}

/**
 * ログインの 期限を きょうから 30日に のばす（トークンは おなじ）。
 * 改善ループ 27: まえは 1日 1回 トークンを 入れかえ、古い ほうは 1分で きえた。入れかえの 返事が スマホに とどかない
 * （ひらいて すぐ 画面を ロックした・電波が きれた）と、つぎに ひらいた とき「ログインが きれたよ」に なった。
 * のばす だけ なら、返事が とどかなくても いまの cookie で そのまま つかえる。
 */
export async function extendSession(session: SessionRecord, now = new Date()): Promise<SessionRecord> {
  const expiresAt = new Date(now.getTime() + SESSION_TTL_MS);
  await prisma.session.updateMany({ where: { id: session.id }, data: { expiresAt } });
  return { ...session, expiresAt };
}

/** 「暗証番号を忘れた」→ LINE で本人確認してから 暗証番号を決めなおせる時間 */
export const LINE_REAUTH_MS = 10 * 60_000;

export function isLineReauthFresh(session: Pick<SessionRecord, "lineReauthAt">, now = new Date()): boolean {
  const t = session.lineReauthAt?.getTime();
  return t != null && now.getTime() - t >= 0 && now.getTime() - t < LINE_REAUTH_MS;
}

/** 「おうちの方」エリアを つかって いる → しまる 時間を のばす（まえは 設定の とちゅうでも 10分で しめ出された）。だめでも いまの 操作は つづける */
export async function touchPinUnlock(session: Pick<SessionRecord, "id" | "pinVerifiedAt">, now = new Date()): Promise<void> {
  const t = session.pinVerifiedAt;
  if (!t || now.getTime() - t.getTime() < PIN_TOUCH_AFTER_MS) return;
  // 読んだ 時刻の ままの ときだけ（同時に しめた 鍵を また あけない）
  await prisma.session.updateMany({ where: { id: session.id, pinVerifiedAt: t }, data: { pinVerifiedAt: now } }).catch(() => undefined);
}

/** 子どもに わたす → 「おうちの方」エリアを しめる */
export async function lockPin(sessionId: string): Promise<void> {
  await prisma.session.updateMany({ where: { id: sessionId }, data: { pinVerifiedAt: null } });
}

export function isPinUnlocked(session: Pick<SessionRecord, "pinVerifiedAt">, now = new Date()): boolean {
  const t = session.pinVerifiedAt?.getTime();
  return t != null && now.getTime() - t >= 0 && now.getTime() - t < PIN_UNLOCK_MS;
}
