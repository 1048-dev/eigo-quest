/**
 * run15 C: しぜんな 速さと 声。
 *  - 速さは 3 つ: ゆっくり 0.85 / ふつう 1.0 / はやい 1.15。えらんだ 速さは この 端末に おぼえる（localStorage）
 *  - ブラウザの 読み上げは いちばん しぜんな 声を えらぶ（Natural / Neural / Online / Enhanced / Premium / Siri / Google）
 *  - 記号・絵文字は 読まない。文ごとに わけて 読む
 *
 * ブラウザに 依存しない 純粋な 関数（localStorage だけ ある ときに つかう）。tests/speech-voice.test.ts
 */
import { stripStressMarkup } from "@/lib/curriculum/stressMarkup";
import { lastLearner } from "@/lib/offline/lastLearner";

/**
 * FINAL 2: ブラウザの 読み上げが つかえるか。speechSynthesis が あっても SpeechSynthesisUtterance が ない ブラウザが ある
 * （WebKit の ビルドで「Can't find variable: SpeechSynthesisUtterance」の 例外 → 読み上げの あとの 処理が とまった）。
 * つかえる ときは speechSynthesis を かえす。
 */
export function browserSynth(): SpeechSynthesis | null {
  if (typeof window === "undefined" || !("speechSynthesis" in window) || !window.speechSynthesis) return null;
  if (typeof (globalThis as { SpeechSynthesisUtterance?: unknown }).SpeechSynthesisUtterance !== "function") return null;
  return window.speechSynthesis;
}

export const SPEECH_RATES = [0.85, 1, 1.15] as const;
export type SpeechRate = (typeof SPEECH_RATES)[number];
export const DEFAULT_SPEECH_RATE: SpeechRate = 1;

export const RATE_LABEL_JA: Record<string, string> = { "0.85": "ゆっくり", "1": "ふつう", "1.15": "はやい" };
export const rateLabelJa = (r: number): string => RATE_LABEL_JA[String(r)] ?? "ふつう";

/** ゆっくり → ふつう → はやい → ゆっくり */
export function nextSpeechRate(r: number): SpeechRate {
  const i = SPEECH_RATES.indexOf(normalizeSpeechRate(r));
  return SPEECH_RATES[(i + 1) % SPEECH_RATES.length];
}

/** いちばん 近い 速さに そろえる（むかしの 0.8 は ゆっくり） */
export function normalizeSpeechRate(x: unknown): SpeechRate {
  const n = typeof x === "number" ? x : typeof x === "string" ? Number(x) : NaN;
  if (!Number.isFinite(n) || n <= 0) return DEFAULT_SPEECH_RATE;
  let best: SpeechRate = DEFAULT_SPEECH_RATE;
  for (const r of SPEECH_RATES) if (Math.abs(r - n) < Math.abs(best - n)) best = r;
  return best;
}

export const SPEECH_RATE_KEY = "eq.speechRate";

function storage(): Storage | null {
  try {
    return typeof window !== "undefined" && window.localStorage ? window.localStorage : null;
  } catch {
    return null;
  }
}

/**
 * 改善ループ 128: 速さは お子さまごと（まえは 端末で 1つ → 1年の 子が「ゆっくり」に すると 6年の きょうだいの 先生も ゆっくり）。
 * ログインした 端末で さいごに あそんで いる 子（lastLearner）が わかる ときは その 子の キー、わからない（おためし）ときは いままでどおり
 */
export function speechRateKey(): string {
  const ref = lastLearner();
  return ref ? `${SPEECH_RATE_KEY}:${ref}` : SPEECH_RATE_KEY;
}

/** この 端末（この 子）で えらんだ 速さ（なければ ふつう） */
export function loadSpeechRate(): SpeechRate {
  const s = storage();
  if (!s) return DEFAULT_SPEECH_RATE;
  try {
    // loop131: その 子の キーが まだ ない ときは、ループ 128 より まえの 端末で 1つの 値（「ゆっくり」に して いた 子が もとに もどらない）
    // loop132: その 値は さいしょに よんだ 1人の 子に うつして けす（まえは きょうだい ぜんいんが また おなじ 速さに なった）
    const key = speechRateKey();
    let v = s.getItem(key);
    if (v == null && key !== SPEECH_RATE_KEY) {
      v = s.getItem(SPEECH_RATE_KEY);
      if (v != null) { s.setItem(key, v); s.removeItem(SPEECH_RATE_KEY); }
    }
    return v == null ? DEFAULT_SPEECH_RATE : normalizeSpeechRate(v);
  } catch {
    return DEFAULT_SPEECH_RATE;
  }
}

/**
 * loop133: としょかん・シールなど「きまった 速さ」の 声も、その 子が えらんだ 速さに あわせる
 * （まえは 🐢 = 0.75・シール = 0.85 で、「はやい」に した 6年の 子も「ゆっくり」に した 1年の 子も おなじ）。
 * factor = その 画面の もとの 速さ（ふつうの 子の とき）。0.6〜1.2 に おさめる
 */
export function childRate(factor = 1, min = 0.6): number {
  // loop135: min = いちばん おそい 速さ。フォニックスの 1回め（0.6）は「ゆっくり」でも 0.6 に もどり ふつうと おなじ だった → 0.5 まで
  const r = loadSpeechRate() * factor;
  return Math.round(Math.min(1.2, Math.max(min, r)) * 100) / 100;
}

export function saveSpeechRate(r: number): SpeechRate {
  const v = normalizeSpeechRate(r);
  try { storage()?.setItem(speechRateKey(), String(v)); } catch { /* プライベートモード など */ }
  return v;
}

// ---------------------------------------------------------------------------
// 声を えらぶ
// ---------------------------------------------------------------------------

type VoiceLike = Pick<SpeechSynthesisVoice, "name" | "lang"> & Partial<Pick<SpeechSynthesisVoice, "localService" | "default">>;

const NATURAL = /natural|neural/i;
const ONLINE = /online|enhanced|premium|wavenet|studio/i;
const BRAND = /siri|google/i;
const FEMALE = /female|woman|samantha|jenny|aria|ava|emma|michelle|allison|susan|karen|moira|tessa|fiona|victoria|zira|joanna|salli|kendra|kimberly|ivy|serena|nicky|kyoko|nanami|haruka|ayumi|mizuki|o-ren|shiori|aoi|google us english|google 日本語/i;
const MALE = /\bmale\b|guy|daniel|alex|fred|ichiro|keita|otoya|hattori|david|mark|eric|roger|christopher|steffan|brian|matthew|joey|justin|takumi|naoki|daichi/i;
/** ロボットっぽい ことで 知られる 声（えらばない ように さげる） */
const ROBOTIC = /espeak|zarvox|trinoids|whisper|bad news|bells|boing|bubbles|cellos|hysterical|organ|superstar|albert|jester|wobble|good news|junior|ralph|kathy|princess|deranged/i;

/** 声の しぜんさの 点数（大きい ほど よい） */
export function voiceScore(v: VoiceLike, lang: "en" | "ja"): number {
  const want = lang === "en" ? "en-us" : "ja-jp";
  const vl = v.lang.replace("_", "-").toLowerCase();
  if (!vl.startsWith(lang)) return -Infinity;
  let s = vl === want ? 40 : 20;
  if (NATURAL.test(v.name)) s += 35;
  else if (ONLINE.test(v.name)) s += 30;
  else if (BRAND.test(v.name)) s += 25;
  const male = MALE.test(v.name);
  if (FEMALE.test(v.name) && !male) s += 12;
  else if (male) s -= 15;
  if (ROBOTIC.test(v.name)) s -= 60;
  return s;
}

/** いちばん しぜんな 声（その 言語の 声が なければ null） */
export function pickNaturalVoice<V extends VoiceLike>(voices: readonly V[], lang: "en" | "ja"): V | null {
  let best: V | null = null;
  let bestScore = -Infinity;
  for (const v of voices) {
    const s = voiceScore(v, lang);
    if (s > bestScore) { best = v; bestScore = s; }
  }
  return best;
}

// ---------------------------------------------------------------------------
// 読む 文字
// ---------------------------------------------------------------------------

const EMOJI = /[\p{Extended_Pictographic}\p{Regional_Indicator}\u{1F3FB}-\u{1F3FF}\u{FE0E}\u{FE0F}\u{200D}\u{20E3}]/gu;

/** 絵文字と 読みあげて しまう 記号（/ * # | ★ ♪ など）を 空白に する。ほかは かえない */
export function stripSymbols(text: string): string {
  return text.replace(EMOJI, " ").replace(/[/\\*#|<>[\]{}^`@=+※→←↑↓⇒★☆♪♫●○◎◆◇■□▲△▼▽♡♥✓✔]/g, " ");
}

/**
 * 画面の 文だけ なおして、声（mp3 の 名前）は まえに つくった ものを つかう ところ。
 *  - 改善ループ 35: 引用の しるし（It says, “…”）は よまない
 *  - 改善ループ 36:「I want to be a baker. Because I like bread.」（学校の テストでは まちがい）を「… because I like bread.」に なおした
 */
export function asRecorded(text: string): string {
  return text.replace(/[“”]/g, "").replace(/(be a (?:baker|writer|singer|teacher|vet)|tennis team|art club|winter better|want to join) because(?=\.| I )/g, "$1. Because");
}

const ONES = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine"];
const TEENS = ["ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen"];
const TENS = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];

/** 2けた（00〜99）の 便名の よみ: 05 → oh five・18 → eighteen・60 → sixty・00 → hundred */
function pairWords(p: string): string {
  const a = Number(p[0]), b = Number(p[1]);
  if (a === 0) return b === 0 ? "hundred" : `oh ${ONES[b]}`;
  if (a === 1) return TEENS[b]!;
  return b === 0 ? TENS[a]! : `${TENS[a]}-${ONES[b]}`;
}

/** 改善ループ 113: 便名の よみ（205 → two oh five・318 → three eighteen・1120 → eleven twenty） */
export function flightNumberWords(d: string): string {
  if (d.length === 3) return `${ONES[Number(d[0])]} ${pairWords(d.slice(1))}`;
  if (d.length === 4) return `${d[0] === "0" ? `oh ${ONES[Number(d[1])]}` : pairWords(d.slice(0, 2))} ${pairWords(d.slice(2))}`;
  return d;
}

/** 改善ループ 114: 1語だけ よむ ときの おなじ 音の つづり（bow /baʊ/・tear /tɪr/） */
const HOMOPHONE_SPELLING: Record<string, string> = { bow: "bough", tear: "tier" };

/**
 * 読み上げる 前に 記号・絵文字を とる（声で「スラッシュ」「アスタリスク」などと 読まない）。
 * ～ ― は 間（ま）に する。文の 区切り（. ! ? 。！？、,）は のこす。
 */
export function cleanForSpeech(text: string, lang: "en" | "ja" = "en"): string {
  const pause = lang === "en" ? ", " : "、";
  // run19 P7: 強勢・間の しるし（toGETHer ‖・EL-e-phant）は 読まない（ふつうの つづりに して よむ）
  let t = text;
  if (lang === "en") {
    t = asRecorded(t);
    // 改善ループ 1（内容レビューの BACKLOG）: ト書き「(whispering)」は 読まない。「…, pause here, …」は 声に せず 本当に 間を あける（文を 区切る）
    t = t.replace(/(^|[\s"“])\((?:whispering|whispers|surprised|sad|happy|laughing|laughs|sighs|shouting|quietly|softly|excited)\)\s*/gi, "$1")
      .replace(/,\s*pause here\s*,\s*/gi, ". ");
    // 改善ループ 110: 先生の 声（ループ 107〜109）と おなじ よみに。ハイフンの つづり「K-I-K-O」→「K, I, K, O」、
    // ねむる おと「Zzz...」→「Snore, snore.」（字幕・画面の 文は そのまま）
    t = t.replace(/\b[A-Z](?:-[A-Z]){2,}\b/g, (m) => m.split("-").join(", "))
      .replace(/\bZz+\b(?:\.{2,}|…|\.)?/g, "Snore, snore.");
    // 改善ループ 113: 便名は 2けたずつ（L991〜L998 で ならう よみ）。「Flight 205」を「two hundred five」と よまない。
    // クイズで「two hundred five」と くらべる 文は こたえが わかって しまう ので そのまま
    if (!/hundred/i.test(t)) t = t.replace(/\b([Ff]light) (\d{3,4})\b/g, (_, f: string, d: string) => `${f} ${flightNumberWords(d)}`);
    // 改善ループ 113: 行 まるごとの ト書き「(Birimo is talking, but there is no sound.)」は 声に しない
    if (/^\s*\([^()]*\)\s*$/.test(t)) return "";
    // 改善ループ 114: 1語だけの bow（おじぎ）・tear（なみだ）は おなじ 音の つづりで よむ（bow＝リボン・tear＝やぶる の 音に ならない ように）。
    // 教材の 1語だけの bow／tear は ぜんぶ おじぎ・なみだ（.tmp/het114c.mjs）
    t = t.replace(/^(\s*)(bow|tear)([.!?]?\s*)$/i, (_, a: string, w: string, b: string) => {
      const s = HOMOPHONE_SPELLING[w.toLowerCase()]!;
      return a + (w[0] === w[0].toUpperCase() ? s[0].toUpperCase() + s.slice(1) : s) + b;
    });
    // 改善ループ 115: 文の なかでも「Nice bow!」「Bow! Like this!」「Wave! Bow!」「Bow, too!」の ように
    // bow が 1語の 文・ほめる ことばの あと だけの ときは 前後から いみが きまらない → おなじ 音の bough（教材の bow は ぜんぶ おじぎ）
    t = t.replace(/\b(Nice|Great|Good|Perfect|Beautiful|Lovely) bow(?=[.!?,])/g, "$1 bough")
      .replace(/(^|[.!?]\s+)Bow(?=[!.?,])/g, "$1Bough");
  }
  return stripSymbols(stripStressMarkup(t))
    .replace(/[～〜]+/g, pause)
    .replace(/\s*[―—–]+\s*/g, pause)
    .replace(/＿＿+|__+/g, lang === "en" ? " blank " : "、")
    .replace(/_/g, " ")
    .replace(/[「」『』【】（）()]/g, lang === "en" ? " " : "")
    .replace(/(^|\s)[-:;]+(?=\s|$)/g, " ")
    .replace(/\s+([.,!?、。！？])/g, "$1")
    .replace(/([,、])(?:\s*[,、])+/g, "$1")
    .replace(/[,、]+(?=[.!?。！？])/g, "")
    .replace(/([.!?。！？])[,、]/g, "$1")
    .replace(/^[\s,、.。]+/, "")
    .replace(/\s+/g, " ")
    .trim();
}

/** 1もじずつ 読む りゃくご（大文字の まま のこす） */
const ACRONYMS: ReadonlySet<string> = new Set(["OK", "TV", "PE", "ABC", "DJ", "AI", "USB", "PC", "VR", "LED", "GPS", "NASA", "STEM", "ID", "DIY", "CD", "DVD", "USA", "UK", "UN", "QR", "AM", "PM", "SOS", "UFO", "BBQ", "TPR"]);
/** 発音記号 → 英語の 声が その 音に ちかく 読む つづり（ながい ものから） */
const IPA_SPELL: readonly (readonly [RegExp, string])[] = [[/eɪ/g, "ay"], [/aɪ/g, "eye"], [/oʊ/g, "oh"], [/iː/g, "ee"], [/uː/g, "oo"], [/ɔː/g, "aw"], [/æ/g, "a"], [/ʌ/g, "uh"], [/[ɒɔ]/g, "o"], [/ɪ/g, "i"], [/ʊ/g, "u"], [/ə/g, "uh"], [/ː/g, ""]];

/** 文の 中の ことば（小文字）。pronounceable の「もとの ことばが 授業に 出て くるか」に つかう */
export function wordsIn(text: string): Set<string> {
  return new Set((text.toLowerCase().match(/[a-z]+(?:-[a-z]+)*/g) ?? []));
}

/**
 * 改善ループ 2: ブラウザの 声に わたす ときだけの 書きかえ（英語）。字幕と、前もって つくった 声の キー（ttsHash）は かわらない。
 *  - 音の くぎり「St-o-mp」「ba-na-na」→ その ことばが 授業に 出て くる ときは「Stomp」「banana」（まえは「セイント・オー・エム・ピー」と 読む）。
 *    tug-of-war（ほんとうの ハイフン）と K-I-K-O（つづりを いう）は そのまま
 *  - つよい はくの 大文字「NOL」「MER」→ 小文字（1もじずつ 読まない）。OK・TV などは そのまま
 *  - 発音記号 → ちかい つづり
 */
export function pronounceable(text: string, known: ReadonlySet<string>): string {
  let t = text.replace(/[A-Za-z]+(?:-[A-Za-z]+)+/g, (m) => {
    if (/^[A-Z](?:-[A-Z])+$/.test(m)) return m;
    const joined = m.replace(/-/g, "");
    return known.has(joined.toLowerCase()) ? joined[0] + joined.slice(1).toLowerCase() : m;
  });
  // 改善ループ 9:「Speed TPR!」の TPR（先生むけの ことば）は こどもには「action」と よむ
  t = t.replace(/\bTPR\b/g, "action");
  t = t.replace(/(?<![A-Za-z-])[A-Z]{2,}(?![A-Za-z-])/g, (m) => (ACRONYMS.has(m) ? m : m.toLowerCase()));
  for (const [re, to] of IPA_SPELL) t = t.replace(re, to);
  return t;
}

/** 文ごとに わける（ながい 読み上げは とちゅうで 止まる ブラウザが ある ため。区切りの 記号は のこす） */
export function speechSentences(text: string, lang: "en" | "ja" = "en"): string[] {
  const re = lang === "en" ? /[^.!?]+(?:[.!?]+["'”’)]*|$)/g : /[^。！？!?]+(?:[。！？!?]+」?|$)/g;
  // Ms. Emma の「.」では わけない
  const guarded = (lang === "en" ? asRecorded(text) : text).replace(/\b(Mr|Ms|Mrs|Dr|St)\./g, "$1\u0001");
  return (guarded.match(re) ?? [guarded]).map((s) => s.replace(/\u0001/g, ".").trim()).filter((s) => /[\p{L}\p{N}]/u.test(s));
}

/** 読み上げの 言語（英字が 6 わり より 多ければ 英語） */
export function speechLangOf(text: string): "en" | "ja" {
  const t = text.replace(/\s/g, "");
  if (!t) return "en";
  const ascii = t.replace(/[^\x00-\x7F]/g, "").length / t.length;
  return ascii > 0.6 ? "en" : "ja";
}
