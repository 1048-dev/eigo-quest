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

/** ブラウザ: しるしが あるか・けす */
export const hasAccountMark = () => typeof document !== "undefined" && document.cookie.split("; ").includes(`${ACCOUNT_MARK_COOKIE}=1`);
export function dropAccountMark() {
  if (typeof document !== "undefined") document.cookie = `${ACCOUNT_MARK_COOKIE}=; path=/; max-age=0; samesite=lax`;
}
