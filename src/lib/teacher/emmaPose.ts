/**
 * 改善ループ 116（PLAN「Update Dec 20 Emma motion」A）: 3DCG の エマ先生の ポーズを ばめんで えらぶ。
 *  - ばめん（あいさつ・せつめい・きいて・ほめる・かんがえる・さようなら…）ごとに ポーズの「なかま」が ある
 *  - おなじ なかまの なかから パートの 番号で えらぶ（おなじ パートでは かわらない＝ちらつかない）
 *  - まえに 出して いた ポーズと おなじ には しない（つづけて おなじ 絵に ならない）
 * 絵は public/art/characters/emma-<pose>.webp（docs/final/art/motion-prompts.md・scripts/art-generate.ts --run motion）。
 */
import type { TeacherSegmentKind } from "@/lib/domain/types";
import { hasEmmaMouth } from "@/lib/teacher/emmaMouth";

export const EMMA_PHOTO_POSES = [
  // run17・FINAL の 7 まい
  "idle", "wave", "point", "nod", "clap", "think", "open_hands",
  // 改善ループ 116 の 16 まい
  "happy", "surprised", "laugh", "listen", "fist_pump", "high_five", "head_tilt", "book",
  "point_up", "shh", "so_close", "encourage", "think_hard", "goodbye", "cheer", "present",
  // 改善ループ 126（PLAN「Update Dec 22 Emma fix」3）の 17 まい（ぜんぶで 40）
  "thumbs_up", "cheeks", "bow", "point_you", "writing", "picture_card", "count_fingers", "clap_high", "calm_smile",
  "your_turn", "stretch", "ok_sign", "peace", "star", "magnifier", "hands_hips", "wink",
] as const;
export type EmmaPhotoPose = (typeof EMMA_PHOTO_POSES)[number];

/** プレイヤーの いまの ようす（VirtualClassroom の gestureFor と おなじ もの） */
export interface EmmaPoseContext {
  /** EmmaGesture（rest / talk / wave / point / nod / clap / think / open_hands / mime） */
  gesture: string;
  kind?: TeacherSegmentKind;
  phase?: string;
}

/** ジェスチャー → ポーズの なかま（さいしょが いつもの 絵） */
// 改善ループ 126: 40 ポーズに（おなじ なかまの 絵が ふえて、まいにち おなじ 絵に なりにくい）。
// 話す ばめん（point・open_hands・talk・あいさつ・ことば・まとめ）は 口の 絵が ある ポーズだけ（ない と 話して いても 口が うごかない）。
// あたらしい ポーズで 口が あるのは picture_card だけ → ほかは ほめる・きく・かんがえる・うなずく・さようなら で つかう。
const BY_GESTURE: Record<string, readonly EmmaPhotoPose[]> = {
  rest: ["idle"],
  wave: ["wave", "happy", "high_five", "wink"],
  point: ["point", "point_up", "present", "picture_card"],
  nod: ["nod", "encourage", "listen", "thumbs_up", "ok_sign"],
  clap: ["clap", "cheer", "fist_pump", "laugh", "happy", "surprised", "high_five", "clap_high", "thumbs_up", "star", "cheeks", "peace"],
  think: ["think", "think_hard", "head_tilt", "magnifier", "count_fingers"],
  open_hands: ["open_hands", "present", "happy"],
  talk: ["open_hands", "present", "point_up", "idle", "picture_card"],
  mime: ["open_hands", "encourage", "cheer"],
};

/**
 * ばめんで かえる ところ（ジェスチャーより さきに 見る）。
 * 改善ループ 128: 話して いる あいだ（phase = speaking）は 口の 絵が ある ポーズだけ（なかまに 1つも なければ そのまま）。
 * まえは あいさつ・はくしゅ・うなずきの さいしょの 3.5 秒と「talk」の idle で、口の ない 絵（wink は 目も とじて いる・thumbs_up・
 * high_five・clap など）を 出し、声が ながれて いるのに 口が うごかなかった（ループ 126 で ふえた 絵で ふえて いた）。
 */
export function emmaPosePool(ctx: EmmaPoseContext): readonly EmmaPhotoPose[] {
  const pool = posePoolFor(ctx);
  if (ctx.phase !== "speaking") return pool;
  const talking = pool.filter(hasEmmaMouth);
  return talking.length ? talking : pool;
}

function posePoolFor(ctx: EmmaPoseContext): readonly EmmaPhotoPose[] {
  const { gesture, kind, phase } = ctx;
  if (phase === "done") return gesture === "clap" ? ["cheer", "clap", "fist_pump", "clap_high", "hands_hips"] : ["goodbye", "bow", "wink"];
  // 子どもの ばん: いう → きいてるよ・がんばれ／かんがえる → かんがえる なかま
  if (phase === "listening" || phase === "pausing") {
    if (kind === "check") return ["think", "think_hard", "head_tilt", "magnifier", "writing", "calm_smile"];
    if (kind === "tpr") return ["encourage", "cheer", "open_hands", "your_turn"];
    // 改善ループ 126:「きみの ばん」（てのひらを さしだす・きみを ゆびさす）も
    return ["listen", "encourage", "nod", "your_turn", "point_you"];
  }
  if (gesture === "rest") return BY_GESTURE.rest;
  // フォニックス: 「よく きいてね」
  if (kind === "phonics" && (gesture === "point" || gesture === "talk")) return ["listen", "shh", "point_up", "point"];
  // ともだちの かいわを きく ばめん: 本を ひらいて
  if (kind === "expressions" && (gesture === "open_hands" || gesture === "talk")) return ["book", "open_hands", "present"];
  // まとめの さいご（「See you!」）
  if (kind === "wrap" && gesture === "talk") return ["goodbye", "happy", "laugh"];
  if (kind === "greet" && gesture === "talk") return ["happy", "open_hands", "present"];
  // 改善ループ 126: ことばを おしえる ときは 絵カードを もって（口の 絵 あり）
  if (kind === "words" && (gesture === "point" || gesture === "talk")) return ["picture_card", "point", "present"];
  return BY_GESTURE[gesture] ?? BY_GESTURE.talk;
}

/** 「いってみよう」の あと（すこしの あいだ）: いえた → ほめる・いえなかった／とばした → おしい！・がんばれ */
export function emmaReactionPool(success: boolean): readonly EmmaPhotoPose[] {
  return success ? ["clap", "cheer", "fist_pump", "high_five", "happy", "thumbs_up", "clap_high", "ok_sign", "star", "cheeks"] : ["so_close", "encourage", "calm_smile"];
}
/**
 * loop142: ほめる ポーズの あいだに つぎの パートを 話しはじめたら、口の 絵が ある ほめる ポーズ（happy など）だけ。
 * 1つも なければ undefined（ふつうの 話す ポーズへ）。まえは 13 の うち 12 が 口の ない 絵で、さいしょの 1〜2 秒 口が とまって いた
 */
export function reactionPoolWhile(pool: readonly EmmaPhotoPose[], phase: EmmaPoseContext["phase"]): readonly EmmaPhotoPose[] | undefined {
  if (phase !== "speaking") return pool;
  const talking = pool.filter(hasEmmaMouth);
  return talking.length ? talking : undefined;
}
/** ほめる・はげます ポーズを 出して おく 時間 */
export const EMMA_REACTION_MS = 2200;

/**
 * なかまから 1 つ えらぶ。seed（パートの 番号など）で きまる・prev と おなじ には しない（なかまが 2 つ いじょう あれば）。
 */
export function pickEmmaPose(pool: readonly EmmaPhotoPose[], seed: number, prev?: EmmaPhotoPose): EmmaPhotoPose {
  const n = pool.length;
  const i = ((Math.floor(seed) % n) + n) % n;
  if (pool[i] !== prev || n === 1) return pool[i];
  return pool[(i + 1) % n];
}

/** 絵の ファイルが ある ポーズだけ（ない ものは いつもの 7 まいに もどす） */
export const EMMA_POSE_FALLBACK: Record<EmmaPhotoPose, EmmaPhotoPose> = {
  idle: "idle", wave: "wave", point: "point", nod: "nod", clap: "clap", think: "think", open_hands: "open_hands",
  happy: "clap", surprised: "open_hands", laugh: "clap", listen: "nod", fist_pump: "clap", high_five: "wave", head_tilt: "think", book: "open_hands",
  point_up: "point", shh: "point", so_close: "nod", encourage: "nod", think_hard: "think", goodbye: "wave", cheer: "clap", present: "open_hands",
  thumbs_up: "nod", cheeks: "clap", bow: "wave", point_you: "point", writing: "point", picture_card: "point", count_fingers: "think", clap_high: "clap",
  calm_smile: "idle", your_turn: "open_hands", stretch: "idle", ok_sign: "nod", peace: "wave", star: "clap", magnifier: "think", hands_hips: "clap", wink: "wave",
};
