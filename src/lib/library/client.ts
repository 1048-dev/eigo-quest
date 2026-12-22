"use client";
/**
 * としょかんの 画面用: サーバーと この ブラウザの きろくを まとめる。
 *  - つながっている → サーバーの 到達レッスンで 解放、コインは サーバーが 付ける
 *  - つながらない（おためしモード）→ この ブラウザで クリアした レッスン（lib/offline/localProgress）で 解放、スタンプだけ
 * どちらでも スタンプ（1日1回）は この ブラウザに のこす。
 */
import { apiGet, apiPost, isUnreachable, SAVE_TIMEOUT_MS } from "@/lib/api/client";
import { LOGIN_GONE_KID_JA, PLAN_ENDED_KID_JA, LibraryRewardResponseSchema, LibraryStatusResponseSchema } from "@/lib/api/contracts";
import { COIN_RULES } from "@/lib/domain/config";
import { readLocalProgress } from "@/lib/offline/localProgress";
import { hasStampToday, readLocalLibrary, recordLocalActivity, setLibraryOwner, type LocalLibrary } from "./localLibrary";
import { reachedLessonFrom, type LibraryActivity } from "./rules";
import type { Story } from "./types";

export interface LibraryState {
  reachedLesson: number;
  offline: boolean;
  /** サーバーの コイン（おためしモードでは 0） */
  coins: number;
  /** きょうの ごほうびを もう もらったか（サーバー または スタンプ） */
  rewardedToday: boolean;
  dailyCoins: number;
  local: LocalLibrary;
  /** loop132: としょかんを ひらいた 子の しるし（ごほうびを おくる ときに かえす） */
  learnerRef?: string;
}

/** この ブラウザで クリアした レッスンから 到達レッスンを だす（おためしモード用） */
export const localReachedLesson = () => reachedLessonFrom(Object.keys(readLocalProgress().lessons).map(Number));

export async function loadLibraryState(): Promise<LibraryState> {
  const r = await apiGet("/api/library", LibraryStatusResponseSchema);
  if (r.ok && !r.data.offline) setLibraryOwner(r.data.learnerRef);
  const local = readLocalLibrary();
  if (r.ok && !r.data.offline) {
    return { reachedLesson: r.data.reachedLesson, offline: false, coins: r.data.coins, rewardedToday: r.data.rewardedToday, dailyCoins: r.data.dailyCoins, local, learnerRef: r.data.learnerRef };
  }
  return { reachedLesson: localReachedLesson(), offline: true, coins: 0, rewardedToday: hasStampToday(local), dailyCoins: COIN_RULES.libraryDaily, local };
}

export interface FinishResult {
  completed: boolean;
  /** きょう はじめて → スタンプ */
  stampedNow: boolean;
  coinsAwarded: number;
  messageJa: string;
}

/** おはなし（クイズ）・チャンツ・フリートークを おえた ときに 呼ぶ */
export async function finishActivity(activity: LibraryActivity, story: Pick<Story, "questions"> | null, offline: boolean, learnerRef?: string): Promise<FinishResult> {
  const local = recordLocalActivity(activity, story);
  if (!local.completed) {
    return { completed: false, stampedNow: false, coinsAwarded: 0, messageJa: activity.kind === "story" ? "2もん いじょう あたると スタンプが もらえるよ。もういちど よんでみよう！" : "さいごまで やると スタンプが もらえるよ。" };
  }
  const stampMsg = local.stampedNow ? "きょうの スタンプ ゲット！" : "きょうの スタンプは もう もらったよ。";
  if (offline) return { completed: true, stampedNow: local.stampedNow, coinsAwarded: 0, messageJa: `${stampMsg}（おためしモードでは コインは きろくされないよ）` };
  const body = activity.kind === "story" ? { kind: "story", id: activity.id, answers: activity.answers }
    : activity.kind === "chant" ? { kind: "chant", id: activity.id, finished: activity.finished }
      : { kind: "talk", id: activity.id, turns: activity.turns };
  const r = await apiPost("/api/library/reward", LibraryRewardResponseSchema, { ...body, learnerRef }, { timeoutMs: SAVE_TIMEOUT_MS });
  // 改善ループ 41: とどかなかった・サーバーで きろく できなかった → コインが まだの ことを いう（まえは「スタンプ ゲット！」だけで、コインは だまって なくなった）。
  // サーバーは 1日1回なので、もう 入って いた ときに もういちど やっても 2回は もらえない
  if (local.stampedNow && (isUnreachable(r) || (r.ok && !r.data.saved))) {
    return { completed: true, stampedNow: true, coinsAwarded: 0, messageJa: `${stampMsg} でんぱが とどかなくて コインは まだだよ。あとで もういちど やってみてね。` };
  }
  // loop132: べつの タブで きょうだいが えらばれて いた → コインは その 子に 入れない（サーバーが 409）
  // loop134: ログインが きれた ときは「べつの こ」と いわない
  if (r.status === 409) return { completed: true, stampedNow: local.stampedNow, coinsAwarded: 0, messageJa: r.data.code === "LOGIN_GONE" ? `${stampMsg} ${LOGIN_GONE_KID_JA}` : `${stampMsg} いまは べつの こが えらばれているよ。「だれが あそぶ？」で じぶんを えらんでね。` };
  // loop136: 無料体験が おわった（402）→ わけを いう（まえは スタンプの ことばだけで コインが だまって なくなった）
  if (r.status === 402) return { completed: true, stampedNow: local.stampedNow, coinsAwarded: 0, messageJa: `${stampMsg} ${PLAN_ENDED_KID_JA}` };
  if (!r.ok) return { completed: true, stampedNow: local.stampedNow, coinsAwarded: 0, messageJa: stampMsg };
  const coins = r.data.coinsAwarded;
  return { completed: true, stampedNow: local.stampedNow, coinsAwarded: coins, messageJa: coins > 0 ? `${stampMsg} 🪙+${coins}` : stampMsg };
}
