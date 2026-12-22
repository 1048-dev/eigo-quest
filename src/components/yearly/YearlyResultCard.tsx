"use client";
/**
 * 力だめしの 結果（保護者向けの 見かた）: 推定 CEFR バンド・英検の めやす・技能ごとの 点数・前回からの のび。
 * 子どもの 結果画面と 保護者ページの 両方で 使う。
 */
import { Gauge } from "@/components/game/StatusBoard";
import { BAND_CAN_DO_JA, BAND_CAN_DO_KANA, BAND_EIKEN_JA, BAND_EIKEN_KANA, formatDayJa, type Band } from "@/lib/yearly/labels";
import { useK, useKanaMode } from "@/lib/kana/KanaMode";
import type { SkillScores, YearlyGrowth } from "@/lib/yearly/types";

export const SKILL_JA: Record<keyof SkillScores, { label: string; icon: string; color: string }> = {
  listening: { label: "聞く", icon: "👂", color: "linear-gradient(90deg,#4cc9f0,#7be0ff)" },
  reading: { label: "読む", icon: "📖", color: "linear-gradient(90deg,#5fe39a,#b8f5a0)" },
  speaking: { label: "話す", icon: "🎤", color: "linear-gradient(90deg,#ff9f43,#ffd83a)" },
  writing: { label: "書く", icon: "✏️", color: "linear-gradient(90deg,#c77dff,#f0a6ff)" },
};
const SKILL_KEYS = Object.keys(SKILL_JA) as (keyof SkillScores)[];
/** run20 D: 小1・小2 */
export const SKILL_KANA: Record<keyof SkillScores, string> = { listening: "きく", reading: "よむ", speaking: "はなす", writing: "かく" };

export interface YearlyResultView {
  stage: number;
  takenOn: string;
  scores: SkillScores;
  total: number;
  band: string;
  scaled: SkillScores & { total: number };
  gradedBy?: string;
}

const signed = (n: number) => (n > 0 ? `+${n}` : n < 0 ? `${n}` : "±0");

/** previousExists: まえの 結果が あるか（ループ 156: ステージが さがって のびが null の とき「はじめて」と いわない。わからない ときは なにも 出さない） */
export function YearlyResultCard({ result, growth, nextOn, heading: headingProp, previousExists }: { result: YearlyResultView; growth?: YearlyGrowth | null; nextOn?: string | null; heading?: string; previousExists?: boolean }) {
  const band = result.band as Band;
  // run20 D: 小1・小2 の 子どもの 画面は かな だけ
  const kana = useKanaMode();
  // 改善ループ 127: 3〜6年は 学校で ならった 漢字だけ
  const k = useK();
  const heading = headingProp ?? k("力だめしの 結果", "ちからだめしの けっか");
  const day = (d: string) => formatDayJa(d, kana);
  return (
    <section className="space-y-3 rounded-xl border border-[var(--gold)]/50 bg-black/25 p-3" aria-label={heading}>
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="text-xs font-bold text-[var(--ink-2)]">{heading}（ステージ{result.stage}・{day(result.takenOn)}）</p>
          <p className="mt-1 font-black">
            {k("推定レベル", "めやすの レベル")} <span className="font-title text-2xl text-[var(--volt)]">{result.band}</span>
            <span className="ml-2 text-xs text-[var(--ink-2)]">めやす：{BAND_EIKEN_JA[band] ? k(BAND_EIKEN_JA[band], BAND_EIKEN_KANA[band] ?? BAND_EIKEN_JA[band]) : "—"}</span>
          </p>
        </div>
        <div className="shrink-0 text-right">
          <p className="text-xs font-bold text-[var(--ink-2)]">{k("合計", "ごうけい")}</p>
          <p className="font-title text-2xl tabular-nums">{result.total}<span className="text-xs">{k("点", "てん")}</span></p>
        </div>
      </div>
      {BAND_CAN_DO_JA[band] && <p className="text-xs text-[var(--ink-2)]">このレベルの めやす：{k(BAND_CAN_DO_JA[band], BAND_CAN_DO_KANA[band] ?? BAND_CAN_DO_JA[band])}</p>}

      <div className="space-y-2">
        {SKILL_KEYS.map((s) => (
          <Gauge
            key={s}
            label={`${SKILL_JA[s].icon} ${k(SKILL_JA[s].label, SKILL_KANA[s])}`}
            value={result.scores[s]}
            max={100}
            color={SKILL_JA[s].color}
            right={`${result.scores[s]}${k("点", "てん")}${growth ? `（${signed(growth.delta[s])}）` : ""}`}
          />
        ))}
      </div>

      {growth ? (
        <div className="rounded-lg bg-[var(--ok)]/10 p-2 text-xs">
          <p className="font-black">
            {k("前回", "まえの かい")}（{day(growth.previousTakenOn)}・ステージ{growth.previousStage}・{growth.previousBand}）からの のび：
            ちから スコア {signed(growth.delta.total)}
            {growth.bandSteps > 0 && <span className="ml-1 text-[var(--ok)]">レベル {growth.bandSteps} {k("段", "だん")} アップ！</span>}
          </p>
          <p className="mt-0.5 text-[var(--ink-2)]">{k("（ ）の 数字は 技能ごとの ちから スコアの さ。ステージが ちがっても くらべられる 目もりです。", "（ ）の すうじは それぞれの ちから スコアの さ。ステージが ちがっても くらべられる めもりです。")}</p>
        </div>
      ) : previousExists ? (
        <p className="text-xs text-[var(--ink-2)]">{k("まえの 力だめしと ステージが ちがう ので、こんかいは のびを くらべません。", "まえの ちからだめしと ステージが ちがう ので、こんかいは のびを くらべません。")}</p>
      ) : previousExists === false ? (
        <p className="text-xs text-[var(--ink-2)]">{k("はじめての 力だめしです。来年の 結果と くらべて のびを 表示します。", "はじめての ちからだめしです。らいねんの けっかと くらべて のびを ひょうじ します。")}</p>
      ) : null}
      <p className="text-[11px] leading-relaxed text-[var(--ink-2)]">
        ちから スコア {result.scaled.total}・{result.gradedBy === "ai" ? k("話す・書くは AI が 採点", "はなす・かくは AI が さいてん") : k("話す・書くは かんたんな 自動採点", "はなす・かくは かんたんな じどう さいてん")}。
        {k("推定レベルは このアプリの 力だめしからの めやすで、検定の 合格を 保証するものでは ありません。", "めやすの レベルは この アプリの ちからだめしからの めやすで、けんていの ごうかくを やくそく する ものでは ありません。")}
        {nextOn ? k(` つぎは ${formatDayJa(nextOn)} から 受けられます。`, ` つぎは ${formatDayJa(nextOn, true)} から うけられます。`) : ""}
      </p>
    </section>
  );
}
