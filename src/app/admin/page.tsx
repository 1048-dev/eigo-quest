import type { Metadata } from "next";
import { cookies } from "next/headers";
import { notFound } from "next/navigation";
import { ADMIN_COOKIE, adminPassword, verifyAdminCookie } from "@/lib/admin/auth";
import { isDbUp } from "@/lib/db";
import { getAdminStats, type AdminStats } from "@/lib/services/adminStatsService";
import { AdminDashboard, AdminLogin } from "@/components/admin/AdminDashboard";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";
export const metadata: Metadata = { title: "運営ページ | 英語クエスト", robots: { index: false, follow: false } };

/**
 * /admin（run16 B）— 運営の ための 読むだけの ページ。ADMIN_PASSWORD で 守る（サイトの 合い言葉の 内側）。
 *  ご家庭・お子さまの 数、毎日 あそんだ お子さま、1日の レッスン完了、お子さまごとの 進み（記号と ニックネームだけ）、
 *  どこで 止まったか（ステップごと）、「いってみよう」の 成功率、ご意見の 一覧。
 */
export default async function AdminPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const password = adminPassword();
  if (!password) notFound();
  const store = await cookies();
  if (!(await verifyAdminCookie(store.get(ADMIN_COOKIE)?.value, password))) {
    const e = (await searchParams).e;
    return <AdminLogin notice={e === "wrong" ? "wrong" : e === "many" ? "many" : null} />;
  }
  let stats: AdminStats | null = null;
  try {
    if (await isDbUp()) stats = await getAdminStats();
  } catch (e) {
    console.error(`[admin] stats failed ${(e as Error)?.name ?? "Error"}`);
  }
  return <AdminDashboard stats={stats} />;
}
