"use client";
/**
 * 年に1回の 力だめし（run7 P-yearly）。ここでは データを 読むだけ。画面は YearlyView（components/yearly/YearlyView.tsx）。
 *  - 受ける ステージは 到達レッスンで きまる。問題は その ステージの JSON だけ あとから 読む
 */
import { useEffect, useState } from "react";
import Link from "next/link";
import { YearlyView } from "@/components/yearly/YearlyView";
import { loadYearlyTest } from "@/lib/yearly/catalog";
import { loadYearlyState, type YearlyState } from "@/lib/yearly/client";
import type { YearlyTest } from "@/lib/yearly/types";
import { AwayCard } from "@/components/common/AwayCard";
import { OtherChildCard } from "@/components/common/OtherChildCard";
import { hasAccountMark } from "@/lib/auth/accountMark";
import { reloadOnce } from "@/lib/device/freshPage";
import { useKanaMode } from "@/lib/kana/KanaMode";

export default function YearlyPage() {
  const [state, setState] = useState<YearlyState | null>(null);
  const [test, setTest] = useState<YearlyTest | null | undefined>(undefined);
  const [failed, setFailed] = useState(false);
  const kana = useKanaMode();

  useEffect(() => {
    let alive = true;
    void loadYearlyState({ kana }).then(async (s) => {
      if (!alive) return;
      setState(s);
      const t = await loadYearlyTest(s.stage);
      if (alive) setTest(t);
    }).catch((e) => { if (alive && !reloadOnce(e)) setFailed(true); });
    return () => { alive = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- さいしょの 1かい だけ（かなモードは その ときの 値）
  }, []);

  if (failed) return <AwayCard testId="load-failed" note="ちからだめしの もんだいを よみこめなかったよ。" back={{ href: "/map", label: "マップへ もどる" }} />;
  if (state?.planEnded) return <OtherChildCard plan />;
  if (!state || test === undefined) return <p className="rpg-title p-8 text-center text-xl">ちからだめしを じゅんびちゅう…</p>;
  // 改善ループ 43: ログインした 子に、だまって「おためし」の ステージ1 を 受けさせない（20〜40分 やっても 保護者の ページに のこらなかった）
  if (state.offline && hasAccountMark()) return <AwayCard testId="page-away" note="いままでの きろくは ちゃんと のこって いるよ。" back={{ href: "/map", label: "マップへ" }} />;
  if (!test) {
    return (
      <div className="card p-6 text-center">
        <p className="font-black">ちからだめしの もんだいが よみこめなかったよ。</p>
        <Link href="/map" className="btn btn-primary mt-4">マップへ もどる</Link>
      </div>
    );
  }
  return <YearlyView state={state} test={test} />;
}
