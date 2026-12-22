import { z } from "zod";
import { resolveLearner } from "@/lib/auth";
import { learnerRefOf, planRequired } from "@/lib/auth/learnerRef";
import { toPublic } from "@/lib/curriculum/questions";
import { startTest } from "@/lib/services/progressService";
import { jsonError, jsonOk, readJsonBody, withOffline } from "@/lib/api/server";
import { offlineTestStart } from "@/lib/offline/tests";
import type { TestStartResponse } from "@/lib/api/contracts";
import { e2eAnswersOf } from "@/lib/offline/tests";

const Body = z.object({
  arenaMode: z.enum(["MIXED", "LISTENING", "SPEAKING", "WRITING"]).optional().catch(undefined),
  reviewAlertId: z.string().optional().catch(undefined),
  // loop142: サーバーの DB が とまった ときの 出題（offlineTestStart）だけ つかう。ふつうの 出題は サーバーが きめる（kanaForUser）
  kana: z.boolean().optional().catch(undefined),
}).catch({});

/** POST /api/tests/:id/start — 出題（正解は伏せて返す）。body: { arenaMode?, reviewAlertId? } */
export const POST = withOffline<{ params: Promise<{ assessmentId: string }> }>("test-start", async (req, { params }) => {
  const body = Body.parse(await readJsonBody(req));
  const learner = await resolveLearner({ create: true });
  // loop137: プランが おわって だれも えらべない → さきに 402（まえは "no-learner" で ひらき、15分 やって おくる ときに はじめて わかった）
  const plan = planRequired(learner);
  if (plan) return plan;
  const { userId } = learner;
  const r = await startTest(userId, (await params).assessmentId, body);
  if (!r.ok) return jsonError(r.reasonJa ?? "テストを はじめられなかったよ。", 403);
  return jsonOk({ learnerRef: learnerRefOf(learner), assessment: r.assessment, seed: r.seed, kana: r.kana, questions: r.questions.map(toPublic), ...e2eAnswersOf(r.questions) } satisfies TestStartResponse);
}, async (req, { params }) => offlineTestStart((await params).assessmentId, Body.parse(await readJsonBody(req))));
