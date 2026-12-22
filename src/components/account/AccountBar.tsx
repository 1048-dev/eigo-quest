"use client";
/**
 * 画面上部のアカウントバー（ゲームの画面だけに出す）。
 *  - ログイン中: いま あそんでいる子の 顔と名前・「かわる」（→ /who）・小さな「おうちの方」（→ 暗証番号 → /parent）
 *    顔を タッチすると 小さなシートで キャラクターを えらびなおせる（暗証番号は いらない）
 *  - ログインしていない／DB 停止: 「おためしモード」と とうろく・ログインへの入口
 *  - ログイン中なのに 子どもが選ばれていなければ /who へ（だれの記録か わからないまま 遊ばせない）
 */
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { ChildResponseSchema, type AuthMeResponse } from "@/lib/api/contracts";
import { hasAccountMark } from "@/lib/auth/accountMark";
import { ACCOUNT_EVENT, avatarFor, fetchMe, lockParentArea, sendJson } from "@/lib/auth/client";
import type { AvatarCharacter } from "@/lib/domain/avatars";
import { AvatarSheet } from "./AvatarPicker";
import { ChildAvatar } from "./ChildAvatar";
import { PinDialog } from "./PinPad";
import { useK } from "@/lib/kana/KanaMode";

/** アカウント画面そのもの（ここではバーを出さない） */
// /setup-pin（LINE で登録した直後の暗証番号）と /d（LINE で届いた PDF のダウンロード）も保護者向けの画面なので、
// ゲームのバー・下のメニューを出さない。run5: パスワード・暗証番号を忘れたとき・メールアドレスの確認の画面も
export const ACCOUNT_PATHS = ["/welcome", "/register", "/login", "/who", "/parent", "/setup-pin", "/d", "/forgot-password", "/reset-password", "/verify-email", "/forgot-pin",
  // run9: 利用規約・プライバシーポリシー・特定商取引法に基づく表記（保護者が 読む ページ）
  "/terms", "/privacy", "/tokushoho",
  // 改善ループ 1: 料金ページ（FINAL 8・保護者むけ）にも 子どもの メニュー・おためしの バーを 出さない
  "/pricing"];
export const isAccountPath = (path: string) => ACCOUNT_PATHS.some((p) => path === p || path.startsWith(`${p}/`));

/** バーの 外がわ（ログイン中・おためし・よみこみ中で おなじ 高さ。FINAL 10） */
const BAR_BOX = "mb-3 flex min-h-[40px] items-center gap-2 rounded-2xl border";

export function AccountBar() {
  const path = usePathname() ?? "";
  const router = useRouter();
  const hidden = isAccountPath(path);
  const k = useK();
  const [me, setMe] = useState<AuthMeResponse | null>(null);
  const [pinOpen, setPinOpen] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [avatarBusy, setAvatarBusy] = useState(false);
  const [avatarError, setAvatarError] = useState<string | null>(null);

  const load = useCallback(() => {
    void fetchMe().then((r) => {
      setMe(r.ok && r.data.loggedIn ? r.data : { ...r.data, loggedIn: false });
      if (r.ok && r.data.pinUnlocked) void lockParentArea();
    });
  }, []);

  useEffect(() => {
    if (hidden) return;
    load();
    window.addEventListener(ACCOUNT_EVENT, load);
    // 改善ループ 42: 電波が もどったら 名前を 出しなおす（まえは べつの 画面へ いくまで「いまは つながりにくいよ」の まま）
    window.addEventListener("online", load);
    return () => { window.removeEventListener(ACCOUNT_EVENT, load); window.removeEventListener("online", load); };
  }, [hidden, load, path]);

  useEffect(() => {
    if (!hidden && me?.loggedIn && !me.selectedChildId) router.replace("/who");
    // 改善ループ 5: ほかの 端末で パスワードを かえた など、この 画面を ひらいて いる あいだに ログインが きれた
    if (!hidden && me && !me.loggedIn && me.ok && !me.offline && hasAccountMark()) router.replace("/who");
  }, [hidden, me, router]);

  if (hidden) return null;
  // FINAL 10: よみこみ中も おなじ 高さの 場所を とっておく（あとから バーが 出て 画面が ずれない。CLS）
  if (!me) return <div className={`${BAR_BOX} border-transparent`} aria-hidden data-testid="account-bar-placeholder" />;

  const child = me.loggedIn ? me.children.find((c) => c.id === me.selectedChildId) : undefined;

  // 改善ループ 26: ログインした 子の 端末で つながらない だけ → 「おためしモード・とうろく」と いわない
  if (!me.loggedIn && hasAccountMark()) {
    return (
      <div className={`${BAR_BOX} border-[var(--gold)]/50 bg-black/40 px-3 py-1.5 text-xs backdrop-blur`}>
        <span className="inline-flex items-center gap-1.5 font-bold text-[var(--on-dark-2)]"><span className="h-1.5 w-1.5 rounded-full bg-[var(--volt)]" aria-hidden />いまは つながりにくいよ</span>
      </div>
    );
  }
  if (!me.loggedIn || !child) {
    return (
      <div className={`${BAR_BOX} lt-stack justify-between border-[var(--gold)]/50 bg-black/40 px-3 py-1.5 text-xs backdrop-blur`}>
        <span className="lt-grow inline-flex shrink-0 items-center gap-1.5 font-bold text-[var(--on-dark-2)]">
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--volt)]" aria-hidden />おためしモード
        </span>
        <Link href="/welcome" prefetch={false} className="font-black text-[var(--volt)] underline underline-offset-4">{k("おうちの方：とうろく / ログイン", "おうちの かた：とうろく / ログイン")}</Link>
      </div>
    );
  }

  // 子どもの 画面からは いつも 暗証番号（改善ループ 6）
  const openParent = () => setPinOpen(true);
  const index = me.children.indexOf(child);
  const current = avatarFor(child.id, index, child.avatarCharacter).id as AvatarCharacter;

  const pickAvatar = async (a: AvatarCharacter) => {
    setAvatarBusy(true);
    setAvatarError(null);
    const r = await sendJson("PATCH", `/api/children/${encodeURIComponent(child.id)}/avatar`, ChildResponseSchema, { avatarCharacter: a });
    setAvatarBusy(false);
    if (r.ok && r.data.ok) {
      setMe({ ...me, children: me.children.map((c) => (c.id === child.id ? { ...c, avatarCharacter: a } : c)) });
      setSheetOpen(false);
      // 改善ループ 129: 顔を かえた だけ（子どもは おなじ）→ notifyAccountChanged は よばない。まえは「子どもが かわった」
      // あつかいで、5年の 子の 画面が いっしゅん ぜんぶ かなに なり、電波なしの「つづきから」の ための lastLearner も きえて いた
      return;
    }
    setAvatarError(r.error ?? "いまは かえられないみたい。あとで ためしてね。");
  };

  return (
    <>
      <div className={`${BAR_BOX} border-[var(--gold)]/60 bg-black/45 py-1 pl-1 pr-2 backdrop-blur`} aria-label={k("いま あそんでいる人", "いま あそんでいる ひと")}>
        <button type="button" onClick={() => { setAvatarError(null); setSheetOpen(true); }} className="rounded-full transition hover:brightness-110 focus-visible:outline-3 focus-visible:outline-[var(--volt)]" aria-label="キャラクターを かえる">
          <ChildAvatar childId={child.id} index={index} avatar={child.avatarCharacter} size={30} />
        </button>
        {/* 改善ループ 17: 字を 大きく した スマホでも 名前は 4文字まで 見せる（きょうだいの「ハナ」「ハル」が どちらも「ハ‥」に ならない）。
            かわりに「おうちの かた」が 2行に なる（overflow-wrap:anywhere だと 1文字ずつの たてに なる ので normal） */}
        <p className="min-w-[4em] flex-1 truncate text-sm font-black" data-testid="account-bar-name">
          {child.nickname}<span className="ml-0.5 text-xs font-bold text-[var(--on-dark-2)]">さん</span>
        </p>
        {/* 改善ループ 21: さきよみ しない（どの ページでも 1回 約 55 KB。Slow 3G で マップ・レッスンと とりあって いた） */}
        <Link href="/who" prefetch={false} className="btn btn-coin !inline-flex min-h-10 shrink-0 items-center whitespace-nowrap !rounded-xl !px-3 !py-1 text-xs" aria-label={k("あそぶ人を かえる", "あそぶ ひとを かえる")}>かわる</Link>
        <button type="button" onClick={openParent} className="min-h-10 rounded-lg border border-[var(--gold)]/50 px-2 py-1 text-xs font-bold leading-tight text-[var(--on-dark-2)] [overflow-wrap:normal] hover:text-[var(--volt)]" aria-label={k("おうちの方のページ（暗証番号が必要）", "おうちの かたの ページ（あんしょうばんごうが ひつよう）")}>
          {/* 漢字の「おうちの方」は スペースが ない ので 2行に なれる ところ（wbr）を つける。ないと バーの 外に はみ出した（ループ 17） */}
          {k("おうちの方", "おうちの かた") === "おうちの方" ? <>おうちの<wbr />方</> : "おうちの かた"}
        </button>
      </div>
      <AvatarSheet open={sheetOpen} current={current} nickname={child.nickname} busy={avatarBusy} error={avatarError} onPick={(a) => void pickAvatar(a)} onClose={() => setSheetOpen(false)} />
      <PinDialog open={pinOpen} onClose={() => setPinOpen(false)} onUnlocked={() => { setPinOpen(false); router.push("/parent"); }} onNotLoggedIn={() => { setPinOpen(false); load(); }} />
    </>
  );
}
