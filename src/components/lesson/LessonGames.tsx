"use client";
/**
 * FINAL 5（PLAN Work list 5）: 1〜4年の あそびかたの へんか（src/lib/curriculum/variety.ts）。
 * どれも よむ ちからは いらない（え ＋ おと ＋ タップ）。きろく（AnswerLog）は のこさない れんしゅう。
 *  - MysteryCards: さきに おとだけ → タップで え と ことば
 *  - FindPictures: おとを きいて えを さがす（のこりの ことばは いつもの カード）
 *  - EmmaSays:     エマせんせいが いったら うごく・ビリモが いったら フリーズ
 *  - QuizShowRun:  クイズの 見せかた（クイズショー・たからさがし・ボス クイズショー）。もんだいと 合否は いつもの QuizRun
 *  - StepHint:     はじめて その ステップに きた ときの エマせんせいの ひとこと（とじられる・じゃまを しない）
 */
import { useEffect, useMemo, useRef, useState } from "react";
import type { LearningItemDef } from "@/lib/domain/types";
import type { Question } from "@/lib/curriculum/questions";
import { audioKeyOf } from "@/lib/curriculum/publicQuestion";
import { canPicture } from "@/lib/curriculum/emoji";
import { emmaSaysRounds, findOrder, QUIZ_SHOW_TITLE, type QuizShow } from "@/lib/curriculum/variety";
import { playItemAudio, prefetchSpeech, stopSpeech } from "@/lib/speech/tts";
import type { AnswerLog } from "@/lib/services/progressService";
import { Portrait } from "@/components/characters/CharacterArt";
import { MonsterFigure } from "@/components/characters/MonsterArt";
import { EmmaFace } from "@/components/lesson/EmmaFace";
import { EMMA_SAYS_TURN_POOL, EmmaBust, emmaReactPose, EmmaReactPreload } from "@/components/lesson/EmmaReact";
import { pickEmmaPose } from "@/lib/teacher/emmaPose";
import { emojiFit } from "@/lib/game/stickers";
import { Flashcards, QuizRun, type Done, type QuizRunInitial } from "@/components/lesson/LessonSteps";

const NextBtn = ({ onClick, label = "つぎへ ▶" }: { onClick: () => void; label?: string }) => (
  <button className="btn btn-primary mt-6 w-full" onClick={onClick}>{label}</button>
);
const say = (it: LearningItemDef) => void playItemAudio(audioKeyOf(it.id), it.text);

/** エマせんせいの かお（絵が なければ 👩‍🏫）。FINAL 10: 小さな ファイルに 分けた */
export { EmmaFace };

// ---------------------------------------------------------------------------
// カード: なんの ことば かな？（さきに おと → タップで え）
// ---------------------------------------------------------------------------
export function MysteryCards({ items, onDone, initial }: { items: LearningItemDef[]; onDone: Done; initial?: { index?: number; open?: boolean } }) {
  const [i, setI] = useState(initial?.index ?? 0);
  const [open, setOpen] = useState(initial?.open ?? false);
  const it = items[i];
  useEffect(() => {
    const card = items[i];
    if (!card) return;
    const t = setTimeout(() => say(card), 300);
    return () => { clearTimeout(t); stopSpeech(); };
  }, [i, items]);
  // 改善ループ 20: つぎの ことばの 音を さきに とる（3G でも カードが 出たら すぐ 声）
  useEffect(() => prefetchSpeech(items.slice(i + 1, i + 4).map((x) => x.text)), [i, items]);
  if (!it) return <NextBtn onClick={() => onDone()} />;
  const next = () => (i + 1 < items.length ? (setI(i + 1), setOpen(false)) : onDone());
  return (
    <div className="text-center" data-testid="mystery-cards">
      <p className="font-bold text-[var(--on-dark-2)]">🎁 なんの ことば かな？ きいてから カードを タップ（{i + 1}/{items.length}）</p>
      <button className="card mx-auto mt-4 grid aspect-[3/4] w-64 place-items-center p-6" onClick={() => { setOpen(true); say(it); }}
        aria-label={open ? `${it.text}（タップで もういちど きく）` : "なぞの カード（タップで あける）"}>
        {open
          ? <span className="ring-pop"><span className="block text-7xl" aria-hidden>{canPicture(it) ? it.emoji : "💬"}</span><span className="mt-2 block text-3xl font-black [overflow-wrap:anywhere]" lang="en">{it.text}</span><span className="mt-2 block text-xl text-[var(--ink-2)]">{it.ja}</span></span>
          : <span><span className="block text-8xl" aria-hidden>❓</span><span className="mt-3 block text-sm font-bold text-[var(--ink-2)]">タップで あけよう</span></span>}
      </button>
      <button type="button" className="btn mx-auto mt-3 block bg-[var(--surface)] px-6" onClick={() => say(it)} data-testid="flashcard-listen">🔊 もういちど きく</button>
      {open && <NextBtn onClick={next} />}
    </div>
  );
}

// ---------------------------------------------------------------------------
// カード: おとを きいて えを さがそう（findIds の ことば）→ のこりは いつもの カード
// ---------------------------------------------------------------------------

export function FindPictures({ items, findIds, onDone, initial }: { items: LearningItemDef[]; findIds: string[]; onDone: Done; initial?: { round?: number; cardsPhase?: boolean } }) {
  const finds = useMemo(() => findIds.flatMap((id) => items.filter((i) => i.id === id)), [findIds, items]);
  const rest = useMemo(() => items.filter((i) => !findIds.includes(i.id)), [findIds, items]);
  // きく じゅんばん: えの ならびと ちがう じゅんばん。
  // 改善ループ 177: まえは いつも 2・4・6・1・3・5 ばんめで、きかなくても じゅんに おせば すすめた → ことばで きまる まぜかた（おなじ レッスンは いつも おなじ）
  const order = useMemo(() => findOrder(finds), [finds]);
  const [round, setRound] = useState(initial?.round ?? 0);
  const [cardsPhase, setCardsPhase] = useState(initial?.cardsPhase ?? false);
  const [miss, setMiss] = useState<string | null>(null);
  const [misses, setMisses] = useState(0);
  const [found, setFound] = useState<string | null>(null);
  const target = order[round];
  // 改善ループ 41: まちがえた あとの「もういちど」の 声は、つぎの タップ・画面を はなれた ときは やめる（まえは マップに もどっても なった）
  const again = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(again.current), []);
  useEffect(() => {
    if (!target || cardsPhase) return;
    const t = setTimeout(() => say(target), 350);
    return () => { clearTimeout(t); stopSpeech(); };
  }, [target, cardsPhase]);
  // 改善ループ 20: つぎに きく ことば・あとの カードの ことばを さきに とる
  useEffect(() => prefetchSpeech([...order.slice(round + 1, round + 3), ...rest.slice(0, 2)].map((x) => x.text)), [round, order, rest]);

  if (cardsPhase) return <Flashcards items={rest} onDone={onDone} />;
  if (!target) {
    return (
      <div className="card p-6 text-center" data-testid="find-done">
        <p className="text-5xl" aria-hidden>🔍✨</p>
        <p className="mt-2 font-black">ぜんぶ みつけたね！</p>
        {rest.length > 0 && <p className="mt-1 text-sm text-[var(--ink-2)]">のこりの ことばは カードで みよう</p>}
        <NextBtn onClick={() => (rest.length ? setCardsPhase(true) : onDone())} />
      </div>
    );
  }
  const tap = (it: LearningItemDef) => {
    if (found) return;
    clearTimeout(again.current);
    if (it.id === target.id) {
      setFound(it.id); setMiss(null);
      say(it);
      setTimeout(() => { setFound(null); setMisses(0); setRound((r) => r + 1); }, 1300);
    } else {
      setMiss(it.id); setMisses((m) => m + 1);
      again.current = setTimeout(() => say(target), 500);
    }
  };
  return (
    <div className="card p-5 text-center" data-testid="find-pictures">
      <p className="font-black">🔍 おとを きいて えを さがそう！（{round + 1}/{order.length}）</p>
      <button type="button" className="btn btn-coin mt-3 px-6" onClick={() => say(target)} data-testid="find-listen">🔊 もういちど きく</button>
      <div className={`mt-4 grid gap-3 ${finds.length <= 4 ? "grid-cols-2" : "grid-cols-3"}`}>
        {finds.map((it) => {
          const hint = misses >= 2 && it.id === target.id;
          const done = order.slice(0, round).some((d) => d.id === it.id);
          return (
            <button key={it.id} type="button" onClick={() => tap(it)} aria-label={done ? `${it.text}（みつけた）` : "この え"}
              data-find={it.id === target.id ? "target" : "other"}
              className={`card grid aspect-square place-items-center text-5xl transition ${found === it.id ? "outline outline-4 outline-[var(--ok)]" : miss === it.id ? "opacity-40" : ""} ${hint && found !== it.id ? "outline outline-4 outline-[var(--coin)] glow" : ""}`}>
              <span aria-hidden className={emojiFit(it.emoji ?? "")}>{it.emoji}</span>
              {done && <span className="text-xs font-black text-[var(--ok)]">⭕</span>}
            </button>
          );
        })}
      </div>
      <p className="mt-3 min-h-6 font-bold" aria-live="polite">
        {found ? <span className="text-[var(--ok)]">⭕ そう！ <span lang="en">{target.text}</span>{target.ja ? <> ＝ {target.ja}</> : ""}</span>
          : miss ? <span className="text-[var(--ng)]">ちがうよ。もういちど きいてみよう</span> : ""}
      </p>
    </div>
  );
}

// ---------------------------------------------------------------------------
// うごこう: エマせんせいが いったら うごく・ビリモが いったら フリーズ
// ---------------------------------------------------------------------------
export function EmmaSays({ items, lessonNo, actions, onDone, initial }: { items: LearningItemDef[]; lessonNo: number; actions: Record<string, string>; onDone: Done; initial?: { round?: number } }) {
  const rounds = useMemo(() => emmaSaysRounds(items.map((i) => i.id), lessonNo), [items, lessonNo]);
  const [r, setR] = useState(initial?.round ?? 0);
  const [res, setRes] = useState<{ ok: boolean } | null>(null);
  const [score, setScore] = useState(0);
  const cur = rounds[r];
  const it = cur ? items.find((i) => i.id === cur.id) : undefined;
  useEffect(() => {
    if (!it) return;
    const t = setTimeout(() => say(it), 500);
    return () => { clearTimeout(t); stopSpeech(); };
  }, [it, r]);
  // 改善ループ 20: つぎの ことばの 音を さきに とる（3G でも カードが 出たら すぐ 声）
  useEffect(() => prefetchSpeech(rounds.slice(r + 1, r + 4).flatMap((x) => items.filter((i) => i.id === x.id).map((i) => i.text))), [r, rounds, items]);
  if (!cur || !it) {
    return (
      <div className="card p-6 text-center">
        <div className="flex justify-center"><EmmaBust pose="cheer" size={96} testId="emma-says-done" fallback={<p className="text-5xl" aria-hidden>🙌</p>} /></div>
        <p className="mt-2 font-black">からだで おぼえたね！ {rounds.length}かいちゅう {score}かい できたよ</p>
        <NextBtn onClick={() => onDone()} />
      </div>
    );
  }
  const emma = cur.who === "emma";
  const answer = (moved: boolean) => {
    if (res) return;
    const ok = moved === emma;
    setRes({ ok });
    if (ok) setScore((s) => s + 1);
    setTimeout(() => { setRes(null); setR(r + 1); }, ok ? 900 : 2200);
  };
  return (
    <div className="card p-6 text-center" data-testid="emma-says" data-tpr-who={cur.who}>
      <p className="font-bold text-[var(--ink-2)]">🧊 エマせんせいが いったら うごこう！ ビリモが いったら フリーズ！（{r + 1}/{rounds.length}）</p>
      <div className="mt-3 flex items-center justify-center gap-3">
        {/* 改善ループ 119: まるい 顔（いつも おなじ）→ エマ先生の 上半身。ばん → ゆびを たてて・こたえた あと → ほめる／おしい！ */}
        <EmmaBust
          pose={res ? emmaReactPose(res.ok, r) : emma ? pickEmmaPose(EMMA_SAYS_TURN_POOL, r) : "idle"}
          size={64}
          dim={!emma && !res}
          testId="emma-says-emma"
          fallback={<span className={emma ? "" : "opacity-25 grayscale"}><EmmaFace size={64} /></span>}
        />
        <EmmaReactPreload seed={r} />
        <span className={emma ? "opacity-25 grayscale" : ""}><Portrait id="birimo" size={64} /></span>
      </div>
      <p className="mt-2 text-lg font-black">{emma ? "👩‍🏫 エマせんせいの ばん" : "ビリモの ばん（ひっかけ かも！）"}</p>
      <p className="my-3 text-6xl" aria-hidden>{it.emoji}</p>
      <p className="text-3xl font-black [overflow-wrap:anywhere]" lang="en">{it.text}</p>
      <p className="mt-1 text-[var(--ink-2)]">{it.ja}{actions[it.text] ? ` — ${actions[it.text]}` : ""}</p>
      <button type="button" className="btn mt-3 bg-[var(--surface)]" onClick={() => say(it)}>🔊 きく</button>
      {/* 改善ループ 17: 大きい 字では「🧊/フリー/ズ」の 3行に なった → たてに 2つ（lt-col） */}
      <div className="lt-col mt-4 flex gap-3">
        <button type="button" className="btn btn-primary flex-1 whitespace-nowrap px-2" disabled={!!res} onClick={() => answer(true)} data-testid="tpr-move">🙆 うごく</button>
        <button type="button" className="btn flex-1 whitespace-nowrap bg-[var(--surface)] px-2" disabled={!!res} onClick={() => answer(false)} data-testid="tpr-freeze">🧊 フリーズ</button>
      </div>
      {res && <p className={`mt-3 font-bold ${res.ok ? "text-[var(--ok)]" : "text-[var(--ng)]"}`} aria-live="polite">
        {res.ok ? (emma ? "⭕ ナイス！ よく きいたね" : "⭕ ひっかからなかったね！") : (emma ? "❌ エマせんせいの ときは うごこう！" : "❌ ビリモの ときは フリーズだよ！")}
      </p>}
    </div>
  );
}

// ---------------------------------------------------------------------------
// クイズの 見せかた（もんだい・合否は QuizRun のまま）
// ---------------------------------------------------------------------------
const BOSS_MONSTERS = ["mon-006", "mon-019", "mon-037", "mon-055", "mon-070"];

export function QuizShowRun({ show, questions, lessonNo, onDone, initial }: { show: QuizShow; questions: Question[]; lessonNo: number; onDone: (logs: AnswerLog[], score: number) => void; initial?: QuizRunInitial }) {
  const [marks, setMarks] = useState<boolean[]>([]);
  const n = questions.length;
  const right = marks.filter(Boolean).length;
  const run = <QuizRun title={QUIZ_SHOW_TITLE[show]} questions={questions} initial={initial} onDone={onDone} onAnswer={(ok) => setMarks((m) => [...m, ok])} />;
  if (show === "check") return run;
  return (
    <div className="space-y-3">
      <div className="card p-3 text-center" data-testid={`quiz-show-${show}`}>
        {show === "quiz_show" && (
          <div className="flex items-center gap-3">
            <Portrait id="haru" size={48} />
            <div className="min-w-0 flex-1 text-left">
              <p className="text-sm font-black">ハルの クイズショー！ せいかいで ⭐ を あつめよう</p>
              <p className="mt-1 text-xl tracking-wider" aria-label={`ほし ${right}こ`}>{Array.from({ length: n }, (_, i) => (i < marks.length ? (marks[i] ? "⭐" : "・") : "☆")).join("")}</p>
            </div>
          </div>
        )}
        {show === "treasure" && (
          <div>
            <p className="text-sm font-black">せいかいすると たからばこが ひらくよ！</p>
            <p className="mt-1 text-2xl tracking-wider" aria-label={`たから ${right}こ`}>{Array.from({ length: n }, (_, i) => (i < marks.length ? (marks[i] ? "💎" : "🪨") : "🎁")).join("")}</p>
          </div>
        )}
        {show === "boss_show" && (
          <div className="flex items-center gap-3">
            <MonsterFigure id={BOSS_MONSTERS[Math.floor(lessonNo / 5) % BOSS_MONSTERS.length]} size={64} />
            <div className="min-w-0 flex-1 text-left">
              <p className="text-sm font-black">この 5かいの ことばで ボスに いどもう！ {lessonNo % 30 === 0 ? "ボスせん" : "まとめテスト"}の れんしゅうだよ</p>
              <div className="rpg-gauge mt-2" role="img" aria-label={`ボスの げんき ${Math.max(0, n - right)} / ${n}`}>
                <span style={{ width: `${n ? Math.max(0, ((n - right) / n) * 100) : 0}%`, ["--gauge" as string]: "var(--berry)" }} />
              </div>
              {right > 0 && right >= Math.ceil(n * 0.7) && <p className="mt-1 text-xs font-black text-[var(--ok)]">ボスが よろよろ！ あと すこし！</p>}
            </div>
          </div>
        )}
      </div>
      {run}
    </div>
  );
}

// ---------------------------------------------------------------------------
// はじめての ステップの ひとこと（localStorage に おぼえる。かな だけ）
// ---------------------------------------------------------------------------
export const STEP_HINTS: Record<string, string> = {
  teacher_video: "まずは わたしの じゅぎょう。きいて、まねして いってみてね！",
  flashcards: "カードを タップすると えいごが きけるよ。🔊で なんども きいてね。",
  "flashcards:mystery": "なぞの カード！ さきに おとを きいて、なにか かんがえてから あけてね。",
  "flashcards:find": "おとを きいて、あう えを タップ！ まちがえても だいじょうぶ。",
  tpr: "えいごを きいて、からだを うごかそう。うごけたら「できた！」を おしてね。",
  "tpr:emma_says": "わたしが いったら うごいてね。ビリモが いったら うごかずに フリーズ！",
  phonics: "もじの おとを きいてみよう。ことばを おすと おとを つなげて よむよ。",
  school_expressions: "がっこうで つかう えいごだよ。🔊を おして きいてみよう。",
  passage: "🔊で きいたり、よんだり して、しつもんに こたえてね。",
  pronunciation: "🎤を おして まねして いってみよう。マイクが なくても だいじょうぶ。",
  quiz: "クイズで たしかめよう！ 🔊を きいて こたえを えらんでね。",
  "quiz:boss_show": "5かいめは ボス クイズショー！ この 5かいの ことばが でるよ。",
  speed_listening: "だんだん はやく なるよ。よく きいて すばやく えらぼう！",
  conversation: "さいごは おしゃべり！ 🎤で はなすか、ことばの ボタンを えらんでね。",
};
const HINT_STORE = "eq-step-hints-v1";

export function hintKeyFor(kind: string, variant?: string): string {
  const k = variant ? `${kind}:${variant}` : kind;
  return STEP_HINTS[k] ? k : kind;
}

/**
 * 改善ループ 128: お子さま（c…）は 子どもごと（まえは 端末で 1つ → 2人めの きょうだいには ひとことが 1つも 出なかった。
 * FirstTimeGuide〈改善ループ 6〉と おなじ）。おためし・オフラインは いままでどおり 端末で 1つ
 */
export const stepHintStore = (learnerRef?: string) => (learnerRef?.startsWith("c") ? `${HINT_STORE}:${learnerRef}` : HINT_STORE);

export function StepHint({ hintKey, learnerRef }: { hintKey: string; learnerRef?: string }) {
  const [show, setShow] = useState(false);
  const shownFor = useRef<string | null>(null);
  const store = stepHintStore(learnerRef);
  useEffect(() => {
    // ひとことの ない ステップで まえの カードが 空の まま のこらない ように
    if (!STEP_HINTS[hintKey]) { setShow(false); return; }
    if (shownFor.current === `${store}|${hintKey}`) return;
    shownFor.current = `${store}|${hintKey}`;
    try {
      const seen = new Set<string>(JSON.parse(localStorage.getItem(store) || "[]"));
      if (seen.has(hintKey)) { setShow(false); return; }
      seen.add(hintKey);
      localStorage.setItem(store, JSON.stringify([...seen]));
      setShow(true);
    } catch {
      setShow(false);
    }
  }, [hintKey, store]);
  // 改善ループ 122: 「わかった」を おさずに クイズを はじめる 子は、こたえの ボタンが さいごまで 小さい スマホの 画面の 下に おされて いた
  // → ほかの ボタンを おしたら（もう はじめて いる）しまう。click は ボタンの しごとの あとに とどくので、おした ものは きえない
  useEffect(() => {
    if (!show) return;
    const started = (e: MouseEvent) => {
      const el = e.target as Element | null;
      if (el?.closest?.("button") && !el.closest("[data-testid='step-hint']")) setShow(false);
    };
    document.addEventListener("click", started);
    return () => document.removeEventListener("click", started);
  }, [show, hintKey]);
  if (!show || !STEP_HINTS[hintKey]) return null;
  return (
    // 改善ループ 17: 字を 大きく した スマホでは 文が 4〜5文字の たての 列に なり「。」が 行の はじめに きた → 文に 11字ぶんの はばを とり、入らなければ ボタンは 下の 行
    <div className="card flex flex-wrap items-center gap-3 p-3" role="note" data-testid="step-hint">
      <EmmaFace size={44} />
      <p className="min-w-[11em] flex-1 text-sm font-bold">{STEP_HINTS[hintKey]}</p>
      <button type="button" className="btn ml-auto shrink-0 whitespace-nowrap bg-[var(--surface)] px-3 py-1 text-sm" onClick={() => setShow(false)}>わかった</button>
    </div>
  );
}
