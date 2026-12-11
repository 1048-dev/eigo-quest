/**
 * FINAL 8: 運営の 道具（/admin）。
 *  - ご家庭を さがす（メールアドレス・ご家庭の 記号 F-xxxxxx）→ 登録日・LINE・プランの 状態・お子さまの 進み
 *  - 無料体験を のばす（申し込みの ない ご家庭だけ。1〜60日）
 *  - テストメールを 送る（メールの 設定の 確認）
 * 消す・お金を うごかす 道具は 作らない（返金・解約は 決済代行の ダッシュボードで。退会は ご本人が 保護者ページで）。
 * 運営の 操作は ログに のこす（だれの: ご家庭の 記号だけ。メールアドレスは 出さない）。
 */
import { prisma } from "@/lib/db";
import { anonId } from "@/lib/services/adminStatsService";
import { billingConfig, MAX_TRIAL_DAYS } from "@/lib/billing/config";
import { appTrialEnd, planLabelJa, planState } from "@/lib/billing/access";
import { BILLING_SELECT } from "@/lib/billing/service";
import { currentStreak } from "@/lib/domain/coins";
import { localDate } from "@/lib/domain/dates";
import { currentSchoolGrade } from "@/lib/domain/schoolGrade";

export interface FamilyChildView {
  anonId: string;
  nickname: string;
  schoolGrade: number | null;
  completedLessons: number;
  furthestLesson: number;
  lastActive: string | null;
  streakDays: number;
}

export interface FamilyView {
  parentId: string;
  familyAnonId: string;
  maskedEmail: string | null;
  createdAt: string;
  hasPassword: boolean;
  hasPin: boolean;
  lineLinked: boolean;
  lineFriend: boolean | null;
  lineMonthlyEnabled: boolean;
  planLabelJa: string;
  planKind: string;
  trialEndsAt: string | null;
  hasSubscription: boolean;
  canExtendTrial: boolean;
  children: FamilyChildView[];
}

/** taro.yamada@example.com → ta***@example.com */
export function maskEmail(email: string | null): string | null {
  if (!email) return null;
  const [local, domain] = email.split("@");
  if (!domain) return "***";
  return `${local!.slice(0, 2)}***@${domain}`;
}

/** 入力（メール か F-xxxxxx か cuid）から 保護者の id。見つからなければ null */
export async function findParentId(query: string): Promise<string | null> {
  const q = query.trim();
  if (!q || q.length > 254) return null;
  if (q.includes("@")) {
    const p = await prisma.parent.findUnique({ where: { email: q.toLowerCase() }, select: { id: true } });
    return p?.id ?? null;
  }
  if (/^F-[0-9a-f]{6}$/i.test(q)) {
    // 記号は ハッシュなので 全部の 保護者から さがす（運営の 規模では じゅうぶん はやい）
    const all = await prisma.parent.findMany({ select: { id: true }, take: 20000 });
    const want = `F-${q.slice(2).toLowerCase()}`;
    return all.find((p) => anonId("F", p.id) === want)?.id ?? null;
  }
  if (/^c[a-z0-9]{20,30}$/.test(q)) {
    const p = await prisma.parent.findUnique({ where: { id: q }, select: { id: true } });
    return p?.id ?? null;
  }
  return null;
}

export async function familyView(parentId: string, now = new Date()): Promise<FamilyView | null> {
  const p = await prisma.parent.findUnique({
    where: { id: parentId },
    select: { ...BILLING_SELECT, passwordHash: true, pinHash: true, lineUserId: true, lineFriend: true, lineMonthlyEnabled: true },
  });
  if (!p) return null;
  const cfg = billingConfig();
  const state = planState(p, cfg, now);
  const kids = await prisma.user.findMany({
    where: { parentId },
    orderBy: { createdAt: "asc" },
    select: { id: true, nickname: true, schoolGrade: true, streakDays: true, lastStudyDate: true, lastActiveAt: true, createdAt: true },
  });
  const progress = kids.length
    ? await prisma.lessonProgress.findMany({ where: { userId: { in: kids.map((k) => k.id) }, completedAt: { not: null } }, select: { userId: true, lessonNo: true } })
    : [];
  const children = kids.map((k) => {
    const mine = progress.filter((r) => r.userId === k.id);
    return {
      anonId: anonId("C", k.id)!,
      nickname: k.nickname,
      schoolGrade: currentSchoolGrade(k.schoolGrade, k.createdAt, now),
      completedLessons: new Set(mine.map((r) => r.lessonNo)).size,
      furthestLesson: mine.reduce((m, r) => Math.max(m, r.lessonNo), 0),
      lastActive: k.lastActiveAt ? localDate(k.lastActiveAt) : k.lastStudyDate,
      streakDays: currentStreak(k, localDate(now)),
    };
  });
  const hasSubscription = !!p.stripeSubscriptionId;
  return {
    parentId: p.id,
    familyAnonId: anonId("F", p.id)!,
    maskedEmail: maskEmail(p.email),
    createdAt: p.createdAt.toISOString(),
    hasPassword: !!p.passwordHash,
    hasPin: !!p.pinHash,
    lineLinked: !!p.lineUserId,
    lineFriend: p.lineFriend ?? null,
    lineMonthlyEnabled: p.lineMonthlyEnabled,
    planLabelJa: planLabelJa(state),
    planKind: state.kind,
    trialEndsAt: hasSubscription ? null : appTrialEnd(p, cfg).toISOString(),
    hasSubscription,
    canExtendTrial: !hasSubscription,
    children,
  };
}

export type ExtendResult = { ok: true; trialEndsAt: Date } | { ok: false; reason: "not_found" | "subscribed" | "bad_days" };

/**
 * 無料体験を days 日 のばす（いまの おわり か 今日の おそいほう ＋ days）。申し込みずみの ご家庭は 決済代行の がわで あつかう ので しない。
 */
export async function extendTrial(parentId: string, days: number, now = new Date()): Promise<ExtendResult> {
  if (!Number.isInteger(days) || days < 1 || days > MAX_TRIAL_DAYS) return { ok: false, reason: "bad_days" };
  const p = await prisma.parent.findUnique({ where: { id: parentId }, select: BILLING_SELECT });
  if (!p) return { ok: false, reason: "not_found" };
  if (p.stripeSubscriptionId) return { ok: false, reason: "subscribed" };
  const current = appTrialEnd(p, billingConfig());
  const from = current.getTime() > now.getTime() ? current : now;
  const trialEndsAt = new Date(from.getTime() + days * 86_400_000);
  await prisma.parent.update({ where: { id: parentId }, data: { trialEndsAt } });
  console.log(`[admin] extend-trial ${anonId("F", parentId)} +${days}d`);
  return { ok: true, trialEndsAt };
}
