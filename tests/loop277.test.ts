/**
 * 改善ループ 277（声 0）: 5 かいめの ランダム QA（24 レッスン）
 *  - L375 s10: マイクが「She goes.」まで ふくめた 4つの 文を うけいれる（ボード「she goes」）
 *  - L224／L229／L284 s10: エマせんせいが いう じゅんばんで いうと OK（ボードの じゅんばんを そろえた）
 *  - 字幕: L625 s6 の 話し手・L688／L826／L1126／L456 の ことばを レッスンの ほかと おなじに
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
import { buildTeacherTimeline } from "@/lib/teacher/timeline";
import { matchSpeechAny } from "@/lib/speech/speechMatch";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS } from "../scripts/loop277-content.mjs";

type Seg = { say: string; subtitleJa?: string; kind?: string; speakTarget?: string; speakAlts?: string[] };
const lesson = (n: number) => getLesson(n) as unknown as { teacher: { segments: Seg[] } };
const phonicsTurn = (n: number, si: number) => {
  const say = lesson(n).teacher.segments[si].say;
  const tl = buildTeacherTimeline(getLesson(n) as never) as unknown as { segments: Seg[] };
  const s = tl.segments.find((x) => x.kind === "phonics" && x.say.startsWith(say.slice(0, 30)));
  if (!s) throw new Error(`L${n} s${si} が timeline に ない`);
  return s;
};

describe("ループ 277", () => {
  it.each([
    [375, "He gets. She washes. He studies. She goes."],
    [375, "She goes."],
    [224, "Crowd, growl, howl, power!"],
    [229, "Soy, oyster, cowboy, annoy!"],
    [284, "Dry, shy, lady, pony."],
  ])("L%i s10: いわれた とおり「%s」と いうと OK", (n, heard) => {
    const s = phonicsTurn(n, 10);
    expect(s.speakTarget).toBeTruthy();
    expect(matchSpeechAny(s.speakTarget!, s.speakAlts, [heard]).ok).toBe(true);
  });

  it("L375／L224／L229／L284 s10 の 声は ボードの ことばで かわらない", () => {
    // ボードの ことばは ぜんぶ say に ある か、まえと おなじ ラベル（-s -es -ies）だけ が つく
    expect(phonicsTurn(375, 10).say).toBe(`${lesson(375).teacher.segments[10].say} -s. -es. -ies.`);
    for (const n of [224, 229, 284]) expect(phonicsTurn(n, 10).say).toBe(lesson(n).teacher.segments[10].say);
  });

  it("字幕は レッスンの ほかと おなじ ことば", () => {
    expect(lesson(625).teacher.segments[6].subtitleJa).toContain("みてみて！」 リコちゃん「なんて かいて あったの？」");
    expect(lesson(688).teacher.segments[20].subtitleJa).toContain("「まだ たしかとは いえない。」「もう いちど ためす ひつようが ある。」");
    expect(lesson(826).teacher.segments[20].subtitleJa).toContain("うん、はっきり きこえるよ！");
    expect(lesson(1126).teacher.segments[16].subtitleJa).toContain("きょうの 文「早く 出た ほうが よくない？」");
    expect(lesson(456).teacher.segments[1].subtitleJa).toContain("あたたかい ミルクを のみました。");
  });

  it("スクリプトは 字幕 と ボードだけ（声 0）", () => {
    for (const [, path] of OPS as [number, string, unknown, unknown][]) expect(path).toMatch(/\.(subtitleJa|slide\.items)$/);
  });
});
