import { currentParent, NO_LEARNER_ID, resolveLearner } from "@/lib/auth";
import { clientIp, feedbackLimiter } from "@/lib/auth/rateLimit";
import { isSameOrigin } from "@/lib/auth/origin";
import { isDbUp, markDbDown } from "@/lib/db";
import { FEEDBACK_NOT_SAVED_JA, FEEDBACK_THANKS_JA, saveFeedback } from "@/lib/services/feedbackService";
import { isDbConnectionError, jsonError, jsonOk, readJsonBody, withApi } from "@/lib/api/server";
import { FeedbackRequestSchema, type FeedbackResponse } from "@/lib/api/contracts";

/**
 * POST /api/feedback — 保護者の「ご意見」（run16 B）。
 *  - 自由記述 か 評価（1〜5）の どちらかが あれば 保存。おなじ clientId は 1件だけ（冪等）
 *  - 場所: 画面（parent / lesson_end）・パス・レッスン番号・端末の 種類。ログイン中の 保護者と その ときの 学習者の id を のこす
 *  - DB が 止まっている → { ok: true, saved: false }（画面は 入力を のこして もう一度 送れる）
 *  - 形が おかしい → 400 ／ 送りすぎ → 429 ／ ほかの サイトから → 403
 * おためし（ログインなし）でも 送れる（学習者を あたらしく つくらない）。
 */
export const POST = withApi("feedback", async (req) => {
  if (!isSameOrigin(req)) return jsonError("このリクエストは受け付けられません。ページを開き直してください。", 403, { code: "BAD_ORIGIN" });
  const parsed = FeedbackRequestSchema.safeParse(await readJsonBody(req));
  if (!parsed.success) return jsonError("ご意見の内容か評価のどちらかを入力してください。", 400, { code: "INVALID" });
  const limit = await feedbackLimiter.hit(clientIp(req));
  if (!limit.ok) return jsonError("送信が続いています。少し時間をおいてからお試しください。", 429, { code: "RATE_LIMITED", retryAfterSec: limit.retryAfterSec });

  let res: FeedbackResponse;
  try {
    if (!(await isDbUp())) throw new Error("database is down");
    const parent = await currentParent();
    const learner = await resolveLearner({ create: false });
    await saveFeedback(parsed.data, {
      parentId: parent?.parent.id ?? null,
      userId: learner.userId === NO_LEARNER_ID ? null : learner.userId,
      userAgent: req.headers.get("user-agent"),
    });
    res = { ok: true, saved: true, messageJa: FEEDBACK_THANKS_JA };
  } catch (e) {
    if (isDbConnectionError(e)) markDbDown();
    const err = e as { name?: string; code?: string } | null;
    console.error(`[api:feedback] not saved ${err?.name ?? "Error"}${err?.code ? ` (${err.code})` : ""}`);
    res = { ok: true, saved: false, messageJa: FEEDBACK_NOT_SAVED_JA };
  }
  return jsonOk(res);
});
