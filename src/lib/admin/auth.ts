/**
 * run16 B: 運営の ページ /admin の パスワード（ADMIN_PASSWORD）。
 *  - ADMIN_PASSWORD が 空なら /admin は ない（404）
 *  - 合ったら 署名つきの httpOnly cookie（12時間）。署名は HMAC-SHA256（鍵 = ADMIN_PASSWORD）。
 *    パスワードを かえると 前の cookie は 使えなく なる
 *  - 比べ方は 合い言葉ゲートと おなじ（時間で ばれない）。パスワードは ログにも 画面にも 出さない
 * サイトの 合い言葉ゲートの 内側に ある（両方 必要）。
 */
import { passwordMatches } from "@/lib/siteGate";
import { cookieSecure } from "@/lib/cookieSecure";

export const ADMIN_COOKIE = "eq_admin";
export const ADMIN_TTL_MS = 12 * 3_600_000; // 12時間
const VERSION = "a1";
const enc = new TextEncoder();

export function adminPassword(env: Record<string, string | undefined> = process.env): string | null {
  const s = env.ADMIN_PASSWORD?.trim() ?? "";
  return s ? s : null;
}

export { passwordMatches as adminPasswordMatches };

function toBase64Url(bytes: Uint8Array): string {
  let s = "";
  for (const b of bytes) s += String.fromCharCode(b);
  return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

async function sign(key: string, message: string): Promise<string> {
  const k = await crypto.subtle.importKey("raw", enc.encode(key), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return toBase64Url(new Uint8Array(await crypto.subtle.sign("HMAC", k, enc.encode(`eq-admin:${message}`))));
}

/** cookie の 値: a1.<期限 ミリ秒>.<署名> */
export async function signAdminCookie(password: string, now = Date.now()): Promise<{ value: string; expiresAt: Date }> {
  const exp = now + ADMIN_TTL_MS;
  const payload = `${VERSION}.${exp}`;
  return { value: `${payload}.${await sign(password, payload)}`, expiresAt: new Date(exp) };
}

export async function verifyAdminCookie(value: string | undefined | null, password: string | null, now = Date.now()): Promise<boolean> {
  if (!password || !value || value.length > 200) return false;
  const m = /^a1\.(\d{10,16})\.([A-Za-z0-9_-]{43})$/.exec(value);
  if (!m) return false;
  const exp = Number(m[1]);
  if (!Number.isFinite(exp) || exp <= now || exp > now + ADMIN_TTL_MS + 60_000) return false;
  const expected = enc.encode(await sign(password, `${VERSION}.${m[1]}`));
  const got = enc.encode(m[2]!);
  if (expected.length !== got.length) return false;
  let diff = 0;
  for (let i = 0; i < got.length; i++) diff |= expected[i]! ^ got[i]!;
  return diff === 0;
}

export function adminCookieOptions(expiresAt: Date) {
  return {
    httpOnly: true,
    secure: cookieSecure(),
    sameSite: "strict" as const,
    path: "/",
    expires: expiresAt,
  };
}
