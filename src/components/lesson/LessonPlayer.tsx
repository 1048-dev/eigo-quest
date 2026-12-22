"use client";
/**
 * 1日1レッスン（約25〜30分）のプレイヤー本体（/lesson/[lessonNo] が データを 読んだ あとに 描く）。
 * 教師動画 → フラッシュカード → TPR → フォニックス → 学校テスト対策 → 発音 → 確認クイズ → スピードリスニング → AIキャラと かいわ → 完了（コイン）
 * run10 P3: ページから 分けた（npm run check:render が 1,200 レッスン ぜんぶの 画面を サーバーで 描いて たしかめる）。
 */
import type { ComponentProps } from "react";
import type { ConversationStep as ConversationStepT } from "@/components/lesson/ConversationStep";
import { useEffect, useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import type { LessonStep, Question } from "@/lib/curriculum/questions";
import { CURRICULUM_RULES } from "@/lib/domain/config";
import { clearLessonResume, clearLessonUnsent, loadLessonResume, loadLessonUnsent, saveLessonResume, saveLessonUnsent, TEACHER_RESUME_FROM, type LessonResume } from "@/lib/offline/lessonResume";
import { lastLearner, rememberLearner } from "@/lib/offline/lastLearner";
import type { AnswerLog } from "@/lib/services/progressService";
import { Flashcards, PassageReading, Phonics, Pronunciation, QuizRun, SchoolExpressions, SpeedListening, TeacherVideo, TprDrill } from "@/components/lesson/LessonSteps";
import { gradeBand } from "@/lib/curriculum/stages";
import { reloadOnce, retryImport } from "@/lib/device/freshPage";
import { StandingFigure } from "@/components/characters/StandingArt";
import { apiPost, canResend, SAVE_TIMEOUT_MS } from "@/lib/api/client";
import { OnlineRetry } from "@/components/common/OnlineRetry";
import { hasAccountMark } from "@/lib/auth/accountMark";
import { OtherChildCard } from "@/components/common/OtherChildCard";
import { offlineLessonComplete } from "@/lib/offline/lessonComplete";
import { recordLocalLesson } from "@/lib/offline/localProgress";
import { recordTrialLesson } from "@/lib/offline/trialLog";
import { TOTAL_LESSONS } from "@/lib/curriculum";
import { worldNameFor } from "@/lib/game/worlds";
import { OfflineNote } from "@/components/common/OfflineNote";
import { ReportEnglishButton } from "@/components/common/ReportEnglishButton";
import { LessonCompleteResponseSchema, type LessonCompleteResponse, type LessonResponse } from "@/lib/api/contracts";
import { useKanaModeValue } from "@/lib/kana/KanaMode";
import { KANA_MAX_LESSON, teacherNameKana } from "@/lib/kana";
import { contentJaForChild, maxKanjiGrade, pickForGrade } from "@/lib/kana/gradeKanji";
import { lessonForChild } from "@/lib/kana/lessonForChild";
import { useGradeJa } from "@/lib/kana/useGradeJa";
import { loadReadings, readingsIfLoaded, type Readings } from "@/lib/kana/readings";
import type { TeacherPlace } from "@/components/teacher/VirtualClassroom";
import type { ConversationVariant } from "@/components/lesson/ConversationStep";
import { EmmaSays, FindPictures, hintKeyFor, MysteryCards, QuizShowRun, StepHint } from "@/components/lesson/LessonGames";
import { EmmaBust } from "@/components/lesson/EmmaReact";
import { useKeepAwake } from "@/lib/device/away";
import { VARIETY_LAST_LESSON } from "@/lib/curriculum/variety";
import { prefetchSpeech } from "@/lib/speech/tts";
import { stepFirstWords } from "@/lib/speech/stepFirstWords";
import { emojiFit, loadStickers, toSticker, type Sticker } from "@/lib/game/stickers";

/** 改善ループ 39: おうちの方の ご意見は クリアの 画面に だけ 出る → そのとき 読む（レッスンの はじめの 読みこみを かるく）。読めない ときは 出さない だけ */
const FeedbackButton = dynamic(() => import("@/components/common/FeedbackButton").then((m) => m.FeedbackButton, () => () => null), { ssr: false });

/**
 * 改善ループ 119: かいわ（さいごの ステップ・マイク・ロールプレイ）は べつの チャンク。/lesson の さいしょの JS が 233 kB で
 * よさん 230 kB を こえた（エマ先生の うごき ループ 116〜119）。かいわは いつも さいごの ステップ なので、ページが ひらいて 3 秒で
 * しずかに 読みはじめれば まず まに あう（先生の 教室〈LessonSteps の loadClassroom〉と おなじ やりかた・retryImport で やりなおし）。
 */
type ConversationModule = typeof import("@/components/lesson/ConversationStep");
/** loop142: とれた チャンクは ここに おぼえる（つぎの レッスンでも すぐ）。しっぱいは おぼえない（next/dynamic は おぼえて しまい、電波が もどっても ページの あいだ ずっと「よみこめなかった」だった） */
let conversationModule: ConversationModule | null = null;
const loadConversation = () => retryImport(() => import("@/components/lesson/ConversationStep")).then((m) => (conversationModule = m));
if (typeof window !== "undefined") setTimeout(() => void loadConversation().catch(() => undefined), 3000);
const ConversationLoading = () => <div className="card p-6 text-center text-sm font-bold text-[var(--ink-2)]" data-testid="conversation-loading">💬 おしゃべりの じゅんびを しているよ…</div>;
/**
 * loop140: かいわの チャンクが 3回 とれなかった（ひらいて すぐ 電波が きれた まま）→ まえは 例外で error.tsx が 画面を 読みなおし、
 * オフラインの ページに なって この 回の レッスンが きえた。いまは「もういちど／きょうは とばす」の カード（とばしても レッスンは クリア）
 */
type ConversationProps = ComponentProps<typeof ConversationStepT>;
function ConversationUnavailable({ onDone, onRetry }: Pick<ConversationProps, "onDone"> & { onRetry: () => void }) {
  return (
    <div className="card p-6 text-center" data-testid="conversation-unavailable" role="alert">
      <p className="font-bold">💬 おしゃべりが よみこめなかったよ。でんぱが もどったら「もういちど」を おしてね。</p>
      {/* loop142: ページを 読みなおさない（まえは reload → 電波が ない まま おすと ページごと ひらけなかった） */}
      <button type="button" className="btn btn-coin mt-4 w-full" onClick={onRetry}>もういちど</button>
      <button type="button" className="btn btn-primary mt-3 w-full" onClick={() => onDone([], false, 0)}>きょうは とばす</button>
    </div>
  );
}
/** loop142: かいわの チャンクを よむ。だめなら カード →「もういちど」か 電波が もどった ときに また よむ（ページは そのまま） */
function ConversationStep(props: ConversationProps) {
  const [mod, setMod] = useState<ConversationModule | null>(() => conversationModule);
  const [failed, setFailed] = useState(false);
  const [tryNo, setTryNo] = useState(0);
  const manual = useRef(false);
  useEffect(() => {
    if (mod) return;
    let live = true;
    setFailed(false);
    // loop143: 「もういちど」・電波が もどった あとでも とれない チャンク（デプロイで 名前が かわった 404）は ページを 1回だけ 読みなおす
    // （電波が ない ときは reloadOnce が しない。とちゅうの レッスンは のこって いる）
    // loop144: 読みなおすのは「もういちど」を おした とき だけ（「online」は Wi-Fi に つながった だけで ネットが まだ の ことが ある → 読みなおすと オフラインの ページ）
    loadConversation().then((m) => { if (live) setMod(m); }, (e) => { if (live && !(tryNo > 0 && manual.current && reloadOnce(e))) setFailed(true); });
    return () => { live = false; };
  }, [mod, tryNo]);
  useEffect(() => {
    if (!failed) return;
    const h = () => { manual.current = false; setTryNo((n) => n + 1); };
    window.addEventListener("online", h);
    return () => window.removeEventListener("online", h);
  }, [failed]);
  if (mod) return <mod.ConversationStep {...props} />;
  if (failed) return <ConversationUnavailable onDone={props.onDone} onRetry={() => { manual.current = true; setTryNo((n) => n + 1); }} />;
  return <ConversationLoading />;
}
/** 改善ループ 130: おさらいで かいわの コインを もう もらった レッスン → 「🪙+5」と いわない（サーバーは 0 なのに 2 回 やくそく して いた） */
const REVIEW_CONVERSATION: ConversationVariant = { coinNote: null, doneText: "かいわ クリア！" };

/** 改善ループ 22: つぎの ステップの ことばを とりはじめるまで */
const AHEAD_WORDS_DELAY_MS = 5000;
const AHEAD_WORDS_DELAY_TEACHER_MS = 20_000;

export const STEP_LABEL: Record<LessonStep["kind"], string> = {
  teacher_video: "せんせい", flashcards: "カード", tpr: "うごこう", phonics: "フォニックス",
  school_expressions: "がっこう", passage: "よもう", pronunciation: "はつおん", quiz: "クイズ", speed_listening: "スピード", conversation: "かいわ",
};

export type LoadedLesson = LessonResponse & { lesson: NonNullable<LessonResponse["lesson"]> };

/** initial: はじめの 状態（npm run check:render が とちゅう・おわりの 画面を サーバーで 描くため。ふだんは わたさない） */
export function LessonPlayer({ data: rawData, offline: offlineAtStart, initial }: { data: LoadedLesson; offline: boolean; initial?: { step?: number; result?: LessonCompleteResponse } }) {
  const kanaMode = useKanaModeValue();
  // loop152: おわりの シールの やくも 学年の 漢字に（/stickers と おなじ）
  const gradeJa = useGradeJa();
  // loop138: 1・2年（かなモード）の 子が L401〜 に すすんだ とき、漢字の ある たすけの 日本語（字幕・やく・こつ など）は 出さない
  // loop146: 小3〜6 の 子は まだ ならって いない 漢字の ある ことばを よみに（ことば → よみ の 表は この とき だけ よみこむ）
  const gradeMax = !kanaMode.kana && typeof kanaMode.schoolGrade === "number" && kanaMode.schoolGrade >= 3 ? maxKanjiGrade(kanaMode.schoolGrade) : null;
  const [readings, setReadings] = useState<Readings | null>(() => readingsIfLoaded());
  useEffect(() => {
    if (gradeMax === null || readings) return;
    let alive = true;
    void loadReadings().then((r) => { if (alive) setReadings(r); });
    return () => { alive = false; };
  }, [gradeMax, readings]);
  const data = useMemo(
    () => lessonForChild(rawData, kanaMode.kana, gradeMax !== null && readings ? { maxGrade: gradeMax, readings } : null),
    [rawData, kanaMode.kana, gradeMax, readings],
  );
  const [offline, setOffline] = useState(offlineAtStart);
  // FINAL 10: さいごの きろくが 電波で おくれなかった（もういちど おくる ための 中身）
  const [saveFailed, setSaveFailed] = useState<{ logs: AnswerLog[]; speedBest: number; conversationFinished: boolean } | null>(null);
  const [saving, setSaving] = useState(false);
  const [step, setStep] = useState(initial?.step ?? 0);
  const [logs, setLogs] = useState<AnswerLog[]>([]);
  const [quizScore, setQuizScore] = useState(0);
  const [speedBest, setSpeedBest] = useState(0);
  const [result, setResult] = useState<LessonCompleteResponse | null>(initial?.result ?? null);
  // FINAL 5: 1〜4年は クリアで その回の ことばの シール（/stickers の シールちょうに たまる。content/stickers.json）
  const [sticker, setSticker] = useState<Sticker | null>(null);
  const cleared = !!result?.ok;
  useEffect(() => {
    if (!cleared || data.lesson.lessonNo > VARIETY_LAST_LESSON) return;
    let alive = true;
    void loadStickers().then((rows) => {
      const row = rows.find((r) => r[0] === data.lesson.lessonNo);
      if (alive && row) setSticker(toSticker(row));
    });
    return () => { alive = false; };
  }, [cleared, data.lesson.lessonNo]);

  const lesson = data.lesson;
  // run20 D: 小1・小2 の 子ども、または L400 までの レッスンは かな だけ
  // 改善ループ 126: 学年が わかる 子は 学年だけで きめる（小3〜6 は L1 でも 漢字の 文）。学年が わからない ときは いままでどおり
  const kana = kanaMode.kana || ((kanaMode.schoolGrade ?? null) === null && lesson.lessonNo <= KANA_MAX_LESSON);
  const k = (kanji: string, kanaText: string) => pickForGrade(kana, kanaMode.schoolGrade, kanji, kanaText);
  const items = data.items ?? [];
  const steps = (data.steps ?? []) as LessonStep[];
  const teacher = data.teacher;
  const byIds = (ids: string[] | undefined) => (ids ?? []).flatMap((id) => {
    const it = items.find((i) => i.id === id);
    return it ? [it] : [];
  });
  // 改善ループ 3: とちゅうで やめた（読みなおした）レッスンは「つづきから」
  // 改善ループ 27: 電波なしで ひらいた ときは、この 端末で さいごに あそんで いた 子（まえは きょうだいで 共通の "local"）
  // 改善ループ 128: 先生の 声の 速さ（子どもごと）を 子の 部品が よむ まえに おぼえる（useEffect は 子の 部品の あと に はしる）
  const [learnerRef] = useState(() => {
    if (typeof window !== "undefined") rememberLearner(data.learnerRef);
    return data.learnerRef ?? (offlineAtStart ? lastLearner() : undefined);
  });
  useEffect(() => { rememberLearner(data.learnerRef); }, [data.learnerRef]);
  const resumeId = { ref: learnerRef ?? "local", lessonNo: lesson.lessonNo, kinds: steps.map((x) => x.kind) };
  const [resume, setResume] = useState<LessonResume | null>(() => (initial ? null : loadLessonResume(resumeId)));
  const finishedOk = !!result?.ok;
  // 改善ループ 39: 先生の じゅぎょうの とちゅうから（「つづきから ▶」を おした とき）
  const [teacherFrom, setTeacherFrom] = useState<TeacherPlace | undefined>();
  const teacherAt = (p: TeacherPlace) => {
    if (p.seg >= TEACHER_RESUME_FROM) saveLessonResume({ ...resumeId, kinds: resumeId.kinds.join(), step: 0, seg: p.seg, logs: p.logs, quizScore: 0, speedBest: 0 });
  };
  useKeepAwake(!result && !resume);
  useEffect(() => {
    if (finishedOk) clearLessonResume(resumeId.ref);
    else if (!resume && step > 0 && step < resumeId.kinds.length) saveLessonResume({ ...resumeId, kinds: resumeId.kinds.join(), step, logs, quizScore, speedBest });
    // resumeId は data から 毎回 おなじ もの
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [finishedOk, resume, step, logs, quizScore, speedBest]);
  // 改善ループ 3: クイズが 7わりに とどかなかった → すぐ その場で、まちがえた 問題だけ もういちど（まえは スピードと かいわの あとに しらせて、3つとも やりなおし）
  const [quizAgain, setQuizAgain] = useState<{ missed: Question[]; total: number; round: number; ask: boolean } | null>(null);
  const quizDone = (questions: Question[], total: number, l: AnswerLog[]) => {
    const missed = questions.filter((_, i) => !l[i]?.correct);
    const score = total ? (total - missed.length) / total : 1;
    if (score >= CURRICULUM_RULES.lessonQuizPassRate) { setQuizScore(score); setQuizAgain(null); next(l); return; }
    setLogs((x) => [...x, ...l]);
    setQuizAgain({ missed, total, round: (quizAgain?.round ?? 0) + 1, ask: true });
  };
  // run16 B: この ステップまで 来た（運営の「どこで 止まったか」用。待たない・失敗しても なにも しない）
  const stepKind = resume ? undefined : steps[step]?.kind;
  useEffect(() => {
    if (offline || !stepKind || result) return;
    void fetch(`/api/lessons/${lesson.lessonNo}/step`, {
      method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ step, kind: stepKind, learnerRef }), keepalive: true,
    }).catch(() => {});
  }, [lesson.lessonNo, step, stepKind, offline, result, learnerRef]);
  // 改善ループ 22: つぎの ステップの さいしょの ことば（1まいめの カード・めいれい など）の 音を、いまの ステップの あいだに とる。
  // いままでは ステップが 出てから とりに いき、3G で 先生の じゅぎょうの あとの 1まいめの カードが だまって いた。
  // すぐ とると いまの ステップの さいしょの 音（先生の 1つめの セグメント）と 回線を とりあう ので まつ
  // （先生の じゅぎょうは 数分 ある ので 20秒。Slow 3G で 5秒 だと 1つめの セグメントが おくれた・loop19-slownet）
  const aheadWords = resume || result ? "" : stepFirstWords(steps[step + 1], byIds, lesson.lessonNo).join("\n");
  const aheadDelay = steps[step]?.kind === "teacher_video" ? AHEAD_WORDS_DELAY_TEACHER_MS : AHEAD_WORDS_DELAY_MS;
  useEffect(() => {
    if (!aheadWords) return;
    const t = setTimeout(() => prefetchSpeech(aheadWords.split("\n"), { keep: true }), aheadDelay);
    return () => clearTimeout(t);
  }, [aheadWords, aheadDelay]);
  // 改善ループ 2: つぎの ステップ・クリアの 画面は いちばん 上から（下の ボタンを おした ときの 場所の ままだと、はじめの ところが 見えない）
  const screenKey = result ? "result" : `${step}${quizAgain ? `-${quizAgain.round}-${quizAgain.ask}` : ""}`;
  const lastScreen = useRef(screenKey);
  useEffect(() => {
    if (lastScreen.current === screenKey) return;
    lastScreen.current = screenKey;
    window.scrollTo({ top: 0 });
  }, [screenKey]);
  const next = (more: AnswerLog[] = []) => { setLogs((l) => [...l, ...more]); setStep((s) => s + 1); };

  // 改善ループ 40: よわい 電波で「レッスン クリア！」を 2回 おすと 2回 おくり、あとから 来た「もう クリアずみ・+0」で コインの 数が きえて いた。
  // おくって いる あいだは 2回めを うけない（state は つぎに かくまで かわらない ので ref）・「きろくを おくっているよ…」の 画面に する
  const sending = useRef(false);
  // 改善ループ 129: この レッスンを はじめた とき（サーバーが「もう きろくずみ」を この 回の ものか みわける）
  const startedAt = useRef(0);
  useEffect(() => { startedAt.current = Date.now(); }, []);
  // loop148: さいしょに おくろうと した 時刻（もういちど おくる ときも かわらない）→ サーバーは その 日で かぞえる
  const finishedAt = useRef(0);
  // loop140: まえに おくれなかった さいごの きろく（タブが すてられた あと ひらきなおした）→「もういちど おくる」から
  useEffect(() => {
    if (initial) return;
    const u = loadLessonUnsent({ ref: resumeId.ref, lessonNo: lesson.lessonNo });
    if (!u) return;
    startedAt.current = u.startedAt;
    finishedAt.current = typeof u.finishedAt === "number" ? u.finishedAt : 0;
    setQuizScore(u.quizScore);
    setSaveFailed({ logs: u.logs, speedBest: u.speedBest, conversationFinished: u.conversationFinished });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const finish = async (more: AnswerLog[], speedBest: number, conversationFinished = false, opts: { prevLogs?: AnswerLog[]; localOnly?: boolean; retry?: boolean } = {}) => {
    if (sending.current) return;
    sending.current = true;
    try { await sendFinish(more, speedBest, conversationFinished, opts); } finally { sending.current = false; }
  };
  const sendFinish = async (more: AnswerLog[], speedBest: number, conversationFinished: boolean, opts: { prevLogs?: AnswerLog[]; localOnly?: boolean; retry?: boolean }) => {
    const all = [...(opts.prevLogs ?? logs), ...more];
    setLogs(all);
    setSaving(true);
    if (!opts.retry || !finishedAt.current) finishedAt.current = Date.now();
    // loop140: おくる まえに この 端末に のこす（とちゅうで タブが すてられても ひらきなおして おくれる）
    if (opts.localOnly) clearLessonUnsent(resumeId.ref);
    else saveLessonUnsent({ ref: resumeId.ref, lessonNo: lesson.lessonNo, logs: all.slice(-200), speedBest, quizScore, conversationFinished, startedAt: startedAt.current || Date.now(), finishedAt: finishedAt.current });
    // 「きろくしないで おわる」: サーバーに おくらない
    const r = opts.localOnly ? null : await apiPost(`/api/lessons/${lesson.lessonNo}/complete`, LessonCompleteResponseSchema, { quizScore, speedListeningBest: speedBest, logs: all.slice(-200), conversationFinished, learnerRef, retry: opts.retry, sinceStartMs: startedAt.current ? Math.min(7 * 24 * 3600_000, Math.max(0, Math.round(Date.now() - startedAt.current))) : undefined, sinceFinishMs: opts.retry && finishedAt.current ? Math.min(7 * 24 * 3600_000, Math.max(0, Math.round(Date.now() - finishedAt.current))) : undefined }, { timeoutMs: SAVE_TIMEOUT_MS });
    setSaving(false);
    // おためしモード: この ブラウザに だけ クリアを おぼえておく（マップに ✓ と「きょうのまとめ」が 出る）
    // おためしの きろく（あとで 保護者が登録したら 子どもに ひきつげる）: オフラインのときだけ ブラウザに のこす。
    // サーバーに つながるときは この端末の おためし学習者（DB）に きろくされる（run5）
    const trialRecord = (coins: number) => recordTrialLesson(lesson.lessonNo, { coins, logs: all });
    // 改善ループ 4: つながって はじめた レッスンで「offline」の 返事 ＝ サーバーの DB が いっしゅん とまった。きろくは 入って いない →
    // 電波が きれた ときと おなじく「もういちど おくる」（まえは「クリア！」と 出て きろくが きえて いた）
    // 改善ループ 26: ログインした 子は、はじめから 電波が なかった レッスンでも おなじ（まえは「クリア！」と 出て きろくが 入らなかった）
    const keep = !offline || hasAccountMark();
    if (!r || canResend(r) || (keep && r.data.offline)) {
      // FINAL 10: サーバーに つながって はじめた レッスンで、さいごに 電波が きれた → すぐに「きろくは のこらない」に せず、
      // 「もういちど おくる」（電波が もどったら 自動でも）。2回 おくっても サーバーは「クリアずみ」として あつかう
      if (r && keep) { setSaveFailed({ logs: all, speedBest, conversationFinished }); return; }
      clearLessonUnsent(resumeId.ref);
      setSaveFailed(null);
      const off = offlineLessonComplete(lesson.lessonNo, { conversationFinished });
      // 改善ループ 129: ログインした 端末の「きろくしないで おわる」は ほんとうに のこさない。まえは 端末で 1つの おためしの きろくに 入り、
      // きょうだいが「だれが あそぶ？」で えらぶと「おためしで あそんだ きろくを ひきつぐ？」と 出て、まえの 子の クリアと コインが うつった
      setOffline(true);
      if (!hasAccountMark()) { recordLocalLesson(lesson.lessonNo); trialRecord(off.reward.total); }
      setResult(off); return;
    }
    clearLessonUnsent(resumeId.ref);
    setSaveFailed(null);
    // はじめは 電波が なくても、いま サーバーに 入った → 「のこらないよ」と いわない
    if (!r.data.offline) setOffline(false);
    if (r.data.offline) { setOffline(true); if (r.ok && r.data.ok) { recordLocalLesson(lesson.lessonNo); trialRecord(r.data.reward.total); } }
    setResult(r.ok ? r.data : { ...r.data, ok: false, reasonJa: r.data.reasonJa || r.error || "もういちど ためしてね。" });
  };

  if (saveFailed) {
    const retry = () => void finish([], saveFailed.speedBest, saveFailed.conversationFinished, { prevLogs: saveFailed.logs, retry: true });
    return (
      <div className="card rpg-rivets p-6 text-center" data-testid="lesson-save-failed" aria-live="polite">
        <OnlineRetry onOnline={retry} />
        <div className="flex justify-center" aria-hidden><StandingFigure id="birimo" mood="worried" height={100} /></div>
        <h2 className="font-title mt-2 text-xl text-[var(--gold-dark)]">{saving ? "きろくを おくっているよ…" : "でんぱが とどかないみたい"}</h2>
        <p className="mt-2 text-[var(--ink-2)]">Lesson {lesson.lessonNo} は さいごまで できたよ！ つながったら「もういちど おくる」を おしてね。</p>
        <button className="btn btn-coin mt-4 w-full" disabled={saving} onClick={retry}>もういちど おくる</button>
        <button className="mt-3 text-sm font-bold text-[var(--ink-2)] underline underline-offset-4" disabled={saving}
          onClick={() => void finish([], saveFailed.speedBest, saveFailed.conversationFinished, { prevLogs: saveFailed.logs, localOnly: true })}>
          きろくしないで おわる
        </button>
      </div>
    );
  }

  if (result?.code === "OTHER_CHILD" || result?.code === "LOGIN_GONE" || result?.code === "PLAN_REQUIRED") return <OtherChildCard loginGone={result.code === "LOGIN_GONE"} plan={result.code === "PLAN_REQUIRED"} />;
  if (result) {
    const isLast = lesson.lessonNo >= TOTAL_LESSONS;
    // loop133: ログインした 子の「きろくしないで おわる」→ コイン・クリアは のこらない（まえは「クリア！ 🪙 +25」と「のこらないよ」が いっしょに 出た）
    const unsaved = offline && hasAccountMark();
    // loop134: まとめテスト・ボスは サーバーの nextTest の とおり（おさらいでも まだ ごうかく して いない テストは サーバーが かえす〈ループ 54〉。
    // ループ 133 は おさらいの あと いつも けして いた → L10 の あと テストを しないで、つぎの 日 L10 を おさらいした 子が テストへ いけなかった）。
    // きろくしないで おわった ときは サーバーが テストを ひらいて いない ので さそわない
    const gate = !unsaved && /^(mini|boss)-/.test(result.nextTest ?? "") ? result.nextTest ?? "" : "";
    return (
      <div className="card rpg-rivets p-6 text-center">
        <div className="flex items-end justify-center gap-1" aria-hidden>
          {result.ok ? (<>
            <StandingFigure id="riko" pose="cheer" height={100} />
            <StandingFigure id="haru" pose="cheer" height={118} />
            <StandingFigure id="kiko" pose="cheer" height={100} />
            <StandingFigure id="birimo" mood="excited" height={90} />
          </>) : <StandingFigure id="birimo" mood="worried" height={100} />}
        </div>
        <h2 className="font-title mt-2 text-2xl text-[var(--gold-dark)]">{result.ok ? (unsaved ? "さいごまで できたね！" : `Lesson ${lesson.lessonNo} クリア！`) : result.reasonJa}</h2>
        {/* 改善ループ 54: おさらいは コインが ない → 「🪙 +0」だけだと、がんばったのに もらえなかった ように 見えた */}
        {result.ok && !unsaved && (result.again && !result.reward?.total
          ? <p className="mt-2 font-bold text-[var(--ink-2)]" data-testid="lesson-again">✨ おさらい できたね！ もういちど やると、ことばを わすれにくく なるよ。（コインは はじめて クリアした ときだけ）</p>
          : <p className="mt-2 text-xl font-black text-[var(--coin)]">🪙 +{result.reward?.total ?? 0}</p>)}
        {result.ok && !unsaved && (result.reward?.coins ?? []).length > 1 && (
          <ul className="mt-1 text-sm font-bold text-[var(--ink-2)]">{result.reward.coins.map((c, i) => <li key={i}>{k(c.labelJa, c.labelKana || c.labelJa)} +{c.amount}</li>)}</ul>
        )}
        {result.ok && !unsaved && (result.reward?.rareGachaTickets ?? 0) > 0 && <p className="mt-1 text-lg font-black">🎟️ レアガチャけん ×{result.reward.rareGachaTickets}</p>}
        {/* loop149: さいごの ボスが まだ の ときは「ぜんぶクリア」と いわない（マップの ぜんぶクリアは ボスの あと） */}
        {result.ok && !unsaved && isLast && !gate.startsWith("boss-") && <p className="font-title mt-3 text-3xl text-[var(--coin)]">🎉 ぜんぶクリア！ 🎉</p>}
        {result.ok && !unsaved && isLast && !gate.startsWith("boss-") && <p className="mt-1 text-[var(--ink-2)]">{TOTAL_LESSONS}こ ぜんぶの レッスンを クリアしたよ！ ほんとうに すごい！</p>}
        {result.ok && !unsaved && isLast && gate.startsWith("boss-") && <p className="font-title mt-3 text-2xl text-[var(--coin)]">さいごの レッスン クリア！ あとは さいごの ボスだけ！</p>}
        {/* 改善ループ 126（PLAN Dec 22 Emma 3）: きょうは おしまい → エマ先生が のびを して「また あした」 */}
        {result.ok && !isLast && result.dayDone && (
          <div className="mt-3 flex items-center justify-center gap-3">
            <EmmaBust pose="stretch" size={64} testId="emma-day-done" />
            <p className="min-w-0 text-left font-bold text-[var(--ink-2)]" data-testid="lesson-day-done">きょうの レッスンは ここまで！ また あした あそぼうね。</p>
          </div>
        )}
        {result.ok && (gate
          ? <Link href={`/test/${encodeURIComponent(gate)}`} className="btn btn-coin mt-4 w-full">{gate.startsWith("boss-") ? (isLast ? "さいごの ボスに いどむ！" : "ボスに いどむ！") : "まとめテストへ"}</Link>
          : !isLast && !result.dayDone && !result.again && !unsaved && <Link href={`/lesson/${lesson.lessonNo + 1}`} className="btn btn-coin mt-4 w-full">つぎのレッスンへ</Link>)}
        {/* 改善ループ 12: 小さい スマホ（高さ 560px）で「まとめテストへ」「つぎのレッスンへ」が 下の メニューの うらに かくれて いた → あしたの ヒントと シールは ボタンの あと */}
        {result.ok && !result.again && !unsaved && !isLast && !result.dayDone && <p className="mt-3 text-sm text-[var(--ink-2)]">あしたは「ふくしゅうクエスト」から はじめよう。いちばん コインが <span className="whitespace-nowrap">もらえるよ 🪙</span></p>}
        {/* loop131: おさらいは もう もって いる シール（まえは まいかい「ゲット！」）。ログインした 子の きろくしない おわりは シールも 入らない → 出さない */}
        {sticker && !unsaved && (
          <div className="ring-pop mx-auto mt-3 flex max-w-xs items-center gap-3 rounded-2xl border-2 border-dashed border-[var(--gold-dark)] bg-[var(--bg)] p-3 text-left" data-testid="lesson-sticker">
            <span className="grid h-16 w-16 shrink-0 place-items-center rounded-full bg-white text-4xl shadow" aria-hidden><span className={emojiFit(sticker.emoji)}>{sticker.emoji}</span></span>
            <span className="min-w-0">
              <span className="block text-sm font-black text-[var(--gold-dark)]">{result.again ? "もって いる シール" : "シールを ゲット！"}</span>
              <span className="block text-lg font-black [overflow-wrap:anywhere]" lang="en">{sticker.text}</span>
              <span className="block text-sm text-[var(--ink-2)]">{gradeJa(contentJaForChild(sticker.ja, kanaMode.kana) ?? "")}</span>
            </span>
          </div>
        )}
        {sticker && !unsaved && <Link href="/stickers" className="mt-1 inline-flex min-h-10 items-center text-sm font-black text-[var(--volt)] underline underline-offset-4">📒 シールちょうを みる</Link>}
        {result.ok && <Link href={`/recap/${lesson.lessonNo}`} className="btn btn-primary mt-3 w-full">🎬 きょうの まとめを みる（2ふん・おまけ）</Link>}
        {offline && <div className="mt-3"><OfflineNote show note="こんかいの きろくと コインは のこらないよ" /></div>}
        {/* loop133: クイズの 点が たりない ときだけ（ほかの わけ〈まだ ひらいて いない など〉では やりなおしても おなじ） */}
        {!result.ok && result.code === "QUIZ_LOW" && <button className="btn btn-coin mt-4" onClick={() => { setResult(null); setStep(Math.max(0, steps.findIndex((s) => s.kind === "quiz"))); }}>クイズを もういちど</button>}
        <Link href="/map" className="btn btn-primary mt-4 w-full">マップへもどる</Link>
        {/* run16 B: おうちの方の ご意見（いちばん 下・小さく。子どもが まちがえて おしにくい ように） */}
        <FeedbackButton page="lesson_end" lessonNo={lesson.lessonNo} />
      </div>
    );
  }

  if (saving) {
    return (
      <div className="card rpg-rivets p-6 text-center" data-testid="lesson-saving" aria-live="polite">
        <div className="flex justify-center" aria-hidden><StandingFigure id="birimo" mood="excited" height={100} /></div>
        <p className="font-title mt-2 text-xl text-[var(--gold-dark)]">きろくを おくっているよ…</p>
      </div>
    );
  }

  if (resume) {
    return (
      <div className="card rpg-rivets p-6 text-center" data-testid="lesson-resume">
        <div className="flex justify-center" aria-hidden><StandingFigure id="birimo" mood="excited" height={110} /></div>
        <h1 className="font-title mt-2 text-2xl text-[var(--gold-dark)]">おかえり！</h1>
        <p className="mt-2 font-bold">Lesson {lesson.lessonNo} は「{STEP_LABEL[steps[resume.step].kind]}」まで すすんでいるよ。</p>
        <button className="btn btn-coin mt-4 w-full" data-testid="lesson-resume-go"
          onClick={() => { if (resume.step === 0) setTeacherFrom({ seg: resume.seg ?? 0, logs: resume.logs }); else setLogs(resume.logs); setQuizScore(resume.quizScore); setSpeedBest(resume.speedBest); setStep(resume.step); setResume(null); }}>つづきから ▶</button>
        <button className="btn btn-primary mt-3 w-full" data-testid="lesson-resume-restart" onClick={() => { clearLessonResume(resumeId.ref); setResume(null); }}>はじめから</button>
        <Link href="/map" className="mt-4 inline-block text-sm font-bold text-[var(--ink-2)] underline underline-offset-4">マップへ もどる</Link>
      </div>
    );
  }

  const s = steps[step];
  // run19 P9: 5・6年（L801〜）は カード・TPR を すこし おとなっぽく（英語が 主・絵は 小さく）
  const older = gradeBand(lesson.lessonNo) === "write";
  if (!s) return <p className="rpg-title p-8 text-center text-xl">きろくしています…</p>;
  return (
    <div className="space-y-4">
      <OfflineNote show={offline} />
      {/* 改善ループ 2・3: 見出しの 絵は 出さない（すぐ 下の 見出しと おなじ 題で、スマホでも iPad でも 先生の「はじめる」ボタンが 画面の 外に おされて いた） */}
      <header className="rpg-wood p-3">
        {/* run19 P8: レッスン中は 下の メニューを かくすので、もどる ときは ここ（小さく・上に。まちがえて おしにくい） */}
        {/* 改善ループ 11: 字は 小さい まま、おせる ところを 40px に（まえは 52×16px で 1年の 子の 指では ねらえなかった） */}
        <Link href="/map" className="float-right -mr-1 -mt-2.5 inline-flex min-h-10 items-center px-1 text-xs font-bold text-[var(--on-dark-2)] underline">◀ マップ</Link>
        <p className="font-title text-xs text-[var(--volt)]">Lesson {lesson.lessonNo} ・ {worldNameFor(lesson.world, k)}</p>{/* 改善ループ 124: 「・ステージ1」が 2 行めに 切れて いた。ステージは としょかんと おうちの方の ページに ある */}
        <h1 className="text-xl font-black">{lesson.title} <span className="inline-block text-base text-[var(--on-dark-2)]">{lesson.titleJa}</span></h1>
        {/* 改善ループ 27: べつの 端末で クリアした あと、古い マップから ひらくと、もう いちど さいごまで やって いた */}
        {data.cleared && step === 0 && <p className="mt-1 text-xs font-bold text-[var(--volt)]" data-testid="lesson-cleared">✓ もう クリアした レッスンだよ（おさらい）</p>}
        {/* 改善ループ 1: スマホ（640px 未満）では 9〜10 この タブに 文字が 入りきらず「せん／せい」「フォ／ニッ／クス」と たてに ならんで いた
            → いまの ステップだけ 名前を 出し、ほかは ほそい しるし（名前は 読み上げ用に のこす）。640px 以上は いままでどおり ぜんぶ */}
        <ol className="mt-3 flex items-stretch gap-1" aria-label="レッスンの すすみぐあい">
          {steps.map((x, i) => (
            <li key={i} aria-current={i === step ? "step" : undefined} className={`flex min-h-[24px] items-center justify-center rounded-md border-2 py-1 text-center font-black ${i === step ? "flex-none whitespace-nowrap px-2 text-xs sm:flex-1 sm:px-0 sm:text-[11px] md:text-xs" : "min-w-0 flex-1 text-[10px] sm:text-[11px] md:text-xs"} ${i < step ? "border-[#0b5e37] bg-[radial-gradient(120%_90%_at_50%_0%,#8dffcb,#2fd08a_45%,#0f7a48)] text-white" : i === step ? "border-[#7a4e0c] bg-[radial-gradient(120%_90%_at_50%_0%,#fff8cf,#f2c14e_45%,#b07a1c)] text-[#2a1a03] shadow-[0_0_12px_rgba(242,193,78,.5)]" : "border-[#7a4e0c]/60 bg-black/40 text-[var(--on-dark-2)]"}`}>{i === step ? STEP_LABEL[x.kind] : <span className="sr-only sm:not-sr-only">{STEP_LABEL[x.kind]}</span>}</li>
          ))}
        </ol>
      </header>

      {/* FINAL 5: はじめて その ステップ（あそびかた）に きた ときだけ エマせんせいの ひとこと */}
      <StepHint learnerRef={learnerRef} hintKey={hintKeyFor(s.kind, s.kind === "flashcards" || s.kind === "tpr" ? s.game : s.kind === "quiz" ? s.show : undefined)} />
      {s.kind === "teacher_video" && <TeacherVideo lesson={lesson} partner={steps.find((x) => x.kind === "conversation")?.character} videoUrl={s.videoUrl} teacherName={k(teacher.nameJa, teacherNameKana(teacher.nameJa))} items={items} onDone={next} resume={teacherFrom} onProgress={step === 0 ? teacherAt : undefined} />}
      {s.kind === "flashcards" && (s.game === "find" && (s.findIds ?? []).length > 0
        ? <FindPictures items={byIds(s.itemIds)} findIds={s.findIds ?? []} onDone={next} />
        : s.game === "mystery" ? <MysteryCards items={byIds(s.itemIds)} onDone={next} />
        : <Flashcards items={byIds(s.itemIds)} onDone={next} older={older} />)}
      {s.kind === "tpr" && (s.game === "emma_says"
        ? <EmmaSays items={byIds(s.itemIds)} lessonNo={lesson.lessonNo} actions={Object.fromEntries(lesson.tpr.map((t) => [t.en, t.action]))} onDone={next} />
        : <TprDrill items={byIds(s.itemIds)} actions={Object.fromEntries(lesson.tpr.map((t) => [t.en, t.action]))} onDone={next} older={older} />)}
      {s.kind === "phonics" && <Phonics focus={s.focus} words={s.words} tipJa={s.tipJa} examples={s.examples} spoken={s.spoken} sounds={s.sounds} onDone={next} />}
      {/* 改善ループ 129: 1・2年の 子（かなモード）は L401 いこうも タイプ しない →「おとで えらぼう」
          loop142: えらぶ 問題が ない ときも（まえは かく ステップに なり、いみを かくした ので「かいてみよう：「」」が 空）。リスト ＋ つぎへ だけ */}
      {s.kind === "school_expressions" && <SchoolExpressions items={byIds(s.itemIds)} testPoints={s.testPoints} mode={kanaMode.kana ? "listen" : s.mode} listen={s.listen} writeItems={byIds(s.wordItemIds)} onDone={next} />}
      {s.kind === "passage" && <PassageReading mode={s.mode} lines={s.lines} questions={s.questions} onDone={next} />}
      {s.kind === "pronunciation" &&<Pronunciation items={byIds(s.itemIds)} onDone={next} />}
      {s.kind === "quiz" && (quizAgain?.ask ? (
        <div className="card rpg-rivets p-6 text-center">
          <div className="flex justify-center" aria-hidden><StandingFigure id="birimo" mood="cheer" height={100} /></div>
          <h2 className="font-title mt-2 text-2xl text-[var(--gold-dark)]">おしい！ もう すこし！</h2>
          <p className="mt-2 font-bold">{quizAgain.total}もんの うち {quizAgain.total - quizAgain.missed.length}もん できたよ。</p>
          <p className="mt-1 text-[var(--ink-2)]">まちがえた {quizAgain.missed.length}もんを もういちど やってみよう。</p>
          <button className="btn btn-coin mt-4 w-full" data-testid="quiz-again" onClick={() => setQuizAgain({ ...quizAgain, ask: false })}>もういちど ちょうせん！</button>
        </div>
      ) : quizAgain ? <QuizRun key={quizAgain.round} title="✅ かくにんクイズ（もういちど）" questions={quizAgain.missed} onDone={(l) => quizDone(quizAgain.missed, quizAgain.total, l)} />
        : s.show ? <QuizShowRun show={s.show} lessonNo={lesson.lessonNo} questions={s.questions} onDone={(l) => quizDone(s.questions, s.questions.length, l)} />
        : <QuizRun title="✅ かくにんクイズ" questions={s.questions} onDone={(l) => quizDone(s.questions, s.questions.length, l)} />)}
      {s.kind === "speed_listening" && <SpeedListening rounds={s.rounds} onDone={(l, best) => {
        // さいごの「かいわ」ステップがあれば そこへ。なければ ここで完了
        if (steps[step + 1]?.kind === "conversation") { setSpeedBest(best); next(l); } else void finish(l, best);
      }} />}
      {s.kind === "conversation" && <ConversationStep lessonNo={lesson.lessonNo} conversation={lesson.conversation} character={s.character} maxTurns={s.maxTurns} items={items} variant={data.conversationRewarded ? REVIEW_CONVERSATION : undefined} onDone={(l, finished) => void finish(l, speedBest, finished)} />}
      {/* 先生の 授業は 字幕の ところに ボタンが あるので、それ以外の ステップに だけ おく */}
      {(s.kind !== "teacher_video" || !!s.videoUrl) && (
        <div className="text-center">
          <ReportEnglishButton page="lesson" lessonNo={lesson.lessonNo} segmentId={`step:${s.kind}:${step}`} tone="dark" />
        </div>
      )}
    </div>
  );
}
