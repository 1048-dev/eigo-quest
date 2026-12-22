/**
 * /recap/[lessonNo] — 「きょうのまとめ」（2〜3分・自動再生）。動画ファイルなし、レッスンデータから台本を作る。
 * おまけ（ゲートではない）。完了したレッスンだけ見られる。DB が動いていないときは判定できないので見せる。
 */
import Link from "next/link";
import { StandingFigure } from "@/components/characters/StandingArt";
import { RecapPlayer } from "@/components/recap/RecapPlayer";
import { resolveLearner } from "@/lib/auth";
import { learnerRefOf } from "@/lib/auth/learnerRef";
import { getLesson } from "@/lib/curriculum";
import { buildRecapScript } from "@/lib/recap/script";
import { isLessonCompleted } from "@/lib/services/recapService";
import { isDbUp } from "@/lib/db";

export const dynamic = "force-dynamic";

/** 完了判定。DB が止まっている・おそいときは null（＝わからない → 見せる） */
async function completedOrUnknown(lessonNo: number): Promise<{ completed: boolean | null; learnerRef?: string }> {
  try {
    // DB が止まっているのが わかっていれば すぐ「わからない」（キャッシュつきの 1.5秒チェック）
    if (!(await isDbUp())) return { completed: null };
    // 描画中は cookie を書けないので おためし学習者は つくらない（いなければ「まだ クリアしていない」）
    const learner = await resolveLearner({ create: false });
    if (learner.kind === "none") return { completed: null }; // まだ だれでもない（ブラウザの中の きろくだけ）→ 見せる
    const completed = await Promise.race([
      isLessonCompleted(learner.userId, lessonNo),
      new Promise<null>((r) => setTimeout(() => r(null), 3000)),
    ]);
    // loop132: まとめを ひらいた 子の しるし（コインを おくる ときに かえす。べつの タブで きょうだいを えらんでも その 子に 入れない）
    return { completed, learnerRef: learnerRefOf(learner) };
  } catch {
    return { completed: null };
  }
}

function Message({ text, lessonNo }: { text: string; lessonNo?: number }) {
  return (
    <div className="card rpg-rivets mt-6 flex flex-col items-center p-6 text-center font-bold">
      <StandingFigure id="birimo" mood="worried" height={110} />
      <p className="mt-2">{text}</p>
      {lessonNo != null && <Link href={`/lesson/${lessonNo}`} className="btn btn-coin mt-4 inline-block">Lesson {lessonNo} へ</Link>}
      <Link href="/map" className="btn btn-primary mt-3 inline-block">マップへ</Link>
    </div>
  );
}

export default async function RecapPage({ params }: { params: Promise<{ lessonNo: string }> }) {
  const n = Number((await params).lessonNo);
  const lesson = Number.isInteger(n) ? getLesson(n) : undefined;
  if (!lesson) return <Message text="この まとめは みつからないよ。" />;

  const { completed, learnerRef } = await completedOrUnknown(n);
  if (completed === false) return <Message text={`Lesson ${n} を クリアすると、きょうの まとめが みられるよ！`} lessonNo={n} />;

  return <RecapPlayer script={buildRecapScript(lesson)} offline={completed === null} learnerRef={learnerRef} />;
}
