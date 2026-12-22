/**
 * 学習者の しるし（User.id を そのまま 見せない ハッシュ）。
 *  - 改善ループ 3: レッスンの「つづきから」を きょうだいに 出さない
 *  - 改善ループ 4: レッスン・テスト・ちからだめしを はじめた 子と、きろくを おくった ときに えらばれて いる 子が おなじか。
 *    （べつの タブで きょうだいを えらぶと、まえは はじめた 子の がんばりが きょうだいの きろくに 入って いた）
 */
import { createHash } from "node:crypto";
import { jsonError } from "@/lib/api/server";
import type { ResolvedLearner } from "@/lib/auth";
import { PLAN_ENDED_KID_JA } from "@/lib/api/contracts";

/** "c…" = 保護者の お子さま・"t…" = おためし（または まだ だれでも ない） */
export const learnerRefOf = (l: ResolvedLearner) => (l.kind === "child" ? "c" : "t") + createHash("sha256").update(`lesson-resume:${l.userId}`).digest("base64url").slice(0, 16);

export const OTHER_CHILD_MESSAGE = "いまは べつの こが えらばれているよ。「だれが あそぶ？」で じぶんを えらんで、つづきから おくってね。";
export const LOGIN_GONE_MESSAGE = "ログインが きれたみたい。おうちの ひとに ログインして もらって、じぶんを えらんでから、つづきから おくってね。";

/** loop136: 無料体験が おわって プランが ない（課金 ON・resolveLearner の reason "PLAN"）→ 402 PLAN_REQUIRED。それ いがいは null */
export function planRequired(learner: ResolvedLearner): Response | null {
  return learner.kind === "none" && learner.reason === "PLAN" ? jsonError(PLAN_ENDED_KID_JA, 402, { code: "PLAN_REQUIRED" }) : null;
}

/**
 * はじめた 子と ちがう → かえす エラー（おなじ・しるしが ない〈古い 画面〉なら null）。
 * おためしで はじめた ときは くらべない: cookie の ない 端末で レッスンを じかに ひらくと、いくつもの API が おためし学習者を
 * べつべつに つくる ことが あり、きょうだいが いなくても しるしが かわる
 */
export function learnerMismatch(ref: string | undefined, learner: ResolvedLearner): Response | null {
  // loop135: 無料体験が おわった（課金 ON）。まえは 503 →「でんぱが とどかない」・おくりなおすと「ログインが きれた」
  // loop136: しるしが "t…"・ない ときも さきに 402（まえは とおって "no-learner" に 書こうと して 外部キーの エラー →「もういちど おくる」の まま）
  const plan = planRequired(learner);
  if (plan) return plan;
  if (!ref?.startsWith("c") || ref === learnerRefOf(learner)) return null;
  // DB が いっしゅん とまって だれか わからない → 「もういちど おくる」（5xx）
  if (learner.kind === "none") return jsonError("もう いっかい ためしてね。", 503);
  // loop133: 子で はじめたのに いまは おためし ＝ ログインが きれた・ログアウトした（だれも えらばれて いない）。
  // まえは「べつの こが えらばれているよ」（きょうだいが いない 家でも）
  if (learner.kind === "trial") return jsonError(LOGIN_GONE_MESSAGE, 409, { code: "LOGIN_GONE" });
  return jsonError(OTHER_CHILD_MESSAGE, 409, { code: "OTHER_CHILD" });
}
