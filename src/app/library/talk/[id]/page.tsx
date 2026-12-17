"use client";
/**
 * としょかんの AI フリートーク。ここでは データを 読むだけ。画面は TalkView（components/library/TalkView.tsx）。
 */
import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { TalkView } from "@/components/library/TalkView";
import { loadTalkTheme } from "@/lib/library/catalog";
import { loadLibraryState, type LibraryState } from "@/lib/library/client";
import { AwayCard } from "@/components/common/AwayCard";
import { hasAccountMark } from "@/lib/auth/accountMark";
import { reloadOnce } from "@/lib/device/freshPage";
import type { TalkTheme } from "@/lib/library/types";

export default function TalkPage() {
  const params = useParams<{ id: string }>();
  const id = String(params?.id ?? "");
  const router = useRouter();
  const [theme, setTheme] = useState<TalkTheme | null | undefined>(undefined);
  const [state, setState] = useState<LibraryState | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let alive = true;
    void Promise.all([loadTalkTheme(id), loadLibraryState()]).then(([t, st]) => {
      if (!alive) return;
      setTheme(t);
      setState(st);
    }, (e) => { if (alive && !reloadOnce(e)) setFailed(true); });
    return () => { alive = false; };
  }, [id]);

  if (failed) return <AwayCard testId="load-failed" note="フリートークを よみこめなかったよ。" back={{ href: "/library", label: "としょかんへ もどる" }} />;
  if (theme === undefined || !state) return <p className="rpg-title p-8 text-center text-xl">フリートークを よみこみちゅう…</p>;
  // 改善ループ 43: ログインした 子に「🔒 Lesson ○ を クリアすると ひらくよ」を 見せない（電波が ないと クリアした レッスンが わからない）
  if (state.offline && hasAccountMark()) return <AwayCard testId="page-away" note="いままでの きろくは ちゃんと のこって いるよ。" back={{ href: "/library", label: "としょかんへ もどる" }} />;
  if (!theme) {
    return (
      <div className="card p-6 text-center">
        <p className="text-4xl" aria-hidden>🔒</p>
        <p className="font-black">その テーマは みつからないよ。</p>
        <Link href="/library" className="btn btn-primary mt-4">としょかんへ もどる</Link>
      </div>
    );
  }
  return <TalkView key={theme.id} theme={theme} state={state} onLeave={() => router.push("/library")} />;
}
