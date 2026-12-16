/**
 * run15 D: 前もって つくった 音声（ElevenLabs）の「キー」。
 *  - 読む 文字（記号・絵文字を とった もの）＋ 声の 設定 から ハッシュを つくる → 同じ 文は どの レッスンでも 同じ ファイル
 *  - 生成スクリプト（scripts/tts-generate.ts）と ブラウザ（tts.ts・先生の プレイヤー）が 同じ 関数を つかう
 *
 * ブラウザに 依存しない 純粋な 関数（tests/tts-key.test.ts）。
 */
import type { TimelineSegment } from "@/lib/teacher/timeline";
import { itemSpeech } from "@/lib/teacher/listenFirst";
import { TTS_VOICE } from "./ttsConfig";
import { asRecorded, cleanForSpeech } from "./voice";

/** 空白を そろえる */
export function normalizeTtsText(text: string): string {
  return text.replace(/\s+/g, " ").trim();
}

/** cyrb53（53 ビットの ハッシュ） */
function cyrb53(str: string, seed: number): number {
  let h1 = 0xdeadbeef ^ seed;
  let h2 = 0x41c6ce57 ^ seed;
  for (let i = 0; i < str.length; i++) {
    const ch = str.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return 4294967296 * (2097151 & h2) + (h1 >>> 0);
}

/** その 文の 音声ファイルの 名前（英小文字と 数字・20 文字ていど）。空なら "" */
export function ttsHash(text: string): string {
  const t = normalizeTtsText(text);
  if (!t) return "";
  const v = TTS_VOICE;
  const s = JSON.stringify([v.voiceId, v.modelId, v.outputFormat, v.settings, t]);
  return cyrb53(s, 0).toString(36).padStart(11, "0") + cyrb53(s, 7).toString(36).padStart(11, "0");
}

export const isTtsHash = (s: string) => /^[0-9a-z]{22}$/.test(s);

/** tts.ts の speak(text, rate, lang) が 読む 文字（と 同じ もの） */
export function speakTtsText(text: string, lang: "en" | "ja" = "en"): string {
  return normalizeTtsText(cleanForSpeech(text, lang));
}

/**
 * 改善ループ 30: その 文の 声が ない ときに かわりに つかえる、おなじ よみかたの 文（おわりの ピリオド・はじめの 大文字だけ ちがう。
 * 「Water.」→ water、「canada」→ Canada）。「?」「!」は よみかたが かわるので そのまま
 */
export function sameSoundTexts(text: string): string[] {
  const t = normalizeTtsText(text);
  if (!/^[A-Za-z]/.test(t)) return [];
  const base = t.replace(/(?<![.])\.$/, "");
  const flip = (s: string) => (s[0] === s[0].toUpperCase() ? s[0].toLowerCase() : s[0].toUpperCase()) + s.slice(1);
  const bodies = /[?!.]$/.test(base) ? [base] : [base, `${base}.`];
  return [...new Set([...bodies, ...bodies.map(flip)])].filter((x) => x !== t);
}

/** 黒板・カードの ことばを タップした とき（speakItem）に 読む 文字 */
export function itemTtsText(text: string): string {
  return speakTtsText(itemSpeech(text), "en");
}

/** 先生の 1 つの セグメントを まるごと 1 つの 音声で 話す ときの 文字（声の 単位を つないだ もの） */
export function segmentTtsText(seg: Pick<TimelineSegment, "units">): string {
  return normalizeTtsText(asRecorded(seg.units.map((u) => u.speak).join(" ")));
}
