"use client";
/**
 * 改善ループ 33: テストで まちがえた 問題だけの れんしゅう（とっくん）。
 * まえは おちると 解説の ながい リストと「もういちど！」だけ で、すぐ べつの 15問が はじまった。文を よめない 1・2年の 子は
 * まちがえた ところを なおさない まま なんども おちた（loop27-firstmonth: 6わり 正解の 子は 35日の うち 14日）。
 *  - 1問ずつ すぐ ⭕❌。まちがえたら 正しい こたえを みどりの わくと 声で 見せて、さいごに もういちど 出す（ぜんぶ できるまで）
 *  - 時間切れ なし・記録も コインも なし（合否の きまりは かえない）。選択肢の 場所は まいかい かわる（場所を おぼえても できない）
 */
import { useEffect, useMemo, useRef, useState } from "react";
import type { PublicQuestion } from "@/lib/curriculum/questions";
import type { TestSubmitResponse } from "@/lib/api/contracts";
import { gradeLocally, type Strictness } from "@/lib/grading/localGrader";
import { speechAfterAnswer } from "@/lib/curriculum/publicQuestion";
import { playItemAudio, stopSpeech } from "@/lib/speech/tts";
import { tidyNestedParens } from "@/lib/curriculum/tidyJa";
import { StandingFigure } from "@/components/characters/StandingArt";
import { EmmaResult } from "@/components/lesson/EmmaReact";
import { useKeepAwake } from "@/lib/device/away";
import { QuestionView, type AnswerEvent } from "./QuestionView";
import { useKanaMode } from "@/lib/kana/KanaMode";
import { contentJaForChild } from "@/lib/kana/gradeKanji";
import { useGradeJa } from "@/lib/kana/useGradeJa";

export interface PracticeItem { q: PublicQuestion; /** 選択肢の id か、かく ことば */ answer: string; explainJa: string }

/** まちがえた 問題の うち、ここで ⭕❌ が わかる もの（マイクの 問題・正解が わからない ものは のぞく） */
export function practiceItems(questions: readonly PublicQuestion[], feedback: TestSubmitResponse["feedback"]): PracticeItem[] {
  return feedback.flatMap((f): PracticeItem[] => {
    const q = questions.find((x) => x.id === f.questionId);
    if (f.correct || !q || !f.correctAnswer) return [];
    const explainJa = f.explanationJa ?? "";
    if (q.type === "spell") return [{ q, answer: f.correctAnswer, explainJa }];
    const hit = (q.choices ?? []).filter((c) => c.label === f.correctAnswer);
    return hit.length === 1 ? [{ q, answer: hit[0].id, explainJa }] : [];
  });
}

/** turn 回めに 見せる 問題（時間切れ なし・選択肢を ずらす） */
export function practiceView(q: PublicQuestion, turn: number): PublicQuestion {
  const n = q.choices?.length ?? 0;
  const by = n ? 1 + (turn % Math.max(1, n - 1)) : 0;
  return { ...q, timeLimitMs: undefined, choices: q.choices && [...q.choices.slice(by), ...q.choices.slice(0, by)] };
}

/**
 * 改善ループ 50: テストと おなじ きびしさで 見る（まとめ・ボスは school）。まえは いつも やさしい 見かたで、「.」わすれで ボスに おちた 子が
 * おなじ ものを 書いても「⭕ せいかい！」→ つぎの ボスで また ×。note = なにが おしいか（書く もんだい だけ）
 */
export function checkPractice(item: PracticeItem, value: string, strictness: Strictness): { ok: boolean; note: string } {
  if (item.q.type !== "spell") return { ok: value === item.answer, note: "" };
  const g = gradeLocally(item.answer, value, strictness);
  return { ok: g.verdict === "PASS", note: g.verdict === "RETRY" ? g.feedbackJa : "" };
}

const RIGHT_MS = 900;

export function WrongPractice({ items, passed, strictness = "lenient", onRetry, onBack }: { items: PracticeItem[]; passed: boolean; strictness?: Strictness; onRetry: () => void; onBack: () => void }) {
  // loop139: 1・2年（かなモード）の 子には 漢字の ある かいせつを 出さない
  const kana = useKanaMode();
  // loop147: 小3〜6 は まだ ならって いない 漢字の ある ことばを よみに
  const gradeJa = useGradeJa();
  const [queue, setQueue] = useState<number[]>(() => items.map((_, i) => i));
  const [turn, setTurn] = useState(0);
  const [flash, setFlash] = useState<{ ok: boolean; note: string } | null>(null);
  const answered = useRef(-1);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const item = items[queue[0]];
  const shown = useMemo(() => (item ? practiceView(item.q, turn) : null), [item, turn]);
  useKeepAwake(!!item);
  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => { window.scrollTo({ top: 0 }); }, [turn]);
  // たてに ながい 問題では「わかった」が 画面の 下に かくれる → 見える ところまで だけ うごかす
  const goOn = useRef<HTMLButtonElement>(null);
  useEffect(() => { if (flash && !flash.ok) goOn.current?.scrollIntoView?.({ block: "nearest" }); }, [flash]);

  const next = (ok: boolean) => {
    clearTimeout(timer.current);
    stopSpeech();
    setFlash(null);
    setQueue(([head, ...rest]) => (ok ? rest : [...rest, head]));
    setTurn((t) => t + 1);
  };

  if (!item || !shown) {
    return (
      <div className="card rpg-rivets p-6 text-center" data-testid="practice-done">
        <div className="flex items-end justify-center gap-1" aria-hidden>
          <StandingFigure id="riko" pose="cheer" height={100} />
          <StandingFigure id="birimo" mood="excited" height={84} />
        </div>
        <h2 className="font-title mt-2 text-2xl text-[var(--gold-dark)]">ぜんぶ できた！</h2>
        <p className="mt-2 font-bold">{passed ? "まちがえた もんだいも もう だいじょうぶ！" : "いまなら できるよ。もういちど ちょうせんしよう！"}</p>
        {/* 改善ループ 119: ぜんぶ できた → エマ先生も よろこぶ（ごうかく まえ でも れんしゅうは できた ので ほめる） */}
        <EmmaResult passed seed={turn} line="ぜんぶ いえたね！ すごい！" />
        {!passed && <button className="btn btn-coin mt-4 w-full" onClick={onRetry} data-testid="practice-retry">もういちど ちょうせん ▶</button>}
        <button className="btn btn-primary mt-3 w-full" onClick={onBack}>けっかに もどる</button>
      </div>
    );
  }

  // loop151: 書く 問題の「おしい！単語は合ってるよ。」も 子の 字で（まえは 解説 だけ かえて、単・記号 などが そのまま 出た）
  const noteJa = flash?.note ? gradeJa(contentJaForChild(flash.note, kana) ?? "") || "おしい！ もういちど かいてみよう。" : "";

  const answer = (a: AnswerEvent) => {
    if (flash || answered.current === turn) return;
    answered.current = turn;
    const { ok, note } = checkPractice(item, a.value, strictness);
    setFlash({ ok, note });
    const say = speechAfterAnswer(item.q, item.q.type === "spell" ? item.answer : item.q.choices?.find((c) => c.id === item.answer)?.label);
    if (say && (!ok || item.q.hintAudio)) { stopSpeech(); void playItemAudio(item.q.audioKey, say); }
    if (ok) timer.current = setTimeout(() => next(true), item.q.hintAudio ? 1800 : RIGHT_MS);
  };

  return (
    <div className="space-y-4" data-testid="practice">
      <button type="button" className="-my-2 inline-flex min-h-10 items-center text-sm font-bold text-[var(--on-dark-2)] underline" onClick={onBack}>◀ けっかに もどる</button>
      <div className="flex items-center justify-between">
        <h1 className="rpg-title text-lg">💪 まちがえた もんだいの れんしゅう</h1>
        <span className="shrink-0 whitespace-nowrap rounded-full border-2 border-[var(--gold)] bg-black/30 px-3 py-0.5 font-title text-[var(--volt)]" data-testid="practice-left">あと {queue.length}</span>
      </div>
      <QuestionView key={turn} q={shown} onAnswer={answer} disabled={!!flash} reveal={flash && !flash.ok ? item.answer : undefined} e2eAnswer={process.env.E2E === "1" ? item.answer : undefined} />
      {flash && (
        <p className={`card p-3 text-center font-bold ${flash.ok ? "sticky bottom-3 z-10 text-[var(--ok)]" : "text-[var(--ng)]"}`} role="status">
          {flash.ok ? "⭕ せいかい！" : `❌ ${noteJa}${noteJa ? " " : ""}${gradeJa(tidyNestedParens(contentJaForChild(item.explainJa, kana) ?? "")) || "こたえを よく みてね。"}`}
        </p>
      )}
      {flash && !flash.ok && <button ref={goOn} type="button" className="btn btn-primary w-full scroll-mb-4" onClick={() => next(false)} data-testid="practice-go-on">わかった ▶</button>}
    </div>
  );
}
