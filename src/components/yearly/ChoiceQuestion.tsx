"use client";
/**
 * 力だめしの 選ぶ 問題（聞く・読む）。テストなので その場では ⭕❌ を 出さない（さいごに まとめて 採点）。
 *  - 聞く: ▶ で 読み上げ（YEARLY_RULES.playsPerItem 回まで）。会話は A / B で 声の 高さを かえる。
 *    ステージ1〜2 の「つづきを えらぶ」問題は 選択肢も 読み上げる（英検の 低い級と 同じ）
 *  - 読む: 文章（あれば）＋ しつもん
 */
import { useEffect, useRef, useState } from "react";
import { YEARLY_RULES } from "@/lib/domain/config";
import { browserSynth } from "@/lib/speech/voice";
import { stopSpeech } from "@/lib/speech/tts";
import { loadTtsManifest, playTtsUrl, ttsUrlNow } from "@/lib/speech/ttsAudio";
import { speakTtsText } from "@/lib/speech/ttsKey";
import { choiceSpeech, canUseRecorded, yearlyItemLines } from "@/lib/yearly/audio";
import type { ChoiceItem, ReadingPassage } from "@/lib/yearly/types";
import { onAway } from "@/lib/device/away";
import { useKanaMode } from "@/lib/kana/KanaMode";
import { contentJaForChild } from "@/lib/kana/gradeKanji";
import { useGradeJa } from "@/lib/kana/useGradeJa";

export { choiceSpeech };

const NUM = ["1", "2", "3", "4"];

const mp3Of = (text: string) => ttsUrlNow(speakTtsText(text, "en"));

/** 改善ループ 23: recorded = エマ先生の 声（mp3）で。ならせなければ ブラウザの 声 */
async function say(text: string, pitch = 1, rate = 0.9, recorded = false): Promise<void> {
  const url = recorded ? mp3Of(text) : null;
  if (url && (await playTtsUrl(url, rate).done)) return;
  return browserSay(text, pitch, rate);
}

function browserSay(text: string, pitch: number, rate: number): Promise<void> {
  return new Promise((resolve) => {
    const synth = browserSynth();
    if (!synth) return resolve();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "en-US";
    u.rate = rate;
    u.pitch = pitch;
    const voices = synth.getVoices();
    u.voice = voices.find((v) => v.lang.startsWith("en") && /female|samantha|jenny|aria|zira/i.test(v.name)) ?? voices.find((v) => v.lang.startsWith("en")) ?? null;
    // onend が こない ブラウザが あるので、ことばの 数から 見つもった 時間で かならず おわる
    const guard = setTimeout(resolve, 2500 + text.split(/\s+/).length * 700);
    u.onend = () => { clearTimeout(guard); resolve(); };
    u.onerror = () => { clearTimeout(guard); resolve(); };
    synth.speak(u);
  });
}
const pause = (ms: number) => new Promise((r) => setTimeout(r, ms));

export function ChoiceQuestion({ item, stage, passage, picked, onPick, plays: playsFromParent, onPlays }: {
  item: ChoiceItem;
  stage: number;
  passage?: ReadingPassage;
  picked: number | undefined;
  onPick: (i: number) => void;
  /** loop131: きいた 回数は 親（YearlyView）が もつ。まえは ◀ で もどって ▶ で くると「のこり 2かい」に もどって いた */
  plays?: number;
  onPlays?: (delta: number) => void;
}) {
  // loop147: 小3〜6 は まだ ならって いない 漢字の ある ことばを よみに。1・2年は 漢字の ある 問題文を 出さない
  const gradeJa = useGradeJa();
  const kana = useKanaMode();
  const promptJa = gradeJa(contentJaForChild(item.promptJa, kana) ?? "");
  const [ownPlays, setOwnPlays] = useState(0);
  const plays = playsFromParent ?? ownPlays;
  const setPlays = (f: (p: number) => number) => { if (onPlays) onPlays(f(0)); else setOwnPlays(f); };
  const [playing, setPlaying] = useState(false);
  const alive = useRef(true);
  const turn = useRef(0);
  useEffect(() => {
    alive.current = true;
    return () => { alive.current = false; stopSpeech(); };
  }, []);

  // 改善ループ 23: ブラウザの 声も mp3 も ない（LINE の 中の ブラウザ など）→ きこえないまま こたえさせず、ひらきなおして もらう
  const [noSound, setNoSound] = useState(false);
  useEffect(() => {
    if (item.skill !== "listening") return;
    let on = true;
    void loadTtsManifest().then(() => { if (on) setNoSound(!browserSynth() && !canUseRecorded(yearlyItemLines(item, stage), (t) => !!mp3Of(t), false)); });
    return () => { on = false; };
  }, [item, stage]);

  const listening = item.skill === "listening";
  const soundChoices = stage === 1 && item.format !== "picture";
  const left = YEARLY_RULES.playsPerItem - plays;
  // 改善ループ 32: 選択肢の 1つだけ エマ先生の 声に ならない ように（ぜんぶ ある とき だけ）。ブラウザの 声が ない ときは ある 声だけでも
  const choicesRecorded = () => !browserSynth() || item.choices.every((c) => !!mp3Of(choiceSpeech(item, c)));

  const play = async () => {
    if (playing || left <= 0) return;
    const id = ++turn.current;
    const mine = () => alive.current && turn.current === id;
    setPlays((p) => p + 1);
    setPlaying(true);
    stopSpeech();
    // 改善ループ 7: きいて いる とちゅうで 画面が かくれた（電話 など）→ とめて、きいた 回数に 入れない
    const off = onAway((away) => {
      if (!away || !mine()) return;
      turn.current++;
      stopSpeech();
      setPlays((p) => p - 1);
      setPlaying(false);
    });
    await readAll(mine).finally(off);
    if (mine()) setPlaying(false);
  };

  const readAll = async (mine: () => boolean) => {
    const lines = yearlyItemLines(item, stage);
    const recorded = canUseRecorded(lines, (t) => !!mp3Of(t), !!browserSynth());
    for (const l of lines) {
      if (l.before) await pause(l.before);
      if (!mine()) return;
      await say(l.en, l.pitch, 0.9, recorded);
      if (l.after) await pause(l.after);
    }
  };

  return (
    <div className="space-y-3">
      {promptJa && <p className="text-sm font-bold text-[var(--ink-2)]">{promptJa}</p>}

      {listening && (
        <button className={`btn w-full ${left > 0 ? "btn-coin" : "btn-ghost"}`} onClick={() => void play()} disabled={playing || left <= 0} aria-label={`きく（のこり ${left} かい）`}>
          {playing ? "🔊 きいてね…" : left > 0 ? `▶ きく（のこり ${left} かい）` : "もう きけないよ。えらんでね"}
        </button>
      )}

      {listening && noSound && <p className="rounded-xl bg-black/25 p-2 text-center text-sm font-bold" role="status" data-testid="yearly-no-sound">🔇 この ブラウザでは おとが でないよ。Safari か Chrome で ひらいてね。</p>}

      {passage && (
        <article className="rounded-xl border border-[var(--gold)]/40 bg-black/25 p-3" aria-label={passage.title}>
          <p lang="en" className="font-black">{passage.title}</p>
          <div lang="en" className="mt-1 space-y-1 text-sm leading-relaxed">
            {passage.lines.map((l, i) => <p key={i}>{l}</p>)}
          </div>
        </article>
      )}

      {item.prompt && (!listening || item.format === "dialog" || item.format === "passage") && (
        <p lang="en" className="text-lg font-black leading-snug">{item.prompt}</p>
      )}
      {soundChoices && !listening && <p className="text-xs font-bold text-[var(--ink-2)]">🔊を おすと、その ことばを いれた ぶんが きけるよ</p>}

      {item.format === "picture" ? (
        <div className="grid grid-cols-3 gap-2" role="radiogroup" aria-label="えを えらぶ">
          {item.choices.map((c, i) => (
            <button
              key={i}
              role="radio"
              aria-checked={picked === i}
              aria-label={`${NUM[i]}: ${item.alt?.[i] ?? c}`}
              onClick={() => onPick(i)}
              className={`rounded-2xl border-4 bg-[var(--surface)] p-3 text-center transition ${picked === i ? "border-[var(--volt)] bg-[var(--volt)]/20" : "border-transparent"}`}
            >
              <span className="block text-xs font-black text-[var(--ink-2)]">{NUM[i]}</span>
              <span className="block text-4xl leading-tight" aria-hidden>{c}</span>
            </button>
          ))}
        </div>
      ) : (
        <div className="grid gap-2" role="radiogroup" aria-label="こたえを えらぶ">
          {item.choices.map((c, i) => {
            const pick = (
              <button
                key={i}
                role="radio"
                aria-checked={picked === i}
                lang="en"
                onClick={() => onPick(i)}
                className={`btn w-full justify-start text-left ${stage <= 2 ? "text-lg" : "text-base"} ${picked === i ? "!bg-[var(--volt)] !text-black" : ""}`}
              >
                <span className="mr-2 inline-block w-5 shrink-0 text-center font-black opacity-70">{NUM[i]}</span>{c}
              </button>
            );
            if (!soundChoices) return pick;
            // run19 P1: ステージ1（1・2年）は 字を よめなくても こたえられる（えらぶ まえに 🔊で きける）
            return (
              <div key={i} className="flex items-center gap-2">
                <button type="button" className="btn shrink-0 bg-[var(--surface)] px-3" disabled={playing} onClick={() => { stopSpeech(); void say(choiceSpeech(item, c), 1, 0.9, choicesRecorded()); }} aria-label={`${NUM[i]}ばんを きく`} data-testid="yearly-choice-audio">🔊</button>
                <div className="flex-1">{pick}</div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
