"use client";
import { useK, useKanaMode } from "@/lib/kana/KanaMode";
import { contentJaForChild } from "@/lib/kana/gradeKanji";
import { useGradeJa } from "@/lib/kana/useGradeJa";
/**
 * 力だめしの「話す」: AI の キャラクターが しつもんを 読み上げ → 子どもが マイクで こたえる（使えない ときは 入力）。
 * 採点は さいごに まとめて（サーバーで AI、つながらない ときは ルール）。ここでは こたえを あつめるだけ。
 */
import { useEffect, useRef, useState } from "react";
import { StandingFigure } from "@/components/characters/StandingArt";
import { SIRI_OFF_JA, isSpeechRecognitionSupported, listenFree, type Listening } from "@/lib/speech/recognition";
import { speak, stopSpeech } from "@/lib/speech/tts";
import { childRate } from "@/lib/speech/voice";
import { joinSpoken } from "@/lib/yearly/audio";
import { YEARLY_SELF_SPOKEN, isYearlySelfSpoken } from "@/lib/yearly/scoring";
import type { SpeakingPrompt, YearlyTest } from "@/lib/yearly/types";
import { KeyboardHint } from "@/components/yearly/WritingTaskView";

export function SpeakingTask({ prompt, character, stage, value, onChange }: {
  prompt: SpeakingPrompt;
  character: YearlyTest["character"];
  stage: number;
  value: string;
  onChange: (text: string) => void;
}) {
  const [listening, setListening] = useState(false);
  const [showJa, setShowJa] = useState(stage <= 2);
  // loop147: 小3〜6 は まだ ならって いない 漢字の ある ことばを よみに（見せる 文だけ・声は 英語）
  const gradeJa = useGradeJa();
  const askJa = gradeJa(contentJaForChild(prompt.askJa, useKanaMode()) ?? "");
  const [supported, setSupported] = useState(false);
  const [missed, setMissed] = useState(false);
  // loop146: Siri・音声入力が オフ（アップルの きかい）→ マイクが きえた わけと なおしかたを 出す
  const [siriOff, setSiriOff] = useState(false);
  const [interim, setInterim] = useState("");
  const rec = useRef<Listening | null>(null);
  /** いまの 問題（つぎの 問題へ すすんだ あとに とどいた 結果は つかわない。そこまでに きこえた ぶんは すすむ ときに のこす） */
  const asking = useRef(prompt.id);

  // 改善ループ 43: マイクが きいて いる とちゅうで「つぎへ」を おすと、いった ことが ぜんぶ すてられて 0点に なって いた
  // → そこまでに きこえた ことばを こたえに する。きいて いる あいだに 書いた 字も けさない（いまの こたえに つなぐ）
  const heard = useRef("");
  const answer = useRef({ value, onChange });
  answer.current = { value, onChange };
  // loop145: 「いえたよ！」の あとで マイクが つかえたら、きこえた ことばに おきかえる
  const addAnswer = (text: string) => answer.current.onChange(joinSpoken(isYearlySelfSpoken(answer.current.value) ? "" : answer.current.value, text));

  useEffect(() => {
    asking.current = prompt.id;
    setSupported(isSpeechRecognitionSupported());
    // loop146: まえの 問題の「きこえなかった」を のこさない
    setMissed(false);
    // loop134: その 子の 声の 速さ（childRate）に あわせる（聞く テスト〈ChoiceQuestion〉は みんな おなじ 速さの まま）
    void speak(prompt.askEn, childRate(stage <= 2 ? 0.85 : 0.95));
    return () => {
      asking.current = "";
      const left = heard.current.trim();
      heard.current = "";
      if (left) addAnswer(left);
      rec.current?.stop(); stopSpeech(); setListening(false); setInterim("");
    };
    // addAnswer は ref だけを つかう
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [prompt.id, prompt.askEn, stage]);

  const k = useK();
  const talk = async () => {
    if (listening) { rec.current?.stop(); return; }
    stopSpeech();
    setListening(true);
    const long = prompt.kind === "readAloud" || prompt.minWords >= 15;
    setInterim("");
    const id = prompt.id;
    heard.current = "";
    rec.current = listenFree(long ? 60_000 : 25_000, (t) => { if (asking.current === id) { heard.current = t; setInterim(t); } });
    const text = await rec.current.result;
    if (asking.current !== id) return;
    heard.current = "";
    setListening(false);
    setInterim("");
    // loop145: マイクが ゆるされない・つかえない（iPhone の ホーム画面 など）→「きこえなかった」では なく マイクなしの 画面に
    const issue = rec.current?.issue?.() ?? null;
    if (!text && issue) { setSupported(false); setMissed(false); setSiriOff(issue === "siri"); return; }
    setMissed(!text);
    if (text) addAnswer(text);
  };

  return (
    <div className="space-y-3">
      <div className="flex items-end gap-3">
        <StandingFigure id={character} pose={listening ? "idle" : "point"} height={110} />
        <button className="relative flex-1 rounded-2xl bg-[var(--surface)] p-3 text-left" disabled={listening} onClick={() => { stopSpeech(); void speak(prompt.askEn, childRate(0.9)); }} aria-label={`${prompt.askEn}（もういちど きく）`}>
          <span lang="en" className="block text-lg font-black leading-snug">{prompt.askEn} <span aria-hidden className="text-base">🔊</span></span>
          {/* loop142: 1・2年（かなモード）の 子には 漢字の ヒントを 出さない（英語と 🔊 は そのまま） */}
          {showJa && askJa && <span className="mt-1 block text-sm text-[var(--ink-2)]">{askJa}</span>}
        </button>
      </div>
      {!showJa && askJa && <button className="text-xs font-bold text-[var(--ink-2)] underline" onClick={() => setShowJa(true)}>{k("あ 日本語の ヒントを みる", "あ にほんごの ヒントを みる")}</button>}

      {prompt.picture && (
        <div className="rounded-2xl bg-[var(--surface)] p-4 text-center text-5xl leading-snug tracking-widest" role="img" aria-label={prompt.picture.descriptionEn}>
          {prompt.picture.emoji}
        </div>
      )}
      {prompt.readText && (
        <p lang="en" className="rounded-2xl border border-[var(--gold)]/40 bg-black/25 p-3 text-lg leading-relaxed">{prompt.readText}</p>
      )}

      {supported && (
        <button className={`btn w-full ${listening ? "btn-berry" : "btn-coin"}`} onClick={() => void talk()}>
          {listening ? "⏹ おわったら タップ" : value ? k("🎤 つづけて 話す", "🎤 つづけて はなす") : k("🎤 タップして 話す", "🎤 タップして はなす")}
        </button>
      )}
      {listening && interim && <p className="text-center text-sm text-[var(--ink-2)]" lang="en">“{interim}”</p>}
      {missed && !listening && <p className="text-center text-sm font-bold" role="status">うまく きこえなかったよ。もういちど おして、おおきな こえで いってみよう。{stage === 1 ? "こえに だして いえたら、つぎへ すすんでも いいよ。" : ""}</p>}
      {siriOff && !supported && <p className="text-center text-sm font-bold" role="status" data-testid="yearly-siri">{SIRI_OFF_JA}</p>}
      {/* loop146: マイクは あるが きこえなかった 1・2年も「いえたよ！」（まえは マイクを ことわった 子の ほうが 点が たかかった） */}
      {stage === 1 && (!supported || (missed && !listening)) && !value && (
        // loop145: マイクが ない・ゆるされない 1・2年は タイプ できない → まえは「はなす」が 0点（ぜんたいも 70点まで）
        <button className="btn btn-coin w-full" onClick={() => onChange(YEARLY_SELF_SPOKEN)} data-testid="yearly-self">いえたよ！</button>
      )}
      {stage === 1 ? (
        // run19 P1: ステージ1（1・2年）は タイプしない。きこえた ことばを 見せる だけ（マイクが ない ときは こえに だして つぎへ）
        <p className="rounded-xl bg-black/25 p-2 text-sm" data-testid="yearly-heard">
          {isYearlySelfSpoken(value)
            ? "👏 こえに だして いえたね！"
            : supported || value
            ? <><span className="text-xs font-bold text-[var(--ink-2)]">きこえた ことば：</span><span lang="en">{value || "…"}</span></>
            : "マイクが つかえない ときは、こえに だして いってから「いえたよ！」を おしてね。"}
        </p>
      ) : (
      <label className="block">
        <span className="text-xs font-bold text-[var(--ink-2)]">{supported ? "きこえた ことば（なおしても いいよ）" : k("マイクが つかえないので、英語で 入力してね", "マイクが つかえないので、えいごで にゅうりょく してね")}</span>
        <textarea
          lang="en"
          value={value}
          onChange={(e) => onChange(e.target.value.slice(0, 400))}
          rows={prompt.minWords >= 15 ? 4 : 2}
          // 改善ループ 15: iPhone の 自動修正・スペルの 下線を 切る（ほかの 英語の 入力欄と おなじ）
          autoCorrect="off"
          autoComplete="off"
          spellCheck={false}
          className="mt-1 w-full rounded-xl border border-[var(--gold)]/40 bg-black/30 p-2 text-base"
          placeholder={supported ? k("🎤 で 話すと ここに 出るよ", "🎤 で はなすと ここに でるよ") : "I like ..."}
        />
        <KeyboardHint text={value} />
      </label>
      )}
    </div>
  );
}
