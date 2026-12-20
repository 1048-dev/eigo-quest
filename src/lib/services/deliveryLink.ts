/**
 * 改善ループ 103: LINE の「PDFをひらく」（/d/<token>）で DB を さがす。
 *
 * なぜ: まえは さきに isDbUp()（さいしょは 6 秒で 見きる）を 見て いた。このページは めったに ひらかれないので いつも コールドスタートで、
 *   本番の 確認（verify:prod）では 3 回 つづけて「ただいま表示できません」に なった（すぐ あとに ひらくと ちゃんと 出る）。
 *   保護者が LINE から ひらく ときも おなじ。→ 見きらずに じかに さがし、つながらない エラーの ときだけ 1 回 まって やりなおす。
 *   つながらない エラー いがい（こわれた 行 など）は まえと おなじく「リンクが使えません」。
 */
import { isDbConnectionError } from "@/lib/api/server";
import { markDbDown } from "@/lib/db";
import { findDeliveryByToken, type DeliveryView } from "@/lib/services/monthlyDeliveryService";

export type DeliveryLookup = { state: "ok"; view: DeliveryView } | { state: "gone" } | { state: "down" };

const sleep = (ms: number) => new Promise<void>((ok) => setTimeout(ok, ms));

export async function lookupDeliveryLink(
  token: string,
  { find = findDeliveryByToken, wait = sleep, retryMs = 1_500 }: { find?: (t: string) => Promise<DeliveryView | null>; wait?: (ms: number) => Promise<void>; retryMs?: number } = {},
): Promise<DeliveryLookup> {
  if (!process.env.DATABASE_URL) return { state: "down" };
  for (let i = 0; i < 2; i++) {
    try {
      const view = await find(token);
      return view ? { state: "ok", view } : { state: "gone" };
    } catch (e) {
      if (!isDbConnectionError(e)) {
        console.error(`[download] lookup ${(e as { name?: string } | null)?.name ?? "Error"}`);
        return { state: "gone" };
      }
      if (i === 0) await wait(retryMs);
    }
  }
  markDbDown();
  return { state: "down" };
}
