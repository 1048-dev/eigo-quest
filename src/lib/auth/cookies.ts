/**
 * セッション cookie の読み書き（next/headers）。
 * httpOnly（JS から読めない）・SameSite=Lax・本番では Secure。
 */
import { cookies } from "next/headers";
import { SESSION_TTL_MS } from "./session";
import { cookieSecure } from "@/lib/cookieSecure";
import { ACCOUNT_MARK_COOKIE, ACCOUNT_MARK_MAX_AGE } from "./accountMark";

export const SESSION_COOKIE = "eq_session";

export function sessionCookieOptions(expiresAt?: Date) {
  return {
    httpOnly: true,
    secure: cookieSecure(),
    sameSite: "lax" as const,
    path: "/",
    expires: expiresAt ?? new Date(Date.now() + SESSION_TTL_MS),
  };
}

export async function readSessionToken(): Promise<string | undefined> {
  try {
    return (await cookies()).get(SESSION_COOKIE)?.value;
  } catch {
    return undefined; // リクエストの外（ビルド時など）
  }
}

/** ルートハンドラ・Server Action の中でだけ書ける。Server Component の描画中は書けないので黙って無視する */
export async function writeSessionToken(token: string, expiresAt: Date): Promise<void> {
  try {
    const jar = await cookies();
    jar.set(SESSION_COOKIE, token, sessionCookieOptions(expiresAt));
    // 画面（JS）からも 見る・けす ので httpOnly に しない（ひみつは 入って いない）
    jar.set(ACCOUNT_MARK_COOKIE, "1", { path: "/", sameSite: "lax", secure: cookieSecure(), maxAge: ACCOUNT_MARK_MAX_AGE });
  } catch {
    /* 描画中は書けない */
  }
}

/** keepAccount: ログインが きれただけ（ログアウト・退会では ない）→「ログインした ことが ある」しるしは のこす */
export async function clearSessionToken(opts: { keepAccount?: boolean } = {}): Promise<void> {
  try {
    const jar = await cookies();
    jar.set(SESSION_COOKIE, "", { ...sessionCookieOptions(new Date(0)), maxAge: 0 });
    if (!opts.keepAccount) jar.set(ACCOUNT_MARK_COOKIE, "", { path: "/", maxAge: 0 });
  } catch {
    /* 描画中は書けない */
  }
}
