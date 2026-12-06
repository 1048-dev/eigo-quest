import type { Metadata } from "next";
import { cookies } from "next/headers";
import { notFound } from "next/navigation";
import { ADMIN_COOKIE, adminPassword, verifyAdminCookie } from "@/lib/admin/auth";
import { integrationStatus } from "@/lib/admin/integrations";
import { familyView, type FamilyView } from "@/lib/admin/tools";
import { isDbUp } from "@/lib/db";
import { recentErrors, type ErrorSummaryRow } from "@/lib/ops/errorLog";
import { getAdminStats, type AdminStats } from "@/lib/services/adminStatsService";
import { AdminDashboard, AdminLogin } from "@/components/admin/AdminDashboard";
import { AdminOps } from "@/components/admin/AdminOps";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";
export const metadata: Metadata = { title: "運営ページ | 英語クエスト", robots: { index: false, follow: false } };

/**
 * /admin（run16 B）— 運営の ための ページ。ADMIN_PASSWORD で 守る（サイトの 合い言葉の 内側）。
 *  ご家庭・お子さまの 数、毎日 あそんだ お子さま、1日の レッスン完了、お子さまごとの 進み（記号と ニックネームだけ）、
 *  どこで 止まったか（ステップごと）、「いってみよう」の 成功率、ご意見の 一覧。
 * FINAL 8: つながりの 状態・エラーの 一覧・ご家庭を さがす・無料体験を のばす・テストメール（AdminOps）。
 */
export default async function AdminPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const password = adminPassword();
  if (!password) notFound();
  const store = await cookies();
  const sp = await searchParams;
  if (!(await verifyAdminCookie(store.get(ADMIN_COOKIE)?.value, password))) {
    const e = sp.e;
    return <AdminLogin notice={e === "wrong" ? "wrong" : e === "many" ? "many" : null} />;
  }
  const one = (v: string | string[] | undefined) => (typeof v === "string" ? v : null);
  let stats: AdminStats | null = null;
  let errors: ErrorSummaryRow[] | null = null;
  let family: FamilyView | null = null;
  try {
    if (await isDbUp()) {
      const familyId = one(sp.family);
      [stats, errors, family] = await Promise.all([
        getAdminStats(),
        recentErrors().catch(() => null),
        familyId && /^c[a-z0-9]{20,30}$/.test(familyId) ? familyView(familyId).catch(() => null) : Promise.resolve(null),
      ]);
    }
  } catch (e) {
    console.error(`[admin] stats failed ${(e as Error)?.name ?? "Error"}`);
  }
  return (
    <AdminDashboard stats={stats}>
      <AdminOps integrations={integrationStatus()} errors={errors} family={family} notice={one(sp.t)} />
    </AdminDashboard>
  );
}
