import { authOk, withAuthApi } from "@/lib/auth/api";
import { currentTrialLearner } from "@/lib/auth/trialLearner";
import { resolveLearner } from "@/lib/auth";
import { ACCOUNT_MARK_COOKIE } from "@/lib/auth/accountMark";
import { TRIAL_COOKIE } from "@/lib/auth/client";
import type { TrialStatusResponse } from "@/lib/api/contracts";
import { getTrialStatus } from "@/lib/services/trialCarryService";

const NONE = { hasProgress: false, ref: null, lessons: 0, tests: 0, coins: 0 };

/**
 * GET /api/trial — この端末の おためし学習者（DB）に ひきつげる きろくが あるか（run5 Phase 1）。
 * cookie を読むだけ（おためし学習者を つくらない・書かない）。DB 停止時は「なし」。
 */
export const GET = withAuthApi("trial-status", async () => {
  const trial = await currentTrialLearner();
  const status = await getTrialStatus(trial?.id ?? null);
  return authOk({ ...status } satisfies Omit<TrialStatusResponse, "ok" | "success" | "messageJa">);
}, { offline: () => NONE });

/**
 * POST /api/trial — run19 QA:「おためしで あそぶ」で マップへ 行く まえに、おためし学習者を 1 回だけ つくる（cookie を 入れる）。
 * まえは マップを ひらいた ときの いくつもの API が cookie なしで 同時に とどき、それぞれが おためし学習者を つくって いた
 * （DB に 空の 学習者が ふえ、ブラウザの cookie も あとから かわった）。保護者の お子さまが えらばれて いれば つくらない。
 */
const startTrialApi = withAuthApi("trial-start", async () => {
  const learner = await resolveLearner({ create: true });
  return authOk({ kind: learner.kind });
}, { offline: () => ({ kind: "none" }) });

/**
 * スタート画面の ボタンは <form method="post" action="/api/trial">（JS が まだ 読めて いない ときに おしても すすむ）。
 * フォームから きた ときは 303 で /map へ（cookie は そのまま わたす・「おためしを えらんだ」しるし eq_trial も）。
 */
export async function POST(req: Request, ctx: unknown): Promise<Response> {
  const res = await startTrialApi(req, ctx);
  const mark = `${TRIAL_COOKIE}=1; Path=/; Max-Age=${60 * 60 * 24 * 365}; SameSite=Lax`;
  if (!(req.headers.get("content-type") ?? "").startsWith("application/x-www-form-urlencoded")) {
    // 改善ループ 25: iPhone の Safari は、画面（JS）が 入れた cookie を 7日で けす → 1週間 あけて ひらくと スタート画面に もどって いた。サーバーからも 入れる
    if (res.ok) res.headers.append("set-cookie", mark);
    return res;
  }
  const headers = new Headers({ location: "/map", "cache-control": "no-store" });
  for (const c of res.headers.getSetCookie()) headers.append("set-cookie", c);
  headers.append("set-cookie", mark);
  // おためしを えらんだ → 「ログインして ください」には もどさない
  headers.append("set-cookie", `${ACCOUNT_MARK_COOKIE}=; Path=/; Max-Age=0; SameSite=Lax`);
  return new Response(null, { status: 303, headers });
}
