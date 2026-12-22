import { prisma } from "@/lib/db";
import { requireParent } from "@/lib/auth";
import { authFail, authOk, parseBody, PIN_LOCK_HINT_JA, tooManyAttempts, withAuthApi, WRONG_PIN_JA } from "@/lib/auth/api";
import { pinDayLimiter, pinKeys, pinLimiter, pinParentDayLimiter, pinParentLimiter } from "@/lib/auth/rateLimit";
import { lockPin, PIN_UNLOCK_MS } from "@/lib/auth/session";
import { VerifyPinRequestSchema } from "@/lib/api/contracts";
import { verifyParentPin } from "@/lib/services/parentService";

/** POST /api/parent/verify-pin {pin} — 「おうちの方」エリアに入る（一定時間だけ開く） */
export const POST = withAuthApi("verify-pin", async (req) => {
  const ctx = await requireParent();
  if (!ctx.parent.pinHash) return authFail("さきに保護者用の暗証番号（4けた）を決めてください。", 403, "PIN_SETUP_REQUIRED");
  const parsed = await parseBody(req, VerifyPinRequestSchema);
  if (!parsed.success) return authFail("暗証番号は数字4けたで入力してください。", 400, "INVALID_INPUT");

  // loop139: 15分に 5回は 端末（セッション）ごと（子どもの 端末の まちがいで 保護者の 端末まで しめださない）。保護者 ぜんたいは 15分に 15回
  const keys = pinKeys(ctx.parent.id, ctx.session.id);
  const limit = await pinLimiter.hit(keys.device);
  if (!limit.ok) return tooManyAttempts(limit.retryAfterSec, PIN_LOCK_HINT_JA);
  const all = await pinParentLimiter.hit(keys.parent);
  if (!all.ok) return tooManyAttempts(all.retryAfterSec, PIN_LOCK_HINT_JA);
  // FINAL 8: 1日の 上限（24時間に 40回）。正しい PIN でも 数えなおさない（その日の 総当たりを とめる）
  // loop140: 1日 40回も 端末ごと（保護者 ぜんたいは 1日 100回）
  const day = await pinDayLimiter.hit(keys.device);
  if (!day.ok) return tooManyAttempts(day.retryAfterSec, PIN_LOCK_HINT_JA);
  const allDay = await pinParentDayLimiter.hit(keys.parent);
  if (!allDay.ok) return tooManyAttempts(allDay.retryAfterSec, PIN_LOCK_HINT_JA);
  if (!(await verifyParentPin(ctx.parent.id, parsed.data.pin))) return authFail(WRONG_PIN_JA, 401, "WRONG_PIN");

  await pinLimiter.reset(keys.device);
  await pinParentLimiter.reset(keys.parent);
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
