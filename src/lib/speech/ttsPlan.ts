/**
 * run15 D: 前もって 音声を つくる 文の 一覧（レッスンの じゅんばん）。
 *  1. 先生の 授業の セグメント（listen-first の タイムライン。会話の あいて 4 人 ＋ なし の ちがいも ぜんぶ）
 *  2. ことば・表現・TPR・会話の 文・フォニックスの ことば（タップで きく・カード・お手本）
 *  3. 「いってみよう」の ほめことば（どの レッスンでも つかう。L1 に ふくめる）
 * 同じ 文（ハッシュ）は 1 回だけ。ブラウザに 依存しない（tests/tts-key.test.ts）。
 */
import { buildTeacherTimeline, type TimelineLesson } from "@/lib/teacher/timeline";
import { PRAISE_EN } from "./speakCheck";
import { itemTtsText, sameSoundTexts, segmentTtsText, speakTtsText, ttsHash } from "./ttsKey";
import { speechSentences } from "./voice";
import { conversationTtsLines, pickConversationPartner } from "@/lib/conversation/engine";
import type { LessonConversation } from "@/lib/domain/types";

/** recap・library・yearly = 改善ループ 23: レッスンの そとの 文（ttsExtra.ts） */
export type TtsJobKind = "segment" | "word" | "praise" | "conversation" | "recap" | "library" | "yearly";
/** 授業の 声の あとに つくる もの（「そろった レッスン」の 数に 入れない） */
export const LATER_KINDS: ReadonlySet<TtsJobKind> = new Set(["conversation", "recap", "library", "yearly"]);

/** sentences = speakSentences で よむ 行（まるごとの mp3 が 計画に なければ 文ごとに わけて つくる） */
export interface ExtraTtsLine { text: string; lessonNo: number; kind: TtsJobKind; sentences?: boolean }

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
  // 改善ループ 22: かいわ（ロールプレイ）の あいての 文。run20 の 台本は conversation.lines に ない ので、
  // L1〜L1098 でも かいわ だけ ぜんぶ ブラウザの 声 だった（scripts/loop22-robotvoice.ts）。文ごとに（speakSentences と おなじ わけかた）
  const conv = (lesson as { conversation?: unknown }).conversation as LessonConversation | null | undefined;
  if (conv?.aiTask) {
    for (const line of conversationTtsLines(conv, pickConversationPartner(lesson.lessonNo, conv), lesson.lessonNo)) {
      for (const s of speechSentences(line, "en")) add(speakTtsText(s, "en"), "conversation");
    }
  }
  return out;
}

/**
 * ぜんぶの レッスンの 文（レッスンの じゅんばん。ほめことばは さいしょ）。extra = その レッスンの あとに 入れる レッスンの そとの 文。
 * 改善ループ 32: まえは としょかん（L1）と かいわ（L27）の どちらでも つかう 文が、さきに 出る「としょかん」の ものに なり、
 * あとまわしに されて L27 の かいわの「What can you do?」など 21 文の 声が ぬけた → どの 文も、レッスンで つかうなら レッスンの もの。
 */
export function allTtsJobs(lessons: readonly TimelineLesson[], extra: readonly ExtraTtsLine[] = []): TtsJob[] {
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
  const extraOf = new Map<number, ExtraTtsLine[]>();
  for (const e of extra) { const a = extraOf.get(e.lessonNo); if (a) a.push(e); else extraOf.set(e.lessonNo, [e]); }
  const own = lessons.map((l) => lessonTtsJobs(l, seen));
  for (const [i, l] of lessons.entries()) {
    out.push(...own[i]!);
    for (const e of extraOf.get(l.lessonNo) ?? []) {
      const whole = speakTtsText(e.text, "en");
      if (seen.has(ttsHash(whole))) continue;
      for (const text of e.sentences ? speechSentences(e.text, "en").map((s) => speakTtsText(s, "en")) : [whole]) {
        const hash = ttsHash(text);
        if (!hash || seen.has(hash) || !/[\p{L}\p{N}]/u.test(text)) continue;
        // 改善ループ 30: 画面は おなじ よみかたの 声を つかう（ttsAudio の ttsUrlNow）ので つくらない
        if (sameSoundTexts(text).some((t) => seen.has(ttsHash(t)))) continue;
        seen.add(hash);
        out.push({ hash, text, lessonNo: l.lessonNo, kind: e.kind });
      }
    }
  }
  return out;
}

/** ElevenLabs が 数える 文字数（送る 文字の 数） */
export const ttsChars = (text: string) => [...text].length;
