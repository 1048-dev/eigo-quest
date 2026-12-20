/**
 * 改善ループ 118（PLAN「Update Dec 20 Emma motion」A の のこり・BACKLOG 116/117 の 9）:
 * クイズで こたえた あとの エマ先生の 小さな 上半身（せいかい → ほめる・まちがい → おしい！／がんばれ）。
 * 立ち絵（470×800）の 上の ほう（顔〜むね）だけを 四角に 切りぬいて 出す（あたらしい 絵は ない・1 まい 約 20 KB）。
 * えらびかたは 授業と おなじ emmaReactionPool / pickEmmaPose（seed = しつもんの 番号 → つづけて おなじ 絵に なりにくい）。
 * 絵が ない ときは 何も 出さない（いままでの 文字だけ の まま）。
 */
import { emmaPoseSrc } from "@/lib/art/renderedArt";
import { EMMA_POSE_FALLBACK, emmaReactionPool, pickEmmaPose, type EmmaPhotoPose } from "@/lib/teacher/emmaPose";

/** 立ち絵の なかで 見せる 四角（x, y, 一辺。470×800 の 座標）: かみの 上 〜 むね・あげた 手も だいたい 入る */
export const EMMA_BUST = { x: 70, y: 20, size: 330 } as const;

export function emmaReactPose(ok: boolean, seed: number, prev?: EmmaPhotoPose): EmmaPhotoPose {
  return pickEmmaPose(emmaReactionPool(ok), seed, prev);
}

export function EmmaReact({ ok, seed, size = 64 }: { ok: boolean; seed: number; size?: number }) {
  const pose = emmaReactPose(ok, seed);
  const src = emmaPoseSrc(pose) ?? emmaPoseSrc(EMMA_POSE_FALLBACK[pose]);
  if (!src) return null;
  const k = size / EMMA_BUST.size;
  return (
    <span
      aria-hidden
      data-testid="emma-react"
      data-pose={pose}
      className="emma-react relative inline-block shrink-0 overflow-hidden rounded-2xl bg-[var(--bg)]"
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
