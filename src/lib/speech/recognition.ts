"use client";
/**
 * 自由発話の音声認識（Web Speech API, en-US）。かいわステップで使う。
 * 使えないブラウザ・マイク拒否・聞きとれないときは "" を返す（例外を投げない）。
 */
type Rec = {
  lang: string; interimResults: boolean; maxAlternatives: number; continuous: boolean;
  onresult: ((e: any) => void) | null; onerror: ((e: any) => void) | null; onend: (() => void) | null;
  start(): void; stop(): void; abort(): void;
};

export function isSpeechRecognitionSupported(): boolean {
  return typeof window !== "undefined" && !!((window as any).SpeechRecognition || (window as any).webkitSpeechRecognition);
}

export interface Listening {
  result: Promise<string>;
  stop: () => void;
}

/** run15 B: お手本を いえたか きく ときの 結果 */
export type HearOutcome =
  | { kind: "heard"; matched: boolean; transcript: string; score: number }
  | { kind: "silence" }
  /** マイクが ゆるされて いない */
  | { kind: "denied" }
  /** マイクが ない・ネットが ない（認識の サービスに つながらない）・言語が ない */
  | { kind: "unavailable"; reason: string };

/** 認識の 結果（ほかの 候補・とちゅうの 結果も ぜんぶ）を 文の ならびに */
export function transcriptsOf(results: any): string[] {
  const out: string[] = [];
  const list = Array.from((results ?? []) as ArrayLike<any>);
  // 文が いくつかに わかれて とどく ことが あるので、それぞれの 1 ばんめを つないだ 文も
  const joined = list.map((r) => String(r?.[0]?.transcript ?? "")).join(" ").replace(/\s+/g, " ").trim();
  if (joined) out.push(joined);
  for (const r of list) for (const alt of Array.from((r ?? []) as ArrayLike<any>)) {
    const t = String(alt?.transcript ?? "").trim();
    if (t && !out.includes(t)) out.push(t);
  }
  return out;
}

/**
 * run15 B: お手本（target）を いえたか きく（en-US・とちゅうの 結果あり）。
 * いえた と わかったら すぐ おわる。timeoutMs で きくのを やめる（だまって いたら silence。つぎへ すすむ わけ では ない）。
 * match は お手本と 候補を くらべる 関数（speechMatch.ts の matchSpeech）。
 */
export function listenForTarget(
  target: string,
  match: (target: string, transcripts: string[]) => { ok: boolean; score: number; heard: string },
  opts: { timeoutMs?: number; onInterim?: (text: string) => void } = {},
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
      let best: { ok: boolean; score: number; heard: string } | null = null;
      let timer: ReturnType<typeof setTimeout> | undefined;
      const finish = (o: HearOutcome) => {
        if (done) return;
        done = true;
        if (timer) clearTimeout(timer);
        resolve(o);
      };
      finishRef = finish;
      const settle = () => finish(best && best.heard ? { kind: "heard", matched: best.ok, transcript: best.heard, score: best.score } : { kind: "silence" });
      rec.onresult = (e: any) => {
        const ts = transcriptsOf(e?.results);
        if (ts.length === 0) return;
        opts.onInterim?.(ts[0]);
        const m = match(target, ts);
        if (!best || (m.ok && !best.ok) || m.score >= best.score) best = m;
        if (m.ok) {
          // いえた → すぐ おわり（のこりの 音は きかない）
          try { rec?.abort(); } catch { /* noop */ }
          settle();
        }
      };
      rec.onerror = (e: any) => {
        const err = String(e?.error ?? "");
        if (err === "not-allowed" || err === "service-not-allowed") finish({ kind: "denied" });
        else if (err === "audio-capture" || err === "network" || err === "language-not-supported") finish({ kind: "unavailable", reason: err });
        // no-speech / aborted は onend で きまる
      };
      rec.onend = settle;
      rec.start();
      timer = setTimeout(() => {
        try { rec?.stop(); } catch { /* noop */ }
        // stop() の あと 結果が 来るのを すこし まつ（onend が 来ない ブラウザ対策）
        setTimeout(settle, 1500);
      }, opts.timeoutMs ?? 7000);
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

export function listenOnce(timeoutMs = 7000): Listening {
  let rec: Rec | null = null;
  const result = new Promise<string>((resolve) => {
    try {
      const Ctor = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (!Ctor) return resolve("");
      rec = new Ctor() as Rec;
      rec.lang = "en-US";
      rec.interimResults = false;
      rec.continuous = false;
      rec.maxAlternatives = 1;
      let done = false;
      const finish = (s: string) => { if (!done) { done = true; resolve(s.trim()); } };
      rec.onresult = (e: any) => finish(String(e?.results?.[0]?.[0]?.transcript ?? ""));
      rec.onerror = () => finish("");
      rec.onend = () => finish("");
      rec.start();
      // 時間切れ: stop() のあと結果が来るのを少しだけ待つ（onend が来ないブラウザ対策で最後は "" で終わる）
      setTimeout(() => { try { rec?.stop(); } catch { /* noop */ } setTimeout(() => finish(""), 1500); }, timeoutMs);
    } catch {
      resolve("");
    }
  });
  return { result, stop: () => { try { (rec as Rec | null)?.stop(); } catch { /* noop */ } } };
}
