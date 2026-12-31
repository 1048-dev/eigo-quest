/**
 * 改善ループ 255（声 0）
 *  - TPR の「Bow and say thank you.」「Hold hands and say, Together!」で、子どもが「thank you」「Together!」だけ いっても いえた に する
 *    （tprSayPhrase に「＜うごき＞ and say」・36 か所）。めいれい ぜんぶを いっても いままで どおり とおる。
 *  - L1017 の ツアーを えらぶ ばんは じぶんの こたえ（ownAnswer）＋ ランダム 14 の 字幕 2（scripts/loop255-content.mjs）
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
import { buildTeacherTimeline } from "@/lib/teacher/timeline";
import { tprSayPhrase } from "@/lib/teacher/listenFirst";
import { matchSpeechAny } from "@/lib/speech/speechMatch";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS } from "../scripts/loop255-content.mjs";

type Seg = { kind: string; say: string; speakTarget?: string; speakAlts?: string[] };
const segs = (n: number) => buildTeacherTimeline(getLesson(n)! as never).segments as Seg[];
const tpr = (n: number, target: string) => segs(n).find((s) => s.kind === "tpr" && s.speakTarget === target)!;

describe("ループ 255: TPR の ＜うごき＞ and say ○○ は ○○ だけ でも とおる", () => {
  it("ことばだけ・めいれい ぜんぶ どちらも とおる", () => {
    const cases: [number, string, string][] = [
      [1170, "Hold hands and say, Together!", "together"],
      [1192, "Jump out and say, Surprise!", "surprise"],
      [995, "Bow and say thank you.", "thank you"],
      [35, "Stand up and say hello.", "hello"],
      [1072, "Shrug and say, I'm not sure!", "I'm not sure"],
    ];
    for (const [n, target, heard] of cases) {
      const s = tpr(n, target);
      expect(s, `L${n} ${target}`).toBeTruthy();
      expect(matchSpeechAny(s.speakTarget!, s.speakAlts, [heard]).ok, `L${n} ${heard}`).toBe(true);
      expect(matchSpeechAny(s.speakTarget!, s.speakAlts, [target]).ok, `L${n} full`).toBe(true);
    }
  });
  it("じぶんの ことば（your riddle・the topic）は なし・Say ではじまる ものは いままで どおり", () => {
    expect(tprSayPhrase("Stand up and say your riddle.")).toBeUndefined();
    expect(tprSayPhrase("Stand up and say the topic.")).toBeUndefined();
    expect(tprSayPhrase("Raise your hand and answer.")).toBeUndefined();
    expect(tprSayPhrase("Stand up.")).toBeUndefined();
    expect(tprSayPhrase("Say thank you.")).toBe("thank you.");
    expect(tprSayPhrase("Say thank you and bow.")).toBe("thank you.");
  });
  it("L1017 の ツアーを えらぶ ばん: きまった めあて なし", () => {
    const all = OPS as [number, string, unknown, unknown][];
    expect(all.some(([l, p]) => l === 1017 && p.endsWith("ownAnswer"))).toBe(true);
    const s = segs(1017).find((x) => /Pick one tour/.test(x.say))!;
    expect(s.speakTarget).toBeUndefined();
  });
  it("字幕 2 こ（L978・L1000）・もう はいって いる", () => {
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
