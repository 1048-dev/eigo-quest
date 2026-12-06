import { currentUserId } from "@/lib/auth";
import { getRanking } from "@/lib/services/progressService";
import { publicRankingRows } from "@/lib/services/rankingPrivacy";
import { jsonOk, withOffline } from "@/lib/api/server";
import { offlineRanking } from "@/lib/offline";
import type { RankingResponse } from "@/lib/api/contracts";

/** GET /api/ranking?scope=national|friends&metric=coins|streak */
export const GET = withOffline("ranking", async (req) => {
  const u = new URL(req.url);
  const scope = u.searchParams.get("scope") === "friends" ? "friends" : "national";
  const metric = u.searchParams.get("metric") === "streak" ? "streak" : "coins";
  const me = await currentUserId();
  const rows = await getRanking(me, scope, metric);
  // FINAL 8: 全国では ほかの 子の ニックネームを かくす・userId を 出さない（src/lib/services/rankingPrivacy.ts）
  return jsonOk({ scope, metric, rows: publicRankingRows(rows, me, scope) } satisfies RankingResponse);
}, (req) => {
  const u = new URL(req.url);
  return offlineRanking(u.searchParams.get("scope") === "friends" ? "friends" : "national", u.searchParams.get("metric") === "streak" ? "streak" : "coins");
});
