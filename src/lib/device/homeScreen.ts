/**
 * 改善ループ 25: iPhone・iPad の「ホーム画面に追加」した アイコンから ひらいた とき（Web アプリ）。
 * そこでは Safari の 音声認識（webkitSpeechRecognition）が、ある ように 見えて うごかない（WebKit bug 225298。service-not-allowed か、なにも おきない）。
 * iOS 26 からは、ふつうに 追加すると かならず Web アプリに なる（追加の 画面で えらべば Safari で ひらく）。
 * いつか なおる かも しれないので、はじめから「つかえない」と きめず、いちど ためして だめだった ときだけ おぼえて 知らせる。
 */
export const MIC_BLOCKED_EVENT = "eq-home-mic-blocked";
const KEY = "eq-home-mic-blocked";

/** navigator.standalone は iPhone・iPad の Safari だけに ある（Android の アプリ化では undefined ＝ 音声認識は つかえる） */
export function isIosHomeScreenApp(): boolean {
  return typeof navigator !== "undefined" && (navigator as Navigator & { standalone?: boolean }).standalone === true;
}

/**
 * loop146: Siri・音声入力の せっていが ある アップルの きかい（iPhone・iPad の どの ブラウザも・Mac の Safari）。
 * service-not-allowed を「Siri を オンに」と いうのは ここ だけ（Android・Windows の 家族に「Siri」と いわない）
 */
export function isAppleSpeechDevice(): boolean {
  if (typeof navigator === "undefined") return false;
  const ua = navigator.userAgent ?? "";
  if (/iPhone|iPad|iPod/.test(ua)) return true;
  // iPadOS の Safari は Mac の ふり（タッチで わける）
  if (/Macintosh/.test(ua) && (navigator.maxTouchPoints ?? 0) > 1) return true;
  return /Macintosh/.test(ua) && /Safari/.test(ua) && !/Chrome|Chromium|CriOS|Edg|Firefox|FxiOS|OPR/.test(ua);
}

/** この アプリで マイクの 聞きとりが つかえなかった（ひらいて いる あいだ おぼえる。localStorage が つかえなくても よい） */
export function rememberMicBlockedHere(): void {
  try { window.sessionStorage.setItem(KEY, "1"); } catch { /* つかえない */ }
  try { window.dispatchEvent(new Event(MIC_BLOCKED_EVENT)); } catch { /* つかえない */ }
}

export function micBlockedHere(): boolean {
  if (!isIosHomeScreenApp()) return false;
  try { return window.sessionStorage.getItem(KEY) === "1"; } catch { return false; }
}
