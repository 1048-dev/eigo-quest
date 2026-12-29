/**
 * run15 B: 子どもの 発話と お手本を くらべる「やさしい」判定（ブラウザに 依存しない 純粋な 関数）。
 *
 *  - 大文字・記号・数字（7 → seven）・ちぢめた 形（I'm → I am）を そろえる
 *  - 同じ 音の ことば（to / two / too、hi / high …）は 同じと みなす
 *  - 1 語ごとに 文字の 近さ（レーベンシュタイン）と 音の 近さ（日本語話者に 多い l/r・b/v・th/s を 同じに した 音の かぎ）で くらべる
 *  - 文は じゅんばんに ならべて どれだけ いえたか（a / the / is などの 小さな ことばは かるく 数える）
 *  - 「hell oh」→「hello」の ように 認識が ことばを わけて しまった ときの ため、空白を ぬいた 全体でも くらべる
 * ネットが なくても うごく（tests/speech-match.test.ts）。
 */

const FILLERS = new Set(["um", "uh", "er", "erm", "ah", "hmm", "mm", "uhm"]);

const CONTRACTIONS: Record<string, string> = {
  "i'm": "i am", "you're": "you are", "we're": "we are", "they're": "they are",
  "it's": "it is", "that's": "that is", "what's": "what is", "where's": "where is", "who's": "who is", "how's": "how is", "there's": "there is",
  "he's": "he is", "she's": "she is", "let's": "let us",
  "don't": "do not", "doesn't": "does not", "didn't": "did not", "can't": "can not", "cannot": "can not", "won't": "will not",
  "isn't": "is not", "aren't": "are not", "wasn't": "was not", "weren't": "were not", "haven't": "have not", "hasn't": "has not",
  "couldn't": "could not", "shouldn't": "should not", "wouldn't": "would not", "mustn't": "must not", "hadn't": "had not",
  "they'll": "they will", "he'll": "he will", "she'll": "she will", "it'll": "it will", "that'll": "that will", "there'll": "there will", "they've": "they have",
  "i'll": "i will", "you'll": "you will", "we'll": "we will", "i've": "i have", "you've": "you have", "we've": "we have", "i'd": "i would",
  "wanna": "want to", "gonna": "going to",
};

/** 同じ 音・同じ 意味の ことば → ひとつの 形 */
const SAME: string[][] = [
  ["to", "two", "too"], ["for", "four"], ["one", "won"], ["eight", "ate"], ["you", "u", "ya"], ["are", "r"], ["see", "sea", "c"],
  ["i", "eye"], ["bye", "by", "buy"], ["hi", "high"], ["no", "know"], ["right", "write"], ["blue", "blew"], ["here", "hear"],
  ["there", "their"], ["meet", "meat"], ["week", "weak"], ["sun", "son"], ["night", "knight"], ["oh", "o"], ["yes", "yeah", "yep", "yup"],
  ["okay", "ok"], ["mom", "mum", "mommy", "mummy"], ["color", "colour"], ["hello", "hallo", "hullo"], ["mister", "mr"], ["miss", "ms", "mrs"],
  ["grey", "gray"], ["dad", "daddy"], ["doctor", "dr"],
  // loop142: 選択肢の「おなじ 音」さがしにも つかう（きこえた ことばは どれ？ で 2つが おなじ 音に ならない）
  ["flower", "flour"], ["new", "knew"], ["pair", "pear"], ["bear", "bare"], ["hour", "our"], ["deer", "dear"], ["wait", "weight"],
  ["tail", "tale"], ["sail", "sale"], ["road", "rode"], ["mail", "male"], ["hole", "whole"], ["piece", "peace"],
  ["plane", "plain"], ["way", "weigh"], ["which", "witch"], ["wear", "where"], ["ant", "aunt"], ["stair", "stare"],
];
const CANON = new Map<string, string>();
for (const g of SAME) for (const w of g) if (!CANON.has(w)) CANON.set(w, g[0]);
/**
 * loop143: 選択肢の「おなじ 音」さがし だけに つかう 組（かたほうが 小さな ことば）。SAME に 入れると「A bee.」の bee が be ＝ 小さな ことば
 * あつかいに なり、はつおんの さいてんで 0.4 の 重さに なって いた
 */
const SOUND_ONLY = new Map<string, string>([["bee", "be"], ["knot", "not"]]);
/** 音が おなじ なら おなじ かぎ（選択肢で おなじ 音の ことばを 2つ ならべない ため） */
export function soundWords(s: string): string[] {
  return speechWords(s).map((w) => SOUND_ONLY.get(w) ?? w);
}

/** 小さな ことば（いえなくても 大きく へらさない） */
const LIGHT = new Set(["a", "an", "the", "is", "am", "are", "to", "of", "and", "i", "you", "it", "in", "on", "at", "do", "does", "be", "my", "your", "this", "that", "us", "can", "not"]);
const LIGHT_WEIGHT = 0.4;

const ONES = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen"];
const TENS = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];

/** 0〜999,999 の 数を 英語の ことばに（1100〜1999・2010〜2099 は 年の よみかた: 1950 → nineteen fifty） */
export function numberWords(n: number): string {
  if (!Number.isInteger(n) || n < 0 || n > 999_999) return String(n);
  if ((n >= 1100 && n < 2000) || (n >= 2010 && n < 2100)) return `${numberWords(Math.floor(n / 100))} ${n % 100 ? (n % 100 < 10 ? `oh ${ONES[n % 100]}` : numberWords(n % 100)) : "hundred"}`;
  if (n > 999) return `${numberWords(Math.floor(n / 1000))} thousand${n % 1000 ? ` ${numberWords(n % 1000)}` : ""}`;
  if (n < 20) return ONES[n];
  if (n < 100) return `${TENS[Math.floor(n / 10)]}${n % 10 ? ` ${ONES[n % 10]}` : ""}`;
  return `${ONES[Math.floor(n / 100)]} hundred${n % 100 ? ` ${numberWords(n % 100)}` : ""}`;
}

const ORDINALS: Record<string, string> = { one: "first", two: "second", three: "third", five: "fifth", eight: "eighth", nine: "ninth", twelve: "twelfth" };
/** 改善ループ 8: 認識は「third」を「3rd」と 書く */
function ordinalWords(n: number): string {
  const w = numberWords(n).split(" ");
  const last = w.pop()!;
  return [...w, ORDINALS[last] ?? (last.endsWith("y") ? `${last.slice(0, -1)}ieth` : `${last}th`)].join(" ");
}

/** 小さな ことば（a・the・is …）か */
export const isLightWord = (w: string): boolean => LIGHT.has(w);

const dollars = (n: string) => `${n} dollar${n === "1" ? "" : "s"}`;
/**
 * 改善ループ 45: 認識は きこえた ことばを 記号で 書く（seven o'clock → 7:00・five dollars → $5・ten degrees → 10°・five kilometers → 5 km）。
 * まえは 記号を すてて いたので、ただしく いっても ことばが たりない ことに なった（かいわの「It's ten o'clock.」は 41 この どれも あわなかった）
 */
function symbolsToWords(s: string): string {
  return s
    .replace(/\$\s?0?\.(\d\d)\b/g, " $1 cents ")
    .replace(/\$\s?(\d+)\.(\d\d)\b/g, (_m, d: string, c: string) => ` ${dollars(d)} ${c} cents `)
    .replace(/\$\s?(\d+)/g, (_m, d: string) => ` ${dollars(d)} `)
    .replace(/(\d)\s?¢/g, "$1 cents ")
    .replace(/[¥￥]\s?(\d+)/g, " $1 yen ")
    .replace(/(\d)\s?°(?:\s?[cf]\b)?/g, "$1 degrees ")
    .replace(/(\d)\s?(km|kg|cm)\b/g, (_m, d: string, u: string) => `${d} ${u === "km" ? "kilometers" : u === "kg" ? "kilograms" : "centimeters"} `)
    .replace(/(\d)\s*\+\s*(?=\d)/g, "$1 plus ")
    .replace(/#\s?(?=\d)/g, " number ")
    .replace(/&/g, " and ")
    .replace(/(\d{1,2}):00\b/g, "$1 ")
    .replace(/(\d{1,2}):0(\d)\b/g, "$1 oh $2");
}
/** お手本に o'clock が ある ときだけ、認識の「7:00」を「7 o'clock」と よむ（「I get up at six.」の「6:00」は「6」） */
export const heardFor = (target: string, transcript: string): string =>
  /o['’‘`]clock/i.test(target) ? transcript.replace(/(\d{1,2}):00\b/g, "$1 o'clock") : transcript;

/** くらべる ための ことばの ならび */
export function speechWords(s: string): string[] {
  const base = symbolsToWords(s
    .toLowerCase()
    .replace(/[’‘`]/g, "'")
    .replace(/(\d),(?=\d{3})/g, "$1"))
    .replace(/(\d+)(?:st|nd|rd|th)\b/g, (_m, d: string) => ` ${ordinalWords(Number(d))} `)
    .replace(/(\d)\s*[%％]/g, "$1 percent ")
    .replace(/\d+/g, (d) => ` ${numberWords(Number(d))} `)
    .replace(/[^a-z' ]+/g, " ");
  const out: string[] = [];
  for (const raw of base.split(/\s+/)) {
    const w = raw.replace(/^'+|'+$/g, "");
    if (!w || FILLERS.has(w)) continue;
    const expanded = CONTRACTIONS[w] ?? w;
    for (const p of expanded.split(" ")) {
      const q = p.replace(/'s$/, "").replace(/'/g, "");
      if (q) out.push(CANON.get(q) ?? q);
    }
  }
  return out;
}

/** レーベンシュタイン距離 */
export function editDistance(a: string, b: string): number {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;
  let prev = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    for (let j = 1; j <= b.length; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    prev = cur;
  }
  return prev[b.length];
}

const ratio = (a: string, b: string) => (a.length || b.length ? 1 - editDistance(a, b) / Math.max(a.length, b.length) : 1);

/**
 * 音の かぎ（日本語を 話す 子どもに 多い ちがいを 同じに する）:
 * l/r・b/v・th/s/sh・f/ph・c/k/q は 同じ、母音は さいしょ 以外 けす、同じ 字の つづきは 1 つ に。
 */
export function soundKey(word: string): string {
  let s = word.toLowerCase().replace(/[^a-z]/g, "");
  if (!s) return "";
  s = s.replace(/^kn/, "n").replace(/^wr/, "r").replace(/^wh/, "w").replace(/^ps/, "s");
  s = s.replace(/gh/g, "").replace(/ph/g, "f").replace(/tch/g, "c").replace(/ch/g, "c").replace(/sh/g, "s").replace(/th/g, "s").replace(/ck/g, "k");
  s = s.replace(/c(?=[eiy])/g, "s").replace(/c/g, "k").replace(/q/g, "k").replace(/x/g, "ks").replace(/z/g, "s").replace(/v/g, "b").replace(/r/g, "l").replace(/dg/g, "j");
  if (s.length > 2) s = s.replace(/e$/, "");
  const first = /[aeiou]/.test(s[0]) ? "a" : s[0];
  const rest = s.slice(1).replace(/[aeiouyhw]/g, "");
  return (first + rest).replace(/(.)\1+/g, "$1");
}

/** 1 語の 近さ（0〜1） */
export function wordSimilarity(a: string, b: string): number {
  if (a === b) return 1;
  const r = ratio(a, b);
  const ka = soundKey(a);
  const kb = soundKey(b);
  if (ka && ka === kb) return Math.max(r, 0.85);
  return Math.max(r, 0.85 * ratio(ka, kb) * (Math.min(ka.length, kb.length) >= 2 ? 1 : 0.8));
}

/** この 近さ 以上なら その ことばは「いえた」 */
export const WORD_OK = 0.7;

export interface SpeechMatch {
  /** いえたと みなすか */
  ok: boolean;
  /** 0〜1 */
  score: number;
  /** いちばん 近かった 認識の 文 */
  heard: string;
  /** お手本の ことばごとに いえたか */
  words: { word: string; ok: boolean }[];
  /** 改善ループ 8: さいごの ことばまで ぜんぶ いった（とちゅうの 結果で すぐ おわって よい） */
  complete: boolean;
  /** お手本の ことばごとに、ほんとうに いったか（words は 文ぜんたいが にて いれば ぜんぶ true に なる） */
  said: boolean[];
}

/** お手本の ことばの ならびに いくつ あうか（じゅんばんを まもる。重みつき） */
function align(target: string[], heard: string[]): { covered: number; ok: boolean[] } {
  const n = target.length;
  const m = heard.length;
  const w = target.map((t) => (LIGHT.has(t) ? LIGHT_WEIGHT : 1));
  // dp[i][j] = target[0..i) と heard[0..j) で とれる いちばん 大きな 重み
  const dp: number[][] = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
  const sim: number[][] = Array.from({ length: n }, (_, i) => heard.map((h) => wordSimilarity(target[i], h)));
  for (let i = 1; i <= n; i++) {
    for (let j = 1; j <= m; j++) {
      const s = sim[i - 1][j - 1];
      dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1], s >= WORD_OK ? dp[i - 1][j - 1] + w[i - 1] : 0);
    }
  }
  // どの ことばが あったか もどって しらべる
  const ok = new Array(n).fill(false);
  let i = n;
  let j = m;
  while (i > 0 && j > 0) {
    if (dp[i][j] === dp[i - 1][j]) i--;
    else if (dp[i][j] === dp[i][j - 1]) j--;
    else { ok[i - 1] = true; i--; j--; }
  }
  const total = w.reduce((a, b) => a + b, 0);
  return { covered: total > 0 ? dp[n][m] / total : 1, ok };
}

/** ことばの 数ごとの「いえた」の さかいめ */
export function coverageNeeded(targetWords: number): number {
  if (targetWords <= 1) return 1;
  if (targetWords <= 3) return 0.66;
  return 0.6;
}

/**
 * 1 つの 認識の 文と くらべる。
 * ループ 233: お手本が 音節で わけた ことば（vol-ca-no. cam-er-a.）の とき、認識は いつも「volcano」と 書くので
 * 「again」に なって いた（53 か所）→ ハイフンを つないだ お手本でも くらべ、よい ほうを つかう（ゆるく なる だけ）。
 */
export function matchOne(target: string, transcript: string): SpeechMatch {
  const plain = matchOnePlain(target, transcript);
  if (plain.ok || !/[a-z]-[a-z]/i.test(target)) return plain;
  const joined = matchOnePlain(target.replace(/([a-z])-(?=[a-z])/gi, "$1"), transcript);
  return joined.ok || joined.score > plain.score ? joined : plain;
}

function matchOnePlain(target: string, transcript: string): SpeechMatch {
  const t = speechWords(target);
  const h = speechWords(heardFor(target, transcript));
  if (t.length === 0) return { ok: true, score: 1, heard: transcript, words: [], complete: true, said: [] };
  if (h.length === 0) return { ok: false, score: 0, heard: transcript, words: t.map((word) => ({ word, ok: false })), complete: false, said: t.map(() => false) };
  const { covered, ok } = align(t, h);
  // 認識が ことばを わけた / つなげた とき（hell oh ↔ hello、good bye ↔ goodbye）
  const joined = ratio(t.join(""), h.join(""));
  const joinedOk = joined >= 0.8 && Math.abs(t.join("").length - h.join("").length) <= Math.max(2, t.join("").length * 0.3);
  // 改善ループ 10: ことば 1つの お手本で、ほかの 文を いっても その ことばが 入って いれば「いえた」に なって いた
  //（desk ← "Drum on the desk."・always ← "Kiko always tries her best."）。「a desk」「It's a desk.」「desk, desk」は いえた の まま
  //（ほかの ことばの 重さ: a・the・it などは 0.4・なかみの ことばは 1。1.5 まで）
  const extra = t.length === 1 ? h.filter((w) => wordSimilarity(t[0], w) < WORD_OK).reduce((s, w) => s + (LIGHT.has(w) ? LIGHT_WEIGHT : 1), 0) : 0;
  const pass = (covered >= coverageNeeded(t.length) - 1e-9 || joinedOk) && (joinedOk || extra <= 1.5 + 1e-9);
  const score = Math.round(Math.min(1, Math.max(covered, joinedOk ? joined : 0)) * 100) / 100;
  // つないだ 文字が おなじ ＝ ことばの わかれかただけ ちがう（good bye ↔ goodbye）
  const said = t.join("") === h.join("") ? t.map(() => true) : ok;
  return { ok: pass, score, heard: transcript, words: t.map((word, i) => ({ word, ok: ok[i] || joinedOk })), complete: pass && said.every(Boolean), said };
}

/**
 * ループ 201: お手本（target）か、えらぶ 文（alts）の どれか 1つと あえば いえた。
 * 「Your turn」で 黒板に こたえが 2つ（It will be sunny. ／ It will rain.）→ どちらか 1つ いえば よい。
 * alts が ない ときは matchSpeech と おなじ。
 */
export function matchSpeechAny(target: string, alts: readonly string[] | undefined, transcripts: readonly string[]): SpeechMatch {
  let best = matchSpeech(target, transcripts);
  for (const alt of alts ?? []) {
    if (best.ok) break;
    const m = matchSpeech(alt, transcripts);
    if (m.ok) best = m;
  }
  return best;
}

/** いくつかの 認識の 候補（ほかの 候補・とちゅうの 結果）の うち いちばん よい もの */
export function matchSpeech(target: string, transcripts: readonly string[]): SpeechMatch {
  let best: SpeechMatch | null = null;
  for (const tr of transcripts) {
    if (!tr || !tr.trim()) continue;
    const m = matchOne(target, tr);
    if (!best || (m.ok && !best.ok) || (m.ok === best.ok && m.score > best.score)) best = m;
  }
  return best ?? { ok: false, score: 0, heard: "", words: speechWords(target).map((word) => ({ word, ok: false })), complete: false, said: speechWords(target).map(() => false) };
}
