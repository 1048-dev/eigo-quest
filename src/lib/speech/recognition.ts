"use client";
/**
 * 自由発話の音声認識（Web Speech API, en-US）。かいわステップで使う。
 * 使えないブラウザ・マイク拒否・聞きとれないときは "" を返す（例外を投げない）。
 */
import { onAway } from "@/lib/device/away";
import { isAppleSpeechDevice, isIosHomeScreenApp, micBlockedHere, rememberMicBlockedHere } from "@/lib/device/homeScreen";

type Rec = {
  lang: string; interimResults: boolean; maxAlternatives: number; continuous: boolean;
  onresult: ((e: any) => void) | null; onerror: ((e: any) => void) | null; onend: (() => void) | null;
  onstart?: (() => void) | null; onaudiostart?: (() => void) | null;
  start(): void; stop(): void; abort(): void;
};

export function isSpeechRecognitionSupported(): boolean {
  // 改善ループ 25: ホーム画面の アプリで いちど だめだった → ひらいて いる あいだは ためさない（画面を うつる たびに 8秒 またない）
  return typeof window !== "undefined" && !micBlockedHere() && !!((window as any).SpeechRecognition || (window as any).webkitSpeechRecognition);
}

/** loop146: "siri" = アップルの きかいで Siri・音声入力が オフ（service-not-allowed） */
export type MicIssue = "denied" | "unavailable" | "siri" | null;

export interface Listening {
  result: Promise<string>;
  stop: () => void;
  /** loop145: result の あとで よむ。マイクが ゆるされて いない・つかえない ときは その わけ（きこえなかった だけは null） */
  issue?: () => MicIssue;
}

/** loop145: Safari で Siri・音声入力が オフ（service-not-allowed）の reason */
export const SIRI_OFF = "service-not-allowed";
/** その ときの おうちの ひとへの しらせ（1・2年も よむ ので 漢字なし） */
export const SIRI_OFF_JA = "🎤 マイクで きく には、おうちの ひとと せっていで「Siri」か キーボードの「おんせいにゅうりょく」を オンに してね。";

/** run15 B: お手本を いえたか きく ときの 結果 */
export type HearOutcome =
  | { kind: "heard"; matched: boolean; transcript: string; score: number }
  | { kind: "silence" }
  /** 改善ループ 45: きいて いる とちゅうで 画面が かくれた（電話・ロック）。「きこえなかった」では ない（回数に かぞえない） */
  | { kind: "away" }
  /** マイクが ゆるされて いない */
  | { kind: "denied" }
  /** マイクが ない・ネットが ない（認識の サービスに つながらない）・言語が ない */
  | { kind: "unavailable"; reason: string };

/**
 * いくつかに わかれた 結果を つなぐ。Android の Chrome は「I」「I like」「I like dogs」と まえの ぶんも くりかえす ことが あるので、
 * まえの 文で はじまる ものは おきかえる
 */
export function joinParts(parts: readonly string[]): string {
  const out: string[] = [];
  for (const p of parts.map((x) => x.replace(/\s+/g, " ").trim()).filter(Boolean)) {
    const prev = out[out.length - 1];
    if (prev !== undefined && p.length > prev.length && p.toLowerCase().startsWith(`${prev.toLowerCase()} `)) out[out.length - 1] = p;
    else out.push(p);
  }
  return out.join(" ");
}

/** もう かわらない 結果か（Android の Chrome は とちゅうの 結果にも isFinal を つけるが、確信度は 0） */
const isFinalResult = (results: any): boolean => {
  const list = Array.from((results ?? []) as ArrayLike<any>);
  return list.length > 0 && list.every((r) => r?.isFinal === true && Number(r?.[0]?.confidence) > 0);
};

/** 認識の 結果（ほかの 候補・とちゅうの 結果も ぜんぶ）を 文の ならびに */
export function transcriptsOf(results: any): string[] {
  const out: string[] = [];
  const list = Array.from((results ?? []) as ArrayLike<any>);
  // 文が いくつかに わかれて とどく ことが あるので、それぞれの 1 ばんめを つないだ 文も
  const joined = joinParts(list.map((r) => String(r?.[0]?.transcript ?? "")));
  if (joined) out.push(joined);
  for (const r of list) for (const alt of Array.from((r ?? []) as ArrayLike<any>)) {
    const t = String(alt?.transcript ?? "").trim();
    if (t && !out.includes(t)) out.push(t);
  }
  return out;
}

/** いえて いても、つづきが ないか この 時間 まつ */
export const QUIET_MS = 1500;
/** 話して いる とちゅうなら、この 時間ずつ のばす（ぜんぶで EXTRA_MS まで） */
export const SLOW_MS = 3000;
export const EXTRA_MS = 12_000;

/**
 * run15 B: お手本（target）を いえたか きく（en-US・とちゅうの 結果あり）。
 * timeoutMs まで だまって いたら きくのを やめる（silence。つぎへ すすむ わけ では ない）。
 * 改善ループ 8: 話して いる とちゅうで おわらない。
 *  - さいごの ことばまで いった（complete）か、認識が おわりと いった ときだけ すぐ おわる。6わり いえて いても QUIET_MS まつ
 *  - latest: さいごに きこえた 文で きめる（かいわ。とちゅうの 文が ほかの 候補に にて いても つかわない）
 * match は お手本と 候補を くらべる 関数（speechMatch.ts の matchSpeech）。
 */
export function listenForTarget(
  target: string,
  match: (target: string, transcripts: string[]) => { ok: boolean; score: number; heard: string; complete?: boolean },
  opts: { timeoutMs?: number; onInterim?: (text: string) => void; latest?: boolean } = {},
): { result: Promise<HearOutcome>; stop: () => void } {
  let rec: Rec | null = null;
  let finishRef: ((o: HearOutcome) => void) | null = null;
  const result = new Promise<HearOutcome>((resolve) => {
    try {
      const Ctor = typeof window !== "undefined" ? (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition : null;
      if (!Ctor) return resolve({ kind: "unavailable", reason: "unsupported" });
      rec = new Ctor() as Rec;
      rec.lang = "en-US";
      rec.interimResults = true;
      rec.continuous = false;
      rec.maxAlternatives = 5;
      let done = false;
      // 改善ループ 25: iPhone の ホーム画面の アプリでは、ことわられるか、なにも はじまらずに おわる（WebKit の bug 225298）。
      // 「きこえなかった」に すると どの ことばでも 3回 ずつ まつ ことに なる → 「この きかいでは つかえない」に して すぐ「いえたよ！」へ
      const homeApp = isIosHomeScreenApp();
      let began = false;
      rec.onstart = () => { began = true; };
      rec.onaudiostart = () => { began = true; };
      const blockedHere = () => { rememberMicBlockedHere(); finish({ kind: "unavailable", reason: "home-screen" }); };
      let best: { ok: boolean; score: number; heard: string } | null = null;
      let timer: ReturnType<typeof setTimeout> | undefined;
      const limit = opts.timeoutMs ?? 7000;
      const t0 = Date.now();
      const offAway = onAway((away) => {
        if (!away || done) return;
        // もう いえて いれば その 結果。とちゅうなら すてる（はじめの はんぶんを こたえに しない）
        finish(best?.ok ? { kind: "heard", matched: true, transcript: best.heard, score: best.score } : { kind: "away" });
        try { rec?.abort(); } catch { /* noop */ }
      });
      /** ms あとに きくのを やめる（あたらしい 結果が 来たら かけなおす） */
      const stopIn = (ms: number) => {
        if (timer) clearTimeout(timer);
        timer = setTimeout(() => {
          // stop() の あと 結果が 来るのを すこし まつ（onend が 来ない ブラウザ対策）
          timer = setTimeout(settle, 1500);
          try { rec?.stop(); } catch { /* noop */ }
        }, Math.max(0, ms));
      };
      const finish = (o: HearOutcome) => {
        if (done) return;
        done = true;
        if (timer) clearTimeout(timer);
        offAway();
        resolve(o);
      };
      finishRef = finish;
      const settle = () => {
        if (homeApp && !began && !best) return blockedHere();
        finish(best && best.heard ? { kind: "heard", matched: best.ok, transcript: best.heard, score: best.score } : { kind: "silence" });
      };
      rec.onresult = (e: any) => {
        const ts = transcriptsOf(e?.results);
        if (done || ts.length === 0) return;
        opts.onInterim?.(ts[0]);
        const m = match(target, ts);
        if (opts.latest || !best || (m.ok && !best.ok) || (m.ok === best.ok && m.score >= best.score)) best = m;
        if (m.ok && (m.complete || isFinalResult(e?.results))) {
          // さいごまで いえた → すぐ おわり（のこりの 音は きかない）
          try { rec?.abort(); } catch { /* noop */ }
          settle();
          return;
        }
        const spent = Date.now() - t0;
        stopIn(Math.min(best.ok ? QUIET_MS : Math.max(limit - spent, SLOW_MS), limit + EXTRA_MS - spent));
      };
      rec.onerror = (e: any) => {
        const err = String(e?.error ?? "");
        if (homeApp && err === "service-not-allowed") blockedHere();
        else if (err === "not-allowed") finish({ kind: "denied" });
        // loop145: Safari の service-not-allowed は Siri・音声入力が オフ（マイクは ゆるされて いる）→「マイクを ゆるして」では なおせない
        // loop146: 「Siri を オンに」は アップルの きかい だけ（ほかは「この きかいでは つかえない」）
        else if (err === "service-not-allowed") finish({ kind: "unavailable", reason: isAppleSpeechDevice() ? SIRI_OFF : "service-off" });
        else if (err === "audio-capture" || err === "network" || err === "language-not-supported") finish({ kind: "unavailable", reason: err });
        // no-speech / aborted は onend で きまる
      };
      rec.onend = settle;
      rec.start();
      stopIn(limit);
    } catch {
      resolve({ kind: "unavailable", reason: "error" });
    }
  });
  return {
    result,
    stop: () => {
      try { (rec as Rec | null)?.abort(); } catch { /* noop */ }
      (finishRef as ((o: HearOutcome) => void) | null)?.({ kind: "silence" });
    },
  };
}

/** 自由に 話す とき、この 時間 だまって いたら おわり */
export const FREE_QUIET_MS = 5000;

/**
 * じぶんの ことばで 話す（ちからだめし）。改善ループ 8: まえは 1回 いきを つくと そこで おわり、文の はじめだけが こたえに なった。
 * いまは「おわったら タップ」か、FREE_QUIET_MS だまるか、timeoutMs まで きいて ぜんぶ つなぐ。
 * 使えない・きこえない ときは ""（例外を 投げない）。
 */
export function listenFree(timeoutMs = 15_000, onInterim?: (text: string) => void): Listening {
  let rec: Rec | null = null;
  let end: () => void = () => undefined;
  let issue: MicIssue = null;
  // loop146: 子が「おわったら タップ」で とめた（はじまる まえの 2回 タップを ホーム画面の「つかえない」に しない）
  let userStopped = false;
  const result = new Promise<string>((resolve) => {
    try {
      const Ctor = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (!Ctor) { issue = "unavailable"; return resolve(""); }
      rec = new Ctor() as Rec;
      rec.lang = "en-US";
      rec.interimResults = true;
      rec.continuous = true;
      rec.maxAlternatives = 1;
      let text = "";
      let done = false;
      let quiet: ReturnType<typeof setTimeout> | undefined;
      let last: ReturnType<typeof setTimeout> | undefined;
      // loop145: iPhone の ホーム画面の アプリ（listenForTarget と おなじ）: なにも はじまらずに おわる → 25〜60秒 まって「おおきな こえで」に しない
      const homeApp = isIosHomeScreenApp();
      let began = false;
      rec.onstart = () => { began = true; };
      rec.onaudiostart = () => { began = true; };
      const finish = () => {
        if (done) return;
        done = true; clearTimeout(quiet); clearTimeout(last); clearTimeout(max);
        if (homeApp && !began && !userStopped && !text.trim() && !issue) { rememberMicBlockedHere(); issue = "unavailable"; }
        resolve(text.trim());
      };
      // stop() の あと さいごの 結果が 来るのを すこしだけ 待つ（onend が 来ない ブラウザ対策）
      end = () => { if (done || last) return; last = setTimeout(finish, 1500); try { rec?.stop(); } catch { /* noop */ } };
      const max = setTimeout(() => end(), timeoutMs);
      rec.onresult = (e: any) => {
        if (done) return;
        text = joinParts(Array.from((e?.results ?? []) as ArrayLike<any>).map((r) => String(r?.[0]?.transcript ?? "")));
        onInterim?.(text);
        clearTimeout(quiet);
        quiet = setTimeout(() => end(), FREE_QUIET_MS);
      };
      rec.onerror = (e: any) => {
        const err = String(e?.error ?? "");
        if (err === "no-speech" || err === "aborted") return;
        // loop145: ことわられた・つかえない を「きこえなかった」と わける（ちからだめし ステージ1 の「いえたよ！」）
        if (homeApp && err === "service-not-allowed") { rememberMicBlockedHere(); issue = "unavailable"; }
        else if (err === "not-allowed") issue = "denied";
        else if (err === "service-not-allowed" && isAppleSpeechDevice()) issue = "siri";
        else if (err === "service-not-allowed" || err === "audio-capture" || err === "language-not-supported" || err === "network") issue = "unavailable";
        finish();
      };
      rec.onend = finish;
      rec.start();
    } catch {
      issue = "unavailable";
      resolve("");
    }
  });
  return { result, stop: () => { userStopped = true; end(); }, issue: () => issue };
}
