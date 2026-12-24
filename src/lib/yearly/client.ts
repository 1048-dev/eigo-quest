"use client";
/**
 * 力だめしの 画面用: サーバーと この ブラウザの きろくを まとめる。
 *  - つながっている → サーバーが 受けられるかを きめ、採点・保存する（AI 採点も サーバー）
 *  - つながらない（おためしモード）→ この ブラウザで ルール採点して localStorage に のこす。1 回だけ
 */
import { apiGet, apiRequest } from "@/lib/api/client";
import { YearlyStatusResponseSchema, YearlySubmitResponseSchema, type YearlySummaryDto } from "@/lib/api/contracts";
import { localDate } from "@/lib/domain/dates";
import { readLocalProgress } from "@/lib/offline/localProgress";
import { reachedLessonFrom } from "@/lib/library/rules";
import { testStageFor, yearlyAvailability, type YearlyAvailability } from "./availability";
import { buildResult, growthBetween, sanitizeAnswers } from "./scoring";
import { readLocalYearly, saveLocalYearly } from "./localYearly";
import type { YearlyAnswers, YearlyGrowth, YearlyResult, YearlyTest } from "./types";

export interface YearlyState {
  offline: boolean;
  stage: number;
  reachedLesson: number;
  isTrial: boolean;
  availability: YearlyAvailability;
  /** 新しい 順 */
  history: YearlySummaryDto[];
  /** loop137: 無料体験が おわって プランが ない（402 PLAN_REQUIRED）。まえは この 端末の おためしで 15分 うけて、おくる ときに はじめて わかった */
  planEnded?: boolean;
  /** 改善ループ 4: この 学習者の しるし（「つづきから」と、おくる ときの たしかめ）。つながらない ときは ない */
  learnerRef?: string;
}

const localSummary = (r: YearlyResult, i: number): YearlySummaryDto => ({
  id: `local-${i}`, stage: r.stage, takenOn: r.takenOn, scores: r.scores, total: r.total, band: r.band, scaled: r.scaled, gradedBy: r.gradedBy,
});

/** ループ 218: opts.kana = この 子が かなモード（1・2年）。オフラインでも サーバー（loop154）と おなじく ステージ1 に する */
export async function loadYearlyState(opts: { kana?: boolean } = {}): Promise<YearlyState> {
  const r = await apiGet("/api/yearly", YearlyStatusResponseSchema);
  if (r.ok && !r.data.offline) {
    return { offline: false, stage: r.data.stage, reachedLesson: r.data.reachedLesson, isTrial: r.data.isTrial, availability: r.data.availability, history: r.data.history, learnerRef: r.data.learnerRef };
  }
  const reachedLesson = reachedLessonFrom(Object.keys(readLocalProgress().lessons).map(Number));
  const local = readLocalYearly();
  return {
    ...(r.status === 402 ? { planEnded: true } : {}),
    offline: true,
    stage: opts.kana ? 1 : testStageFor(reachedLesson),
    reachedLesson,
    isTrial: true,
    availability: yearlyAvailability({ isTrial: true, takenDays: local.map((x) => x.takenOn), today: localDate(new Date()) }),
    history: local.map(localSummary),
  };
}

export type SubmitOutcome =
  | { ok: true; result: YearlyResult; growth: YearlyGrowth | null; saved: boolean; messageJa: string }
  /** retry: きろくが とどいて いない（こたえは のこって いる → もういちど おくる）。code: サーバーの わけ（OTHER_CHILD など） */
  | { ok: false; messageJa: string; retry?: boolean; code?: string };

/**
 * offline: はじめから つながって いない → この ブラウザで 採点。
 * 改善ループ 4: つながって はじめた のに とどかない・DB に 入らなかった ときは、この 端末で 採点せずに retry を かえす
 * （まえは ログインした 子の けっかも この 端末だけに のこり、保護者の ページにも 出なかった）
 */
export async function submitYearlyTest(test: YearlyTest, answers: YearlyAnswers, offline: boolean, learnerRef?: string): Promise<SubmitOutcome> {
  const scoreHere = (messageJa: string): SubmitOutcome => {
    const prev = readLocalYearly()[0];
    const result = buildResult(test, sanitizeAnswers(test, answers), localDate(new Date()));
    saveLocalYearly(result);
    return { ok: true, result, growth: prev ? growthBetween(prev, result) : null, saved: false, messageJa };
  };
  if (offline) return scoreHere("けっかは この きかいに のこしたよ（おためしモード）。");
  // AI 採点を 待つので ながめに 待つ（二重送信を さけるため リトライは しない）
  const r = await apiRequest("/api/yearly/submit", YearlySubmitResponseSchema, { method: "POST", body: JSON.stringify({ stage: test.stage, answers, learnerRef }) }, { timeoutMs: 45_000, retries: 0 });
  if (r.ok && r.data.ok && r.data.result && r.data.saved) return { ok: true, result: r.data.result as YearlyResult, growth: r.data.growth, saved: true, messageJa: r.data.messageJa };
  // loop136: 402（無料体験が おわった）も code を わたす（まえは「でんぱが とどかない」で YearlyView の PLAN_REQUIRED カードに とどかなかった）
  if (r.status === 409 || r.status === 404 || r.status === 402) return { ok: false, messageJa: r.error ?? "いまは うけられないよ。", code: r.data.code };
  return { ok: false, retry: true, messageJa: "でんぱが とどかないみたい" };
}
