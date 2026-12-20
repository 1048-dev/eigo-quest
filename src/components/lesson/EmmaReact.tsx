/**
 * 改善ループ 118（PLAN「Update Dec 20 Emma motion」A の のこり・BACKLOG 116/117 の 9）:
 * クイズで こたえた あとの エマ先生の 小さな 上半身（せいかい → ほめる・まちがい → おしい！／がんばれ）。
 * 立ち絵（470×800）の 上の ほう（顔〜むね）だけを 四角に 切りぬいて 出す（あたらしい 絵は ない・1 まい 約 20 KB）。
 * えらびかたは 授業と おなじ emmaReactionPool / pickEmmaPose（seed = しつもんの 番号 → つづけて おなじ 絵に なりにくい）。
 * 絵が ない ときは 何も 出さない（いままでの 文字だけ の まま）。
 *
 * 改善ループ 119: どの ポーズでも 出せる EmmaBust に わけた（うごこう〈EmmaSays〉の ばん・テストの けっか・
 * まちがいの れんしゅうの おわり・ちからだめしの けっか で つかう。PLAN A「ばめんで ポーズを えらぶ」）。
 */
import type { ReactNode } from "react";
import { preload } from "react-dom";
import { emmaPoseSrc } from "@/lib/art/renderedArt";
import { EMMA_POSE_FALLBACK, emmaReactionPool, pickEmmaPose, type EmmaPhotoPose } from "@/lib/teacher/emmaPose";

/** 立ち絵の なかで 見せる 四角（x, y, 一辺。470×800 の 座標）: かみの 上 〜 むね・あげた 手も だいたい 入る */
export const EMMA_BUST = { x: 70, y: 20, size: 330 } as const;

export function emmaReactPose(ok: boolean, seed: number, prev?: EmmaPhotoPose): EmmaPhotoPose {
  return pickEmmaPose(emmaReactionPool(ok), seed, prev);
}

/** うごこう（EmmaSays）で エマ先生の ばん: ゆびを たてて「いうよ！」・手を ひろげて */
export const EMMA_SAYS_TURN_POOL: readonly EmmaPhotoPose[] = ["point_up", "open_hands", "present", "happy"];
/** テスト・ちからだめしの けっか: ごうかく → おおよろこび・まだ → はげます */
export function emmaResultPool(passed: boolean): readonly EmmaPhotoPose[] {
  return passed ? ["cheer", "fist_pump", "high_five", "clap"] : ["encourage", "so_close"];
}
/** けっかの エマ先生の ひとこと（かな だけ・1〜2 年生でも よめる） */
export function emmaResultLine(passed: boolean): string {
  return passed ? "やったね！ よく がんばったね！" : "おしかったね。れんしゅう して もういちど！";
}

export const emmaBustSrc = (pose: EmmaPhotoPose) => emmaPoseSrc(pose) ?? emmaPoseSrc(EMMA_POSE_FALLBACK[pose]);

/**
 * しつもんが 出た とき に、こたえた あと 出る かもしれない 2 まい（せいかい・まちがい）を さきに よむ。
 * まえは こたえて から よみはじめ → よわい 電波だと せいかいの 0.9 秒の あいだに 絵が 間に あわなかった。
 */
export function EmmaReactPreload({ seed }: { seed: number }) {
  const srcs = [...new Set([emmaBustSrc(emmaReactPose(true, seed)), emmaBustSrc(emmaReactPose(false, seed))].filter((s): s is string => !!s))];
  for (const s of srcs) preload(s, { as: "image", fetchPriority: "low" });
  return null;
}

/** エマ先生の 顔〜むね（立ち絵の 切りぬき）。絵が なければ fallback（ふつうは なし） */
export function EmmaBust({ pose, size = 64, dim = false, fallback = null, testId = "emma-bust" }: { pose: EmmaPhotoPose; size?: number; dim?: boolean; fallback?: ReactNode; testId?: string }) {
  const src = emmaBustSrc(pose);
  if (!src) return <>{fallback}</>;
  const k = size / EMMA_BUST.size;
  return (
    <span
      aria-hidden
      data-testid={testId}
      data-pose={pose}
      className={`emma-react relative inline-block shrink-0 overflow-hidden rounded-2xl bg-[var(--bg)]${dim ? " opacity-25 grayscale" : ""}`}
      style={{ width: size, height: size }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt=""
        decoding="async"
        className="absolute max-w-none"
        style={{ width: 470 * k, height: 800 * k, left: -EMMA_BUST.x * k, top: -EMMA_BUST.y * k }}
      />
    </span>
  );
}

export function EmmaReact({ ok, seed, size = 64 }: { ok: boolean; seed: number; size?: number }) {
  return <EmmaBust pose={emmaReactPose(ok, seed)} size={size} testId="emma-react" />;
}

/** テスト・ちからだめしの けっかの エマ先生（ポーズ ＋ ひとこと）。絵が なければ 何も 出さない */
export function EmmaResult({ passed, seed, line }: { passed: boolean; seed: number; line?: string }) {
  const pose = pickEmmaPose(emmaResultPool(passed), seed);
  if (!emmaBustSrc(pose)) return null;
  return (
    <div className="mt-3 flex items-center justify-center gap-3" data-testid="emma-result" data-pose={pose}>
      <EmmaBust pose={pose} size={72} testId="emma-result-bust" />
      <p className="min-w-0 text-left font-bold">{line ?? emmaResultLine(passed)}</p>
    </div>
  );
}
