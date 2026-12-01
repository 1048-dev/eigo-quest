/**
 * run16 B: GET /guide — おためしの ご家庭むけ「ご利用ガイド」。
 * 合い言葉を 入れる 前に 読めるよう ゲートの 外（isGateExempt）。外の ファイルを 使わない 1 枚の HTML（src/lib/guide/guideHtml.ts）。
 */
import { GUIDE_PAGE_HEADERS, guidePageHtml } from "@/lib/guide/guideHtml";

export const dynamic = "force-static";

export function GET(): Response {
  return new Response(guidePageHtml(), { status: 200, headers: GUIDE_PAGE_HEADERS });
}
