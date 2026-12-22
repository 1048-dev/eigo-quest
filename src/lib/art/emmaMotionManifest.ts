// 改善ループ 116（PLAN「Update Dec 20 Emma motion」A）: エマ先生の あたらしい ポーズ（public/art/characters/emma-<pose>.webp・470×800）。
// scripts/art-generate.ts --run motion → scripts/final-art-process.ts --motion が つくる。ふやしたら ここにも 書く（tests/loop116.test.ts が ファイルと くらべる）。
export const EMMA_MOTION_POSES: ReadonlySet<string> = new Set([
  "happy", "surprised", "laugh", "listen", "fist_pump", "high_five", "head_tilt", "book",
  "point_up", "shh", "so_close", "encourage", "think_hard", "goodbye", "cheer", "present",
  // 改善ループ 126（PLAN「Update Dec 22 Emma fix」3）: 17 まい（ぜんぶで 40）
  "thumbs_up", "cheeks", "bow", "point_you", "writing", "picture_card", "count_fingers", "clap_high", "calm_smile",
  "your_turn", "stretch", "ok_sign", "peace", "star", "magnifier", "hands_hips", "wink",
]);
