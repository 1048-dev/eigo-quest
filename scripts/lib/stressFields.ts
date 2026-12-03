/**
 * run19 P7: 強勢・間の しるし（toGETHer ‖・EL-e-phant）を 出しては いけない レッスンの 欄。
 * scripts/run19-stress.ts（かきかえ）と check:data の「stress」（見はり）で つかう。
 *
 * lang: "en" = 読み上げ・英語の 字幕・黒板（ふつうの 英語に）／ "ja" = 日本語の せつめい（ふつうの つづり ＋（to・「geth」・er））
 * phonics.focus / phonics.words は 問題の キー（ここには しるしは ない。ある ときは check で 見つかる）
 */
import type { LessonDef } from "../../src/lib/domain/types";

export interface StressField { path: string; lang: "en" | "ja"; value: string; set: (v: string) => void }

export function lessonStressFields(lesson: LessonDef): StressField[] {
  const out: StressField[] = [];
  const add = (p: string, lang: "en" | "ja", get: () => string | undefined, set: (v: string) => void) => {
    const v = get();
    if (typeof v === "string") out.push({ path: p, lang, value: v, set });
  };
  const arr = (p: string, lang: "en" | "ja", xs: string[] | undefined) => xs?.forEach((_, i) => add(`${p}[${i}]`, lang, () => xs[i], (v) => { xs[i] = v; }));

  add("teacherScript", "en", () => lesson.teacherScript, (v) => { lesson.teacherScript = v; });
  arr("phonics.sounds", "en", lesson.phonics.sounds);
  arr("phonics.focus", "en", lesson.phonics.focus);
  arr("phonics.words", "en", lesson.phonics.words);
  add("phonics.tipJa", "ja", () => lesson.phonics.tipJa, (v) => { lesson.phonics.tipJa = v; });
  add("school.topic", "ja", () => lesson.school.topic, (v) => { lesson.school.topic = v; });
  add("school.grammar", "ja", () => lesson.school.grammar, (v) => { lesson.school.grammar = v; });
  arr("school.testPoints", "ja", lesson.school.testPoints);
  arr("recap.highlightsJa", "ja", lesson.recap?.highlightsJa);
  lesson.school.expressions.forEach((e, i) => add(`school.expressions[${i}].en`, "en", () => e.en, (v) => { e.en = v; }));
  lesson.vocab.forEach((e, i) => add(`vocab[${i}].en`, "en", () => e.en, (v) => { e.en = v; }));
  lesson.tpr.forEach((e, i) => add(`tpr[${i}].en`, "en", () => e.en, (v) => { e.en = v; }));
  lesson.conversation?.lines.forEach((l, i) => add(`conversation.lines[${i}].en`, "en", () => l.en, (v) => { l.en = v; }));
  lesson.teacher?.segments.forEach((s, i) => {
    const p = `teacher.segments[${i}]`;
    add(`${p}.say`, "en", () => s.say, (v) => { s.say = v; });
    add(`${p}.subtitleEn`, "en", () => s.subtitleEn, (v) => { s.subtitleEn = v; });
    add(`${p}.subtitleJa`, "ja", () => s.subtitleJa, (v) => { s.subtitleJa = v; });
    if (s.slide) {
      const slide = s.slide;
      add(`${p}.slide.title`, "en", () => slide.title, (v) => { slide.title = v; });
      arr(`${p}.slide.items`, "en", slide.items);
    }
  });
  return out;
}
