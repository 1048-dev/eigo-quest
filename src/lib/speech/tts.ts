"use client";
/**
 * 音声再生。ブラウザの speechSynthesis（いちばん しぜんな 声・run15 C）を使う。
 * 本番はネイティブ収録音声 or 事前生成TTS（/media/audio/{itemId}.mp3）を <audio playbackRate> で再生し、
 * 0.8 / 1.0 / 1.2 倍速のスピードリスニングでもピッチが変わらないようにする（preservesPitch）。
 */
import { estimateWordDurations, wordIndexAt, wordRanges } from "@/lib/library/words";
import { itemSpeech } from "@/lib/teacher/listenFirst";
import { browserSynth, cleanForSpeech, loadSpeechRate, pickNaturalVoice, speechLangOf, speechSentences } from "./voice";
import { loadTtsManifest, playTtsUrl, prefetchTts, stopTtsAudio, ttsManifestReady, ttsUrlFor, ttsUrlNow } from "./ttsAudio";
import { speakTtsText } from "./ttsKey";

/**
 * 読み上げる（run15 C）。
 *  - rate を わたさない ときは この 端末で えらんだ 速さ（ゆっくり 0.85 / ふつう 1.0 / はやい 1.15）
 *  - いちばん しぜんな 声（Natural / Neural / Online / Enhanced / Premium / Siri / Google）
 *  - 記号・絵文字は 読まない。文ごとに わけて キューに 入れる（speechSynthesis.cancel() で ぜんぶ とまる）
 */
export function speak(text: string, rate: number = loadSpeechRate(), lang: "en-US" | "ja-JP" = "en-US", group?: VoiceGroup): Promise<void> {
  // run15 D: エマ先生の 声（ElevenLabs）が あれば それを ならす。なければ・ならせなければ ブラウザの 読み上げ
  const l = lang === "en-US" ? "en" : "ja";
  const g = speechGen;
  const key = speakTtsText(text, l);
  // manifest が もう ある ときは まよわず すぐ ならす（タップの なかで はじめる。iPhone の きまり）
  if (ttsManifestReady()) {
    const now = oneVoice(group) ? ttsUrlNow(key) : null;
    if (!now) return browserSpeak(text, rate, lang);
    const p = playTtsUrl(now, rate);
    return p.done.then((ok) => (ok || g !== speechGen ? undefined : browserSpeak(text, rate, lang)));
  }
  return (async () => {
    const url = await ttsUrlFor(key);
    if (g !== speechGen) return; // まって いる あいだに とめられた
    if (url && oneVoice(group) && (await playTtsUrl(url, rate).done)) return;
    if (g !== speechGen) return;
    await browserSpeak(text, rate, lang);
  })();
}

/**
 * 改善ループ 32: いっしょに きく 文（おはなしの 行・クイズの しつもんと 選択肢）の どれかに エマ先生の 声が ない ときは false →
 * ぜんぶ ブラウザの 声。まえは 3つの 選択肢の 1つだけ エマ先生の 声に なる ことが あった（声で こたえが わかって 見える）。
 * ブラウザの 声が ない（LINE の 中の ブラウザ など）ときは、ある 声だけでも ならす。
 * share: どれだけ あれば エマ先生の 声を つかうか（既定 1 ＝ ぜんぶ）。かいわは 0.8（L27 は 100 文の うち 4 文だけ ない・L1188 からは はんぶん ない）
 */
export interface VoiceGroup { texts: readonly string[]; share?: number }
export function oneVoice(group?: VoiceGroup): boolean {
  if (!group || group.texts.length === 0 || !ttsManifestReady() || !browserSynth()) return true;
  // 改善ループ 113: 声に しない 文（行 まるごとの ト書き）は かぞえない
  const keys = group.texts.map((t) => speakTtsText(t, "en")).filter((k) => k !== "");
  if (keys.length === 0) return true;
  const have = keys.filter((k) => ttsUrlNow(k) !== null).length;
  return have >= keys.length * (group.share ?? 1);
}

/**
 * 改善ループ 22: いくつかの 文を つないだ ことば（かいわの あいての「反応 ＋ つぎの セリフ」）を、文ごとの エマ先生の 声で ならす。
 * つないだ ままの 文は 前もって つくれない（くみあわせが おおい）ので、ぜんぶ ブラウザの 声 だった。
 * どの 文にも mp3 が ある ときだけ 文ごとに。1つでも ない ときは いままでどおり（ぜんぶ ブラウザの 声。1つの 返事の なかで 声が かわらない）。
 */
export async function speakSentences(text: string, rate: number = loadSpeechRate(), group?: VoiceGroup): Promise<void> {
  const parts = speechSentences(text, "en");
  if (!oneVoice(group)) return speak(text, rate, "en-US", group);
  if (parts.length <= 1 || !ttsManifestReady() || ttsUrlNow(speakTtsText(text, "en"))) return speak(text, rate);
  const urls = parts.map((p) => ttsUrlNow(speakTtsText(p, "en")));
  if (urls.some((u) => !u)) return speak(text, rate);
  for (const u of urls) prefetchTts(u);
  const g = speechGen;
  for (const p of parts) {
    if (g !== speechGen) return; // とちゅうで とめられた
    await speak(p, rate);
  }
}

/**
 * 改善ループ 20: ことばの 音（カード・TPR・はつおん・きいて えらぶ）を さきに とって おく。
 * いままでは 🔊 や カードが 出てから mp3 を とりに いき、3G では 1 こ 0.7〜3秒 だまって いた。
 * 目じるし（/tts/index.txt）が ある 文だけ とる（ない 文を とると 404 に なる）。目じるしが まだ なら とどいてから。
 */
export function prefetchSpeech(texts: readonly string[], opts: { keep?: boolean } = {}): void {
  if (typeof window === "undefined" || texts.length === 0) return;
  const run = () => {
    for (const t of texts.slice(0, PREFETCH_SPEECH_MAX)) prefetchTts(ttsUrlNow(speakTtsText(t, "en")), opts);
  };
  if (ttsManifestReady()) run();
  else void loadTtsManifest().then(run);
}
export const PREFETCH_SPEECH_MAX = 8;

/** とめた 回数（とめた あとで 音が はじまらない ように） */
let speechGen = 0;

/** run15 D: 声を ぜんぶ とめる（前もって つくった 音声 ＋ ブラウザの 読み上げ） */
export function stopSpeech(): void {
  speechGen++;
  stopTtsAudio();
  if (typeof window !== "undefined" && "speechSynthesis" in window) window.speechSynthesis.cancel();
}

/** ブラウザの 読み上げ（run15 C） */
function browserSpeak(text: string, rate: number, lang: "en-US" | "ja-JP"): Promise<void> {
  return new Promise((resolve) => {
    const synth = browserSynth();
    if (!synth) return resolve();
    const l = lang === "en-US" ? "en" : "ja";
    const parts = speechSentences(cleanForSpeech(text, l), l);
    if (parts.length === 0) return resolve();
    const voice = pickNaturalVoice(synth.getVoices(), l);
    let settled = false;
    let safety: ReturnType<typeof setTimeout> | undefined;
    const done = () => { if (!settled) { settled = true; if (safety) clearTimeout(safety); resolve(); } };
    // FINAL 2: onend も onerror も 来ない ことが ある（iPhone の Safari で タップの そとから よんだ とき・声の ない 端末）。
    // そのまま だと ほめる 声の あとの「つぎへ」が ずっと 出ない → 見つもりの 時間の あとで おわりに する
    safety = setTimeout(done, browserSpeakSafetyMs(parts.join(" "), rate));
    parts.forEach((p, i) => {
      const u = new SpeechSynthesisUtterance(p);
      u.lang = lang;
      u.rate = rate;
      u.voice = voice;
      // とちゅうで とめられた（cancel）ときも おわり
      u.onerror = done;
      if (i === parts.length - 1) u.onend = done;
      synth.speak(u);
    });
  });
}

/** FINAL 2: ブラウザの 読み上げを まつ いちばん ながい 時間（見つもりの 2.5 倍 ＋ 4 秒） */
export function browserSpeakSafetyMs(text: string, rate: number): number {
  const est = estimateWordDurations(text, rate).reduce((a, b) => a + b, 0);
  return Math.round(est * 2.5 + 4000);
}

/**
 * run15: 黒板・カード・まとめの ことばを タップして もういちど きく。
 * /s/ の スラッシュ・～・絵文字は よまない。いま 話している 声は とめてから 話す。
 */
export function speakItem(text: string, rate: number = loadSpeechRate()): Promise<void> {
  const t = itemSpeech(text);
  if (!t || typeof window === "undefined") return Promise.resolve();
  stopSpeech();
  return speak(t, rate, "en-US");
}

export interface TrackedSpeech {
  done: Promise<void>;
  cancel: () => void;
}

/**
 * 読みながら「いま 読んでいる ことば」を しらせる（としょかんの 読み聞かせの ハイライト）。
 *  - ブラウザが boundary イベント（word）を 出せば その 位置を 使う
 *  - 出さない（声による）・speechSynthesis が ない ときは、ことばの 長さから 時間を 見つもって すすめる（音が なくても ハイライトは 動く）
 * onWord(-1) で おわり。
 */
export function speakTracked(text: string, rate: number, onWord: (index: number) => void, group?: VoiceGroup): TrackedSpeech {
  // 改善ループ 23: エマ先生の 声（mp3）が ある 文は それを ならす（まえは としょかんは いつも ブラウザの 声）。ハイライトは 音声の 位置から
  const url = oneVoice(group) ? ttsUrlNow(speakTtsText(text, "en")) : null;
  if (!url) return trackedByBrowser(text, rate, onWord);
  const durations = estimateWordDurations(text, 1);
  const pb = playTtsUrl(url, rate);
  let cancelled = false;
  let fallback: TrackedSpeech | null = null;
  let last = -1;
  const watch = setInterval(() => {
    const { t, d } = pb.position();
    if (cancelled || d <= 0) return;
    const i = wordAtFraction(durations, t / d);
    if (i !== last) { last = i; onWord(i); }
  }, 80);
  const done = pb.done.then((ok) => {
    clearInterval(watch);
    if (ok || cancelled) { onWord(-1); return; }
    // ならせなかった（404・オフライン）→ いままでどおり
    fallback = trackedByBrowser(text, rate, onWord);
    return fallback.done;
  });
  return { done, cancel: () => { if (cancelled) return; cancelled = true; clearInterval(watch); pb.stop(); fallback?.cancel(); } };
}

/** 音声の 位置（0〜1）→ 何番目の ことばか（ことばの 長さの 見つもりで わける） */
export function wordAtFraction(durations: readonly number[], frac: number): number {
  const total = durations.reduce((a, b) => a + b, 0) || 1;
  let acc = 0;
  for (let i = 0; i < durations.length; i++) { acc += durations[i]! / total; if (frac < acc) return i; }
  return durations.length - 1;
}

function trackedByBrowser(text: string, rate: number, onWord: (index: number) => void): TrackedSpeech {
  const ranges = wordRanges(text);
  const durations = estimateWordDurations(text, rate);
  let timer: ReturnType<typeof setTimeout> | undefined;
  let gotBoundary = false;
  let finished = false;
  let resolveDone: () => void = () => {};
  const done = new Promise<void>((r) => { resolveDone = r; });
  const finish = () => {
    if (finished) return;
    finished = true;
    if (timer) clearTimeout(timer);
    onWord(-1);
    resolveDone();
  };
  // 見つもりで すすめる（boundary が 来たら やめる）
  const step = (i: number, endWhenDone: boolean) => {
    if (finished || gotBoundary) return;
    if (i >= ranges.length) { if (endWhenDone) finish(); return; }
    onWord(i);
    timer = setTimeout(() => step(i + 1, endWhenDone), durations[i] ?? 300);
  };

  const synth = browserSynth();
  if (!synth || ranges.length === 0) {
    step(0, true);
    if (ranges.length === 0) finish();
    return { done, cancel: finish };
  }
  // 記号・絵文字は 読まない（文字の 位置が かわらない よう 同じ 長さの 空白に する）
  const u = new SpeechSynthesisUtterance(text.replace(/[\p{Extended_Pictographic}\/*#_|~～〜]/gu, (m) => " ".repeat(m.length)));
  u.lang = "en-US";
  u.rate = rate;
  u.voice = pickNaturalVoice(synth.getVoices(), "en");
  // 改善ループ 52: 声が 1.2秒より おそく はじまると、下の 保険の ハイライトと 2つ いっしょに すすんで いた → はじめから 1つで
  u.onstart = () => { if (timer) clearTimeout(timer); step(0, false); };
  u.onboundary = (e) => {
    if (e.name && e.name !== "word") return;
    gotBoundary = true;
    if (timer) clearTimeout(timer);
    onWord(wordIndexAt(ranges, e.charIndex));
  };
  u.onend = finish;
  u.onerror = finish;
  synth.speak(u);
  // onstart も onend も 来ない（声が ない・ブロックされた）ときの 保険
  const total = durations.reduce((a, b) => a + b, 0);
  setTimeout(() => { if (!finished && !gotBoundary && !timer) step(0, true); }, 1200);
  setTimeout(finish, total * 2 + 4000);
  return { done, cancel: () => { synth.cancel(); finish(); } };
}

const RECORDED_AUDIO = process.env.NEXT_PUBLIC_RECORDED_AUDIO === "1";

/** audioKey = audioKeyOf(itemId)。音声生成パイプラインも同じハッシュでファイル名を付ける */
export async function playItemAudio(audioKey: string, fallbackText: string, rate = 1.0) {
  // 改善ループ 3: まえの 声を とめてから。ブラウザの 読み上げは 順番まちなので、🔊 を なんども おすと
  // つぎの カード・つぎの 問題に なっても まえの ことばが ながれつづけ、絵と 声が ちがって いた
  if (typeof window !== "undefined") stopSpeech();
  // 収録音声（public/media/audio）を 置いて NEXT_PUBLIC_RECORDED_AUDIO=1 に するまでは 読み上げだけ。
  // ない ファイルを 毎回 取りに いくと 404 と コンソールの エラーが 出て、音も おくれる
  if (!RECORDED_AUDIO) return speak(fallbackText, rate);
  const audio = new Audio(`/media/audio/${audioKey}.mp3`);
  audio.playbackRate = rate;
  audio.preservesPitch = true;
  try {
    await audio.play();
    await new Promise((r) => (audio.onended = r));
  } catch {
    await speak(fallbackText, rate);
  }
}

/** 日英まじりの台本を文ごとに言語を切り替えて読み上げる（AI教師アニメーションのフォールバック） */
export async function speakMixed(script: string, onSentence?: (s: string) => void) {
  stopSpeech();
  const sentences = script.match(/[^。！？!?.]+[。！？!?.]?/g) ?? [script];
  for (const s of sentences) {
    const t = s.trim();
    if (!t) continue;
    onSentence?.(t);
    await speak(t, undefined, speechLangOf(t) === "en" ? "en-US" : "ja-JP");
  }
  onSentence?.("");
}
