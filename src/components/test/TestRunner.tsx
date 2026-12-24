"use client";
/**
 * テスト画面（復習クエスト /5回ごとまとめ / 30回ごとボス戦 / 復習アリーナ / お宝アラート）。
 * 1問ずつ解答 → まとめて提出 → サーバー採点（筆記はAI採点）→ 結果と「まちがえた問題の解説」（救済措置）→ 何度でも再挑戦。
 */
import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { PublicQuestion } from "@/lib/curriculum/questions";
import { speechAfterAnswer } from "@/lib/curriculum/publicQuestion";
import { QuestionView, type AnswerEvent } from "./QuestionView";
import { practiceItems, WrongPractice } from "./WrongPractice";
import { Portrait } from "@/components/characters/CharacterArt";
import { MonsterFigure } from "@/components/characters/MonsterArt";
import { StandingFigure } from "@/components/characters/StandingArt";
import { EmmaResult } from "@/components/lesson/EmmaReact";
import { apiPost, canResend, isUnreachable, SAVE_TIMEOUT_MS } from "@/lib/api/client";
import { playItemAudio, stopSpeech } from "@/lib/speech/tts";
import { OnlineRetry } from "@/components/common/OnlineRetry";
import { AwayCard } from "@/components/common/AwayCard";
import { hasAccountMark } from "@/lib/auth/accountMark";
import { reloadOnce } from "@/lib/device/freshPage";
import { OtherChildCard } from "@/components/common/OtherChildCard";
import { lastLearner } from "@/lib/offline/lastLearner";
import { clearTestResume, loadTestResume, saveTestResume, testResumeKey, type TestAnswer, type TestResume } from "@/lib/offline/testResume";
import { loadOfflineTestStart, loadOfflineTestSubmit, prefetchOfflineTest } from "@/lib/offline/tests";
import { recordLocalTestPass } from "@/lib/offline/localProgress";
import { recordTrialTest } from "@/lib/offline/trialLog";
import { TOTAL_LESSONS } from "@/lib/curriculum";
import type { ArenaMode } from "@/lib/domain/arena";
import { OfflineNote } from "@/components/common/OfflineNote";
import { TestStartResponseSchema, TestSubmitResponseSchema, type TestStartResponse, type TestSubmitResponse } from "@/lib/api/contracts";
import { useK, useKanaModeValue } from "@/lib/kana/KanaMode";
import { labelsForGrade, useGradeJa } from "@/lib/kana/useGradeJa";
import { choiceLabelForChild, contentJaForChild, writtenFeedbackForChild } from "@/lib/kana/gradeKanji";
import { useKeepAwake } from "@/lib/device/away";
import { tidyNestedParens } from "@/lib/curriculum/tidyJa";

export type Session = Omit<TestStartResponse, "assessment"> & { assessment: NonNullable<TestStartResponse["assessment"]> };

const TITLES: Record<string, string> = { DAILY_CHECK: "ふくしゅうクエスト", MINI: "まとめテスト", BOSS: "ボスせん", ARENA: "ふくしゅうアリーナ", TREASURE: "おたからクエスト" };

/** はじめの 状態（npm run check:render が とちゅう・結果の 画面を サーバーで 描くため。ふだんは わたさない。わたすと 問題を とりに いかない） */
export interface TestRunnerInitial {
  session: Session;
  idx?: number;
  result?: TestSubmitResponse;
  submitting?: boolean;
  error?: string;
  /** さいてんに 失敗（電波が なく、ブラウザでも 採点できなかった）→ こたえを のこして「もう一回 さいてん」 */
  submitFailed?: boolean;
}

export function TestRunner({ assessmentId, arenaMode, reviewAlertId, initial }: { assessmentId: string; arenaMode?: string; reviewAlertId?: string; initial?: TestRunnerInitial }) {
  const [session, setSession] = useState<Session | null>(initial?.session ?? null);
  const [error, setError] = useState<string | null>(initial?.error ?? null);
  const [idx, setIdx] = useState(initial?.idx ?? 0);
  const [answers, setAnswers] = useState<TestAnswer[]>([]);
  // 改善ループ 4: とちゅうで やめた（読みなおした）テストの「つづきから」。まえは ボスの 29問めでも 1問めに もどった
  const [resume, setResume] = useState<TestResume | null>(null);
  const [otherChild, setOtherChild] = useState<false | "other" | "login" | "plan">(false);
  const resumeKey = testResumeKey(assessmentId, arenaMode, reviewAlertId);
  const [result, setResult] = useState<TestSubmitResponse | null>(initial?.result ?? null);
  const [submitting, setSubmitting] = useState(initial?.submitting ?? false);
  const [offline, setOffline] = useState(!!initial?.session.offline);
  const [submitFailed, setSubmitFailed] = useState(!!initial?.submitFailed);
  const [localBlocked, setLocalBlocked] = useState(false);
  /** 改善ループ 26: 問題が サーバーから とどかなかった（ログインした 子には、だまって きろくの のこらない テストを はじめない） */
  const [startFailed, setStartFailed] = useState(false);
  /** 改善ループ 33: まちがえた 問題だけの れんしゅうを して いる */
  const [practicing, setPracticing] = useState(false);
  const k = useK();
  const kanaMode = useKanaModeValue();
  // loop147: 小3〜6 は かいせつ・こたえの まだ ならって いない 漢字の ある ことばを よみに
  const gradeJa = useGradeJa();
  // loop141: 電波なしの 出題で つかう かなモード（start を つくりなおさない ため ref）
  const kanaRef = useRef(kanaMode.kana);
  kanaRef.current = kanaMode.kana;
  const mode = arenaMode as ArenaMode | undefined;

  const start = useCallback((practice = false) => {
    // 改善ループ 3: まえの 問題も けす（「もういちど！」の あと、あたらしい 問題が とどくまで まえの 1問めが 見えて、こたえると ずれた）
    setSession(null);
    setResult(null); setIdx(0); setAnswers([]); setError(null); setSubmitFailed(false); setLocalBlocked(false); setResume(null); setStartFailed(false); setPracticing(false);
    apiPost(`/api/tests/${encodeURIComponent(assessmentId)}/start`, TestStartResponseSchema, { arenaMode, reviewAlertId, kana: kanaRef.current }, { timeoutMs: 10_000, retries: 1 }).then(async (res) => {
      // loop138: 無料体験が おわった（402）→ おくった ときと おなじ カード（まえは ふつうの エラーの 文）
      if (res.status === 402) { setOtherChild("plan"); return; }
      if (!practice && (isUnreachable(res) || res.data.offline) && hasAccountMark()) { setStartFailed(true); return; }
      // サーバーに届かない → 同じ問題をブラウザで作って、そのまま挑戦できる（範囲の ワールドの JSON を あとから 読む）
      const r = isUnreachable(res) ? { ...res, ok: true, error: null, data: await loadOfflineTestStart(assessmentId, { arenaMode: mode, kana: kanaRef.current }) } : res;
      const a = r.data.assessment;
      if (!r.ok || !a || r.data.questions.length === 0) return setError(r.error ?? "このテストは まだ ひらいていないよ。");
      setOffline(!!r.data.offline);
      setSession({ ...r.data, assessment: a });
      if (!r.data.offline && r.data.learnerRef) setResume(loadTestResume({ ref: r.data.learnerRef, key: resumeKey }));
      // run10 P4: とちゅうで 電波が なくなっても ブラウザで 採点できるように、範囲の データを 先に 読んでおく
      void prefetchOfflineTest(assessmentId).catch(() => undefined);
    }).catch((e) => { if (!reloadOnce(e)) setStartFailed(true); }); // ブラウザで 問題を 作る データも とどかない（まえは「じゅんびちゅう…」の まま）
  }, [assessmentId, arenaMode, reviewAlertId, mode, resumeKey]);

  useEffect(() => () => stopSpeech(), []); // 解説の 🔊 が マップに もどった あとも なりつづけない
  useKeepAwake(!!session && !result && !resume);
  const preset = !!initial;
  useEffect(() => { if (!preset) start(); }, [start, preset]);
  // けっかと、もういちどの 1問めは 上から（下の 選択肢を おした ときの 場所の ままだと「ごうかく！」が 見えない）
  const screen = result ? "result" : session ? "play" : "wait";
  useEffect(() => { if (screen !== "wait") window.scrollTo({ top: 0 }); }, [screen]);

  const submit = useCallback((next: TestAnswer[], opts: { localOnly?: boolean; retry?: boolean; from?: Session } = {}) => {
    const s = opts.from ?? session;
    if (!s) return;
    // サーバーが 出題した ものだけ: アリーナ・おたからは どの 問題を 出したかも おくる（採点の ときに えらびなおすと かわる）
    const askedKeys = s.offline ? undefined : s.questions.map((q) => q.audioKey);
    setSubmitting(true);
    setSubmitFailed(false);
    const local = async () => ({ ok: true, error: null as string | null, data: await loadOfflineTestSubmit(assessmentId, { seed: s.seed, arenaMode: mode, answers: next, askedKeys, kana: s.kana, minLesson: s.offline ? s.minLesson : undefined }) });
    (async () => {
      // 「きろくしないで さいてんだけ」: サーバーに おくらず ブラウザで 採点
      if (opts.localOnly) return local();
      // はじめから 電波なしで 作った アリーナ・おたからは、サーバーが べつの 問題を えらんで 採点が ずれる → ここで 採点
      if (s.offline && /^(arena|treasure)-/.test(assessmentId)) return local();
      const keep = !s.offline || hasAccountMark();
      const res = await apiPost(`/api/tests/${encodeURIComponent(assessmentId)}/submit`, TestSubmitResponseSchema,
        { seed: s.seed, kana: s.kana, minLesson: s.offline ? s.minLesson : undefined, arenaMode, reviewAlertId, answers: next, askedKeys, learnerRef: s.offline ? lastLearner() : s.learnerRef, retry: opts.retry }, { timeoutMs: SAVE_TIMEOUT_MS });
      // 改善ループ 4: つながって はじめた テストで「offline」の 返事 ＝ サーバーの DB が いっしゅん とまった（きろくは 入って いない）→ もういちど
      if (!canResend(res) && (!keep || !res.data.offline)) return res;
      // FINAL 10: サーバーに つながって はじめた テストで、さいごに 電波が きれた → きろくを のこす ために「もういちど さいてん」
      // （まえは ブラウザで 採点して「きろくは のこらない」に なり、ログインした 子の ごうかく〈ボス など〉が きえて いた）
      if (keep) return null;
      // おためしモード（はじめから サーバーなし）: ブラウザで 採点（記録はされない）
      return local();
    })()
      .then((r) => {
        if (!r) { setSubmitFailed(true); return; }
        // はじめた 子と ちがう 子が えらばれて いる: きろくして いない。「つづきから」の ために こたえは のこす
        if (r.data.code === "OTHER_CHILD" || r.data.code === "LOGIN_GONE" || r.data.code === "PLAN_REQUIRED") { setOtherChild(r.data.code === "LOGIN_GONE" ? "login" : r.data.code === "PLAN_REQUIRED" ? "plan" : "other"); return; }
        // 改善ループ 46: さいてん できた ときだけ けす（まえは ことわられても〈合い言葉の 期限など〉ボスの 30問の こたえが きえた）
        // 改善ループ 143: ログインした 端末で ブラウザだけで さいてんした ときは けさない（「つながったら きろくする」で あとから おくれる）
        if (r.ok && r.data.ok && !(r.data.offline && hasAccountMark())) clearTestResume(s.learnerRef);
        // 改善ループ 26: はじめは 電波が なくても、いま サーバーに 入った → 「のこらないよ」と いわない
        if (!r.data.offline) setOffline(false);
        // 改善ループ 129: ログインした 端末（「きろくしないで さいてんだけ」・電波なしの アリーナ）は おためしの きろくに 入れない。
        // まえは きょうだいが「だれが あそぶ？」で えらぶと、まえの 子の ごうかくと コインを「ひきつぐ？」と きかれた
        const trialDevice = !hasAccountMark();
        if (r.data.offline) {
          setOffline(true);
          // おためしモードで 合格 → この ブラウザの マップに だけ 反映（アリーナ・お宝は マップに 出ないので のぞく）
          if (trialDevice && r.ok && r.data.passed && !/^(arena|treasure)-/.test(assessmentId)) recordLocalTestPass(assessmentId);
        }
        // おためしの きろく（オフラインのときだけ。つながるときは DB の おためし学習者に入る）: あとで 子どもに ひきつげる
        if (trialDevice && r.ok && r.data.ok && r.data.offline) recordTrialTest(assessmentId, { passed: r.data.passed, coins: r.data.reward.total });
        if (r.ok && r.data.ok) setResult(r.data);
        else setError(r.data.reasonJa || r.error || "もういちど ためしてね。");
      })
      // run10 P4: 電波が なく、ブラウザの 採点に いる データも 読めなかった → こたえは のこして「もう一回 さいてん」
      // （まえは さいごの 問題に もどるだけで、おしても なにも おきなかった）
      // loop148: サーバーの テストを ブラウザで さいてん する のに まえの レッスンが ない（lookback-missing）→「さいてんだけ」は できない と いう
      // （まえは おなじ「でんぱが とどかないみたい」が また 出て、ボタンを おしても なにも かわらなかった）
      .catch((e: unknown) => { setSubmitFailed(true); if (e instanceof Error && e.message === "lookback-missing") setLocalBlocked(true); })
      .finally(() => setSubmitting(false));
  }, [session, assessmentId, arenaMode, reviewAlertId, mode]);

  const onAnswer = useCallback((a: AnswerEvent) => {
    if (!session) return;
    const q = session.questions[idx];
    if (!q) return;
    const next = [...answers, { questionId: q.id, value: a.value, responseMs: a.responseMs }];
    setAnswers(next);
    if (!session.offline && session.learnerRef) saveTestResume({ ref: session.learnerRef, key: resumeKey, session, answers: next });
    if (idx + 1 < session.questions.length) return setIdx(idx + 1);
    submit(next);
  }, [session, idx, answers, submit, resumeKey]);

  if (error) return <div className="card p-6 text-center"><p className="text-lg font-bold">{error}</p><Link className="btn btn-primary mt-4 inline-block" href="/map">マップへ</Link></div>;
  if (startFailed) {
    return <AwayCard testId="test-start-failed" note="もんだいが とどかなかったよ。でんぱの ある ところで もういちど つないでね。" retryLabel="もういちど つなぐ" onRetry={() => start()}
      back={{ href: "/map", label: "マップへ" }} practice={{ label: "れんしゅうだけ する（きろくは のこらない ことが あるよ）", onClick: () => start(true) }} />;
  }
  // loop154: 402（プランが おわった）は session が ない まま → まえは「じゅんびちゅう…」で とまり、カードが 出なかった
  if (otherChild) return <OtherChildCard loginGone={otherChild === "login"} plan={otherChild === "plan"} />;
  if (!session) return <p className="p-8 text-center">じゅんびちゅう…</p>;
  const kind = session.assessment.kind;

  if (submitting) return <p className="p-8 text-center text-xl font-black">さいてんちゅう… ✏️</p>;

  if (submitFailed) {
    return (
      <div className="card rpg-rivets p-6 text-center" data-testid="test-submit-failed">
        <OnlineRetry onOnline={() => submit(answers, { retry: true })} />
        <div className="flex justify-center" aria-hidden><StandingFigure id="birimo" mood="worried" height={100} /></div>
        <h2 className="font-title mt-2 text-xl text-[var(--gold-dark)]">でんぱが とどかないみたい</h2>
        <p className="mt-2 text-[var(--ink-2)]">こたえは ぜんぶ のこっているよ。つながったら「もういちど さいてん」を おしてね。</p>
        <button className="btn btn-coin mt-4 w-full" onClick={() => submit(answers, { retry: true })}>もういちど さいてん</button>
        {localBlocked && <p className="mt-3 text-sm font-bold text-[var(--ink-2)]" data-testid="test-local-blocked">この テストは つながってから さいてん できるよ。</p>}
        {(!session.offline || hasAccountMark()) && !localBlocked && (
          <button className="mt-3 text-sm font-bold text-[var(--ink-2)] underline underline-offset-4" onClick={() => submit(answers, { localOnly: true })}>
            きろくしないで さいてんだけ する
          </button>
        )}
        <Link className="btn btn-primary mt-3 block" href="/map">マップへ</Link>
      </div>
    );
  }

  if (result) {
    const wrong = result.feedback.filter((f) => !f.correct);
    const drill = practiceItems(session.questions, result.feedback);
    // 改善ループ 143: ログインした 子の「きろくしないで さいてんだけ」→ コイン・🎟️・「ひらいた！」・「すすむ」は 出さない
    // （まえは「🪙 +300 ボスを たおした」「Lesson 31 へ すすむ」と 出て、おすと「まえの テストを クリアすると ひらくよ」）
    const unsaved = offline && hasAccountMark();
    // loop144: 電波なしで はじめた アリーナ・おたからは サーバーで さいてん できない（submit が いつも ブラウザ）→「つながったら きろくする」を 出さない
    const canSaveLater = unsaved && !(session.offline && /^(arena|treasure)-/.test(assessmentId));
    // loop144: けっかから「もういちど」は あたらしい テスト（のこした こたえ〈きろくしないで さいてんだけ〉で「つづきから」に ならない）
    const again = () => { if (session.learnerRef) clearTestResume(session.learnerRef); start(); };
    if (practicing) return <WrongPractice items={drill} passed={result.passed} strictness={kind === "MINI" || kind === "BOSS" ? "school" : "lenient"} onRetry={again} onBack={() => { setPracticing(false); window.scrollTo({ top: 0 }); }} />;
    return (
      <div className="space-y-4">
        <div className="card rpg-rivets p-6 text-center">
          <div className="flex items-end justify-center gap-1" aria-hidden>
            {result.passed ? (<>
              <StandingFigure id="haru" pose="cheer" height={110} />
              <StandingFigure id="birimo" mood="excited" height={84} />
              {kind === "BOSS" && <MonsterFigure id="mon-006" size={80} flip className="opacity-60 grayscale" />}
            </>) : (<>
              <StandingFigure id="riko" pose="cheer" height={100} />
              <StandingFigure id="birimo" mood="cheer" height={84} />
            </>)}
          </div>
          <h2 className="font-title mt-2 text-2xl text-[var(--gold-dark)]">{result.passed ? "ごうかく！" : "おしい！もういちど ちょうせんしよう"}</h2>
          <p className="mt-1 text-[var(--ink-2)]">せいかいりつ {Math.round(result.score * 100)}%（ごうかくライン {Math.round(result.passRate * 100)}%）</p>
          {/* 改善ループ 119: エマ先生も けっかに（ごうかく → おおよろこび・まだ → はげます。おなじ テストの くりかえしでも 点で かわる） */}
          <EmmaResult passed={result.passed} seed={Math.round(result.score * 100) + session.questions.length} />
          {!unsaved && result.reward.coins.map((c, i) => <p key={i} className="mt-2 text-lg font-black text-[var(--coin)]">🪙 +{c.amount} {k(c.labelJa, c.labelKana || c.labelJa)}</p>)}
          {!unsaved && result.reward.rareGachaTickets > 0 && <p className="mt-2 text-lg font-black">🎟️ レアしょうかんけん ×{result.reward.rareGachaTickets}</p>}
          {/* loop149: きろく できなかった ときは 出さない（サーバーでは まだ ボスが ひらいた まま・マップに ぜんぶクリアが ない） */}
          {!unsaved && result.passed && kind === "BOSS" && session.assessment.rangeEnd >= TOTAL_LESSONS && (
            <p className="font-title mt-3 text-3xl text-[var(--coin)]">🎉 ぜんぶクリア！ 🎉</p>
          )}
          {/* 改善ループ 89: ごうかくずみの テストを もういちど → もう ひらいて いる レッスンを「ひらいた！」と いわない（「Lesson N へ すすむ」は のこす） */}
          {!unsaved && result.unlocksLesson && !result.alreadyPassed && <p className="mt-2 font-bold">🔓 Lesson {result.unlocksLesson} がひらいた！</p>}
          {/* 改善ループ 60: ボスで アリーナも ひらくのに、どこにも 出なかった（はじめて ひらく L30 の 子は きづかない） */}
          {/* loop149: さいごの ボス（ひらく レッスンが ない）でも アリーナは ひらく */}
          {kind === "BOSS" && result.passed && (result.unlocksLesson || session.assessment.rangeEnd >= TOTAL_LESSONS) && !result.alreadyPassed && !offline && !unsaved && <p className="mt-1 font-bold">🏟️ あたらしい ふくしゅうアリーナも ひらいた！</p>}
          {offline && <div className="mt-3"><OfflineNote show note="こんかいの きろくと コインは のこらないよ" /></div>}
        </div>

        {drill.length > 0 && (
          <button className={`btn w-full ${result.passed ? "btn-primary" : "btn-coin"}`} onClick={() => setPracticing(true)} data-testid="test-practice">💪 まちがえた {drill.length}もんを れんしゅう ▶</button>
        )}

        {wrong.length > 0 && (
          <div className="card p-5">
            <h3 className="font-black">📘 まちがえた もんだいの かいせつ</h3>
            <ul className="mt-3 space-y-3">
              {wrong.map((f) => {
                const q = session.questions.find((x) => x.id === f.questionId);
                // loop139: 1・2年（かなモード）の 子には 漢字の ある かいせつを 出さない・うごきの こたえは 絵だけ・ほかの 漢字の こたえも 出さない
                const explain = gradeJa(contentJaForChild(f.explanationJa, kanaMode.kana) ?? "");
                // loop147: 選択肢と おなじ 見せかた（よみが おなじに なる 選択肢 どうしは 漢字の まま）
                const labels = (q?.choices ?? []).map((c) => c.label);
                const at = f.correctAnswer ? labels.indexOf(f.correctAnswer) : -1;
                const answerLabel = at >= 0 ? labelsForGrade(labels, gradeJa)[at] : gradeJa(f.correctAnswer ?? "");
                const answer = f.correctAnswer ? contentJaForChild(choiceLabelForChild(answerLabel, q?.type ?? "", kanaMode.kana), kanaMode.kana) : undefined;
                return (
                <li key={f.questionId} className="relative rounded-xl bg-[var(--bg)] p-3 pr-16">
                  <ListenAgain q={q} answer={f.correctAnswer} />
                  <p className="font-bold">{f.verdict === "RETRY" ? "🟡 おしい！" : "❌"} {writtenFeedbackForChild(f, kanaMode.kana, kanaMode.schoolGrade, undefined, gradeJa)}</p>
                  {explain && <p className="mt-1 text-sm">{tidyNestedParens(explain)}</p>}
                  {answer && <p className="mt-1 text-sm">こたえ: <b>{answer}</b></p>}
                </li>
                );
              })}
            </ul>
          </div>
        )}

        {/* 改善ループ 3: ひらいた レッスンへ そのまま（まえは マップに もどって さがす） */}
        {canSaveLater && <button className="btn btn-coin block w-full" data-testid="test-save-later" onClick={() => submit(answers, { retry: true })}>つながったら きろくする ▶</button>}
        {!unsaved && result.passed && result.unlocksLesson && result.dayDone && <p className="card p-4 text-center font-bold">きょうの レッスンは ここまで！ また あした あそぼうね。</p>}
        {!unsaved && result.passed && result.unlocksLesson && !result.dayDone && <Link className="btn btn-coin block w-full text-center" href={`/lesson/${result.unlocksLesson}`} data-testid="test-next-lesson">Lesson {result.unlocksLesson} へ すすむ ▶</Link>}
        <div className="flex gap-3">
          {(!result.passed || kind === "ARENA") && <button className="btn btn-coin flex-1" onClick={again}>{kind === "ARENA" ? "もういっしゅう！" : "もういちど！"}</button>}
          <Link className="btn btn-primary flex-1 text-center" href="/map">マップへ</Link>
        </div>
      </div>
    );
  }

  if (resume) {
    const total = resume.session.questions.length;
    const go = () => {
      const s = resume.session as Session;
      setSession(s); setAnswers(resume.answers); setResume(null);
      // ぜんぶ こたえた あとで とじて いた → そのまま さいてん（まえに とどいて いたかも しれない ので retry）
      if (resume.answers.length >= total) { setIdx(total - 1); submit(resume.answers, { retry: true, from: s }); } else setIdx(resume.answers.length);
    };
    return (
      <div className="card rpg-rivets p-6 text-center" data-testid="test-resume">
        <div className="flex justify-center" aria-hidden><StandingFigure id="birimo" mood="excited" height={110} /></div>
        <h1 className="font-title mt-2 text-2xl text-[var(--gold-dark)]">おかえり！</h1>
        <p className="mt-2 font-bold">{TITLES[kind]}は {total}もんの うち {resume.answers.length}もんまで こたえているよ。</p>
        <button className="btn btn-coin mt-4 w-full" data-testid="test-resume-go" onClick={go}>{resume.answers.length >= total ? "さいてん する ▶" : "つづきから ▶"}</button>
        <button className="btn btn-primary mt-3 w-full" data-testid="test-resume-restart" onClick={() => { clearTestResume(resume.ref); setResume(null); }}>はじめから</button>
        <Link href="/map" className="mt-4 inline-block text-sm font-bold text-[var(--ink-2)] underline underline-offset-4">マップへ もどる</Link>
      </div>
    );
  }

  const q = session.questions[idx];
  if (!q) return <p className="rpg-title p-8 text-center text-xl">さいてんちゅう…</p>;
  return (
    <div className="space-y-4">
      <OfflineNote show={offline} />
      <Link href="/map" className="-my-2 inline-flex min-h-10 items-center text-sm font-bold text-[var(--on-dark-2)] underline">◀ マップ</Link>
      <div className="flex items-center justify-between">
        <h1 className="rpg-title text-lg">{kind === "BOSS" ? "🏰 " : kind === "ARENA" ? "⚔️ " : "📝 "}{TITLES[kind]} {/* 改善ループ 125: 「ふくしゅうクエスト 90」は 90 こめの クエストに 読めた → 1 つの レッスンなら「Lesson 90」 */}{session.assessment.rangeStart === session.assessment.rangeEnd ? <span className="whitespace-nowrap">Lesson {session.assessment.rangeEnd}</span> : `${session.assessment.rangeStart}〜${session.assessment.rangeEnd}`}</h1>
        <span className="shrink-0 whitespace-nowrap rounded-full border-2 border-[var(--gold)] bg-black/30 px-3 py-0.5 font-title text-[var(--volt)]">{idx + 1} / {session.questions.length}</span>
      </div>
      {kind === "BOSS" && <BossHp total={session.questions.length} answered={idx} />}
      <QuestionView key={q.id} q={q} onAnswer={onAnswer} e2eAnswer={session.e2eAnswers?.[q.id]} />
    </div>
  );
}

/** 改善ループ 3: 解説が「もういちど きいてみよう！」と いうのに きく ボタンが なかった（よめない 子には 解説の 中身が とどかない） */
function ListenAgain({ q, answer }: { q?: PublicQuestion; answer?: string }) {
  const en = q && speechAfterAnswer(q, answer);
  if (!q || !en) return null;
  // .btn は position: relative（レイヤーの 外）で absolute が きかない → つつむ
  return <span className="absolute right-2 top-2"><button type="button" className="btn !px-3 !py-1.5 text-base" onClick={() => void playItemAudio(q.audioKey, en)} aria-label={`${en} を きく`}>🔊</button></span>;
}

/** ボス戦の演出:ハルたちパーティ vs 遺跡のボス。正誤は提出後にわかるので、HPは進行度で減らす */
function BossHp({ total, answered }: { total: number; answered: number }) {
  return (
    <div className="rpg-wood p-3">
      {/* 改善ループ 124: 小さい スマホで「いせきの ボス・／アンブラ・／ドラゴン」と 3 行に なって いた → 上に 1 行 */}
      <p className="font-title text-center text-xs text-[var(--on-dark-2)]">いせきの ボス <span className="whitespace-nowrap">「アンブラ・ドラゴン」</span></p>
      <div className="flex items-center gap-3">
      <div className="flex -space-x-3">
        <Portrait id="haru" size={44} ring="#e5484d" />
        <Portrait id="riko" size={36} ring="#ff8a3d" />
        <Portrait id="kiko" size={36} ring="#9b6bff" />
      </div>
      <span className="font-title text-lg text-[var(--volt)]">VS</span>
      <div className="flex-1">
        <div className="rpg-gauge"><span style={{ width: `${100 - (answered / total) * 100}%`, ["--gauge" as string]: "linear-gradient(90deg,#ff6fa5,#e5484d)" }} /></div>
      </div>
      <MonsterFigure id="mon-006" size={56} flip className="bob" />
      </div>
    </div>
  );
}
