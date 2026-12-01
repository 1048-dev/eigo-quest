import { isLineLoginConfigured } from "@/lib/auth/line";
import { cronSecret } from "@/lib/cron";
import { isDbUp } from "@/lib/db";
import { canPush, lineMessagingConfig } from "@/lib/line/messaging";
import { mailConfig } from "@/lib/mail";
import { WORKBOOKS } from "@/lib/report/workbooks";
import { siteAccessPassword } from "@/lib/siteGate";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export interface HealthReport {
  ok: boolean;
  time: string;
  db: { configured: boolean; reachable: boolean };
  /**
   * run16 A: PDF の 置き場所。外の 置き場所（Vercel Blob・S3）は 使わない。
   *  - driver "static": ワークブックは デプロイに 入れた しずかな ファイル（public/workbooks）・学習レポートは ひらいた ときに 作る
   *  - workbooks: デプロイに 入っている ワークブックの 数（0 なら configured / reachable も false）
   */
  storage: { driver: "static"; configured: boolean; reachable: boolean; persistent: boolean; workbooks: number; reports: "on-demand" };
  line: { login: boolean; messaging: boolean; webhook: boolean };
  mail: { provider: string; deliverable: boolean };
  cron: { configured: boolean };
  /** run13: 試験公開の 合い言葉ゲートが 動いているか（合い言葉そのものは 出さない） */
  gate: { enabled: boolean };
}

/**
 * GET /api/health — 動いているかの確認（公開。秘密・パス・ホスト名は出さない。「設定されているか」と「つながるか」だけ）。
 * DB に つながり、ワークブックが デプロイに 入って いれば 200、どちらかが だめなら 503。
 */
export async function GET(): Promise<Response> {
  const dbConfigured = !!process.env.DATABASE_URL?.trim();
  const dbUp = dbConfigured ? await isDbUp() : false;
  const workbooks = WORKBOOKS.length;
  const lineCfg = lineMessagingConfig();
  const mail = mailConfig();
  const body: HealthReport = {
    ok: dbUp && workbooks > 0,
    time: new Date().toISOString(),
    db: { configured: dbConfigured, reachable: dbUp },
    storage: { driver: "static", configured: workbooks > 0, reachable: workbooks > 0, persistent: true, workbooks, reports: "on-demand" },
    line: { login: isLineLoginConfigured(), messaging: canPush(lineCfg), webhook: !!lineCfg.channelSecret },
    mail: { provider: mail.provider, deliverable: mail.provider !== "outbox" },
    cron: { configured: !!cronSecret() },
    gate: { enabled: !!siteAccessPassword() },
  };
  return Response.json(body, { status: body.ok ? 200 : 503, headers: { "cache-control": "no-store", "x-robots-tag": "noindex" } });
}
