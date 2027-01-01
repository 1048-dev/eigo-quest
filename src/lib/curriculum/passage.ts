/**
 * run19 P9: 5・6年（L801〜）の「きいて よもう」— その回の 場面の かいわ（conversation.lines）を みじかい 文章と して きく／よむ。
 *
 * まえは L1〜1200 の どの レッスンも おなじ ステップ・おなじ 数で、5・6年でも 絵文字だけの カードと 問題が 中心だった。
 * あたらしい 文は 作らず、もう ある（英語レビューずみの）かいわの 行と 日本語訳だけを つかう。
 *  - mode: listen（奇数の 回）= さいしょは 文を かくして 音だけ → きいた あとで 文を 見られる／ read（偶数の 回）= 文を 見ながら 1行ずつ 🔊
 *  - しつもん 3つ: だれが いった？（音）・この いみの 文は どれ？（英文を よむ）・どんな ばめん？（ほかの 回の ばめんと くらべる）
 *  - こたえは きろく しない（理解の れんしゅう。項目の 記憶・合否には かかわらない）
 *
 * 純粋な 関数（おなじ レッスンなら いつも おなじ）。buildLessonFlow（./questions.ts）から よぶ。
 */
import type { LessonDef } from "@/lib/domain/types";
import { shuffle } from "./shuffle";
import { kanjiAllLearned } from "@/lib/kana/gradeKanji";
import { nestQuotesQ } from "./nestQuotes";

const hasKanji = (s: string) => !kanjiAllLearned(s, 0);

export interface PassageLine { speaker: string; speakerJa: string; en: string; ja: string }
export interface PassageQuestion {
  id: string;
  promptJa: string;
  /** 音で きく 文（だれが いった？） */
  audioText?: string;
  choices: { id: string; label: string }[];
  answer: string;
  explanationJa: string;
}
export type PassageMode = "listen" | "read";
export interface PassageStep { kind: "passage"; minutes: number; mode: PassageMode; sceneJa: string; lines: PassageLine[]; questions: PassageQuestion[] }

/** 「きいて よもう」を 出す さいしょの レッスン（5年生の はじめ） */
export const PASSAGE_FIRST_LESSON = 801;
const MAX_LINES = 6;
const MAX_LINE_CHARS = 140;

const NAME_JA: Readonly<Record<string, string>> = { Haru: "ハル", Riko: "リコ", Kiko: "キコ", Birimo: "ビリモ" };
export const speakerJaOf = (speaker: string) => (/emma/i.test(speaker) ? "エマせんせい" : NAME_JA[speaker] ?? speaker);

function rngOf(seedText: string): () => number {
  let h = 2166136261;
  for (let i = 0; i < seedText.length; i++) h = Math.imul(h ^ seedText.charCodeAt(i), 16777619);
  let a = h >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const LETTERS = "abcd";
function choiceSet(answer: string, others: readonly string[], rng: () => number): { choices: { id: string; label: string }[]; answer: string } {
  const labels = shuffle([answer, ...others.filter((o) => o !== answer)].slice(0, 4), rng);
  return { choices: labels.map((label, i) => ({ id: LETTERS[i], label })), answer: LETTERS[labels.indexOf(answer)] };
}

/**
 * その レッスンの「きいて よもう」。5年生より まえ・かいわが ない・行が 4つ より すくない・話す 人が 2人 より すくない ときは null。
 * sceneOf: ほかの レッスンの ばめん（「どんな ばめん？」の まちがいの 選択肢。なければ その しつもんは 出さない）
 * kana（loop141）: 1・2年（かなモード）の 子。問題文は かなだけ・「この いみの 文は どれ？」は「きこえた ぶんは どれ？」（🔊）・漢字の ばめんの 問題は 出さない
 */
export function buildPassage(lesson: LessonDef, sceneOf: (lessonNo: number) => string | undefined = () => undefined, opts: { kana?: boolean } = {}): PassageStep | null {
  const kana = opts.kana === true;
  if (lesson.lessonNo < PASSAGE_FIRST_LESSON || !lesson.conversation) return null;
  const all = lesson.conversation.lines.filter((l) => l.en.trim() && l.ja.trim() && l.en.length <= MAX_LINE_CHARS);
  const lines: PassageLine[] = all.slice(0, MAX_LINES).map((l) => ({ speaker: l.speaker, speakerJa: speakerJaOf(l.speaker), en: l.en.trim(), ja: l.ja.trim() }));
  const speakers = [...new Set(lines.map((l) => l.speakerJa))];
  if (lines.length < 4 || speakers.length < 2) return null;
  const rng = rngOf(`passage:${lesson.lessonNo}`);
  const questions: PassageQuestion[] = [];

  // 1. だれが いった？（音で きく。おなじ 文を 2人が いって いない 行）
  const unique = lines.filter((l) => lines.filter((x) => x.en === l.en).length === 1);
  const who = unique[Math.floor(rng() * unique.length)];
  if (who) {
    const c = choiceSet(who.speakerJa, shuffle(speakers.filter((s) => s !== who.speakerJa), rng), rng);
    questions.push({ id: "p1", promptJa: kana ? "🔊 この ぶんを いったのは だれ？" : "🔊 この 文を いったのは だれ？", audioText: who.en, ...c,
      explanationJa: kana ? `「${who.en}」と いったのは ${who.speakerJa}。` : `「${who.en}」と いったのは ${who.speakerJa}。（${who.ja}）` });
  }

  // 2. この いみの 文は どれ？（英文を よむ。1. と ちがう 行）
  const rest = unique.filter((l) => l !== who);
  const target = rest[Math.floor(rng() * rest.length)];
  if (target) {
    const others = shuffle(lines.filter((l) => l.en !== target.en).map((l) => l.en), rng);
    const c = choiceSet(target.en, [...new Set(others)], rng);
    // かなモード: 漢字の いみの かわりに 音を きいて おなじ 英文を えらぶ
    if (kana && hasKanji(target.ja)) questions.push({ id: "p2", promptJa: "🔊 きこえた ぶんは どれ？", audioText: target.en, ...c, explanationJa: `せいかいは「${target.en}」（${target.speakerJa}）。` });
    else questions.push({ id: "p2", promptJa: `「${target.ja}」と いう いみの ${kana ? "ぶん" : "文"}は どれ？`, ...c,
      explanationJa: `「${target.en}」＝「${target.ja}」（${target.speakerJa}）` });
  }

  // 3. どんな ばめん？（まえと あとの 回の ばめんと くらべる）
  const scene = lesson.conversation.sceneJa.trim();
  const near = [lesson.lessonNo - 7, lesson.lessonNo + 7, lesson.lessonNo - 14, lesson.lessonNo + 14]
    .map((n) => sceneOf(n)?.trim())
    .filter((s): s is string => !!s && s !== scene);
  const wrong = [...new Set(near)].slice(0, 2);
  if (scene && wrong.length === 2 && !(kana && [scene, ...wrong].some(hasKanji))) {
    const c = choiceSet(scene, wrong, rng);
    questions.push({ id: "p3", promptJa: "この かいわは どんな ばめん？", ...c, explanationJa: `ばめんは「${scene}」。` });
  }

  // 改善ループ 272: 問い・解説の「」の 中の「」は『』（ばめんは「『でんき』の とびらの おくで…」）
  return { kind: "passage", minutes: 3, mode: lesson.lessonNo % 2 === 1 ? "listen" : "read", sceneJa: scene, lines, questions: questions.map(nestQuotesQ) };
}
