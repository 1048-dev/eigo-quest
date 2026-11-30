/**
 * run15 D: 前もって 音声を つくる 文の 一覧（レッスンの じゅんばん）。
 *  1. 先生の 授業の セグメント（listen-first の タイムライン。会話の あいて 4 人 ＋ なし の ちがいも ぜんぶ）
 *  2. ことば・表現・TPR・会話の 文・フォニックスの ことば（タップで きく・カード・お手本）
 *  3. 「いってみよう」の ほめことば（どの レッスンでも つかう。L1 に ふくめる）
 * 同じ 文（ハッシュ）は 1 回だけ。ブラウザに 依存しない（tests/tts-key.test.ts）。
 */
import { buildTeacherTimeline, type TimelineLesson } from "@/lib/teacher/timeline";
import { PRAISE_EN } from "./speakCheck";
import { itemTtsText, segmentTtsText, speakTtsText, ttsHash } from "./ttsKey";

export type TtsJobKind = "segment" | "word" | "praise";

export interface TtsJob {
  hash: string;
  text: string;
  lessonNo: number;
  kind: TtsJobKind;
}

const PARTNERS: (string | undefined)[] = [undefined, "haru", "riko", "kiko", "birimo"];

/** 1 つの レッスンの 文（seen に ある ハッシュは のぞく。seen に ついかする） */
export function lessonTtsJobs(lesson: TimelineLesson, seen: Set<string> = new Set()): TtsJob[] {
  const out: TtsJob[] = [];
  const add = (text: string, kind: TtsJobKind) => {
    const hash = ttsHash(text);
    if (!hash || seen.has(hash) || !/[\p{L}\p{N}]/u.test(text)) return;
    seen.add(hash);
    out.push({ hash, text, lessonNo: lesson.lessonNo, kind });
  };
  for (const partner of PARTNERS) {
    for (const seg of buildTeacherTimeline(lesson, { partner }).segments) add(segmentTtsText(seg), "segment");
  }
  const words = [
    ...lesson.vocab.map((v) => v.en),
    ...lesson.school.expressions.map((e) => e.en),
    ...lesson.tpr.map((t) => t.en),
    ...(lesson.conversation?.lines ?? []).map((l) => l.en),
    ...lesson.phonics.words,
  ].filter((w) => w && /[A-Za-z]/.test(w) && !/[～〜＿]|__/.test(w));
  for (const w of words) {
    add(itemTtsText(w), "word"); // タップで きく（speakItem）
    add(speakTtsText(w, "en"), "word"); // カード・お手本（speak）。たいてい 上と 同じ
  }
  return out;
}

/** ぜんぶの レッスンの 文（レッスンの じゅんばん。ほめことばは さいしょ） */
export function allTtsJobs(lessons: readonly TimelineLesson[]): TtsJob[] {
  const seen = new Set<string>();
  const out: TtsJob[] = [];
  const first = lessons[0]?.lessonNo ?? 1;
  for (const p of PRAISE_EN) {
    const text = speakTtsText(p, "en");
    const hash = ttsHash(text);
    if (seen.has(hash)) continue;
    seen.add(hash);
    out.push({ hash, text, lessonNo: first, kind: "praise" });
  }
  for (const l of lessons) out.push(...lessonTtsJobs(l, seen));
  return out;
}

/** ElevenLabs が 数える 文字数（送る 文字の 数） */
export const ttsChars = (text: string) => [...text].length;
