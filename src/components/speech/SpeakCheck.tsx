"use client";
/**
 * run15 B: 「いってみよう」を ほんとうに きいて たしかめる 部品。
 *  - Web Speech API（en-US・とちゅうの 結果あり）で きいて、お手本と やさしく くらべる（speechMatch.ts）
 *  - いえた → ほめて（声）→ onFinish
 *  - ちがう / きこえない → エマ先生が もういちど お手本 → もういちど きく。3 回 だめなら「つぎへ」ボタン
 *  - マイクが ない・ゆるされない・ネットが ない → 大きな「いえたよ！」ボタン（マイクの 説明は 1 回だけ）
 * きまり: この 部品は タイマーで すすまない（setTimeout / setInterval を つかわない。tests/speak-check.test.ts で たしかめる）。
 */
import { useCallback, useEffect, useReducer, useRef, useState } from "react";
import { initialSpeakState, PRAISE_EN, speakReducer, type SpeakState } from "@/lib/speech/speakCheck";
import { matchSpeechAny, speechWords } from "@/lib/speech/speechMatch";
import { SIRI_OFF, SIRI_OFF_JA, isSpeechRecognitionSupported, listenForTarget } from "@/lib/speech/recognition";
import { speak, stopSpeech } from "@/lib/speech/tts";
import { isAway, whenBack } from "@/lib/device/away";

/** この ページで マイクが つかえないと わかったら、つぎからは すぐ「いえたよ！」に する（なんども きかない） */
let micBlocked: "denied" | "unavailable" | null = null;
/** 改善ループ 7: 電波の せいで きけなかった 回数。1回だけなら つぎの ことばで また ためす（まえは 読みなおすまで マイクが 出なかった） */
let netFails = 0;

const HELP_KEY = "eq-mic-help-v1";
const BLOCKED_KEY = "eq-mic-blocked-help-v1";
const SIRI_HELP_KEY = "eq-mic-siri-help-v1";
/** マイクの 説明を この 端末で まだ 見せて いないか（見せたら おぼえる） */
function takeHelpOnce(key = HELP_KEY): boolean {
  try {
    if (typeof window === "undefined" || !window.localStorage) return false;
    if (window.localStorage.getItem(key)) return false;
    window.localStorage.setItem(key, "1");
    return true;
  } catch {
    return false;
  }
}

/** つづけて なんど 画面が かくれても、自分から きき なおすのは ここまで */
const MAX_CUTS = 5;

/** きく 時間（ことばが ながいほど ながく） */
export function listenWindowMs(target: string): number {
  return Math.min(9000, Math.max(5000, 4000 + speechWords(target).length * 600));
}

const stars = (tries: number) => (tries <= 1 ? 3 : tries === 2 ? 2 : 1);

export interface SpeakCheckProps {
  /** お手本の 英語 */
  target: string;
  /** ループ 201: どれか 1つ いえても いえた に する 文（「Your turn」の えらぶ こたえ） */
  alts?: string[];
  /** エマ先生（または 声）が お手本を もういちど いう */
  model: () => Promise<void>;
  /** おわった（いえた / いえたよ！ / 3 回 だめで つぎへ） */
  onFinish: (s: SpeakState) => void;
  /** すぐ ききはじめる（先生の 授業）。false なら「🎤 いってみる」ボタン */
  autoStart?: boolean;
  /** 声を ださない（ほめる 声も お手本も） */
  muted?: boolean;
  /** dark = 黒板の 上 */
  tone?: "light" | "dark";
  /** 黒板の ことばを タップして きく（n が ふえる たびに 1回）。きいて いる とちゅうなら、マイクを とめて 声を ながしてから もういちど きく */
  hear?: { n: number; play: () => Promise<void> };
  /** 描画の 確認用（ふだんは わたさない） */
  initial?: Partial<SpeakState>;
}

export function SpeakCheck({ target, alts, model, onFinish, autoStart = false, muted = false, tone = "light", hear, initial }: SpeakCheckProps) {
  const [s, dispatch] = useReducer(speakReducer, undefined, () => ({ ...initialSpeakState(true), ...initial }));
  const [interim, setInterim] = useState("");
  const [help, setHelp] = useState(false);
  /** loop145: Siri・音声入力が オフ（service-not-allowed）→「マイクを ゆるして」では なく その なおしかた */
  const [siriOff, setSiriOff] = useState(false);
  const [canMic, setCanMic] = useState(false);
  const alive = useRef(true);
  const listenRef = useRef<{ stop: () => void } | null>(null);
  const finished = useRef(false);
  const started = useRef(false);
  const altsRef = useRef(alts);
  altsRef.current = alts;
  const modelRef = useRef(model);
  modelRef.current = model;
  const onFinishRef = useRef(onFinish);
  onFinishRef.current = onFinish;
  const dark = tone === "dark";

  useEffect(() => {
    alive.current = true;
    return () => { alive.current = false; listenRef.current?.stop(); };
  }, []);

  // マイクが つかえるか（サーバーの 描画では わからないので ここで）
  useEffect(() => {
    setCanMic(isSpeechRecognitionSupported());
    if (micBlocked) dispatch({ type: micBlocked });
    else if (!isSpeechRecognitionSupported()) { micBlocked = "unavailable"; dispatch({ type: "unavailable" }); if (takeHelpOnce(BLOCKED_KEY)) setHelp(true); }
  }, []);

  /** 画面が かくれて きれた 回数（つづけて MAX_CUTS まで。へんな 端末で くりかえさない） */
  const cuts = useRef(0);
  const listenAgain = useRef<() => Promise<void>>(async () => undefined);
  /** マイクか お手本を とめて 黒板の ことばを ながして いる（おわったら また きく） */
  const waiting = useRef(false);

  const listen = useCallback(async () => {
    if (isAway()) { await whenBack(); if (!alive.current) return; }
    if (micBlocked) { dispatch({ type: micBlocked }); return; }
    dispatch({ type: "listen" });
    setInterim("");
    // 改善ループ 7: お手本が ながれて いる ときに 🎤 を おすと、アプリの 声を きいて「じょうずに いえたね！」に なって いた
    stopSpeech();
    const l = listenForTarget(target, (t, ts) => matchSpeechAny(t, altsRef.current, ts), { timeoutMs: listenWindowMs(target), onInterim: (x) => { if (alive.current) setInterim(x); } });
    listenRef.current = l;
    const o = await l.result;
    if (listenRef.current !== l) return; // 黒板の ことばを きく ために とめた
    listenRef.current = null;
    if (!alive.current) return;
    // 改善ループ 45: 電話・ロックで マイクが きれた → 1回 だめだった ことに しない。もどったら もういちど きく
    // （まえは 3回に かぞえ、マイクが 端末が「ことわられた」と いえば その あと ずっと「いえたよ！」ボタンに なる 形だった）
    if (o.kind === "away") {
      if (++cuts.current > MAX_CUTS) { dispatch({ type: "silence" }); return; }
      await whenBack();
      if (alive.current && !listenRef.current && !waiting.current) void listenAgain.current();
      return;
    }
    cuts.current = 0;
    if (o.kind === "heard") netFails = 0;
    if (o.kind === "heard") dispatch({ type: "heard", matched: o.matched, transcript: o.transcript, score: o.score });
    else if (o.kind === "silence") dispatch({ type: "silence" });
    else {
      if (o.kind === "denied" || o.reason !== "network" || ++netFails >= 2) micBlocked = o.kind;
      const siri = o.kind === "unavailable" && o.reason === SIRI_OFF;
      setSiriOff(siri);
      // loop146: Siri の しらせは べつの キー（まえは「ゆるして」の 1回で つかいきって いて、いまの 家族には 出なかった）
      if (takeHelpOnce(siri ? SIRI_HELP_KEY : BLOCKED_KEY)) setHelp(true);
      dispatch({ type: o.kind });
    }
  }, [target]);
  listenAgain.current = listen;

  // はじめの 1 回: 先生の 授業では すぐ きく。はじめて マイクを つかう ときは 説明を 1 回
  useEffect(() => {
    if (s.phase !== "ready" || started.current || !autoStart) return;
    started.current = true;
    if (takeHelpOnce()) setHelp(true);
    void listen();
  }, [s.phase, autoStart, listen]);

  // ちがった / きこえなかった → お手本を もういちど → もういちど きく
  useEffect(() => {
    if (s.phase !== "retry" && s.phase !== "gaveUp") return;
    let cancelled = false;
    void (async () => {
      await whenBack();
      if (cancelled || !alive.current) return;
      if (!muted) await modelRef.current().catch(() => undefined);
      // 改善ループ 45: お手本の とちゅうで 黒板の ことばを タップした → きくのは その ことばが おわってから（まえは すぐ マイクに なり、ことばが きれた）
      if (!cancelled && alive.current && s.phase === "retry" && !waiting.current) void listen();
    })();
    return () => { cancelled = true; };
    // tries が かわる たびに 1 回
  }, [s.phase, s.tries, muted, listen]);

  // いえた → ほめる（声）→ おわり
  useEffect(() => {
    if (s.phase !== "praise") return;
    let cancelled = false;
    void (async () => {
      if (!muted) await speak(PRAISE_EN[(s.tries + target.length) % PRAISE_EN.length]).catch(() => undefined);
      if (!cancelled && alive.current) dispatch({ type: "praised" });
    })();
    return () => { cancelled = true; };
  }, [s.phase, s.tries, muted, target]);

  useEffect(() => {
    if (s.phase === "done" && !finished.current) { finished.current = true; onFinishRef.current(s); }
  }, [s]);

  // 黒板の ことばを タップ
  const hearRef = useRef(hear);
  hearRef.current = hear;
  const hearN = hear?.n ?? 0;
  const lastHear = useRef(hearN);
  const phaseRef = useRef(s.phase);
  phaseRef.current = s.phase;
  useEffect(() => {
    if (lastHear.current === hearN) return;
    lastHear.current = hearN;
    const l = listenRef.current;
    listenRef.current = null;
    if (l || phaseRef.current === "retry") waiting.current = true;
    l?.stop();
    setInterim("");
    void (async () => {
      await hearRef.current?.play().catch(() => undefined);
      // つづけて タップした ときは さいごの 1回の あとに きく
      if (!waiting.current || !alive.current || lastHear.current !== hearN) return;
      waiting.current = false;
      void listen();
    })();
  }, [hearN, listen]);

  const sub = dark ? "text-[#cfe8d8]" : "text-[var(--ink-2)]";
  const head = dark ? "font-chalk text-[#ffe066]" : "text-[var(--ink)]";
  const ghost = "btn btn-ghost";
  const play = () => void modelRef.current().catch(() => undefined);

  return (
    <div className="flex flex-col items-center gap-3 text-center" data-testid="speak-check" data-phase={s.phase} {...(process.env.E2E === "1" ? { "data-e2e-say": target } : {})}>
      {s.phase === "ready" && !autoStart && (
        // 改善ループ 17: 大きい 字では「🔊/おて/ほん」の 3行に なった → たてに 2つ（lt-col）
        <div className="lt-col flex gap-2">
          <button type="button" className={ghost} onClick={play}>🔊 おてほん</button>
          <button type="button" className="btn btn-primary" onClick={() => { if (takeHelpOnce()) setHelp(true); void listen(); }}>🎤 いってみる</button>
        </div>
      )}
      {(s.phase === "listening" || (s.phase === "ready" && autoStart)) && (
        <>
          <p className={`text-xl font-black ${head}`} role="status" aria-live="polite"><span className="inline-block animate-pulse">🎙️</span> きいてるよ… いってみて！</p>
          {interim && <p className={`text-sm ${sub}`} lang="en">“{interim}”</p>}
        </>
      )}
      {s.phase === "retry" && (
        <>
          <p className={`text-lg font-black ${head}`} role="status" aria-live="polite">👂 もういちど きいてね。そのあと いってみよう！</p>
          {s.heard && <p className={`text-xs ${sub}`}>きこえたのは “<span lang="en">{s.heard}</span>”</p>}
          <p className={`text-xs font-bold ${sub}`}>{s.tries} / 3 かいめ</p>
        </>
      )}
      {s.phase === "gaveUp" && (
        <>
          <p className={`text-lg font-black ${head}`} role="status" aria-live="polite">だいじょうぶ！ よく がんばったね。</p>
          <p className={`text-sm ${sub}`}>もういちど いっても、つぎへ すすんでも いいよ。</p>
          <div className="flex w-full max-w-sm gap-2">
            <button type="button" className={`${ghost} flex-1`} onClick={() => void listen()} data-testid="speak-again">🎤 もういちど</button>
            <button type="button" className="btn btn-primary flex-1" onClick={() => dispatch({ type: "next" })} data-testid="speak-next">つぎへ ▶</button>
          </div>
        </>
      )}
      {s.phase === "manual" && (
        <>
          <p className={`text-lg font-black ${head}`}>📣 こえに だして いってみよう！</p>
          <div className="flex w-full max-w-sm flex-col gap-2">
            <button type="button" className="btn btn-coin w-full px-6 py-4 text-2xl" onClick={() => dispatch({ type: "selfDone" })} data-testid="speak-self">いえたよ！</button>
            <button type="button" className={ghost} onClick={play}>🔊 もういちど きく</button>
            {canMic && <button type="button" className={ghost} onClick={() => { micBlocked = null; netFails = 0; setHelp(false); void listen(); }} data-testid="speak-mic-again">🎤 マイクを もういちど ためす</button>}
          </div>
        </>
      )}
      {(s.phase === "praise" || (s.phase === "done" && s.mode === "mic")) && (
        <>
          <p className="text-3xl" aria-hidden>{"⭐".repeat(stars(s.tries))}{"☆".repeat(3 - stars(s.tries))}</p>
          <p className={`text-xl font-black ${head}`} role="status" aria-live="polite">すごい！ じょうずに いえたね！</p>
          {s.heard && <p className={`text-xs ${sub}`}>きこえたのは “<span lang="en">{s.heard}</span>”</p>}
        </>
      )}
      {s.phase === "done" && s.mode === "self" && <p className={`text-xl font-black ${head}`}>👏 よく いえたね！</p>}
      {help && (
        <p className={`max-w-sm rounded-xl p-2 text-xs leading-relaxed ${dark ? "bg-black/40 text-[#e6f4ec]" : "bg-[var(--bg)] text-[var(--ink-2)]"}`} data-testid="mic-help">
          {s.micIssue === "denied"
            ? "🎤 マイクが つかえない みたい。おうちの ひとと ブラウザの せっていで マイクを「ゆるす（きょか）」に すると、エマせんせいが きいて くれるよ。いまは「いえたよ！」を おしてね。"
            : s.micIssue === "unavailable" && siriOff
              ? `${SIRI_OFF_JA} いまは「いえたよ！」を おしてね。`
              : s.micIssue === "unavailable"
              ? "🎤 この きかいでは マイクで きけないよ。こえに だして いったら「いえたよ！」を おしてね。"
              : "🎤 「マイクを つかって いい？」と きかれたら「ゆるす（きょか）」を おしてね。エマせんせいが きいて くれるよ。"}
        </p>
      )}
    </div>
  );
}
