"use client";
/**
 * としょかんの AI フリートークの 画面（/library/talk/[id] が データを 読んだ あとに 描く）: テーマを えらんで キャラと じゆうに 話す（さいだい 6 回）。
 *  - 返事は /api/library/talk（AI。使えない ときは 台本）。サーバーに つながらない ときは ブラウザで 台本の 返事
 *  - 3回 以上 話したら 1日1回 スタンプ（＋ コイン）
 * run10 P3: ページから 分けた（npm run check:render が テーマ ぜんぶを サーバーで 描いて たしかめる）。
 */
import { useRef, useState } from "react";
import Link from "next/link";
import { ConversationStep, type ConversationInitial } from "@/components/lesson/ConversationStep";
import { OfflineNote } from "@/components/common/OfflineNote";
import { ReportEnglishButton } from "@/components/common/ReportEnglishButton";
import { finishActivity, type FinishResult, type LibraryState } from "@/lib/library/client";
import { isTalkUnlocked } from "@/lib/library/rules";
import { FREE_TALK_TURNS, themeConversation } from "@/lib/library/talk";
import { LIBRARY_RULES } from "@/lib/domain/config";
import type { TalkTheme } from "@/lib/library/types";

/** initial: はじめの 状態（npm run check:render が とちゅう・おわりの 画面を サーバーで 描くため。ふだんは わたさない） */
export interface TalkViewInitial {
  result?: FinishResult & { turns: number };
  conversation?: ConversationInitial;
}

/** onLeave: なにも 話さずに もどる とき（ふだんは /library へ） */
export function TalkView({ theme, state, initial, onLeave }: { theme: TalkTheme; state: LibraryState; initial?: TalkViewInitial; onLeave?: () => void }) {
  const [result, setResult] = useState<(FinishResult & { turns: number }) | null>(initial?.result ?? null);
  const [round, setRound] = useState(0);
  // 改善ループ 40: 「おわる ▶」を 2回 おすと、あとの「もう もらったよ」で「スタンプ ゲット！🪙+」が きえて いた → おくって いる あいだは 1回だけ
  // （フックは 下の「まだ ロック」の return より 前に。tests/hookRules.test.ts が 見はる）
  const sending = useRef(false);
  const [saving, setSaving] = useState(false);

  if (!isTalkUnlocked(theme, state.reachedLesson)) {
    const lesson = Math.max(theme.unlockLesson ?? 0, LIBRARY_RULES.freeTalkUnlockLesson);
    return (
      <div className="card p-6 text-center">
        <p className="text-4xl" aria-hidden>🔒</p>
        <p className="font-black">この テーマは Lesson {lesson} を クリアすると ひらくよ。</p>
        <Link href="/library" className="btn btn-primary mt-4">としょかんへ もどる</Link>
      </div>
    );
  }

  const onDone = async (turns: number) => {
    if (turns === 0) { onLeave?.(); return; }
    if (sending.current) return;
    sending.current = true;
    setSaving(true);
    try {
      const r = await finishActivity({ kind: "talk", id: theme.id, turns }, null, state.offline, state.learnerRef);
      setResult({ ...r, turns });
    } finally { sending.current = false; setSaving(false); }
  };

  return (
    <div className="space-y-4">
      <OfflineNote show={state.offline} note="いまは だいほんで おへんじ するよ" />
      <Link href="/library" className="-my-2 inline-flex min-h-10 items-center text-sm font-bold text-[var(--on-dark-2)] underline">◀ としょかん</Link>
      <h1 className="rpg-title text-center text-2xl">{theme.emoji} {theme.titleJa}</h1>

      {result ? (
        <div className="card p-6 text-center">
          <p className="text-4xl" aria-hidden>{result.completed ? "🎉" : "🙂"}</p>
          <p className="font-black">{result.turns}かい おはなし したよ！</p>
          <p className="mt-1 font-bold">{result.completed ? result.messageJa : `${LIBRARY_RULES.talkMinTurns}かい いじょう はなすと スタンプが もらえるよ。`}</p>
          <div className="mt-4 grid gap-2">
            <button className="btn btn-ghost w-full" onClick={() => { setResult(null); setRound((r) => r + 1); }}>🔁 もういちど はなす</button>
            <Link href="/library" className="btn btn-primary w-full">としょかんへ もどる</Link>
          </div>
        </div>
      ) : saving ? (
        <p className="card p-6 text-center font-black" aria-live="polite" data-testid="talk-saving">きろくしているよ…</p>
      ) : (
        <ConversationStep
          key={round}
          lessonNo={1}
          conversation={themeConversation(theme)}
          character={theme.character}
          maxTurns={FREE_TALK_TURNS}
          items={[]}
          onDone={(_logs, _finished, turns) => void onDone(turns)}
          initial={round === 0 ? initial?.conversation : undefined}
          variant={{
            endpoint: { url: "/api/library/talk", body: { themeId: theme.id, ...(state.learnerRef ? { learnerRef: state.learnerRef } : {}) } },
            coinNote: `${LIBRARY_RULES.talkMinTurns}かい いじょう はなすと きょうの スタンプ${state.offline ? "" : `（🪙+${state.dailyCoins}・1にち 1かい）`}`,
            doneText: "おはなし おしまい！",
            doneLabel: "おわる ▶",
            skipLabel: "としょかんへ もどる",
          }}
        />
      )}
      <div className="text-center">
        <ReportEnglishButton page="library" segmentId={`talk:${theme.id}`} tone="dark" />
      </div>
    </div>
  );
}
