/**
 * 改善ループ 254（声 0）
 *  - TPR の「Say thank you.」「Say "Oh no!" sadly.」で、子どもが「thank you」「Oh no!」だけ いっても いえた に する（tprSayPhrase）。
 *    めいれい ぜんぶを いっても いままで どおり とおる。
 *  - Your turn の じぶんの こたえ 2 か所（L667・L987 ownAnswer）＋ ランダム 14（scripts/loop254-content.mjs）
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
import { buildTeacherTimeline } from "@/lib/teacher/timeline";
import { tprSayPhrase } from "@/lib/teacher/listenFirst";
import { matchSpeechAny } from "@/lib/speech/speechMatch";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS } from "../scripts/loop254-content.mjs";

type Seg = { kind: string; say: string; speakTarget?: string; speakAlts?: string[] };
const segs = (n: number) => buildTeacherTimeline(getLesson(n)! as never).segments as Seg[];
const tpr = (n: number, target: string) => segs(n).find((s) => s.kind === "tpr" && s.speakTarget === target)!;

describe("ループ 254: TPR の Say ○○ は ○○ だけ でも とおる", () => {
  it("ことばだけ・めいれい ぜんぶ どちらも とおる", () => {
    const cases: [number, string, string][] = [
      [37, "Say thank you.", "thank you"],
      [653, 'Say "Oh no!" sadly.', "oh no"],
      [597, "Say thank you and bow.", "thank you"],
      [726, "Say Shh! with your finger.", "shh"],
      [1057, "Say slowly, Check... your... sources!", "check your sources"],
      [766, "Say, I'm free! Jump up high.", "I'm free"],
    ];
    for (const [n, target, heard] of cases) {
      const s = tpr(n, target);
      expect(s, `L${n} ${target}`).toBeTruthy();
      expect(matchSpeechAny(s.speakTarget!, s.speakAlts, [heard]).ok, `L${n} ${heard}`).toBe(true);
      expect(matchSpeechAny(s.speakTarget!, s.speakAlts, [target]).ok, `L${n} full`).toBe(true);
    }
  });
  it("じぶんの ことば・Say いがいは なし", () => {
    expect(tprSayPhrase("Say your name.")).toBeUndefined();
    expect(tprSayPhrase("Say the answer.")).toBeUndefined();
    expect(tprSayPhrase("Say R, then L!")).toBeUndefined();
    expect(tprSayPhrase("Stand up.")).toBeUndefined();
    expect(tprSayPhrase("Say hello in a big voice.")).toBe("hello.");
    expect(tpr(62, "Say your name.").speakAlts).toBeUndefined();
  });
  it("じぶんの こたえ（ownAnswer）: L667・L987 は きまった めあて なし", () => {
    const all = OPS as [number, string, unknown, unknown][];
    for (const n of [667, 987]) {
      expect(all.some(([l, p]) => l === n && p.endsWith("ownAnswer"))).toBe(true);
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      expect((getLesson(n) as any).teacher.segments[17].ownAnswer).toBe(true);
    }
    const s = segs(987).find((x) => /morning steps/.test(x.say))!;
    expect(s.speakTarget).toBeUndefined();
  });
  it("字幕 2 こ（L464・L459）・もう はいって いる", () => {
    const subs = (OPS as [number, string, string, string][]).filter(([, p]) => p.endsWith("subtitleJa"));
    expect(subs.length).toBe(2);
    for (const [n, path, , to] of subs) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      let v: any = getLesson(n);
      for (const k of path.split(".")) v = v?.[k];
      expect(v, `L${n} ${path}`).toContain(to);
    }
  });
});
