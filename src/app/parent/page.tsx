"use client";
/**
 * おうちの方のページ（保護者PINが必要）
 *  - お子さまごとのようす（おぼえた たんご・進みぐあい・連続日数・最終学習日）と 6つの力のレーダーへのリンク
 *  - お子さまの追加・編集・削除、1日のレッスン回数
 *  - 暗証番号・パスワードの変更、LINE の連携・解除、ログアウト、退会（2段階の確認）
 *  - LINE だけで登録した保護者は メールアドレス + パスワードを追加できる（確認メール。run5）
 *  - 暗証番号パッドの下に「暗証番号を忘れた」（/forgot-pin。run5）
 *  - LINE だけで登録した保護者（パスワードなし）は、本人確認に暗証番号を使い、パスワードの変更は出さない
 *  - FINAL 7: ページ内の目次、お子さまごとの「この1週間」（7日のしるし・ならった単元・これから学ぶ単元）と
 *    学習レポート／1か月ワークブックの PDF、ご利用プラン・解約・退会のながれ（やめる前に → 理由（任意）→ 2段階の確認）
 *  - 改善ループ 6: 6つの力は この ページの 中で 見る（あそぶ 子を かえない）・お知らせは いま 見て いる ところに 出す・
 *    ようすが 読めない ときに「登録されていません」と 出さない・子どもの 画面に もどると しまる（AccountBar・/who・select API）
 * どの API でも PIN の期限切れ（PIN_REQUIRED）なら暗証番号パッドに戻り、ログイン切れならログイン画面へ。
 */
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useCallback, useEffect, useRef, useState } from "react";
import { AccountHeader, FormMessage } from "@/components/account/Form";
import { PinPad } from "@/components/account/PinPad";
import { ChildCard, type Guard } from "@/components/parent/ChildCard";
import { TrialCarryPanel } from "@/components/parent/TrialCarryPanel";
import { FeedbackButton } from "@/components/common/FeedbackButton";
import { AddChildForm,AddEmailForm, ChangePasswordForm, ChangePinForm, LineMonthlyPanel, LinePanel } from "@/components/parent/SettingsPanels";
import { CancelFlow } from "@/components/parent/CancelFlow";
import { apiGet, isUnreachable } from "@/lib/api/client";
import {
  AUTH_LIMITS, AuthResultResponseSchema, ParentOverviewResponseSchema,
  type AuthMeResponse, type ChildOverview,
} from "@/lib/api/contracts";
import { avatarFor, codeOf, fetchMe, isAccountOffline, notifyAccountChanged, sendJson } from "@/lib/auth/client";
import { lineNotice } from "@/lib/auth/lineMessages";
import { useOnReturn } from "@/components/common/useOnReturn";

type Phase = "loading" | "locked" | "ready" | "offline" | "failed" | "deleted";

/** /api/parent/report を タブで ひらいて だめだった とき（?pdf=…） */
const PDF_NOTICE: Record<string, string> = {
  retry: "学習レポートを開けませんでした。お手数ですが、お子さまのカードからもう一度「学習レポート」を押してください。",
  many: "学習レポートを続けて開きすぎました。10分ほど待ってから、もう一度お試しください。",
};

/** ご意見・お子さまの 追加・パスワードの 変更 などを 書いて いる とちゅう */
const hasTyping = () => [...document.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>("textarea, input:not([type=radio]):not([type=checkbox]):not([type=hidden])")].some((x) => x.value !== "");

export default function ParentPageWrapper() {
  return (
    <Suspense fallback={<p className="rpg-title p-8 text-center text-xl">読み込み中…</p>}>
      <ParentPage />
    </Suspense>
  );
}

function ParentPage() {
  const router = useRouter();
  const params = useSearchParams();
  const [phase, setPhase] = useState<Phase>("loading");
  const [me, setMe] = useState<AuthMeResponse | null>(null);
  const [children, setChildren] = useState<ChildOverview[]>([]);
  const [showAdd, setShowAdd] = useState(params.get("add") === "1");
  const lineMsg = lineNotice(params.get("line"));
  const [notice, setNotice] = useState<string | null>(
    params.get("welcome") === "1" ? "ご登録ありがとうございます。まずはお子さまを追加してください。" : lineMsg?.kind === "ok" ? lineMsg.text : null,
  );
  const [error, setError] = useState<string | null>(lineMsg?.kind === "error" ? lineMsg.text : PDF_NOTICE[params.get("pdf") ?? ""] ?? null);
  // loop138: ?add=1&welcome=1・?line=・?pdf= は 1回 よんだら アドレスから けす（まえは 子を 追加した あとに もどる・よみなおすと
  // 「まずはお子さまを追加してください」と 追加の フォームが また ひらき、おなじ 子を 2回 追加しやすかった）
  useEffect(() => {
    if (["add", "welcome", "line", "pdf"].some((x) => params.has(x))) router.replace(`/parent${window.location.hash}`, { scroll: false });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  /** お子さまを 追加した すぐ あと → つぎに する ことの ボタン */
  const [added, setAdded] = useState(false);
  const loaded = useRef(false);
  /** 読みなおした あとに 見せる お子さま（保存した 子の id・"last" = いま 追加した 子） */
  const showChild = useRef<string | null>(null);

  /** API の結果を見て、PIN 切れ・ログイン切れ・DB 停止なら画面を切りかえる。続けてよければ true */
  const guard: Guard = useCallback((r) => {
    const code = codeOf(r);
    if (code === "NOT_LOGGED_IN") { router.replace("/login"); return false; }
    if (code === "PIN_REQUIRED") { setPhase("locked"); return false; }
    if (code === "PIN_SETUP_REQUIRED") { router.replace("/setup-pin"); return false; }
    // 改善ループ 42: もう ひらいて いる ページで 1回 とどかなかった だけ → ページは そのまま、おした ところに わけを 出す
    // （まえは ページごと「利用できません」に かわり、入力中の お子さまの 名前や パスワードが きえた）
    if (isAccountOffline(r) && !loaded.current) { setPhase("offline"); return false; }
    return true;
  }, [router]);

  /** quiet: もどって きた ときの 読みなおし。とどかなければ いまの 画面の まま */
  const loadData = useCallback(async (quiet = false) => {
    // ログインを確かめてから ようすを読む（未ログイン・DB 停止のときに むだな 401/503 を出さない）
    const m = await fetchMe();
    if (!m.ok || !m.data.loggedIn) {
      if (quiet && (!m.ok || m.data.offline)) return;
      if (isAccountOffline(m) || m.data.offline) { setPhase("offline"); return; }
      router.replace("/login");
      return;
    }
    setMe(m.data);
    if (m.data.parent?.needsPin) { router.replace("/setup-pin"); return; }
    if (!m.data.pinUnlocked) { setPhase("locked"); return; }
    const o = await apiGet("/api/parent/overview", ParentOverviewResponseSchema);
    if (quiet && (isAccountOffline(o) || isUnreachable(o))) return;
    if (!guard(o)) return;
    // まだ 1回も 読めて いない のに 空の 一覧を 出すと「お子さまの 登録が きえた」ように 見える
    if (!o.ok) { setError(o.error ?? "情報を読み込めませんでした。"); setPhase(loaded.current ? "ready" : "failed"); return; }
    loaded.current = true;
    setChildren(o.data.children);
    setPhase("ready");
  }, [guard, router]);

  useEffect(() => { void loadData(); }, [loadData]);

  // 改善ループ 27: スマホの タブを ひらいた まま つぎの 日に もどると、きのうの「今日のレッスン」が そのまま・暗証番号なしで 見えて いた
  // → 10分より あとに もどったら 読みなおす（時間ぎれなら 暗証番号から）。書きかけの 文が ある ときは けさない
  useOnReturn(() => {
    if (phase === "ready" && !hasTyping()) void loadData(true);
  });

  // 入力の 欄が とじると ページが ちぢみ、かんけいの ない ところ（暗証番号の 変更など）が 見えて いた → その子の カードへ
  useEffect(() => {
    const id = showChild.current === "last" ? children.at(-1)?.id : showChild.current;
    showChild.current = null;
    if (id) document.getElementById(`card-${id}`)?.scrollIntoView({ block: "start" });
  }, [children]);

  const refresh = (msg?: string, childId?: string) => {
    showChild.current = childId ?? null;
    setNotice(msg ?? null);
    setError(null);
    setAdded(false);
    notifyAccountChanged();
    void loadData();
  };

  const logout = async () => {
    const r = await sendJson("POST", "/api/auth/logout", AuthResultResponseSchema);
    // サーバーに とどかない → cookie は のこって いる。できた ように 見せない
    if (!r.ok) { setNotice(null); setError("ログアウトできませんでした。電波の状態を確認して、もう一度お試しください。"); return; }
    notifyAccountChanged();
    router.replace("/welcome");
  };

  if (phase === "loading") return <p className="rpg-title p-8 text-center text-xl">読み込み中…</p>;

  if (phase === "offline") {
    return (
      <div className="pb-6">
        <AccountHeader title="おうちの方のページ" back={{ href: "/map", label: "お子さまの画面へ" }} />
        <section className="card p-5">
          <p className="font-bold">ただいまアカウント機能を利用できません。しばらくしてからもう一度お試しください。</p>
          <p className="mt-1 text-sm text-[var(--ink-2)]">おためしモードはそのまま遊べます。</p>
          <button type="button" className="btn btn-coin mt-4 w-full" onClick={() => { setPhase("loading"); void loadData(); }}>もう一度読み込む</button>
        </section>
      </div>
    );
  }

  if (phase === "failed") {
    return (
      <div className="pb-6">
        <AccountHeader title="おうちの方のページ" back={{ href: "/who", label: "お子さまの画面へ" }} />
        <section className="card space-y-4 p-5">
          <FormMessage error={error} />
          <p className="text-sm">お子さまのようすを読み込めませんでした。登録や学習の記録が消えたわけではありません。</p>
          <button type="button" className="btn btn-coin w-full" onClick={() => { setError(null); setPhase("loading"); void loadData(); }}>もう一度読み込む</button>
        </section>
      </div>
    );
  }

  if (phase === "deleted") {
    return (
      <div className="pb-6">
        <AccountHeader title="退会が完了しました" />
        <section className="card p-5">
          <p className="font-bold">アカウントとすべての学習記録を削除しました。ご利用ありがとうございました。</p>
          <Link href="/welcome" className="btn btn-coin mt-4 block text-center">スタート画面へ</Link>
        </section>
      </div>
    );
  }

  if (phase === "locked") {
    return (
      <div className="pb-6">
        <AccountHeader title="おうちの方のページ" sub="保護者用の暗証番号（4けた）を入力してください。" back={{ href: "/who", label: "もどる" }} />
        <section className="card rpg-rivets p-5">
          <PinPad onUnlocked={() => { setPhase("loading"); void loadData(); }} onNotLoggedIn={() => router.replace("/login")} />
        </section>
      </div>
    );
  }

  const birthYears = new Map((me?.children ?? []).map((c) => [c.id, c.birthYear]));
  const canAdd = children.length < AUTH_LIMITS.maxChildren;
  const hasPassword = me?.parent?.hasPassword ?? true;
  const lineName = me?.parent?.lineDisplayName;
  // 「でロ／グイン中」と 切れない ように つなぐ（U+2060 は 改行しない しるし・見えない）
  const loggedIn = [..."でログイン中"].join("\u2060");
  const loginAs = me?.parent?.email ? `${me.parent.email} ${loggedIn}` : me?.parent?.lineLinked ? `LINE${lineName ? `（${lineName}）` : ""} ${loggedIn}` : undefined;

  return (
    <div className="space-y-5 pb-6">
      <AccountHeader title="おうちの方のページ" sub={loginAs} back={{ href: "/who", label: "お子さまの画面へ" }} />

      {/* 長い ページの どこに いても 見える ところに（まえは いちばん 上だけで、2人めを 編集しても 保存できたか わからなかった） */}
      {(error || notice) && (
        <div className="sticky top-2 z-30 rounded-xl bg-[#14100a] shadow-[0_6px_18px_rgba(0,0,0,.6)]" data-testid="parent-notice">
          <div className="flex items-center gap-2 pr-2">
            <div className="min-w-0 flex-1"><FormMessage error={error} ok={notice} /></div>
            <button type="button" className="shrink-0 px-2 py-2 text-xs font-bold text-[var(--on-dark-2)] underline underline-offset-4" onClick={() => { setError(null); setNotice(null); setAdded(false); }}>とじる</button>
          </div>
          {!error && added && <div className="p-2"><Link href="/who" className="btn btn-coin block !py-2 text-center text-sm" data-testid="start-playing">お子さまの画面で はじめる ▶</Link></div>}
        </div>
      )}

      {/* FINAL 7: ページ内の 目次（長い ページで 設定・解約を さがしやすく） */}
      <nav aria-label="このページの目次" className="flex flex-wrap gap-2 text-xs">
        {[
          { href: "#kids", label: "お子さまのようす" },
          { href: "#add", label: "お子さまを追加" },
          { href: "#settings", label: "設定・LINE" },
          { href: "#cancel", label: "解約・退会" },
        ].map((x) => (
          <a key={x.href} href={x.href} className="inline-flex min-h-10 items-center rounded-full border border-[var(--gold)]/50 bg-black/25 px-3 py-1.5 text-sm font-bold text-[var(--on-dark-2)] hover:text-[var(--volt)]">{x.label}</a>
        ))}
      </nav>

      <section id="kids" aria-labelledby="kids-title" className="scroll-mt-4 space-y-3">
        <div className="flex items-end justify-between">
          <h2 id="kids-title" className="rpg-title text-lg">お子さまのようす</h2>
          <span className="text-xs text-[var(--ink-2)]">{children.length} / {AUTH_LIMITS.maxChildren}人</span>
        </div>
        {children.length === 0 && !showAdd && <p className="card p-4 text-sm">まだお子さまが登録されていません。「お子さまを追加」から登録してください。</p>}
        {children.map((c, i) => (
          <ChildCard key={`${c.id}-${c.nickname}-${c.schoolGrade}-${c.dailyLessonLimit}-${c.avatarCharacter}`} child={c} index={i} birthYear={birthYears.get(c.id) ?? null} guard={guard} onChanged={refresh} lineAvailable={me?.lineLoginAvailable ?? false} />
        ))}
      </section>

      {/* この端末に おためしの きろくが あるときだけ 出る（「いいえ」の あとでも ひきつげる） */}
      <TrialCarryPanel kids={children} guard={guard} onCarried={(msg) => refresh(msg)} />

      <section id="add" className="card rpg-rivets relative scroll-mt-4 p-4" aria-labelledby="add-title">
        <h2 id="add-title" className="rpg-title text-lg">お子さまを追加</h2>
        {!canAdd ? (
          <p className="mt-2 text-sm text-[var(--ink-2)]">登録できるお子さまは{AUTH_LIMITS.maxChildren}人までです。</p>
        ) : showAdd ? (
          <div className="mt-3"><AddChildForm guard={guard} siblings={children.map((c, i) => avatarFor(c.id, i, c.avatarCharacter).id)} onAdded={(msg) => { setShowAdd(false); refresh(msg, "last"); setAdded(true); }} onCancel={children.length > 0 ? () => setShowAdd(false) : undefined} /></div>
        ) : (
          <button type="button" className="btn btn-coin mt-3 w-full" onClick={() => setShowAdd(true)}>＋ お子さまを追加</button>
        )}
      </section>

      <section id="settings" className="card scroll-mt-4 p-4" aria-labelledby="pin-title">
        <h2 id="pin-title" className="rpg-title text-lg">暗証番号の変更</h2>
        <p className="mb-3 mt-1 text-xs text-[var(--ink-2)]">「おうちの方」のページに入るときの4けたの番号です。</p>
        <ChangePinForm guard={guard} usePin={!hasPassword} />
      </section>

      {hasPassword && (
        <section className="card p-4" aria-labelledby="pw-title">
          <h2 id="pw-title" className="rpg-title text-lg">パスワードの変更</h2>
          <div className="mt-3"><ChangePasswordForm guard={guard} /></div>
        </section>
      )}

      {!hasPassword && !me?.parent?.email && (
        <section className="card p-4" aria-labelledby="add-email-title">
          <h2 id="add-email-title" className="rpg-title text-lg">メールアドレスでのログインを追加</h2>
          <p className="mb-3 mt-1 text-xs text-[var(--ink-2)]">
            LINE が使えないときも、メールアドレスとパスワードでログインできるようになります。パスワードを忘れたときや、暗証番号を忘れたときの本人確認にも使えます。
            お送りする確認メールのリンクを開くと追加されます。
          </p>
          <AddEmailForm guard={guard} />
        </section>
      )}

      <section className="card p-4" aria-labelledby="line-title">
        <h2 id="line-title" className="rpg-title text-lg">LINE の連携</h2>
        <div className="mt-2">
          <LinePanel guard={guard} available={me?.lineLoginAvailable ?? false} linked={me?.parent?.lineLinked ?? false}
            displayName={lineName ?? null} canUnlink={hasPassword && !!me?.parent?.email} onChanged={refresh} />
        </div>
      </section>

      <section className="card p-4" aria-labelledby="line-monthly-title">
        <h2 id="line-monthly-title" className="rpg-title text-lg">LINE で学習レポート</h2>
        <div className="mt-2">
          <LineMonthlyPanel key={String(me?.parent?.lineLinked ?? false)} guard={guard} linked={me?.parent?.lineLinked ?? false} available={me?.lineLoginAvailable ?? false} />
        </div>
      </section>

      <section className="card p-4" aria-labelledby="feedback-title">
        <h2 id="feedback-title" className="rpg-title text-lg">ご意見</h2>
        <p className="mt-1 text-xs text-[var(--ink-2)]">
          使い心地やお子さまのようすなど、お気づきの点をお聞かせください。いただいたご意見は今後の改善に役立てます（お返事はできませんので、ご了承ください）。
        </p>
        <FeedbackButton page="parent" variant="card" />
        <p className="mt-3 text-xs">
          <a href="/guide" className="font-bold text-[var(--volt)] underline underline-offset-4">ご利用ガイド（ホーム画面への追加・マイク・音の設定など）</a>
        </p>
      </section>

      <section className="card p-4" aria-labelledby="session-title">
        <h2 id="session-title" className="rpg-title text-lg">ログアウト</h2>
        <p className="mt-1 text-xs text-[var(--ink-2)]">この端末からログアウトします。ログアウト中はおためしモードで遊べます。</p>
        <button type="button" className="btn btn-ghost mt-3 w-full" onClick={() => void logout()}>ログアウト</button>
      </section>

      <section id="cancel" className="card scroll-mt-4 p-4" aria-labelledby="delete-title">
        <h2 id="delete-title" className="rpg-title text-lg">ご利用プラン・解約・退会</h2>
        <div className="mt-2"><CancelFlow guard={guard} usePin={!hasPassword} lineLinked={me?.parent?.lineLinked ?? false} onDeleted={() => { notifyAccountChanged(); setPhase("deleted"); }} /></div>
      </section>

      <div className="text-center">
        <Link href="/who" className="btn btn-primary">お子さまの画面にもどる</Link>
      </div>
    </div>
  );
}
