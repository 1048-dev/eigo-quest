import { z } from "zod";
import { NO_LEARNER_ID, resolveLearner } from "@/lib/auth";
import { learnerMismatch } from "@/lib/auth/learnerRef";
import { isDbUp } from "@/lib/db";
import { getLesson } from "@/lib/curriculum";
import { jsonError, jsonOk, readJsonBody, withApi } from "@/lib/api/server";
import { MAX_STEP_INDEX, recordStepReach, STEP_KINDS } from "@/lib/services/stepReachService";

const Body = z.object({
  step: z.number().int().min(0).max(MAX_STEP_INDEX),
  kind: z.enum(STEP_KINDS),
  /** loop133: はじめた 子の しるし（べつの タブで きょうだいを えらんだら きろくしない） */
  learnerRef: z.string().max(40).optional(),
});

/**
 * POST /api/lessons/:n/step — レッスンの この ステップまで 来た（run16 B・/admin の「どこで 止まったか」用）。
 *  - 学習者が いない・DB が 止まっている → なにも しないで { ok: true, saved: false }（画面は 待たない・こまらない）
 *  - 1人・1レッスン・1ステップに 1行だけ
 */
export const POST = withApi<{ params: Promise<{ lessonNo: string }> }>("lesson-step", async (req, { params }) => {
  const n = Number((await params).lessonNo);
  if (!Number.isInteger(n) || !getLesson(n)) return jsonError("レッスンが みつからないよ。", 404);
  const parsed = Body.safeParse(await readJsonBody(req));
  if (!parsed.success) return jsonError("きろくを よみとれなかったよ。", 400);
  if (!(await isDbUp())) return jsonOk({ ok: true, saved: false });
  const learner = await resolveLearner({ create: false });
  if (learner.userId === NO_LEARNER_ID) return jsonOk({ ok: true, saved: false });
  // loop133: ここまで 来た きろくは「1日の 回数」の とくべつ（startedRecently）にも つかう → きょうだいの きろくに 入れない
  if (learnerMismatch(parsed.data.learnerRef, learner)) return jsonOk({ ok: true, saved: false });
  await recordStepReach(learner.userId, n, parsed.data.step, parsed.data.kind);
  return jsonOk({ ok: true, saved: true });
});
