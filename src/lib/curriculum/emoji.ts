/**
 * run19 P3・P4: ことば（vocab）・うごき（TPR）の 絵文字の きまり。
 *
 *  - Unicode 14 いこうの 絵文字は ふるい スマホで □ に なるので つかわない（isNewEmoji）
 *  - 絵文字の かわりに ただの 文字（"11" など）を おかない（isPictureEmoji）
 *  - 国旗（🇬🇧 など）は Windows で 2つの 文字に なるので つかわない
 *  - 1つの レッスンで「絵で えらぶ」ことば（abstract で ない vocab）は ぜんぶ ちがう 絵（lessonEmojiProblems）
 *
 * 絵に できない ことば（あした・すき・どこ・のり など）は vocab に abstract: true を つけて、
 * 絵を えらぶ 問題（listen_choose）には 出さない（questions.ts: 音を きいて いみを えらぶ 問題に なる）。
 */
import type { LessonDef } from "@/lib/domain/types";

/** ここまでの レッスンは 絵文字を 1つずつ みなおした（docs/run19/emoji/world-NN.md）。check:data の きまりは ここまでに かける */
export const EMOJI_REVIEWED_THROUGH = 1200;

/** Symbols and Pictographs Extended-A（U+1FA70–1FAFF）の うち Unicode 13 までに あった もの */
const EXT_A_OLD: readonly [number, number][] = [
  [0x1fa70, 0x1fa74], [0x1fa78, 0x1fa7a], [0x1fa80, 0x1fa86], [0x1fa90, 0x1faa8],
  [0x1fab0, 0x1fab6], [0x1fac0, 0x1fac2], [0x1fad0, 0x1fad6],
];
/** ほかの ブロックで Unicode 14 いこうに ふえた 絵文字 */
const NEW_SINGLES = new Set([0x1f6dc, 0x1f6dd, 0x1f6de, 0x1f6df, 0x1f6d8, 0x1f979, 0x1f9cc, 0x1f7f0]);
/** Emoji 15.0 / 15.1 の ZWJ（ふるい 文字の くみあわせ）: 🐦‍⬛ 🐦‍🔥 🍋‍🟩 🍄‍🟫 ⛓️‍💥 🙂‍↔️ 🙂‍↕️ 🚶‍➡️ など・🧑‍🧑‍🧒 の 家族 */
const NEW_ZWJ = [
  /\u{1F426}‍(⬛|\u{1F525})/u,
  /\u{1F34B}‍\u{1F7E9}/u,
  /\u{1F344}‍\u{1F7EB}/u,
  /⛓️?‍\u{1F4A5}/u,
  /‍(↔|↕|➡)/u,
  /\u{1F9D1}(‍\u{1F9D1})?‍\u{1F9D2}/u,
];

/** Unicode 14 いこうの 絵文字が 入って いるか（ふるい Android / iOS 15 まで では □ に なる） */
export function isNewEmoji(s: string): boolean {
  for (const ch of s) {
    const cp = ch.codePointAt(0)!;
    if (NEW_SINGLES.has(cp)) return true;
    if (cp >= 0x1fa70 && cp <= 0x1faff && !EXT_A_OLD.some(([a, b]) => cp >= a && cp <= b)) return true;
  }
  return NEW_ZWJ.some((re) => re.test(s));
}

/** 国旗（regional indicator の ペア）。Windows では「GB」の ような 文字に なる */
export const hasFlagEmoji = (s: string) => /[\u{1F1E6}-\u{1F1FF}]/u.test(s);

/** 絵文字（Extended_Pictographic か キーキャップ 1️⃣）が 入って いる（"11" "20" だけ では ない） */
export function isPictureEmoji(s: string): boolean {
  if (!s.trim()) return false;
  if (/\p{Extended_Pictographic}/u.test(s)) return true;
  // 数字・#・* の キーキャップ（1️⃣）は 絵として あつかう。キーキャップで ない 数字や 文字が まざって いたら だめ
  const rest = s.replace(/[0-9#*]️?⃣/g, "");
  return rest.length < s.length && !/[\p{L}\p{N}]/u.test(rest);
}

/** 絵を えらぶ 問題（listen_choose）に できる ことばか（abstract で なく、絵文字が ある。国旗・文字だけ は だめ） */
export const canPicture = (item: { abstract?: boolean; emoji?: string }) => !item.abstract && !!item.emoji && isPictureEmoji(item.emoji) && !hasFlagEmoji(item.emoji);

/** 1つの レッスンの 絵文字の 問題（vocab・TPR・先生の スライド） */
export function lessonEmojiProblems(lesson: LessonDef): string[] {
  const out: string[] = [];
  const at = (m: string) => out.push(`L${lesson.lessonNo}: ${m}`);
  const check = (where: string, e: string | undefined) => {
    if (!e) return at(`${where}: 絵文字が ない`);
    if (!isPictureEmoji(e)) at(`${where}: 絵文字で ない「${e}」`);
    if (isNewEmoji(e)) at(`${where}: Unicode 14 いこうの 絵文字「${e}」（ふるい スマホで □）`);
    if (hasFlagEmoji(e)) at(`${where}: 国旗の 絵文字「${e}」（Windows で 文字に なる）`);
  };
  for (const v of lesson.vocab) check(`ことば「${v.en}」`, v.emoji);
  for (const t of lesson.tpr) check(`うごき「${t.en}」`, t.emoji);
  for (const [i, s] of (lesson.teacher?.segments ?? []).entries()) {
    const e = s.slide?.emoji;
    if (e && (isNewEmoji(e) || hasFlagEmoji(e) || !isPictureEmoji(e))) at(`先生の スライド ${i + 1}: つかえない 絵文字「${e}」`);
  }
  // 絵で えらぶ ことば（abstract で ない）は 1つの レッスンで ぜんぶ ちがう 絵
  const pics = new Map<string, string>();
  for (const v of lesson.vocab) {
    if (v.abstract) continue;
    const other = pics.get(v.emoji);
    if (other !== undefined && other.toLowerCase() !== v.en.toLowerCase()) at(`ことば「${other}」と「${v.en}」が おなじ 絵「${v.emoji}」`);
    pics.set(v.emoji, v.en);
  }
  const tprs = new Map<string, string>();
  for (const t of lesson.tpr) {
    const other = tprs.get(t.emoji);
    if (other !== undefined) at(`うごき「${other}」と「${t.en}」が おなじ 絵「${t.emoji}」`);
    tprs.set(t.emoji, t.en);
  }
  return out;
}
