"use client";
/**
 * 年に1回の 力だめしの 画面（/yearly が データを 読んだ あとに 描く。run7 P-yearly）。
 * run10 P3: ページから 分けた（npm run check:render が 5 ステージ ぜんぶの 画面を サーバーで 描いて たしかめる）。
 *  はじめに → 👂 聞く → 📖 読む → 🎤 話す（AI の キャラクターと）→ ✏️ 書く → 採点 → 結果（保護者向けの 見かたも）
 *  - 受ける ステージは 到達レッスンで きまる。問題は その ステージの JSON だけ あとから 読む
 *  - 1 年に 1 回（おためしは 1 回）。採点は サーバー（話す・書くは AI、つかえない ときは ルール）。
 *    つながらない おためしモードでは この ブラウザで ルール採点して のこす
 */
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { stopSpeech } from "@/lib/speech/tts";
import Link from "next/link";
import { OfflineNote } from "@/components/common/OfflineNote";
import { OnlineRetry } from "@/components/common/OnlineRetry";
import { OtherChildCard } from "@/components/common/OtherChildCard";
import { clearYearlyResume, loadYearlyResume, saveYearlyResume, type YearlyResume } from "@/lib/offline/testResume";
import { StandingFigure } from "@/components/characters/StandingArt";
import { EmmaResult } from "@/components/lesson/EmmaReact";
import { ChoiceQuestion } from "@/components/yearly/ChoiceQuestion";
import { SpeakingTask } from "@/components/yearly/SpeakingTask";
import { WritingTaskView } from "@/components/yearly/WritingTaskView";
import { YearlyResultCard } from "@/components/yearly/YearlyResultCard";
import { formatDayJa } from "@/lib/yearly/availability";
import { loadYearlyState, submitYearlyTest, type SubmitOutcome, type YearlyState } from "@/lib/yearly/client";
import { yearlySpec } from "@/lib/yearly/spec";
import type { YearlyAnswers, YearlyTest } from "@/lib/yearly/types";
import { useK, useKanaMode, useKanaModeValue } from "@/lib/kana/KanaMode";
import { contentJaForChild } from "@/lib/kana/gradeKanji";
import { aiJaForChild } from "@/lib/kana/gradeKanji";
import { useGradeJa } from "@/lib/kana/useGradeJa";

/** loop136: ふりかえりの コメントに その 子が まだ ならって いない 漢字が ある ときの かわり（かなだけ） */
export const YEARLY_COMMENT_KANA_JA = "がんばったね！";
/** loop136: 力だめしの ステージ（L420〜 で 2）では なく その 子の 学年で コメントを えらぶ（まえは 2年の 子に「よく 書けたね」・AI の 漢字） */
/** loop137: 力だめしの レベルの きごう（A1 → A2）は 5・6年 だけ（学年が わからない ときは かなモード で なければ 出す） */
export const showLevelMark = (kana: boolean, schoolGrade: number | null | undefined): boolean => !kana && (schoolGrade == null || schoolGrade >= 5);
// loop148: toGrade（小3〜6 の よみ）を さきに（まえは まだ ならって いない 漢字 1 語で AI の コメントが きまった 文に なった）
export const yearlyCommentFor = (s: string | undefined, kana: boolean, schoolGrade: number | null | undefined, toGrade?: (t: string) => string): string => (s ? aiJaForChild(toGrade ? toGrade(s) : s, kana, schoolGrade) ?? YEARLY_COMMENT_KANA_JA : "");
import { useKeepAwake } from "@/lib/device/away";

export type YearlyPhase = "intro" | "listening" | "reading" | "speaking" | "writing" | "submitting" | "result";
type Phase = YearlyPhase;
const SECTION: Record<"listening" | "reading" | "speaking" | "writing", { icon: string; ja: string }> = {
  listening: { icon: "👂", ja: "きく" },
  reading: { icon: "📖", ja: "よむ" },
  speaking: { icon: "🎤", ja: "はなす" },
  writing: { icon: "✏️", ja: "かく" },
};
const ORDER = ["listening", "reading", "speaking", "writing"] as const;

/** 改善ループ 125: 「（…）」を ひとかたまり（inline-block）に して、かっこの 中で 行が かわらない ように（ながい ときは かたまりの 中で おりかえす） */
export function keepParens(text: string): ReactNode {
  const parts = text.split(/(（[^（）]*）)/).filter(Boolean);
  if (parts.length === 1) return text;
  return parts.map((p, i) => (p.startsWith("（") ? <span key={i} className="inline-block">{p}</span> : p));
}

const emptyAnswers = (): YearlyAnswers => ({ choices: {}, speaking: {}, writingText: "", writingWords: [] });

/** initial: はじめの 状態（npm run check:render が とちゅう・結果の 画面を サーバーで 描くため。ふだんは わたさない） */
export interface YearlyViewInitial {
  phase?: YearlyPhase;
  idx?: number;
  answers?: YearlyAnswers;
  outcome?: SubmitOutcome;
}

/** loop132: とっておいた きいた 回数（こわれた 値は すてる） */
export function cleanPlays(v: unknown): Record<string, number> {
  if (!v || typeof v !== "object" || Array.isArray(v)) return {};
  return Object.fromEntries(Object.entries(v as Record<string, unknown>).filter(([, n]) => typeof n === "number" && Number.isInteger(n) && n >= 0 && n <= 9).slice(0, 100)) as Record<string, number>;
}

export function YearlyView({ state: stateAtStart, test, initial }: { state: YearlyState; test: YearlyTest; initial?: YearlyViewInitial }) {
  const [state, setState] = useState<YearlyState>(stateAtStart);
  const [phase, setPhase] = useState<Phase>(initial?.phase ?? "intro");
  const [idx, setIdx] = useState(initial?.idx ?? 0);
  const [answers, setAnswers] = useState<YearlyAnswers>(initial?.answers ?? emptyAnswers);
  // loop131: 聞く 問題の きいた 回数（もどっても へらない）
  const [plays, setPlays] = useState<Record<string, number>>({});
  const [outcome, setOutcome] = useState<SubmitOutcome | null>(initial?.outcome ?? null);
  // run20 D: 小1・小2 の 子どもは かな だけ
  const kana = useKanaMode();
  const schoolGrade = useKanaModeValue().schoolGrade;
  // loop147: 小3〜6 は まだ ならって いない 漢字の ある ことばを よみに（見せる 文だけ・声は 英語）
  const gradeJa = useGradeJa();
  // 改善ループ 127: 3〜6年は 学校で ならった 漢字だけ（まえは かなか 漢字かの 2つ だけで、3年にも「結果」「段階」など）
  const k = useK();
  const day = (d: string) => formatDayJa(d, kana);

  // 改善ループ 4:「つづきから」（20〜40分 かかるのに、読みなおすと はじめの 画面に もどって いた）。この 端末に 2日
  const ref = state.offline ? "local" : state.learnerRef;
  const [resume, setResume] = useState<YearlyResume | null>(() => (initial || !ref || !stateAtStart.availability.available ? null
    : loadYearlyResume({ ref, stage: test.stage, lengths: { listening: test.listening.length, reading: test.reading.length, speaking: test.speaking.prompts.length, writing: 1 } })));
  useEffect(() => {
    if (!initial && ref && (phase === "listening" || phase === "reading" || phase === "speaking" || phase === "writing")) saveYearlyResume({ ref, stage: test.stage, phase, idx, answers, plays });
  }, [initial, ref, test.stage, phase, idx, answers, plays]);

  // つぎの 問題・けっか・「もういちど おくる」は いちばん 上から（下の ボタンを おした 場所の ままだと、はじめが 画面の 外）
  const screen = `${phase}-${idx}`;
  const lastScreen = useRef(screen);
  useEffect(() => {
    if (lastScreen.current === screen) return;
    lastScreen.current = screen;
    window.scrollTo({ top: 0 });
  }, [screen]);

  // テストの とちゅうで ページを とじそうに なったら たしかめる
  const inProgress = phase === "listening" || phase === "reading" || phase === "speaking" || phase === "writing";
  useKeepAwake(inProgress);
  useEffect(() => {
    if (!inProgress) return;
    const h = (e: BeforeUnloadEvent) => { e.preventDefault(); };
    window.addEventListener("beforeunload", h);
    return () => window.removeEventListener("beforeunload", h);
  }, [inProgress]);

  const passages = useMemo(() => new Map((test.passages ?? []).map((p) => [p.id, p])), [test]);
  const spec = yearlySpec(test.stage);

  const begin = () => { clearYearlyResume(ref); setResume(null); setAnswers(emptyAnswers()); setPlays({}); setIdx(0); setPhase("listening"); };

  const sectionLength = (p: Phase) => p === "listening" ? test.listening.length : p === "reading" ? test.reading.length : p === "speaking" ? test.speaking.prompts.length : 1;

  const submit = async (opts: { again?: boolean } = {}) => {
    setPhase("submitting");
    stopSpeech();
    const r = await submitYearlyTest(test, answers, state.offline, state.learnerRef);
    // まえに おくった ぶんが とどいて いて 返事だけ きえた →「もう うけた」に なる。きろくされた けっかを 見せる
    if (!r.ok && opts.again && (r.code === "WAIT" || r.code === "TRIAL_USED")) {
      const s = await loadYearlyState({ kana });
      if (!s.offline && s.history.length > 0) { clearYearlyResume(ref); setResume(null); setState(s); setPhase("intro"); return; }
    }
    if (r.ok) { clearYearlyResume(ref); setResume(null); }
    setOutcome(r);
    setPhase("result");
    if (r.ok) setState(await loadYearlyState({ kana }));
  };

  const next = () => {
    stopSpeech();
    if (idx + 1 < sectionLength(phase)) { setIdx(idx + 1); return; }
    const i = ORDER.indexOf(phase as (typeof ORDER)[number]);
    if (i >= 0 && i < ORDER.length - 1) { setPhase(ORDER[i + 1]); setIdx(0); return; }
    void submit();
  };
  const back = () => {
    stopSpeech();
    if (idx > 0) setIdx(idx - 1);
  };

  // ---------------------------------------------------------------- はじめに
  if (phase === "intro" && resume) {
    return (
      <div className="card rpg-rivets p-6 text-center" data-testid="yearly-resume">
        <div className="flex justify-center" aria-hidden><StandingFigure id="birimo" mood="excited" height={110} /></div>
        <h1 className="font-title mt-2 text-2xl text-[var(--gold-dark)]">おかえり！</h1>
        <p className="mt-2 font-bold">ちからだめしは「{SECTION[resume.phase].ja}」まで すすんでいるよ。</p>
        <button className="btn btn-coin mt-4 w-full" data-testid="yearly-resume-go" onClick={() => { setAnswers({ ...emptyAnswers(), ...resume.answers }); setPlays(cleanPlays(resume.plays)); setIdx(resume.idx); setPhase(resume.phase); setResume(null); }}>つづきから ▶</button>
        <button className="btn btn-primary mt-3 w-full" onClick={() => { clearYearlyResume(ref); setResume(null); }}>はじめから</button>
        <Link href="/map" className="mt-4 inline-block text-sm font-bold text-[var(--ink-2)] underline underline-offset-4">マップへ もどる</Link>
      </div>
    );
  }
  if (phase === "intro") {
    const last = state.history[0];
    return (
      <div className="space-y-4">
        <OfflineNote show={state.offline} note="けっかは この きかいに のこるよ" />
        <Link href="/map" className="-my-2 inline-flex min-h-10 items-center text-sm font-bold text-[var(--on-dark-2)] underline">◀ マップ</Link>
        <header className="card rpg-rivets p-5 text-center">
          <p className="text-5xl" aria-hidden>🏆</p>
          <h1 className="font-title text-2xl">{k("年に1回の 力だめし", "1ねんに 1かいの ちからだめし")}</h1>
          <p className="mt-1 text-sm text-[var(--ink-2)]">{/* loop137: 題の「力」も 学年で（ステージ2〜5 の JSON は 漢字・1・2年の 子に そのまま 出て いた） */}{k(test.titleJa, `ステージ${test.stage} の ちからだめし`)}{/* 改善ループ 1: 1〜4年には レベルの きごう（Pre-A1 → A1）を 出さない（おうちの方の ページに ある）。loop137: かなモードは 1・2年 だけ なので 3・4年にも 出て いた → 学年で */}{showLevelMark(kana, schoolGrade) ? `（${test.levelJa}）` : ""} <span className="inline-block whitespace-nowrap">（やく {test.minutes} ぷん）</span></p>
        </header>

        {state.availability.available ? (
          <div className="card space-y-3 p-5">
            <div className="flex items-end gap-3">
              <span className="lt-hide shrink-0"><StandingFigure id={test.character} pose="wave" height={120} /></span>
              <p className="flex-1 rounded-2xl bg-[var(--surface)] p-3 text-sm font-bold">
                {/* 改善ループ 125: はじめての 子（はじめて 2か月 など）に「1ねんで どれだけ のびたか」は あわない → いまの ちからを はかって、1年ごに くらべる */}
                {last
                  ? k("1年で どれだけ のびたか、たしかめよう！ むずかしい 問題が あっても だいじょうぶ。わかる ところを ぜんぶ やってみてね。", "1ねんで どれだけ のびたか、たしかめよう！ むずかしい もんだいが あっても だいじょうぶ。わかる ところを ぜんぶ やってみてね。")
                  : k("いまの 力を たしかめよう！ 1年ごに もういちど うけると、どれだけ のびたか わかるよ。むずかしい 問題が あっても だいじょうぶ。わかる ところを ぜんぶ やってみてね。", "いまの ちからを たしかめよう！ 1ねんごに もういちど うけると、どれだけ のびたか わかるよ。むずかしい もんだいが あっても だいじょうぶ。わかる ところを ぜんぶ やってみてね。")}
              </p>
            </div>
            <ul className="lt-col-grid grid grid-cols-2 gap-2 text-sm">
              {ORDER.map((s) => (
                <li key={s} className="rounded-xl bg-black/25 p-2">
                  <span className="block font-black">{SECTION[s].icon} {SECTION[s].ja}</span>
                  <span className="block text-xs text-[var(--ink-2)]">
                    {/* 改善ループ 125: 「（🔊で／きける）」と かっこの 中で 切れた → かっこは ひとかたまり */}
                    {/* 改善ループ 128: ステージ2 からの「絵の 説明」「意見文」なども 学年の 漢字（k）。まえは どの 子にも 漢字の まま */}
                    {keepParens(s === "listening" ? `${test.listening.length}もん・${k(spec.formatJa.listening, spec.formatKana.listening)}` : s === "reading" ? `${test.reading.length}もん・${k(spec.formatJa.reading, spec.formatKana.reading)}` : k(spec.formatJa[s], spec.formatKana[s]))}
                  </span>
                </li>
              ))}
            </ul>
            <ul className="list-disc space-y-1 pl-5 text-xs text-[var(--ink-2)]">
              <li>{k("聞く 問題は 2 かいまで きけるよ。音が でるように してね。", "きく もんだいは 2 かいまで きけるよ。おとが でるように してね。")}</li>
              <li>{k("話す 問題は マイクを つかうよ（つかえない ときは 入力できるよ）。", "はなす もんだいは マイクを つかうよ（つかえない ときは こえに だして つぎへ すすんでね）。")}</li>
              <li>{state.isTrial ? k("おためしでは 1 かいだけ 受けられるよ。", "おためしでは 1 かいだけ うけられるよ。") : k("受けられるのは 1 年に 1 かい。さいごに「おわり」を おすと きろくされるよ。", "うけられるのは 1 ねんに 1 かい。さいごに「おわり」を おすと きろく されるよ。")}</li>
            </ul>
            <button className="btn btn-coin w-full text-lg" onClick={begin}>はじめる ▶</button>
          </div>
        ) : (
          <div className="card space-y-3 p-5">
            <p className="font-black">
              {state.availability.reason === "TRIAL_USED"
                ? k("おためしでは 力だめしは 1 かいだけ。つづきは おうちの 人が とうろく すると 1 年に 1 かい 受けられるよ。", "おためしでは ちからだめしは 1 かいだけ。つづきは おうちの ひとが とうろく すると 1 ねんに 1 かい うけられるよ。")
                : k(`つぎの 力だめしは ${formatDayJa(state.availability.nextOn)} から 受けられるよ。それまで レッスンと としょかんで ちからを ためよう！`, `つぎの ちからだめしは ${day(state.availability.nextOn)} から うけられるよ。それまで レッスンと としょかんで ちからを ためよう！`)}
            </p>
            {last && <YearlyResultCard result={last} heading={k("さいしんの 結果", "さいしんの けっか")} nextOn={state.availability.reason === "WAIT" ? state.availability.nextOn : null} />}
            <Link href="/map" className="btn btn-primary w-full">マップへ もどる</Link>
          </div>
        )}

        {state.history.length > 1 && (
          <details className="card p-4 text-sm">
            <summary className="cursor-pointer font-black">{k("これまでの 力だめし", "これまでの ちからだめし")}（{state.history.length}かい）</summary>
            <ul className="mt-2 space-y-1">
              {state.history.map((h) => (
                <li key={h.id + h.takenOn} className="flex justify-between rounded-lg bg-black/25 px-2 py-1">
                  <span>{day(h.takenOn)}・ステージ{h.stage}</span>
                  <span className="font-black">{h.band}（{h.total}{k("点", "てん")}）</span>
                </li>
              ))}
            </ul>
          </details>
        )}
      </div>
    );
  }

  // ---------------------------------------------------------------- 採点ちゅう
  if (phase === "submitting") {
    return (
      <div className="card p-8 text-center">
        <div className="flex justify-center"><StandingFigure id={test.character} pose="idle" height={140} /></div>
        <p className="mt-3 text-xl font-black">さいてんちゅう…</p>
        <p className="mt-1 text-sm text-[var(--ink-2)]">{k("話した ことと 書いた ことを よんでいるよ。すこし まってね。", "はなした ことと えらんだ ことを よんでいるよ。すこし まってね。")}</p>
      </div>
    );
  }

  // ---------------------------------------------------------------- 結果
  if (phase === "result" && outcome) {
    if (!outcome.ok && (outcome.code === "OTHER_CHILD" || outcome.code === "LOGIN_GONE" || outcome.code === "PLAN_REQUIRED")) return <OtherChildCard loginGone={outcome.code === "LOGIN_GONE"} plan={outcome.code === "PLAN_REQUIRED"} />;
    if (!outcome.ok && outcome.retry) {
      return (
        <div className="card rpg-rivets p-6 text-center" data-testid="yearly-save-failed" aria-live="polite">
          <OnlineRetry onOnline={() => void submit({ again: true })} />
          <div className="flex justify-center" aria-hidden><StandingFigure id="birimo" mood="worried" height={100} /></div>
          <h2 className="font-title mt-2 text-xl text-[var(--gold-dark)]">{outcome.messageJa}</h2>
          <p className="mt-2 text-[var(--ink-2)]">こたえは ぜんぶ のこっているよ。つながったら「もういちど おくる」を おしてね。</p>
          <button className="btn btn-coin mt-4 w-full" onClick={() => void submit({ again: true })}>もういちど おくる</button>
          <Link href="/map" className="btn btn-primary mt-3 w-full">あとで おくる（マップへ）</Link>
        </div>
      );
    }
    if (!outcome.ok) {
      return (
        <div className="card p-6 text-center">
          <p className="font-black">{outcome.messageJa}</p>
          <Link href="/map" className="btn btn-primary mt-4">マップへ もどる</Link>
        </div>
      );
    }
    const r = outcome.result;
    const stars = r.total >= 80 ? 3 : r.total >= 50 ? 2 : 1;
    const correct = (ids: string[]) => ids.filter((id) => r.detail.choices[id]).length;
    return (
      <div className="space-y-4">
        <div className="card p-5 text-center">
          <div className="flex justify-center"><StandingFigure id={test.character} pose="cheer" height={140} /></div>
          <p className="mt-2 text-3xl" aria-label={`ほし ${stars} こ`}>{"⭐".repeat(stars)}{"☆".repeat(3 - stars)}</p>
          <p className="text-xl font-black">よく がんばったね！</p>
          {/* 改善ループ 119: ちからだめしは ごうかく・ふごうかくが ない → いつも ほめる ポーズ（ほしの 数で かわる） */}
          <EmmaResult passed seed={stars} line={stars >= 2 ? "すごい ちからが ついて いるね！" : "らいねんも いっしょに がんばろうね！"} />
          <p className="mt-1 text-sm">いまの レベルは <span className="font-title text-2xl text-[var(--volt)]">{r.band}</span></p>
          {outcome.growth && outcome.growth.delta.total > 0 && <p className="mt-1 font-black text-[var(--ok)]">{k("前回より", "まえの かいより")} ちから スコアが {outcome.growth.delta.total} アップ！</p>}
          <p className="mt-2 text-xs text-[var(--ink-2)]">{outcome.messageJa}</p>
        </div>

        <div className="card p-4">
          <p className="mb-2 font-black">👪 {k("おうちの方へ", "おうちの かたへ")}</p>
          <YearlyResultCard result={r} growth={outcome.growth} previousExists={state.history.some((h) => h.takenOn !== r.takenOn)} />
        </div>

        <div className="card space-y-3 p-4 text-sm">
          <p className="font-black">ふりかえり</p>
          <p>👂 {k("聞く", "きく")}：{correct(test.listening.map((i) => i.id))} / {test.listening.length} もん　📖 {k("読む", "よむ")}：{correct(test.reading.map((i) => i.id))} / {test.reading.length} もん</p>
          {test.speaking.prompts.map((p) => {
            const s = r.detail.speaking[p.id];
            return (
              <div key={p.id} className="rounded-xl bg-black/25 p-2">
                <p lang="en" className="font-bold">🎤 {p.askEn}</p>
                <p className="text-xs">{"●".repeat(s?.score ?? 0)}{"○".repeat((s?.max ?? 4) - (s?.score ?? 0))} {yearlyCommentFor(s?.commentJa, kana, schoolGrade, gradeJa)}</p>
                {p.kind !== "readAloud" && <p lang="en" className="mt-1 text-xs text-[var(--ink-2)]">おてほん: {p.sample}</p>}
              </div>
            );
          })}
          <div className="rounded-xl bg-black/25 p-2">
            <p className="font-bold">✏️ {k("書く", "かく")}：{r.detail.writing.score} / {r.detail.writing.max}　{yearlyCommentFor(r.detail.writing.commentJa, kana, schoolGrade, gradeJa)}</p>
            <p lang="en" className="mt-1 text-xs text-[var(--ink-2)]">おてほん: {test.writing.sample}</p>
          </div>
        </div>
        <Link href="/map" className="btn btn-primary w-full">マップへ もどる</Link>
      </div>
    );
  }

  // ---------------------------------------------------------------- 問題
  const section = phase as (typeof ORDER)[number];
  const total = sectionLength(section);
  const head = (
    <div className="card sticky top-2 z-10 p-3">
      <div className="flex items-center justify-between text-sm font-black">
        <span>{SECTION[section].icon} {SECTION[section].ja}{total > 1 ? ` ${idx + 1} / ${total}` : ""}</span>
        <span className="flex gap-1" aria-hidden>
          {ORDER.map((k) => <span key={k} className={`rounded px-1.5 text-xs ${k === section ? "bg-[var(--volt)] text-black" : ORDER.indexOf(k) < ORDER.indexOf(section) ? "bg-[var(--ok)]/40" : "bg-black/30"}`}>{SECTION[k].icon}</span>)}
        </span>
      </div>
    </div>
  );

  let body: ReactNode = null;
  let canNext = true;
  if (section === "listening" || section === "reading") {
    const item = (section === "listening" ? test.listening : test.reading)[idx];
    canNext = answers.choices[item.id] !== undefined;
    body = (
      <ChoiceQuestion
        key={item.id}
        item={item}
        stage={test.stage}
        passage={item.passageId ? passages.get(item.passageId) : undefined}
        picked={answers.choices[item.id]}
        onPick={(i) => setAnswers((a) => ({ ...a, choices: { ...a.choices, [item.id]: i } }))}
        plays={plays[item.id] ?? 0}
        onPlays={(d) => setPlays((m) => ({ ...m, [item.id]: Math.max(0, (m[item.id] ?? 0) + d) }))}
      />
    );
  } else if (section === "speaking") {
    const p = test.speaking.prompts[idx];
    body = (
      <>
        {idx === 0 && <p className="rounded-xl bg-black/25 p-2 text-sm"><span lang="en">{test.speaking.introEn}</span><br /><span className="text-xs text-[var(--ink-2)]">{/* loop142 */}{gradeJa(contentJaForChild(test.speaking.introJa, kana) ?? "")}</span></p>}
        <SpeakingTask key={p.id} prompt={p} character={test.character} stage={test.stage} value={answers.speaking[p.id] ?? ""} onChange={(t) => setAnswers((a) => ({ ...a, speaking: { ...a.speaking, [p.id]: t } }))} />
      </>
    );
  } else {
    body = (
      <WritingTaskView
        task={test.writing}
        stage={test.stage}
        text={answers.writingText ?? ""}
        words={answers.writingWords ?? []}
        onText={(t) => setAnswers((a) => ({ ...a, writingText: t }))}
        onWords={(w) => setAnswers((a) => ({ ...a, writingWords: w }))}
      />
    );
  }
  const last = section === "writing";
  const skipLabel = section === "speaking" ? "わからない ときは「つぎへ」で とばしても いいよ" : section === "writing" ? k("書けた ところまでで だいじょうぶ", "できた ところまでで だいじょうぶ") : "";

  return (
    <div className="space-y-3">
      <OfflineNote show={state.offline} note="けっかは この きかいに のこるよ" />
      {head}
      <div className="card space-y-3 p-4">{body}</div>
      {skipLabel && <p className="text-center text-xs font-bold text-[var(--on-dark-2)]">{skipLabel}</p>}
      <div className="grid grid-cols-3 gap-2">
        <button className="btn btn-ghost" onClick={back} disabled={idx === 0}>◀</button>
        <button className={`btn col-span-2 ${last ? "btn-coin" : "btn-primary"}`} onClick={next} disabled={!canNext}>
          {last ? "おわり（さいてんする）" : idx + 1 < total ? "つぎへ ▶" : `つぎは ${SECTION[ORDER[ORDER.indexOf(section) + 1]].ja} ▶`}
        </button>
      </div>
    </div>
  );
}
