/**
 * ご意見（run16 B）の サービス層。
 *  - saveFeedback: 1件 保存（clientId が おなじなら 2回目は なにも しない＝送りなおしても 1件）
 *  - listFeedback: 運営の /admin 用（あたらしい 順）
 *  - 端末の 種類は src/lib/feedback/device.ts で 見わける（User-Agent そのものは 保存しない）
 *  - cleanPath: パスだけ のこす（クエリ・# には トークンなどが 入ることが あるので けす）
 * 名前・メール・IP・音声は 保存しない。DB の エラーは 呼び出し側で ひろう。
 */
import { prisma } from "@/lib/db";
import { FEEDBACK_MESSAGE_MAX, type FeedbackRequest } from "@/lib/api/contracts";
import { clipUnits } from "@/lib/domain/clipAnswer";
import { cleanText } from "@/lib/services/englishReportService";
import { deviceFromUserAgent, type FeedbackDevice } from "@/lib/feedback/device";

export const FEEDBACK_THANKS_JA = "ご意見をお送りいただき、ありがとうございます。今後の改善に役立てます。";
export const FEEDBACK_NOT_SAVED_JA = "ただいま送信できませんでした。お手数ですが、しばらくしてからもう一度お試しください。";

export function cleanPath(p: string | undefined): string | null {
  if (!p) return null;
  const path = p.split(/[?#]/)[0].trim();
  if (!/^\/[A-Za-z0-9/_\-.%]{0,150}$/.test(path)) return null;
  // ダウンロードの トークンなどは のこさない
  return path.replace(/^\/d\/[^/]+/, "/d/…");
}

export interface SaveFeedbackContext {
  parentId: string | null;
  userId: string | null;
  userAgent: string | null;
}

export async function saveFeedback(input: FeedbackRequest, ctx: SaveFeedbackContext): Promise<{ created: boolean }> {
  const existing = await prisma.feedback.findUnique({ where: { clientId: input.clientId }, select: { id: true } });
  if (existing) return { created: false };
  const device: FeedbackDevice = input.device && input.device !== "unknown" ? input.device : deviceFromUserAgent(ctx.userAgent);
  try {
    await prisma.feedback.create({
      data: {
        clientId: input.clientId,
        parentId: ctx.parentId,
        userId: ctx.userId,
        page: input.page,
        path: cleanPath(input.path),
        lessonNo: input.lessonNo ?? null,
        rating: input.rating ?? null,
        message: cleanMessage(input.message) ?? null,
        device,
      },
    });
  } catch (e) {
    if ((e as { code?: string } | null)?.code === "P2002") return { created: false };
    throw e;
  }
  return { created: true };
}

/** 改行は のこして 制御文字を けす（cleanText は 改行も けすので、行ごとに かける） */
export function cleanMessage(s: string | undefined): string | undefined {
  if (s === undefined) return undefined;
  const t = s
    .replace(/\r\n?/g, "\n")
    .split("\n")
    .map((line) => cleanText(line, FEEDBACK_MESSAGE_MAX) ?? "")
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
  return clipUnits(t, FEEDBACK_MESSAGE_MAX) || undefined;
}

export async function listFeedback(opts: { since?: Date; limit?: number } = {}) {
  return prisma.feedback.findMany({
    where: opts.since ? { createdAt: { gte: opts.since } } : {},
    orderBy: { createdAt: "desc" },
    take: Math.min(Math.max(opts.limit ?? 200, 1), 1000),
  });
}
