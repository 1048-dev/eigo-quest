import { prisma } from "@/lib/db";
import { requireParent } from "@/lib/auth";
import { authFail, authOk, parseBody, tooManyAttempts, withAuthApi, WRONG_PIN_JA } from "@/lib/auth/api";
import { pinDayLimiter, pinLimiter } from "@/lib/auth/rateLimit";
import { lockPin, PIN_UNLOCK_MS } from "@/lib/auth/session";
import { VerifyPinRequestSchema } from "@/lib/api/contracts";
import { verifyParentPin } from "@/lib/services/parentService";

/** POST /api/parent/verify-pin {pin} — 「おうちの方」エリアに入る（一定時間だけ開く） */
export const POST = withAuthApi("verify-pin", async (req) => {
  const ctx = await requireParent();
  if (!ctx.parent.pinHash) return authFail("さきに保護者用の暗証番号（4けた）を決めてください。", 403, "PIN_SETUP_REQUIRED");
  const parsed = await parseBody(req, VerifyPinRequestSchema);
  if (!parsed.success) return authFail("暗証番号は数字4けたで入力してください。", 400, "INVALID_INPUT");

  const key = `pin:${ctx.parent.id}`;
  const limit = await pinLimiter.hit(key);
  if (!limit.ok) return tooManyAttempts(limit.retryAfterSec);
  // FINAL 8: 1日の 上限（24時間に 40回）。正しい PIN でも 数えなおさない（その日の 総当たりを とめる）
  const day = await pinDayLimiter.hit(key);
  if (!day.ok) return tooManyAttempts(day.retryAfterSec);
  if (!(await verifyParentPin(ctx.parent.id, parsed.data.pin))) return authFail(WRONG_PIN_JA, 401, "WRONG_PIN");

  await pinLimiter.reset(key);
  const now = new Date();
  await prisma.session.update({ where: { id: ctx.session.id }, data: { pinVerifiedAt: now } });
  return authOk({ unlockedUntil: new Date(now.getTime() + PIN_UNLOCK_MS).toISOString() });
});

/**
 * DELETE /api/parent/verify-pin — 「おうちの方」エリアを しめる（子どもの 画面に もどった とき）。
 * 改善ループ 6: まえは 10分の あいだ、端末を わたされた 子どもが 暗証番号なしで 入れた（きょうだいの 記録も 消せた）。暗証番号は いらない
 */
export const DELETE = withAuthApi("lock-pin", async () => {
  const ctx = await requireParent();
  await lockPin(ctx.session.id);
  return authOk({ unlockedUntil: null });
});
