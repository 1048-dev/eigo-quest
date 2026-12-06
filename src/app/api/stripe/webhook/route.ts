import { NextResponse } from "next/server";
import { readLimited } from "@/lib/api/readLimited";
import { isDbConnectionError } from "@/lib/api/server";
import { billingConfig } from "@/lib/billing/config";
import { handleStripeEvent, type StripeEventLike } from "@/lib/billing/service";
import { StripeApiError, verifyStripeSignature } from "@/lib/billing/stripe";
import { isDbUp, markDbDown } from "@/lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_BODY_BYTES = 1_000_000;

function json(body: Record<string, unknown>, status = 200) {
  return NextResponse.json(body, { status, headers: { "cache-control": "no-store" } });
}

/**
 * POST /api/stripe/webhook — FINAL 8: Stripe の webhook（サブスクの 状態を 保護者に 書く）。
 *  - Stripe-Signature を STRIPE_WEBHOOK_SECRET で たしかめる（ちがえば 400。何もしない）。キーが なければ 503
 *  - イベントの 中身は 信じず、サブスクを Stripe から 取りなおして 書く（じゅんばんの 入れかわり・にせの 中身に つよい）
 *  - 同じ イベントは 1回だけ（StripeEvent）。DB・Stripe が 失敗したら 5xx → Stripe が あとで 送りなおす
 * Stripe の サーバーからの リクエストなので Origin は 付かない（middleware の CSRF チェックは とおる）。合い言葉の ゲートも のぞく。
 * BILLING_ENABLED が 0 でも キーが あれば うけつける（スイッチを 切っても 申し込みずみの 家族の 状態を のこす）。
 */
export async function POST(req: Request) {
  const cfg = billingConfig();
  if (!cfg.webhookSecret || !cfg.apiReady) return json({ ok: false, code: "NOT_CONFIGURED" }, 503);
  const raw = await readLimited(req, MAX_BODY_BYTES);
  if (!raw) return json({ ok: false, code: "TOO_LARGE" }, 413);
  if (!verifyStripeSignature(raw, req.headers.get("stripe-signature"), cfg.webhookSecret)) {
    return json({ ok: false, code: "BAD_SIGNATURE" }, 400);
  }
  let event: StripeEventLike;
  try {
    const body = JSON.parse(raw.toString("utf8")) as Partial<StripeEventLike>;
    if (typeof body.id !== "string" || typeof body.type !== "string" || !body.data || typeof body.data.object !== "object" || !body.data.object) throw new Error("shape");
    event = body as StripeEventLike;
  } catch {
    return json({ ok: false, code: "BAD_REQUEST" }, 400);
  }
  if (!(await isDbUp())) return json({ ok: false, code: "OFFLINE" }, 503);
  try {
    const r = await handleStripeEvent(event, { cfg });
    return json({ ok: true, ...r });
  } catch (e) {
    if (isDbConnectionError(e)) {
      markDbDown();
      return json({ ok: false, code: "OFFLINE" }, 503);
    }
    if (e instanceof StripeApiError) {
      console.error(`[stripe-webhook] ${e.message}`);
      return json({ ok: false, code: "STRIPE_ERROR" }, 502);
    }
    console.error(`[stripe-webhook] ${(e as { name?: string } | null)?.name ?? "Error"}`);
    return json({ ok: false, code: "SERVER_ERROR" }, 500);
  }
}
