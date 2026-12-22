"use client";
/**
 * レッスンの各ステップUI。各ステップは onDone(logs) で次へ進み、解答ログを親に渡す。
 */
import { useEffect, useMemo, useRef, useState } from "react";
import type { LearningItemDef } from "@/lib/domain/types";
import type { ListenPick, Question, SchoolStepMode } from "@/lib/curriculum/questions";
import { audioKeyOf, speechAfterAnswer, toPublic } from "@/lib/curriculum/publicQuestion";
import type { PassageLine, PassageMode, PassageQuestion } from "@/lib/curriculum/passage";
import { canPicture } from "@/lib/curriculum/emoji";
import { focusExampleWord, focusLabel, phonicsWordClass } from "@/lib/curriculum/phonicsButtons";
import { EmmaReact, EmmaReactPreload } from "@/components/lesson/EmmaReact";
import { useTapGuard } from "@/lib/device/tapGuard";
import type { AnswerLog } from "@/lib/services/progressService";
import { playItemAudio, prefetchSpeech, speak, stopSpeech } from "@/lib/speech/tts";
import { childRate } from "@/lib/speech/voice";
import { QuestionView, type AnswerEvent } from "@/components/test/QuestionView";
import { SpeakCheck } from "@/components/speech/SpeakCheck";
import { speakLog } from "@/lib/speech/speakCheck";
import { apiPost, isUnreachable } from "@/lib/api/client";
import { gradeLocally, hasJapanese, KEYBOARD_HINT_JA } from "@/lib/grading/localGrader";
import dynamic from "next/dynamic";
import type { TimelineLesson } from "@/lib/teacher/timeline";
import type { TeacherPlace } from "@/components/teacher/VirtualClassroom";
import { GradeResponseSchema } from "@/lib/api/contracts";
import { tidyNestedParens } from "@/lib/curriculum/tidyJa";
import { speedLabel } from "@/lib/curriculum/speedLabel";
import { useKanaMode, useKanaModeValue } from "@/lib/kana/KanaMode";
import { aiJaForChild, contentJaForChild, writtenFeedbackForChild } from "@/lib/kana/gradeKanji";
import { labelsForGrade, useGradeJa } from "@/lib/kana/useGradeJa";
import { ANSWER_MAX } from "@/lib/domain/clipAnswer";
import { isAway, playUncut, whenBack } from "@/lib/device/away";
import { retryImport } from "@/lib/device/freshPage";

export type Done = (logs?: AnswerLog[]) => void;
/**
 * initial: はじめの 状態（run10 P3 の 描画の 確認 npm run check:render が、とちゅうの 画面を サーバーで 描くために つかう）。
 * ふだんの 画面では わたさない（わたさなければ 今までと おなじ）。
 */
const NextBtn = ({ onClick, label = "つぎへ ▶" }: { onClick: () => void; label?: string }) => (
  <button className="btn btn-primary mt-6 w-full" onClick={onClick}>{label}</button>
);

// ---------------------------------------------------------------------------
// 1. AI女性教師の授業（run8 P8）: videoUrl が あれば 本物の 動画、なければ バーチャル教室
//    （うごく エマ先生 ＋ 黒板 ＋ 字幕。台本 lesson.teacher が なければ レッスンの ことばから つくる）
// ---------------------------------------------------------------------------
// run8: バーチャル教室（先生の 絵・黒板・字幕・タイムライン）は 別の チャンク。最初の 読みこみを かるく するため。
// ページの スクリプトが うごいた ときに すぐ 読みはじめる（レッスンの データを とる あいだに おわる ので まちが ふえない）
const loadClassroom = () => retryImport(() => import("@/components/teacher/VirtualClassroom"));
if (typeof window !== "undefined") void loadClassroom().catch(() => undefined);
const ClassroomLoading = () => <div className="card p-6 text-center text-sm font-bold text-[var(--ink-2)]">👩‍🏫 せんせいを よんでいるよ…</div>;
const VirtualClassroom = dynamic(() => loadClassroom().then((m) => m.VirtualClassroom), { ssr: false, loading: ClassroomLoading });
const TeacherVideoPlayer = dynamic(() => loadClassroom().then((m) => m.TeacherVideoPlayer), { ssr: false, loading: ClassroomLoading });
// 改善ループ 119: フォニックスの 口の カード（絵の SVG・ひらがなの ヒント）も べつの チャンク（/lesson の さいしょの JS 235 → 230 kB いか）。
// ページが ひらいて 4 秒 たったら しずかに 読んで おく（フォニックスは 先生・カードの あと なので ふつうは まに あう）
const loadMouthCards = () => retryImport(() => import("@/components/lesson/MouthCard"));
if (typeof window !== "undefined") setTimeout(() => void loadMouthCards().catch(() => undefined), 4000);
const MouthCards = dynamic(() => loadMouthCards().then((m) => m.MouthCards), { ssr: false, loading: () => null });

export function TeacherVideo({ lesson, partner, videoUrl, teacherName, items, onDone, resume, onProgress }: { lesson: TimelineLesson; partner?: string; videoUrl?: string; teacherName: string; items?: LearningItemDef[]; onDone: Done; resume?: TeacherPlace; onProgress?: (p: TeacherPlace) => void }) {
  if (videoUrl) return <TeacherVideoPlayer videoUrl={videoUrl} teacherName={teacherName} onDone={() => onDone()} />;
  return <VirtualClassroom lesson={lesson} partner={partner} teacherName={teacherName} items={items} onDone={(logs) => onDone(logs)} resume={resume} onProgress={onProgress} />;
}

// ---------------------------------------------------------------------------
// 2. フラッシュカード（Session 1: Look / Stop / Come here / Go ＋ あいさつ単語）
// ---------------------------------------------------------------------------
/** older（run19 P9・5・6年）: おもては 英語の ことば（絵は 小さく）、うらは いみ。1〜4年は いままでどおり おもてが 絵 */
export function Flashcards({ items, onDone, initial, older = false }: { items: LearningItemDef[]; onDone: Done; initial?: { index?: number; flipped?: boolean }; older?: boolean }) {
  const [i, setI] = useState(initial?.index ?? 0);
  const [flipped, setFlipped] = useState(initial?.flipped ?? false);
  const it = items[i];
  const guard = useTapGuard();
  const next = () => guard(() => (i + 1 < items.length ? (setI(i + 1), setFlipped(false)) : onDone()));
  // run15: カードが 出たら まず 声で きく（字が よめなくても 絵 ＋ 声で わかる）
  useEffect(() => {
    const card = items[i];
    if (!card) return;
    const t = setTimeout(() => void playItemAudio(audioKeyOf(card.id), card.text), 250);
    return () => { clearTimeout(t); stopSpeech(); };
  }, [i, items]);
  // 改善ループ 20: つぎの ことばの 音を さきに とる（3G でも カードが 出たら すぐ 声）
  useEffect(() => prefetchSpeech(items.slice(i + 1, i + 4).map((x) => x.text)), [i, items]);
  if (!it) return <NextBtn onClick={() => onDone()} />;
  return (
    <div className="text-center">
      <p className="font-bold text-[var(--on-dark-2)]">{older ? "カードを タップして いみを みよう" : "カードをタップしてね"}（{i + 1}/{items.length}）</p>
      <button className="card mx-auto mt-4 grid aspect-[3/4] w-64 place-items-center p-6" onClick={() => { setFlipped(!flipped); playItemAudio(audioKeyOf(it.id), it.text); }} aria-label={`${it.text}（タップで きく・うらがえす）`}>
        {older ? (flipped
          ? <span><span className="block text-3xl font-black [overflow-wrap:anywhere]" lang="en">{it.text}</span><span className="mt-3 block text-2xl font-bold">{it.ja}</span>{canPicture(it) && <span className="mt-3 block text-4xl" aria-hidden>{it.emoji}</span>}</span>
          : <span><span className="block text-3xl font-black [overflow-wrap:anywhere]" lang="en">{it.text}</span>{canPicture(it) && <span className="mt-4 block text-3xl opacity-80" aria-hidden>{it.emoji}</span>}</span>)
        : flipped ? <span><span className="block text-7xl" aria-hidden>{it.emoji}</span><span className="mt-2 block text-3xl font-black" lang="en">{it.text}</span><span className="mt-2 block text-xl text-[var(--ink-2)]">{it.ja}</span></span>
          : <span className="text-8xl">{it.emoji ?? "❓"}</span>}
      </button>
      <button type="button" className="btn mx-auto mt-3 block bg-[var(--surface)] px-6" onClick={() => playItemAudio(audioKeyOf(it.id), it.text)} data-testid="flashcard-listen">🔊 もういちど きく</button>
      <NextBtn onClick={next} />
    </div>
  );
}

// ---------------------------------------------------------------------------
// 3. TPR（体を動かす命令）: 聞く → 動く → 自己申告。サイモンセッズ方式で反射を鍛える
// ---------------------------------------------------------------------------
/** older（run19 P9・5・6年）: 1まわり だけ・文を 大きく 絵は 小さく・「Listen and do」 */
export function TprDrill({ items, actions, onDone, initial, older = false }: { items: LearningItemDef[]; actions: Record<string, string>; onDone: Done; initial?: { round?: number }; older?: boolean }) {
  const [round, setRound] = useState(initial?.round ?? 0);
  const guard = useTapGuard();
  const order = older ? items : [...items, ...items].slice(0, Math.max(4, items.length * 2));
  const it = order[round];
  // 改善ループ 7:「きいて うごこう」なのに、🔊 を おすまで 声が なかった（まだ 字が よめない 子は うごけない）→ カードと おなじく 自分から
  const sayId = it?.id;
  const sayText = it?.text;
  useEffect(() => {
    if (!sayId || !sayText) return;
    const t = setTimeout(() => void playItemAudio(audioKeyOf(sayId), sayText), 250);
    return () => { clearTimeout(t); stopSpeech(); };
  }, [round, sayId, sayText]);
  // 改善ループ 20: つぎの ことばの 音を さきに とる（3G でも カードが 出たら すぐ 声）
  const ahead = order.slice(round + 1, round + 4).map((x) => x.text).join("\n");
  useEffect(() => prefetchSpeech(ahead ? ahead.split("\n") : []), [ahead]);
  if (!it) return <div className="card p-6 text-center"><p className="text-5xl">🙌</p><p className="mt-2 font-black">{older ? "Nice moves! からだで おぼえたね" : "からだで おぼえたね！"}</p><NextBtn onClick={() => onDone()} /></div>;
  return (
    <div className="card p-6 text-center">
      <p className="font-bold text-[var(--ink-2)]">{older ? "Listen and do — えいごの しじを きいて うごこう" : "せんせいの えいごを きいて うごこう！"}</p>
      <p className={older ? "my-3 text-4xl" : "my-4 text-7xl"}>{it.emoji}</p>
      <p className={`${older ? "text-2xl" : "text-4xl"} font-black [overflow-wrap:anywhere]`}>{it.text}</p>
      <p className="mt-2 text-[var(--ink-2)]">{it.ja}{actions[it.text] ? ` — ${actions[it.text]}` : ""}</p>
      <div className="mt-5 flex gap-3">
        <button className="btn flex-1 bg-[var(--surface)]" onClick={() => playItemAudio(audioKeyOf(it.id), it.text)}>🔊 きく</button>
        <button className="btn btn-primary flex-1" onClick={() => guard(() => setRound(round + 1))}>できた！</button>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 4. フォニックス（文字と音・ブレンディング）
// ---------------------------------------------------------------------------
/** examples: サーバー（または おためしで ワールドを 読んだ あと）が 作った おてほん。なければ ブラウザの 基本の きまりで さがす */
export function Phonics({ focus, words, tipJa, examples, spoken, sounds, onDone, initial }: { focus: string[]; words: string[]; tipJa: string; examples?: string[]; spoken?: string[]; sounds?: string[]; onDone: Done; initial?: { lit?: { word: string; n: number } } }) {
  // 改善ループ 117: 口の カード（正面の アップ ＋ よこから の 図・ひらがなの ヒント）。むずかしい 音 だけ・多くて 2 まい
  const [lit, setLit] = useState<{ word: string; n: number } | null>(initial?.lit ?? null);
  // 文字の なまえ（シー・エー・ティー）は 読まない。もじを じゅんばんに 光らせてから、ことばを ゆっくり → ふつうの はやさで
  // run10: 数・年号は spoken（英語の 読みかた。1600 → sixteen hundred）で 読む
  // 改善ループ 7: つぎの ことば・つぎの ステップに うつったら まえの 声は やめる（まえは 2つの ことばが まざり、つぎの ステップでも ながれた）
  const turn = useRef(0);
  useEffect(() => () => { turn.current++; stopSpeech(); }, []);
  const blend = async (w: string, say: string) => {
    const id = ++turn.current;
    stopSpeech();
    for (let n = 1; n <= w.length; n++) {
      setLit({ word: w, n });
      await new Promise((ok) => setTimeout(ok, 220));
      if (turn.current !== id) return;
    }
    // loop134: その 子の 声の 速さ（childRate）に あわせる（まえは きまった 0.6・0.9 で「はやい」「ゆっくり」が きかなかった）
    await speak(say, childRate(0.6, 0.5)); // loop135: 「ゆっくり」(0.85) → 0.51（まえは 0.6 に もどり ふつうと おなじ）
    if (turn.current !== id) return;
    await speak(say, childRate(0.9));
    if (turn.current === id) setLit(null);
  };
  const sayExample = (example: string) => { turn.current++; setLit(null); stopSpeech(); void speak(example, childRate(0.75)); };
  return (
    <div className="card p-6">
      {tipJa && <p className="rounded-xl bg-[var(--bg)] p-3 text-sm">💡 {tipJa}</p>}
      <MouthCards focus={focus} sounds={sounds} />
      <div className="mt-4 flex flex-wrap justify-center gap-3">
        {focus.map((f, i) => {
          const label = focusLabel(f);
          const example = examples?.[i] || focusExampleWord(f, words);
          return (
            <button key={f} className="card flex min-w-24 max-w-full flex-col items-center px-4 py-3" onClick={() => sayExample(example)} aria-label={`${label.main}（${example} を きく）`}>
              <span className={`${label.main.length <= 6 ? "text-4xl" : label.main.length <= 12 ? "text-2xl" : "text-xl"} max-w-full font-black text-[var(--accent)] [overflow-wrap:anywhere]`}>{label.main}</span>
              {label.hintJa && <span className="text-xs font-bold text-[var(--ink-2)]">{label.hintJa}</span>}
              <span className="mt-1 text-sm font-bold text-[var(--ink-2)]">🔊 {example}</span>
            </button>
          );
        })}
      </div>
      <p className="mt-6 text-center font-bold text-[var(--ink-2)]">おとを つなげて よもう（ブレンディング）</p>
      <div className="mt-3 grid grid-cols-2 gap-3">
        {words.map((w, i) => (
          <button key={w} className={`card px-2 py-4 font-black ${phonicsWordClass(w)}`} onClick={() => blend(w, spoken?.[i] || w)}>
            {w.split("").map((ch, i) => <span key={i} className={lit?.word === w && i < lit.n ? "text-[var(--coin)]" : ""}>{ch}</span>)}
          </button>
        ))}
      </div>
      <NextBtn onClick={() => onDone()} />
    </div>
  );
}

// ---------------------------------------------------------------------------
// 5. 学校テスト対策（教科書表現 ＋ テストに出るポイント ＋ 書き取り＝AI採点）
// ---------------------------------------------------------------------------
/**
 * run19 P1: 学年の 段階で「かく」を かえる（src/lib/curriculum/questions.ts の schoolStep）
 *  - listen（1・2年）: タイプしない。「おとで えらぼう」（ListenPicks）
 *  - word（3・4年）: ことば 1つを かく れんしゅう（writeItems = その回の ことば）
 *  - sentence（5・6年・mode なし）: 学校の 重要な 文を かく
 */
export function SchoolExpressions({ items, testPoints, onDone, initial, mode = "sentence", listen, writeItems }: {
  items: LearningItemDef[]; testPoints: string[]; onDone: Done;
  initial?: { index?: number; text?: string; res?: { verdict: string; feedbackJa: string } };
  mode?: SchoolStepMode; listen?: ListenPick[]; writeItems?: LearningItemDef[];
}) {
  if (mode === "listen") return <ListenPicks items={items} picks={listen ?? []} onDone={onDone} />;
  return <SchoolWriting items={items} testPoints={testPoints} onDone={onDone} initial={initial} mode={mode} writeItems={writeItems} />;
}

/**
 * 1・2年の「おとで えらぼう」: 日本語の いみを 見て、🔊 1・2・3 を きいて あう ものを「これ！」。
 * 英語の 字は 見せない（よめなくて よい）。まちがえたら 正しい 音を もういちど ながす
 */
/** loop140: ことばの リストの しるし（選択肢の「🔊 1・2・3」と まぎれない） */
const LIST_MARKS = "①②③④⑤⑥⑦⑧⑨⑩";

export function ListenPicks({ items, picks: allPicks, onDone, initial }: { items: LearningItemDef[]; picks: ListenPick[]; onDone: Done; initial?: { index?: number } }) {
  // loop139: 1・2年（かなモード）の 子の L401〜: 漢字の いみは 見せない・ことばの リストは 漢字なら「🔊 ①」
  // loop140: まえは 漢字の いみの 問題を けして いた → L401〜 で ぜんぶ きえて「おとで えらぼう」が なくなった。
  //   いまは「🔊 おてほん」を きいて おなじ えいごを えらぶ 問題に する（いみは 出さない）
  const kana = useKanaMode();
  const picks = allPicks;
  const [k, setK] = useState(initial?.index ?? 0);
  const [logs, setLogs] = useState<AnswerLog[]>([]);
  const [res, setRes] = useState<{ ok: boolean } | null>(null);
  const resRef = useShowWhen<HTMLDivElement>(!!res);
  const p = picks[k];
  const pickJa = p ? contentJaForChild(p.ja, kana) : undefined;
  const model = p?.options.find((o) => o.id === p.answer);
  const say = (id: string, text: string) => void playItemAudio(audioKeyOf(id), text);
  // 改善ループ 20: つぎの ことばの 音を さきに とる（3G でも カードが 出たら すぐ 声）
  useEffect(() => prefetchSpeech([...(picks[k]?.options ?? []), ...(picks[k + 1]?.options ?? [])].map((o) => o.text)), [k, picks]);
  const choose = (id: string) => {
    if (!p || res) return;
    const ok = id === p.answer;
    setRes({ ok });
    setLogs((l) => [...l, { itemId: p.itemId, skill: "LISTENING", questionType: "expression_choose", correct: ok }]);
    const right = p.options.find((o) => o.id === p.answer);
    if (right) say(right.id, right.text);
  };
  return (
    <div className="card p-6">
      <h3 className="font-black">🏫 がっこうで つかう えいご</h3>
      <div className="mt-3 space-y-2">
        {items.map((e) => (
          <button key={e.id} className="block w-full rounded-xl bg-[var(--bg)] p-3 text-left" onClick={() => say(e.id, e.text)}>
            <span className="text-lg font-black">🔊 {contentJaForChild(e.ja, kana) || LIST_MARKS[items.indexOf(e)] || items.indexOf(e) + 1}</span>
          </button>
        ))}
      </div>
      {p && (
        <div className="mt-6" data-testid="listen-pick">
          <EmmaReactPreload seed={k} />
          {pickJa ? <p className="font-bold">👂 おとで えらぼう：「{pickJa}」は どれ？</p> : (
            <div className="flex flex-wrap items-center gap-2">
              <p className="font-bold">👂 おてほんと おなじ えいごは どれ？</p>
              {model && <button type="button" className="btn bg-[var(--surface)] text-lg" onClick={() => say(model.id, model.text)} data-testid="listen-model">🔊 おてほん</button>}
            </div>
          )}
          <p className="text-xs text-[var(--ink-2)]">🔊を おして きいてから「これ！」を おしてね</p>
          <div className="mt-3 grid gap-2">
            {p.options.map((o, n) => (
              <div key={o.id} className={`flex items-center gap-2 rounded-xl border-2 p-2 ${res && o.id === p.answer ? "border-[var(--ok)]" : "border-transparent"} bg-[var(--bg)]`}>
                <button className="btn flex-1 bg-[var(--surface)] text-xl" onClick={() => say(o.id, o.text)} aria-label={`${n + 1}ばんを きく`}>🔊 {n + 1}</button>
                <button className="btn btn-primary" disabled={!!res} onClick={() => choose(o.id)} {...(process.env.E2E === "1" && o.id === p.answer ? { "data-e2e-correct": "1" } : {})}>これ！</button>
              </div>
            ))}
          </div>
          {res && <div ref={resRef} className="mt-2 flex scroll-mb-20 items-center gap-3"><EmmaReact ok={res.ok} seed={k} size={56} /><p className={`font-bold ${res.ok ? "text-[var(--ok)]" : "text-[var(--ng)]"}`}>{res.ok ? "⭕ せいかい！" : "❌ おしい！ みどりの わくが こたえだよ。もういちど きいてみよう"}</p></div>}
          {res && k + 1 < picks.length && <button className="btn mt-3 w-full bg-[var(--surface)]" onClick={() => { setK(k + 1); setRes(null); }}>つぎ</button>}
        </div>
      )}
      <NextBtn onClick={() => onDone(logs)} />
    </div>
  );
}

function SchoolWriting({ items, testPoints, onDone, initial, mode, writeItems }: {
  items: LearningItemDef[]; testPoints: string[]; onDone: Done;
  initial?: { index?: number; text?: string; res?: { verdict: string; feedbackJa: string } };
  mode: SchoolStepMode; writeItems?: LearningItemDef[];
}) {
  // word（3・4年）: ことば 1つ（絵 ＋ いみ）。sentence: 学校の 重要な 文
  const core = mode === "word" ? writeItems ?? [] : items.filter((i) => i.schoolCore);
  // loop136: テストの ポイントは その 子が まだ ならって いない 漢字が あれば 出さない（かなの 書きかえは ない。まえは 3年の 4〜8月に「複数形」「命令文」）
  const kanaMode = useKanaModeValue();
  // loop148: 小3〜6 は さきに よみに して から（まえは「複数形」などが きえて いた）
  const gradeJa = useGradeJa();
  const points = testPoints.map((t) => gradeJa(t)).filter((t) => aiJaForChild(t, kanaMode.kana, kanaMode.schoolGrade) !== undefined);
  const [k, setK] = useState(initial?.index ?? 0);
  const [text, setText] = useState(initial?.text ?? "");
  const [res, setRes] = useState<{ verdict: string; feedbackJa: string } | null>(initial?.res ?? null);
  const [logs, setLogs] = useState<AnswerLog[]>([]);
  const target = core[k];

  const [checking, setChecking] = useState(false);
  const [kanaHint, setKanaHint] = useState(false);
  /** 改善ループ 40: いちど とどかなかったら、のこりは すぐ この 端末で 採点（まえは 1つごとに 8秒 なにも おきなかった） */
  const away = useRef(false);
  const check = async () => {
    // 改善ループ 51: もう ⭕ の こたえで Enter を なんども おすと、そのたびに「正解」の きろくが ふえて いた
    // 改善ループ 53: ❌・🟡 の ときも おなじ（書きなおすまで もういちど さいてん しない。まえは Enter を おすたびに「まちがい」の きろくが ふえて いた）
    if (checking || !text.trim() || res) return;
    // 改善ループ 51: キーボードが 日本語の まま → かえかたを しらせる だけ（テストと おなじ。まえは 書く ちからの「まちがい」として きろくして いた）
    if (hasJapanese(text)) { setKanaHint(true); return; }
    setChecking(true);
    const got = away.current ? null : await apiPost("/api/grade/written", GradeResponseSchema, { itemId: target.id, answer: text });
    setChecking(false);
    if (got && isUnreachable(got)) away.current = true;
    // run10 P4: サーバーに とどかない（電波が ない など）ときは この 端末で ルール採点する
    // （まえは いつも「うまく採点できなかったよ」＝ ざんねん に なっていた）
    // 改善ループ 49: サーバーが ことわった とき（合い言葉の 期限ぎれ など）も おなじ（まえは「❌ ざんねん：うまく さいてん できなかったよ」で、まちがいの きろくに なった）
    const r = !got?.ok ? localGrade(target.text, text) : got.data;
    setRes(r);
    setLogs((l) => [...l, { itemId: target.id, skill: "WRITING", questionType: "spell", correct: r.verdict === "PASS", answer: text }]);
  };

  return (
    <div className="card p-6">
      <h3 className="font-black">{mode === "sentence" ? "🏫 がっこうの テストに でる ポイント" : "🏫 がっこうで つかう えいご"}</h3>
      {mode === "sentence" && points.length > 0 && <ul className="mt-2 list-inside list-disc text-sm">{points.map((t) => <li key={t}>{t}</li>)}</ul>}
      <div className="mt-4 space-y-2">
        {items.map((e) => (
          <button key={e.id} className="block w-full rounded-xl bg-[var(--bg)] p-3 text-left" onClick={() => playItemAudio(audioKeyOf(e.id), e.text)}>
            <span className="text-xl font-black">🔊 {e.text}</span><span className="block text-sm text-[var(--ink-2)]">{e.ja}</span>
          </button>
        ))}
      </div>
      {target && (
        <div className="mt-6">
          <p className="font-bold">{mode === "word" ? <>✏️ ことばを かいてみよう：<span aria-hidden className="text-3xl">{target.emoji}</span>「{target.ja}」</> : <>✏️ かいてみよう：「{target.ja}」</>}</p>
          {mode === "word" && <button type="button" className="btn mt-1 bg-[var(--surface)] text-sm" onClick={() => playItemAudio(audioKeyOf(target.id), target.text)}>🔊 きく</button>}
          {/* 改善ループ 7: キーボードの「かくてい・Enter」でも さいてん */}
          <form onSubmit={(e) => { e.preventDefault(); void check(); }}>
          <input value={text} maxLength={ANSWER_MAX} lang="en" enterKeyHint="done" onChange={(e) => { setText(e.target.value); setRes(null); if (kanaHint && !hasJapanese(e.target.value)) setKanaHint(false); }} className="mt-2 w-full rounded-xl border-y-4 border-double border-[var(--ink-2)]/40 bg-[var(--bg)] p-3 text-xl" autoCapitalize="off" autoCorrect="off" autoComplete="off" spellCheck={false} disabled={checking}
            aria-label={`「${target.ja}」を えいごで かく`} {...(process.env.E2E === "1" ? { "data-e2e-answer": target.text } : {})} />
          {kanaHint && <p className="mt-2 text-sm font-bold text-[var(--ng)]" role="alert">⌨️ {KEYBOARD_HINT_JA}</p>}
          {res && <p className={`mt-2 font-bold ${res.verdict === "PASS" ? "text-[var(--ok)]" : res.verdict === "RETRY" ? "text-[var(--coin)]" : "text-[var(--ng)]"}`}>{res.verdict === "PASS" ? "⭕ ごうかく" : res.verdict === "RETRY" ? "🟡 さいちょうせん" : "❌ ざんねん"}：{writtenFeedbackForChild(res, kanaMode.kana, kanaMode.schoolGrade, undefined, gradeJa).replace(/^ざんねん！/, "")}</p>}
          <div className="mt-3 flex gap-2">
            <button type="submit" className="btn btn-coin flex-1" disabled={checking || !text.trim() || !!res}>{checking ? "さいてんちゅう…" : "さいてん"}</button>
            {/* 改善ループ 53: キーボードを かえられない 子も つぎの ことば・文へ すすめる（ループ 51 で、しらせ だけで「つぎ」が 出なく なって いた） */}
            {(res || kanaHint) && <button type="button" className="btn flex-1 bg-[var(--surface)]" disabled={checking} onClick={() => { setK(k + 1); setText(""); setRes(null); setKanaHint(false); }}>つぎ</button>}
          </div>
          </form>
        </div>
      )}
      <NextBtn onClick={() => onDone(logs)} />
    </div>
  );
}

/** サーバーに とどかない ときの 書きとりの 採点（/api/grade/written の オフラインと おなじ ルール採点） */
export function localGrade(expected: string, answer: string): { verdict: "PASS" | "RETRY" | "WRONG"; feedbackJa: string } {
  const g = gradeLocally(expected, answer, "lenient");
  return { verdict: g.verdict, feedbackJa: g.feedbackJa };
}

// ---------------------------------------------------------------------------
// 6. 発音チェック（マイク → 音声認識 → リアルタイム採点）
// ---------------------------------------------------------------------------
/**
 * run15 B: いえる（または 3 回 ためして「つぎへ」・マイクが ない ときは「いえたよ！」）まで「つぎの ことば」は 出ない。
 * ことばが 出たら まず お手本を きく（字が よめなくても まねできる）。
 */
export function Pronunciation({ items, onDone, initial }: { items: LearningItemDef[]; onDone: Done; initial?: { index?: number; finished?: boolean } }) {
  const [logs, setLogs] = useState<AnswerLog[]>([]);
  const [i, setI] = useState(initial?.index ?? 0);
  const [finished, setFinished] = useState(initial?.finished ?? false);
  const it = items[i];
  useEffect(() => {
    const card = items[i];
    if (!card) return;
    const t = setTimeout(() => void playItemAudio(audioKeyOf(card.id), card.text), 250);
    return () => { clearTimeout(t); stopSpeech(); };
  }, [i, items]);
  // 改善ループ 20: つぎの ことばの 音を さきに とる（3G でも カードが 出たら すぐ 声）
  useEffect(() => prefetchSpeech(items.slice(i + 1, i + 4).map((x) => x.text)), [i, items]);
  if (!it) return <div className="card p-6 text-center"><p className="text-5xl">🎤✨</p><NextBtn onClick={() => onDone(logs)} /></div>;
  return (
    <div className="card p-6 text-center">
      <p className="text-5xl">{it.emoji}</p>
      <p className="mt-2 text-4xl font-black" lang="en">{it.text}</p>
      <div className="mt-4">
        <SpeakCheck key={it.id} target={it.text} model={() => playItemAudio(audioKeyOf(it.id), it.text)}
          onFinish={(r) => { const lg = speakLog(it.id, r); if (lg) setLogs((l) => [...l, lg]); setFinished(true); }} />
      </div>
      {finished && <NextBtn label="つぎの ことば ▶" onClick={() => { setFinished(false); setI(i + 1); }} />}
    </div>
  );
}

// ---------------------------------------------------------------------------
// 6.5 run19 P9: 5・6年の「きいて よもう」（その回の かいわを みじかい 文章と して きく／よむ → しつもん 3つ）
//   listen: さいしょは 文を かくして 音だけ（「▶ ぜんぶ きく」）→ ぶんを みる ／ read: 文を 見ながら 1行ずつ 🔊
//   こたえは きろく しない（理解の れんしゅう）
// ---------------------------------------------------------------------------
export function PassageReading({ mode, lines, questions, onDone, initial }: {
  mode: PassageMode; lines: PassageLine[]; questions: PassageQuestion[]; onDone: Done;
  initial?: { phase?: "text" | "questions"; shown?: boolean; index?: number };
}) {
  const [phase, setPhase] = useState<"text" | "questions">(initial?.phase ?? "text");
  // loop147: 小3〜6 は 選択肢の まだ ならって いない 漢字の ある ことばを よみに（問題文・解説は lessonForChild で もう よみ）
  const gradeJa = useGradeJa();
  const [shown, setShown] = useState(mode === "read" || !!initial?.shown);
  const [showJa, setShowJa] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [qi, setQi] = useState(initial?.index ?? 0);
  const [flash, setFlash] = useState<{ ok: boolean; explain: string } | null>(null);
  const [correct, setCorrect] = useState(0);
  const goOnBtn = useShowWhen<HTMLButtonElement>(!!flash && !flash.ok);
  const top = useBackToTop<HTMLDivElement>(qi);
  const q = questions[qi];
  // 改善ループ 7:「しつもんへ」を おしても 文章の 声が さいごまで つづき、しつもんの 声と かさなって いた
  const turn = useRef(0);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const goOn = useRef<(() => void) | null>(null);
  useEffect(() => () => { turn.current++; goOn.current = null; clearTimeout(timer.current); stopSpeech(); }, []);
  const quiet = () => { turn.current++; stopSpeech(); setPlaying(false); };
  const sayLine = (en: string) => { quiet(); void speak(en, childRate(0.9)); };
  const playAll = async () => {
    quiet();
    const id = turn.current;
    const alive = () => turn.current === id;
    setPlaying(true);
    for (const l of lines) {
      await playUncut(() => speak(l.en, childRate(0.9)), stopSpeech, alive);
      if (!alive()) return;
    }
    setPlaying(false);
    setShown(true);
  };
  useEffect(() => {
    if (phase !== "questions" || !q?.audioText) return;
    // 改善ループ 45: 画面が かくれて いる あいだは ならさない（もどったら はじめから）
    let on = true;
    const t = setTimeout(() => { stopSpeech(); void playUncut(() => speak(q.audioText!, childRate(0.9)), stopSpeech, () => on); }, 300);
    return () => { on = false; clearTimeout(t); stopSpeech(); };
  }, [phase, q]);

  if (phase === "text") {
    return (
      <div className="card p-5">
        <p className="font-black">📖 {mode === "listen" ? "Listen first — まずは ぶんを みないで きいてみよう" : "Read and listen — ぶんを よみながら きいてみよう"}</p>
        {mode === "listen" && <button type="button" className="btn btn-coin mt-3 w-full" disabled={playing} onClick={() => void playAll()}>{playing ? "🔊 きいているよ…" : "▶ ぜんぶ きく"}</button>}
        {shown ? (
          <ol className="mt-4 space-y-2" lang="en">
            {lines.map((l, i) => (
              <li key={i} className="flex items-start gap-2 rounded-xl bg-[var(--bg)] p-2">
                <button type="button" className="shrink-0 rounded-full bg-[var(--surface)] px-2 py-1 text-sm" onClick={() => sayLine(l.en)} aria-label={`${l.speakerJa} の ぶんを きく`}>🔊</button>
                <span className="min-w-0 [overflow-wrap:anywhere]">
                  <span className="text-xs font-black text-[var(--ink-2)]" lang="ja">{l.speakerJa}</span>
                  <span className="block font-bold leading-snug">{l.en}</span>
                  {showJa && <span className="block text-sm text-[var(--ink-2)]" lang="ja">{l.ja}</span>}
                </span>
              </li>
            ))}
          </ol>
        ) : (
          <button type="button" className="btn mt-3 w-full bg-[var(--surface)]" onClick={() => setShown(true)}>ぶんを みる</button>
        )}
        {shown && <button type="button" className="mt-3 text-sm font-bold text-[var(--ink-2)] underline" onClick={() => setShowJa(!showJa)}>{showJa ? "にほんごを かくす" : "にほんごの いみも みる"}</button>}
        <NextBtn label="しつもんへ ▶" onClick={() => { quiet(); setPhase("questions"); }} />
      </div>
    );
  }
  if (!q) {
    return (
      <div className="card p-6 text-center">
        <p className="text-4xl" aria-hidden>📖</p>
        <p className="mt-2 font-black">{questions.length ? `${questions.length}もんちゅう ${correct}もん せいかい` : "よく きけたね"}</p>
        <NextBtn onClick={() => onDone()} />
      </div>
    );
  }
  const answer = (id: string) => {
    if (flash) return;
    const ok = id === q.answer;
    if (ok) setCorrect(correct + 1);
    setFlash({ ok, explain: q.explanationJa });
    goOn.current = () => { goOn.current = null; clearTimeout(timer.current); setFlash(null); setQi(qi + 1); };
    // 改善ループ 45: せつめいの とちゅうで 画面が かくれたら、もどってから 読む 時間を もういちど（クイズと おなじ。まえは かってに つぎへ）
    const mine = goOn.current;
    const arm = () => {
      timer.current = setTimeout(() => {
        if (!isAway()) mine();
        else void whenBack().then(() => { if (goOn.current === mine) arm(); });
      }, ok ? 900 : wrongReadMs(q.explanationJa));
    };
    arm();
  };
  return (
    <div ref={top} className="card scroll-mt-2 p-5">
      <EmmaReactPreload seed={qi} />
      <p className="text-sm font-bold text-[var(--ink-2)]">しつもん {qi + 1} / {questions.length}</p>
      <p className="mt-1 text-lg font-black">{q.promptJa}</p>
      {q.audioText && <button type="button" className="btn mt-3 bg-[var(--surface)]" onClick={() => sayLine(q.audioText!)}>🔊 もういちど きく</button>}
      <div className="mt-4 grid gap-2">
        {q.choices.map((c, i, all) => (
          <button key={c.id} type="button" disabled={!!flash} className={`card min-w-0 px-3 py-3 text-left font-bold [overflow-wrap:anywhere] ${flash && !flash.ok && c.id === q.answer ? "outline outline-4 outline-[var(--ok)]" : ""}`} onClick={() => answer(c.id)}
            {...(process.env.E2E === "1" && c.id === q.answer ? { "data-e2e-correct": "1" } : {})}>{labelsForGrade(all.map((x) => x.label), gradeJa)[i]}</button>
        ))}
      </div>
      {flash && <div className="mt-3 flex items-center justify-center gap-3"><EmmaReact ok={flash.ok} seed={qi} /><p className={`min-w-0 font-bold ${flash.ok ? "text-[var(--ok)]" : "text-[var(--ng)]"}`}>{flash.ok ? "⭕ せいかい！" : `❌ ${tidyNestedParens(flash.explain)}`}</p></div>}
      {flash && !flash.ok && <button ref={goOnBtn} type="button" className="btn btn-primary mt-3 w-full scroll-mb-4" onClick={() => goOn.current?.()}>わかった ▶</button>}
    </div>
  );
}

// ---------------------------------------------------------------------------
// 7. 確認クイズ / 8. スピードリスニング（0.8 → 1.0 → 1.2 倍速）
// ---------------------------------------------------------------------------
/**
 * 改善ループ 3: まちがえた ときの 説明を 見せる 時間。まえは いつも 2.2秒 で、ひらがなを 1もじずつ 読む 子には 読めなかった。
 * 1もじ 0.15秒 ＋ 2秒（4〜10秒）。はやく すすみたい 子は「わかった ▶」
 */
export const wrongReadMs = (text: string): number => Math.min(10_000, Math.max(4000, 2000 + [...text].length * 150));

/**
 * 改善ループ 120: こたえた あとの せつめい（❌）と「わかった」が スマホの 画面の 下に かくれて いた → 見える ところまで だけ うごかす
 *（まちがいの れんしゅう〈WrongPractice〉と おなじ）。ref を つけた ものが 出た とき 1 回。
 */
function useShowWhen<T extends HTMLElement>(on: boolean) {
  const ref = useRef<T>(null);
  useEffect(() => { if (on) ref.current?.scrollIntoView?.({ block: "nearest" }); }, [on]);
  return ref;
}
/** つぎの 問題に なった とき、上が かくれて いたら 問題の はじめへ もどす */
function useBackToTop<T extends HTMLElement>(index: number) {
  const ref = useRef<T>(null);
  useEffect(() => { const el = ref.current; if (index > 0 && el && el.getBoundingClientRect().top < 0) el.scrollIntoView?.({ block: "start" }); }, [index]);
  return ref;
}

export interface QuizRunInitial { index?: number; flash?: { ok: boolean; explain: string } }
/** onAnswer: FINAL 5 の クイズショーの ⭐・たからばこ 用（こたえる たびに よぶ。合否には かかわらない） */
export function QuizRun({ questions, title, onDone, initial, onAnswer }: { questions: Question[]; title?: string; onDone: (logs: AnswerLog[], score: number) => void; initial?: QuizRunInitial; onAnswer?: (ok: boolean, index: number) => void }) {
  const [i, setI] = useState(initial?.index ?? 0);
  const [logs, setLogs] = useState<AnswerLog[]>([]);
  const [flash, setFlash] = useState<{ ok: boolean; explain: string } | null>(initial?.flash ?? null);
  const q = questions[i];
  // 改善ループ 3: おなじ 問題の あいだは おなじ もの（かくたびに つくりなおすと、こたえた しゅんかんに 声が もういちど はじまり、つぎの 問題に かさなる）
  const shown = useMemo(() => toPublic(q), [q]);
  // run15: 1 問に 1 回だけ。時間切れと タップが ほぼ 同時だと flash（state）が まだ 古くて 2 回 こたえた ことに なっていた
  const goOnBtn = useShowWhen<HTMLButtonElement>(!!flash && !flash.ok);
  const top = useBackToTop<HTMLDivElement>(i);
  const answeredIndex = useRef(-1);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const goOn = useRef<(() => void) | null>(null);
  useEffect(() => () => { clearTimeout(timer.current); goOn.current = null; }, []);
  // 改善ループ 20: つぎの 2 問の 音を さきに とる（きく 問題は 出た しゅんかんに 声）
  useEffect(() => prefetchSpeech(questions.slice(i + 1, i + 3).flatMap((x) => toPublic(x).audioText ?? [])), [i, questions]);

  const answer = (a: AnswerEvent) => {
    if (flash || answeredIndex.current === i) return;
    answeredIndex.current = i;
    const ok = a.value === q.answer;
    const nextLogs = [...logs, { itemId: q.itemId, skill: q.skill, questionType: q.type, correct: ok, responseMs: a.responseMs, playbackRate: q.playbackRate }];
    setLogs(nextLogs);
    setFlash({ ok, explain: q.explanationJa });
    onAnswer?.(ok, i);
    // まちがえた ことばは もういちど きかせる（正しい 選択肢も みどりの わくで 見せる）
    // 改善ループ 30: さきに ならさなかった 声は、あって いても こたえた あとに きかせる
    const after = !!shown.hintAudio;
    // 改善ループ 50: 「えいごで どれ？」で まちがえた ときも 正解の 文を きかせる
    const say = speechAfterAnswer(shown, shown.choices?.find((c) => c.id === q.answer)?.label);
    if ((!ok || after) && say) { stopSpeech(); void playItemAudio(shown.audioKey, say); }
    goOn.current = () => {
      goOn.current = null;
      clearTimeout(timer.current);
      setFlash(null);
      if (i + 1 < questions.length) setI(i + 1);
      else onDone(nextLogs, nextLogs.filter((l) => l.correct).length / questions.length);
    };
    // 改善ループ 7: せつめいの とちゅうで 画面が かくれたら、もどってから 読む 時間を もういちど
    const mine = goOn.current;
    const arm = () => {
      timer.current = setTimeout(() => {
        if (!isAway()) mine();
        else void whenBack().then(() => { if (goOn.current === mine) arm(); });
      }, ok ? (after ? 1800 : 700) : wrongReadMs(q.explanationJa));
    };
    arm();
  };

  return (
    <div ref={top} className="scroll-mt-2">
      {title && <p className="mb-2 text-center font-black">{title}</p>}
      <EmmaReactPreload seed={i} />
      <QuestionView key={q.id} q={shown} onAnswer={answer} disabled={!!flash} reveal={flash && !flash.ok ? q.answer : undefined} e2eAnswer={process.env.E2E === "1" ? q.answer : undefined} />
      {flash && <div className={`card mt-3 flex items-center justify-center gap-3 p-3 ${flash.ok ? "sticky bottom-3 z-10" : ""}`}><EmmaReact ok={flash.ok} seed={i} /><p data-quiz-flash className={`min-w-0 font-bold ${flash.ok ? "text-[var(--ok)]" : "text-[var(--ng)]"}`}>{flash.ok ? "⭕ せいかい！" : `❌ ${tidyNestedParens(flash.explain)}`}</p></div>}
      {flash && !flash.ok && <button ref={goOnBtn} type="button" className="btn btn-primary mt-3 w-full scroll-mb-4" onClick={() => goOn.current?.()} data-testid="quiz-go-on">わかった ▶</button>}
    </div>
  );
}

export function SpeedListening({ rounds, onDone, initial }: { rounds: { rate: number; questions: Question[] }[]; onDone: (logs: AnswerLog[], best: number) => void; initial?: { round?: number; quiz?: QuizRunInitial } }) {
  const [r, setR] = useState(initial?.round ?? 0);
  const [all, setAll] = useState<AnswerLog[]>([]);
  const [best, setBest] = useState(0);
  const kana = useKanaMode();
  const schoolGrade = useKanaModeValue().schoolGrade;
  const round = rounds[r];
  return (
    <QuizRun
      key={r}
      title={`⚡ スピードリスニング ラウンド${r + 1}：${speedLabel(round.rate, kana, schoolGrade)}`}
      questions={round.questions}
      initial={r === (initial?.round ?? 0) ? initial?.quiz : undefined}
      onDone={(logs, score) => {
        const merged = [...all, ...logs];
        // そのラウンドで75%以上なら「到達速度」を更新
        const nextBest = score >= 0.75 ? round.rate : best;
        setAll(merged); setBest(nextBest);
        if (r + 1 < rounds.length) setR(r + 1);
        else onDone(merged, nextBest / 1.2);
      }}
    />
  );
}
