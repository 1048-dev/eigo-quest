/**
 * 改善ループ 23: LINE などの アプリの 中の ブラウザ（トークの リンクを タップすると ひらく 画面）。
 * そこでは マイクの 音声認識が なく、Android では ブラウザの 読み上げ（speechSynthesis）も ない。ログインの きろくも
 * いつもの ブラウザ（Safari・Chrome）と べつに なる → いつもの ブラウザで ひらいて もらう。
 * LINE は リンクに openExternalBrowser=1 が あると いつもの ブラウザで ひらく（LINE の 公式の きまり）。
 *
 * ブラウザに 依存しない 純粋な 関数（middleware でも つかう）。tests/loop23.test.ts
 */
export type InApp = "line" | "other" | null;

export function inAppBrowser(ua: string | null | undefined): InApp {
  if (!ua) return null;
  if (/\bLine\/\d/i.test(ua)) return "line";
  if (/\b(?:FBAN|FBAV|Instagram|MicroMessenger)\b/i.test(ua)) return "other";
  return null;
}

/** リンク（パスでも URL でも）に openExternalBrowser=1 を つける。もう ある ときは そのまま */
export function externalBrowserUrl(url: string): string {
  if (/[?&]openExternalBrowser=/.test(url)) return url;
  const [base, hash] = url.split("#", 2);
  return `${base}${base!.includes("?") ? "&" : "?"}openExternalBrowser=1${hash ? `#${hash}` : ""}`;
}
