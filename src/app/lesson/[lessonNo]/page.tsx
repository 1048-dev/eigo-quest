"use client";
/**
 * 1日1レッスン（約25〜30分）。ここでは データを 読むだけ。画面は LessonPlayer（components/lesson/LessonPlayer.tsx）。
 * サーバーに 届かない ときは 内蔵の 教材（その ワールドの JSON）で そのまま レッスンできる。
 */
import { use, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { LessonPlayer, type LoadedLesson } from "@/components/lesson/LessonPlayer";
import { StandingFigure } from "@/components/characters/StandingArt";
import { OtherChildCard } from "@/components/common/OtherChildCard";
import { apiGet, isUnreachable } from "@/lib/api/client";
import { LessonResponseSchema } from "@/lib/api/contracts";
import { useKanaMode } from "@/lib/kana/KanaMode";

export default function LessonPage({ params }: { params: Promise<{ lessonNo: string }> }) {
  const { lessonNo } = use(params);
  const [data, setData] = useState<LoadedLesson | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [offline, setOffline] = useState(false);
  /** loop138: 無料体験が おわった（402 PLAN_REQUIRED）→ ほかの 画面と おなじ カード（まえは ふつうの エラーの 文と マップへ） */
  const [planEnded, setPlanEnded] = useState(false);
  // loop148: 電波なしの レッスンも かなモードの 子（1・2年）には かなの 問題の 形（サーバーの kanaForUser と おなじ）
  const kana = useKanaMode();
  const kanaRef = useRef(kana);
  kanaRef.current = kana;

  useEffect(() => {
    let alive = true;
    apiGet(`/api/lessons/${encodeURIComponent(lessonNo)}`, LessonResponseSchema).then(async (r) => {
      if (!alive) return;
      if (r.status === 402) { setPlanEnded(true); return; }
      if (r.ok && r.data.lesson && r.data.steps.length > 0) { setData(r.data as LoadedLesson); setOffline(!!r.data.offline); return; }
      // サーバーに届かない → 内蔵の教材でそのままレッスンできる（そのワールドの JSON だけを あとから 読む）
      if (isUnreachable(r) || (r.ok && !r.data.lesson)) {
        // run20: 問題を 作る コードは 大きいので、サーバーに 届かない ときだけ 読む（ワールドの JSON と おなじく あとから）
        const o = await import("@/lib/offline/lesson").then((m) => m.loadOfflineLesson(Number(lessonNo), { kana: kanaRef.current })).catch(() => null);
        if (!alive) return;
        if (o?.lesson && o.steps.length > 0) { setData(o as LoadedLesson); setOffline(true); return; }
      }
      // ここに来るのは「まだひらいていない」などゲーム上の理由だけ
      setError(r.error ?? "このレッスンは まだ ひらいていないよ。");
    });
    return () => { alive = false; };
  }, [lessonNo]);

  if (planEnded) return <OtherChildCard plan />;
  if (error) {
    return (
      <div className="card rpg-rivets mt-6 flex flex-col items-center p-6 text-center font-bold">
        <StandingFigure id="birimo" mood="worried" height={110} />
        <p className="mt-2">{error}</p>
        <Link href="/map" className="btn btn-primary mt-4 inline-block">マップへ</Link>
      </div>
    );
  }
  if (!data || !data.lesson) return <p className="rpg-title p-8 text-center text-xl">レッスンを よみこみちゅう…</p>;
  return <LessonPlayer key={data.lesson.lessonNo} data={data} offline={offline} />;
}
