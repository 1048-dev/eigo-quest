/**
 * 改善ループ 5:「この 端末は ログインした ことが ある」しるし（cookie）。ログインの 情報では ない（中身は いつも 1）。
 * ログインの cookie は 30日 ひらかないと きえる。まえは その あとで マップや ホーム画面の アイコンから ひらくと、
 * だまって あたらしい おためしが Lesson 1 から はじまり、きろくが ぜんぶ なくなった ように 見えた。
 * しるしが あって ログインが なければ「だれが あそぶ？」（/who）で ログインを おねがいする（middleware.ts・AccountBar）。
 * ログアウト・退会・「おためしで あそぶ」を えらんだ ときは けす。
 */
export const ACCOUNT_MARK_COOKIE = "eq_account";
export const ACCOUNT_MARK_MAX_AGE = 60 * 60 * 24 * 400;

/** 子どもが あそぶ 画面（ここを ひらいた ときだけ しるしを 見る。保護者の ページ・規約・スタート画面は そのまま） */
const CHILD_PAGE = /^\/(map|lesson|test|arena|dashboard|library|stickers|yearly|ranking|recap|gacha)(\/|$)/;
export const isChildPage = (pathname: string) => CHILD_PAGE.test(pathname);

/**
 * loop133: ログインが きれて /who に まわされた 子が、ログイン → じぶんを えらんだ あと、ひらこうと した 画面に もどる
 * （まえは いつも マップ）。この タブだけ（sessionStorage）・15分で きえる。子どもの 画面の パスだけ
 */
const AFTER_WHO_KEY = "eq.afterWho";
const AFTER_WHO_MS = 15 * 60_000;
export const safeAfterWho = (p: unknown): string | null =>
  typeof p === "string" && p.length <= 80 && /^\/[a-z0-9/_-]*$/i.test(p) && !p.includes("//") && isChildPage(p) && p !== "/map" ? p : null;
export function rememberAfterWho(p: unknown, now = Date.now()) {
  const path = safeAfterWho(p);
  if (!path) return;
  try { sessionStorage.setItem(AFTER_WHO_KEY, JSON.stringify({ path, at: now })); } catch { /* つかえない ときは マップへ */ }
}
export function takeAfterWho(now = Date.now()): string | null {
  try {
    const v = JSON.parse(sessionStorage.getItem(AFTER_WHO_KEY) ?? "null") as { path?: unknown; at?: unknown } | null;
    sessionStorage.removeItem(AFTER_WHO_KEY);
    return v && typeof v.at === "number" && now - v.at >= 0 && now - v.at < AFTER_WHO_MS ? safeAfterWho(v.path) : null;
  } catch {
    return null;
  }
}

/** ブラウザ: しるしが あるか・けす */
export const hasAccountMark = () => typeof document !== "undefined" && document.cookie.split("; ").includes(`${ACCOUNT_MARK_COOKIE}=1`);
export function dropAccountMark() {
  if (typeof document !== "undefined") document.cookie = `${ACCOUNT_MARK_COOKIE}=; path=/; max-age=0; samesite=lax`;
}
