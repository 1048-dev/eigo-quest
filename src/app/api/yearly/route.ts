import { resolveLearner } from "@/lib/auth";
import { learnerRefOf, planRequired } from "@/lib/auth/learnerRef";
import { getYearlyStatus } from "@/lib/services/yearlyService";
import { jsonOk, withOffline } from "@/lib/api/server";
import type { YearlyStatusResponse } from "@/lib/api/contracts";

/**
 * GET /api/yearly — 力だめしの じょうたい（受ける ステージ・受けられるか・これまでの 結果）。
 * DB が 止まっていれば offline:true（画面は この ブラウザの きろくで きめる・おためしは 1 回）。
 */
export const GET = withOffline("yearly", async () => {
  const learner = await resolveLearner({ create: true });
  // loop137: プランが おわって だれも えらべない → さきに 402（まえは "no-learner" で ひらき、15分 やって おくる ときに はじめて わかった）
  const plan = planRequired(learner);
  if (plan) return plan;
  const { userId } = learner;
  const s = await getYearlyStatus(userId);
  return jsonOk({ ...s, learnerRef: learnerRefOf(learner) } satisfies YearlyStatusResponse);
}, () => ({ stage: 1, reachedLesson: 0, isTrial: true, availability: { available: true }, history: [] } satisfies YearlyStatusResponse));
