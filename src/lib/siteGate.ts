/**
 * run13 Phase 3: 試験公開の 合い言葉ゲート。
 *  - SITE_ACCESS_PASSWORD が 入って いる ときだけ 動く（空なら 何も しない）
 *  - 合い言葉が 合ったら 署名つきの httpOnly cookie（30日）を わたす。
 *    署名は HMAC-SHA256（鍵 = 合い言葉）。合い言葉を かえると 前の cookie は 使えなく なる
 *  - 比べるときは 両方を SHA-256 に してから 長さの そろった バイト列を 全部 比べる（時間で ばれない）
 *  - /api/health・LINE の webhook・cron は じぶんの 認証が あるので ゲートの 外
 *  - run16 B: /guide（ご利用ガイド。秘密を ふくまない 1 枚の HTML）も ゲートの 外。合い言葉の 画面から リンクする
 * middleware（Edge）でも Node でも 動くよう、Web Crypto（crypto.subtle）だけを 使う。合い言葉は ログに 出さない。
 */
import { cookieSecure } from "./cookieSecure";
import { externalBrowserUrl, inAppBrowser } from "./device/inApp";

export const GATE_COOKIE = "eq_site_gate";
export const GATE_TTL_MS = 30 * 86_400_000; // 30日
/** 改善ループ 25: のこりが これより 少なく なったら、画面を ひらいた ときに また 30日に のばす（つかって いる 家族に 30日めに また きかない） */
export const GATE_RENEW_BELOW_MS = 23 * 86_400_000;
export const GATE_LOGIN_PATH = "/api/site-gate";
export const GUIDE_PATH = "/guide";
const COOKIE_VERSION = "v1";

const enc = new TextEncoder();

/** いまの 合い言葉（前後の 空白は 取る）。無ければ null = ゲートなし */
export function siteAccessPassword(env: Record<string, string | undefined> = process.env): string | null {
  const s = env.SITE_ACCESS_PASSWORD?.trim() ?? "";
  return s ? s : null;
}

/** ホーム画面に 追加した ときに スマホが よむ ファイル（src/app/manifest.ts） */
const HOME_SCREEN_FILES = new Set(["/manifest.webmanifest", "/favicon.ico", "/icon.png", "/apple-icon.png", "/icons/app-192.png", "/icons/app-512.png", "/icons/app-maskable-512.png"]);

/** ゲートの 外に おく パス（じぶんで 認証する API と、合い言葉を 受けとる API） */
export function isGateExempt(pathname: string): boolean {
  const p = pathname.replace(/\/+$/, "") || "/";
  // FINAL 8: Stripe の webhook も LINE と おなじく 署名で 守る（合い言葉の cookie は もてない）
  if (p === "/api/health" || p === "/api/line/webhook" || p === "/api/stripe/webhook" || p === GATE_LOGIN_PATH) return true;
  // run16 B: ご利用ガイド（合い言葉の 入れ方も 書いて あるので 入る 前に 読める。秘密は 書かない・外の ファイルを 使わない 1 枚の HTML）
  if (p === GUIDE_PATH) return true;
  // 改善ループ 25: ホーム画面の アイコンと アプリの 名まえ（manifest）。スマホは cookie なしで とりに くる ことが ある（中身は 名まえと 絵だけ）
  if (HOME_SCREEN_FILES.has(p)) return true;
  // 改善ループ 153: LINE の「PDFをひらく」（/d/<トークン> と /d/<トークン>/<ファイル>）。LINE の 中の ブラウザには 合い言葉の cookie が ない
  // → 合い言葉の 画面で とまって いた。トークンが 合い言葉（ランダム・30日・その 配信だけ）。CSS・JS は ゲートの 中の まま（文と リンクは 出る）
  if (/^\/d\/[A-Za-z0-9_-]{43}(\/[a-z]{1,20})?$/.test(p)) return true;
  return p === "/api/cron" || p.startsWith("/api/cron/");
}

function toBase64Url(bytes: Uint8Array): string {
  let s = "";
  for (const b of bytes) s += String.fromCharCode(b);
  return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

async function hmac(key: string, message: string): Promise<Uint8Array> {
  const k = await crypto.subtle.importKey("raw", enc.encode(key), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return new Uint8Array(await crypto.subtle.sign("HMAC", k, enc.encode(message)));
}

async function sha256(s: string): Promise<Uint8Array> {
  return new Uint8Array(await crypto.subtle.digest("SHA-256", enc.encode(s)));
}

function equalBytes(a: Uint8Array, b: Uint8Array): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a[i]! ^ b[i]!;
  return diff === 0;
}

/** 入力された 合い言葉が 正しいか（時間で ばれない 比べ方） */
export async function passwordMatches(input: unknown, password: string): Promise<boolean> {
  if (typeof input !== "string" || input.length > 1024) return false;
  const [a, b] = await Promise.all([sha256(input.trim()), sha256(password)]);
  return equalBytes(a, b);
}

/** cookie の 値: v1.<期限 ミリ秒>.<署名> */
export async function signGateCookie(password: string, now = Date.now()): Promise<{ value: string; expiresAt: Date }> {
  const exp = now + GATE_TTL_MS;
  const payload = `${COOKIE_VERSION}.${exp}`;
  const sig = toBase64Url(await hmac(password, `eq-site-gate:${payload}`));
  return { value: `${payload}.${sig}`, expiresAt: new Date(exp) };
}

/** cookie が 正しく 署名されて いて 期限内か */
export async function verifyGateCookie(value: string | undefined | null, password: string, now = Date.now()): Promise<boolean> {
  if (!value || value.length > 200) return false;
  const m = /^v1\.(\d{10,16})\.([A-Za-z0-9_-]{43})$/.exec(value);
  if (!m) return false;
  const exp = Number(m[1]);
  if (!Number.isFinite(exp) || exp <= now || exp > now + GATE_TTL_MS + 60_000) return false;
  const expected = toBase64Url(await hmac(password, `eq-site-gate:${COOKIE_VERSION}.${m[1]}`));
  return equalBytes(enc.encode(expected), enc.encode(m[2]!));
}

/** 改善ループ 25: 正しい cookie（verifyGateCookie の あと）の のこりが 少ないか */
export function gateCookieNeedsRenewal(value: string | undefined | null, now = Date.now()): boolean {
  const exp = Number(/^v1\.(\d{10,16})\./.exec(value ?? "")?.[1]);
  return Number.isFinite(exp) && exp - now < GATE_RENEW_BELOW_MS;
}

export function gateCookieOptions(expiresAt: Date) {
  return {
    httpOnly: true,
    secure: cookieSecure(),
    sameSite: "lax" as const,
    path: "/",
    expires: expiresAt,
  };
}

/** 合い言葉の あとに もどる 先（同じ サイトの パスだけ。//evil.example などは / に する） */
export function safeNextPath(next: unknown): string {
  if (typeof next !== "string" || next.length > 2000) return "/";
  if (!next.startsWith("/") || next.startsWith("//") || next.startsWith("/\\") || /[\u0000-\u001f\\]/.test(next)) return "/";
  if (next === GATE_LOGIN_PATH || next.startsWith(`${GATE_LOGIN_PATH}?`)) return "/";
  return next;
}

function escapeHtml(s: string): string {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

export type GateNotice = "wrong" | "too-many" | null;

/** 合い言葉の 画面（JS なし・外の ファイルなしで 出せる HTML）。ua = 改善ループ 23: LINE の 中なら いつもの ブラウザで ひらく ボタン */
export function gatePageHtml(nextPath: string, notice: GateNotice = null, ua: string | null = null): string {
  const line = inAppBrowser(ua) === "line"
    ? `<p class="line">LINEの中で開いています。マイクや声が使えないことがあるので、いつものブラウザで開いてください。<br><a href="${escapeHtml(externalBrowserUrl(safeNextPath(nextPath)))}">いつものブラウザで開く</a></p>`
    : "";
  const message =
    notice === "wrong"
      ? `<p class="err" role="alert">合い言葉が ちがいます。もう一度 入力してください。</p>`
      : notice === "too-many"
        ? `<p class="err" role="alert">入力が 多すぎます。しばらく 時間を おいてから お試しください。</p>`
        : "";
  return `<!doctype html>
<html lang="ja">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>試験公開中です</title>
<style>
body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;font-family:system-ui,-apple-system,"Hiragino Sans","Noto Sans JP",sans-serif;background:#f4f7fb;color:#1f2937}
main{background:#fff;border-radius:16px;box-shadow:0 4px 20px rgba(0,0,0,.08);padding:32px 28px;width:min(92vw,380px)}
h1{font-size:1.2rem;margin:0 0 8px}
p{line-height:1.7;margin:0 0 16px}
label{display:block;font-weight:600;margin-bottom:6px}
input{box-sizing:border-box;width:100%;font-size:1rem;padding:10px 12px;border:1px solid #cbd5e1;border-radius:10px}
button{margin-top:16px;width:100%;font-size:1rem;padding:12px;border:0;border-radius:10px;background:#2563eb;color:#fff;font-weight:700;cursor:pointer}
.err{color:#b91c1c;font-weight:600}
.kid{font-size:.95rem;color:#475569}
.guide{margin:18px 0 0;text-align:center;font-size:.95rem}
.guide a{color:#2563eb;font-weight:700}
.line{background:#fef3c7;border-radius:10px;padding:10px 12px;font-size:.95rem}
.line a{color:#1d4ed8;font-weight:700}
</style>
</head>
<body>
<main>
<h1>試験公開中です</h1>
<p>試験公開中です。合い言葉を入力してください。</p>
<p class="kid">おうちの ひとに あいことばを いれて もらってね。</p>
${line}${message}
<form method="post" action="${GATE_LOGIN_PATH}">
<input type="hidden" name="next" value="${escapeHtml(nextPath)}">
<label for="eq-gate-password">合い言葉</label>
<input id="eq-gate-password" name="password" type="password" autocomplete="off" required autofocus maxlength="1024">
<button type="submit">入る</button>
</form>
<p class="guide"><a href="${GUIDE_PATH}">はじめての方へ：ご利用ガイド</a></p>
</main>
</body>
</html>`;
}

export const GATE_PAGE_HEADERS = {
  "content-type": "text/html; charset=utf-8",
  "cache-control": "no-store",
  "x-robots-tag": "noindex, nofollow",
  // run13 P5: no-referrer だと ブラウザは この ページの フォームの POST に「Origin: null」を つける
  // → middleware の CSRF の 確認（src/lib/auth/origin.ts）が 403 BAD_ORIGIN に して 入れなかった（curl では 起きない）。
  // same-origin なら 同じ サイトへは ほんとうの Origin、ほかの サイトへは Referer を 送らない。
  "referrer-policy": "same-origin",
} as const;
