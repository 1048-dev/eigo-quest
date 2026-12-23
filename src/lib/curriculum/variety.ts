/**
 * FINAL 5（PLAN Work list 5）: 1〜4年（L1〜800）の 毎日の ながれに 変化を つける。
 *
 * ステップの じゅんばん・数・ゲート（クイズ 70%）は かえない。おなじ ステップの「あそびかた」だけを
 * レッスン番号で まわす（おなじ レッスンは いつも おなじ。サーバーも オフラインも おなじ 結果）。
 *  - カード:   cards（いつもの カード）／ mystery（さきに おとだけ → タップで え）／ find（おとを きいて えを さがす）
 *  - うごこう: drill（いつもの）／ emma_says（エマせんせいが いったら うごく・ビリモが いったら フリーズ）
 *  - クイズ:   check（いつもの）／ quiz_show（クイズショー）／ treasure（たからさがし）／
 *              boss_show（5かいめごとの「ボス クイズショー」。この 5かいの ことばから 出る＝まとめテストの リハーサル）
 * 5・6年（L801〜）は いままでどおり（もう「きいて よもう」が あり、おとなっぽい 見せかた）。
 * 純粋な 関数だけ（ブラウザでも つかう）。
 */
import { gradeBand } from "./stages";
import { shuffle } from "./shuffle";

export type CardGame = "cards" | "mystery" | "find";
export type TprGame = "drill" | "emma_says";
export type QuizShow = "check" | "quiz_show" | "treasure" | "boss_show";

export const VARIETY_LAST_LESSON = 800;
/** ボス クイズショーの 間かく（まとめテスト miniTestEvery と おなじ 5） */
export const BOSS_SHOW_EVERY = 5;
/** さがす ゲームに つかう えの 数（いちどに 出す え） */
export const FIND_MIN = 3;
export const FIND_MAX = 6;

export interface LessonVariety { cards: CardGame; tpr: TprGame; quiz: QuizShow }

const PLAIN: LessonVariety = { cards: "cards", tpr: "drill", quiz: "check" };

/** レッスンの あそびかた（データの 条件は みない。buildLessonFlow が 足りない ときに いつもの かたちに もどす） */
export function lessonVariety(lessonNo: number): LessonVariety {
  if (lessonNo <= 1 || lessonNo > VARIETY_LAST_LESSON || gradeBand(lessonNo) === "write") return PLAIN;
  const week = Math.floor((lessonNo - 1) / BOSS_SHOW_EVERY);
  const day = (lessonNo - 1) % BOSS_SHOW_EVERY; // 0〜4（4 = 5かいめ）
  const CARDS: CardGame[] = ["cards", "mystery", "find"];
  // 改善ループ 177: まえは (n-1+week)%3 で、5日の かたちが ずっと おなじ（ボスの 日は いつも mystery・find は 4日め だけ）だった。
  // 5 と 3 は わりきれない ので、(n-1)%3 なら 週ごとに ちがう 曜日に まわる
  const cards = CARDS[(lessonNo - 1) % CARDS.length];
  const tpr: TprGame = lessonNo % 2 === 0 ? "emma_says" : "drill";
  let quiz: QuizShow;
  if (day === BOSS_SHOW_EVERY - 1) quiz = "boss_show";
  else if (day === 0) quiz = "check";
  else quiz = (day + week) % 2 === 1 ? "quiz_show" : "treasure";
  return { cards, tpr, quiz };
}

/** クイズの 見出し（ロボット・描画の 確認も この 文字で さがす） */
export const QUIZ_SHOW_TITLE: Record<QuizShow, string> = {
  check: "✅ かくにんクイズ",
  quiz_show: "🎤 クイズショー",
  treasure: "💎 たからさがしクイズ",
  boss_show: "👑 ボス クイズショー",
};

/** 「エマせんせいが いったら」の じゅんばん: ぜんぶの めいれいを エマせんせいで 1かいずつ ＋ ビリモの ひっかけ（3つに 1つ・すくなくとも 1つ） */
export function emmaSaysRounds(itemIds: readonly string[], lessonNo: number): { id: string; who: "emma" | "birimo" }[] {
  if (itemIds.length === 0) return [];
  const traps = Math.max(1, Math.round(itemIds.length / 3));
  const out: { id: string; who: "emma" | "birimo" }[] = itemIds.map((id) => ({ id, who: "emma" as const }));
  for (let t = 0; t < traps; t++) {
    const id = itemIds[(lessonNo + t * 2) % itemIds.length];
    // さいしょの 1つめは かならず エマせんせい（ルールが わかってから ひっかけ）
    let at = 1 + ((lessonNo * 7 + t * 3) % out.length);
    // 改善ループ 177: エマせんせいが いった すぐ あと（または すぐ まえ）に おなじ めいれいを おかない（3〜4つの とき いつも となりだった）
    const clash = (p: number) => out[p - 1]?.id === id || out[p]?.id === id;
    for (let k = 0; k < out.length && clash(at); k++) at = 1 + (at % out.length);
    out.splice(at, 0, { id, who: "birimo" });
  }
  return out;
}

/** 改善ループ 177: find の きく じゅんばん（id で きまる まぜかた・えの ならびと おなじ じゅんには しない）。
 * まえは いつも 2・4・6・1・3・5 ばんめで、きかなくても じゅんに おせば すすめた */
export function findOrder<T extends { id: string }>(finds: readonly T[]): T[] {
  let h = 2166136261;
  for (const ch of finds.map((f) => f.id).join("|")) h = Math.imul(h ^ ch.charCodeAt(0), 16777619) >>> 0;
  const rng = () => { h = (Math.imul(h, 1664525) + 1013904223) >>> 0; return h / 4294967296; };
  const out = shuffle(finds, rng);
  return out.length > 1 && out.every((f, i) => f.id === finds[i].id) ? [...out.slice(1), out[0]] : out;
}

// ---------------------------------------------------------------------------
// シール（1〜4年: レッスンを クリアすると その回の ことばの え 1まい）
// ---------------------------------------------------------------------------
export interface StickerCandidate { id: string; kind: string; emoji?: string; picture: boolean }

/**
 * その回の シールの こうほ（え に できる ことば → なければ めいれい。レッスン番号で ずらした じゅんばん）。
 * おなじ ワールドで もう つかった えは scripts/lib/stickerIndex.ts が とばす（content/stickers.json）
 */
export function stickerCandidates(lessonNo: number, items: readonly StickerCandidate[]): string[] {
  if (lessonNo > VARIETY_LAST_LESSON) return [];
  const words = items.filter((i) => i.picture && i.kind === "WORD");
  const pool = words.length ? words : items.filter((i) => i.picture && i.kind === "COMMAND");
  const start = (lessonNo * 7) % Math.max(1, pool.length);
  return [...pool.slice(start), ...pool.slice(0, start)].map((i) => i.id);
}

/** シールちょうの 1まい（content/stickers.json の 1行: [レッスン番号, 絵文字, 英語, 日本語]） */
export type StickerRow = [number, string, string, string];
