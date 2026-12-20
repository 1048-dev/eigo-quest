// 改善ループ 116（PLAN「Update Dec 20 Emma motion」A）: エマ先生の あたらしい ポーズ（public/art/characters/emma-<pose>.webp・470×800）。
// scripts/art-generate.ts --run motion → scripts/final-art-process.ts --motion が つくる。ふやしたら ここにも 書く（tests/loop116.test.ts が ファイルと くらべる）。
export const EMMA_MOTION_POSES: ReadonlySet<string> = new Set([
  "happy", "surprised", "laugh", "listen", "fist_pump", "high_five", "head_tilt", "book",
  "point_up", "shh", "so_close", "encourage", "think_hard", "goodbye", "cheer", "present",
]);
