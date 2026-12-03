/**
 * run19 P5: レッスンの データの うち「子どもが 画面で 見る 日本語」の 欄。
 * scripts/run19-kana.ts（漢字 → ひらがな）と scripts/lib/dataCheck.ts（L1〜400 に 漢字が ないか）で つかう。
 * 入れない 欄: school.grade / school.grammar（保護者・先生むけ）、teacher.segments[].say（声だけ。字幕は subtitleJa）、teacherScript（声だけ）。
 */
import type { LessonDef } from "../../src/lib/domain/types";

/** 小1・小2 = L1〜400（BRIEF run19）。ここまでの 子どもむけの 日本語には 漢字を つかわない */
export const KIDS_JA_MAX_LESSON = 400;

export interface StrRef { path: string; get: () => string; set: (v: string) => void }

export function kidsJaStrings(l: LessonDef): StrRef[] {
  const out: StrRef[] = [];
  const add = <T extends object>(obj: T | undefined, key: keyof T & string, p: string) => {
    if (!obj || typeof obj[key] !== "string") return;
    out.push({ path: p, get: () => obj[key] as unknown as string, set: (v) => { (obj as Record<string, unknown>)[key] = v; } });
  };
  add(l, "titleJa", "titleJa");
  add(l.school, "topic", "school.topic");
  l.school.expressions.forEach((e, i) => add(e, "ja", `school.expressions[${i}].ja`));
  l.school.testPoints.forEach((_, i) => out.push({ path: `school.testPoints[${i}]`, get: () => l.school.testPoints[i], set: (v) => { l.school.testPoints[i] = v; } }));
  l.tpr.forEach((t, i) => { add(t, "ja", `tpr[${i}].ja`); add(t, "action", `tpr[${i}].action`); });
  l.vocab.forEach((v, i) => add(v, "ja", `vocab[${i}].ja`));
  add(l.phonics, "tipJa", "phonics.tipJa");
  const c = l.conversation;
  if (c) {
    add(c, "sceneJa", "conversation.sceneJa");
    c.lines.forEach((x, i) => add(x, "ja", `conversation.lines[${i}].ja`));
    add(c.aiTask, "goalJa", "conversation.aiTask.goalJa");
  }
  (l.recap?.highlightsJa ?? []).forEach((_, i) => out.push({ path: `recap.highlightsJa[${i}]`, get: () => l.recap!.highlightsJa[i], set: (v) => { l.recap!.highlightsJa[i] = v; } }));
  (l.teacher?.segments ?? []).forEach((s, i) => {
    add(s, "subtitleJa", `teacher.segments[${i}].subtitleJa`);
    if (s.slide) add(s.slide, "title", `teacher.segments[${i}].slide.title`);
    // 字幕が ない 日本語の セグメントは say が そのまま 字幕に なる（src/lib/teacher/timeline.ts）
    if (s.subtitleJa === undefined && s.lang !== "en") add(s, "say", `teacher.segments[${i}].say`);
  });
  return out;
}
