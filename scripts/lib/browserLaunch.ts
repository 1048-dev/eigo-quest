/**
 * 確認の スクリプトが ブラウザを 立ちあげる ときの きまり。ブラウザは かならず ここの chromium / webkit / firefox から
 * （"playwright" から じかに import しない。tests/loop24.test.ts が 見はる）。
 *
 * ループ 24（PLAN「SILENT MODE」）: オーナーが おなじ PC で しごとを して いる ので、ぜったいに 音を 出さない・まどを 出さない。
 *  - headless: いつも true（スクリプトが false を わたしても true）。
 *  - Chromium: --mute-audio。Firefox: media.volume_scale 0。
 *  - ページの 中でも 音量 0: 読み上げ（speechSynthesis）は Windows の 声が じかに 鳴らすので --mute-audio では とまらない かもしれない。
 *    WebKit には 音を けす 起動の オプションが ない。→ <audio> と 読み上げの 音量を 0 に する（muted には しない: 自動再生の きまりが
 *    かわって しまい、ほんものの スマホの もんだいを 見のがす）。アプリから 見える volume の 値と、onstart / onend は そのまま。
 *
 * run20: ふつうの chromium（headless）を つかう。PC を ほかの 作業と わけあって いた とき、chrome-headless-shell だけが
 * なんども そとから とめられた（立ちあげた すぐ あとに「browser has been closed」）。ふつうの chromium は おちなかった。
 * EQ_PW_CHANNEL=chromium-headless-shell で もとに もどせる。
 */
import { chromium as pwChromium, firefox as pwFirefox, webkit as pwWebkit, type Browser, type BrowserType, type LaunchOptions } from "playwright";

export const MUTE_ARG = "--mute-audio";
export const LAUNCH_OPTS: LaunchOptions = { channel: process.env.EQ_PW_CHANNEL ?? "chromium", args: [MUTE_ARG] };

/** ページの 中の 音量を 0 に（文字列で わたす: tsx の __name が まざらない ように） */
export const SILENCE_SCRIPT = `(() => {
  if (window.__eqSilent) return;
  const M = window.HTMLMediaElement && HTMLMediaElement.prototype;
  const vol = M && Object.getOwnPropertyDescriptor(M, "volume");
  // ほんとうの 音量を 見る（scripts/loop24-silent.ts）
  Object.defineProperty(window, "__eqSilent", { value: (el) => (vol ? vol.get.call(el) : null) });
  if (vol && vol.set) {
    const asked = new WeakMap();
    const hush = (el) => vol.set.call(el, 0);
    Object.defineProperty(M, "volume", {
      configurable: true, enumerable: true,
      get() { return asked.has(this) ? asked.get(this) : 1; },
      set(v) { vol.set.call(this, v); asked.set(this, Number(v)); hush(this); },
    });
    const play = M.play;
    M.play = function () { hush(this); return play.apply(this, arguments); };
    window.addEventListener("play", (e) => { if (e.target instanceof HTMLMediaElement) hush(e.target); }, true);
  }
  const S = window.SpeechSynthesis && SpeechSynthesis.prototype;
  if (S && S.speak) {
    const speak = S.speak;
    S.speak = function (u) { try { u.volume = 0; } catch {} return speak.apply(this, arguments); };
  }
})()`;

/** 起動の オプションに「音 なし・まど なし」を かならず たす */
export function silentOptions(engine: "chromium" | "firefox" | "webkit", opts: LaunchOptions = {}): LaunchOptions {
  const out: LaunchOptions = { ...opts, headless: true };
  if (engine === "chromium") out.args = [...(opts.args ?? []).filter((a) => a !== MUTE_ARG && !a.startsWith("--headless=old")), MUTE_ARG];
  if (engine === "firefox") out.firefoxUserPrefs = { ...opts.firefoxUserPrefs, "media.volume_scale": "0.0" };
  return out;
}

function silenceBrowser(browser: Browser): Browser {
  const newContext = browser.newContext.bind(browser);
  const newPage = browser.newPage.bind(browser);
  // ループ 26: public/sw.js（電波なしの 1まい）が 入ると ctx.route が きかない ことが ある → たのまれた ときだけ 入れる
  browser.newContext = async (o) => { const c = await newContext({ serviceWorkers: "block", ...o }); await c.addInitScript({ content: SILENCE_SCRIPT }); return c; };
  browser.newPage = async (o) => { const p = await newPage({ serviceWorkers: "block", ...o }); await p.addInitScript({ content: SILENCE_SCRIPT }); return p; };
  return browser;
}

export interface SilentBrowserType { launch(opts?: LaunchOptions): Promise<Browser>; executablePath(): string; name(): string }

const silent = (engine: "chromium" | "firefox" | "webkit", type: BrowserType): SilentBrowserType => ({
  launch: async (opts) => silenceBrowser(await type.launch(silentOptions(engine, opts))),
  executablePath: () => type.executablePath(),
  name: () => type.name(),
});

export const chromium = silent("chromium", pwChromium);
export const firefox = silent("firefox", pwFirefox);
export const webkit = silent("webkit", pwWebkit);
