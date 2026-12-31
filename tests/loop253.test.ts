/**
 * 改善ループ 253（声 0）
 *  - フォニックスの「Your turn! Can it fly? What is it?」で 先生が いう 英語が 黒板の はじめ 3 つと ちがう とき、
 *    マイクの めあては 先生が いった 英語（askedTurnTarget）。黒板で もう とおる ものは いままでどおり。
 *  - ランダム 14 の 字幕 4 か所（scripts/loop253-content.mjs）
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
import { buildTeacherTimeline } from "@/lib/teacher/timeline";
import { speakTargetOf } from "@/lib/teacher/listenFirst";
import { matchSpeechAny } from "@/lib/speech/speechMatch";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS } from "../scripts/loop253-content.mjs";

type Seg = { kind: string; say: string; speakTarget?: string; speakAlts?: string[] };
const asked = (say: string) => /your turn[!.,]?\s*(.*)$/i.exec(say)?.[1]?.trim() ?? "";
const phTurns = (n: number) =>
  (buildTeacherTimeline(getLesson(n)! as never).segments as Seg[]).filter((s) => s.kind === "phonics" && s.speakTarget && /your turn/i.test(s.say));

describe("ループ 253: フォニックスの Your turn の マイク = 先生が いった 英語", () => {
  it("いわれた とおりに いうと とおる（まえは もういちど）", () => {
    for (const n of [383, 741, 743, 851, 891, 892, 894, 987, 989, 1034, 1048, 1137, 1138]) {
      const s = phTurns(n).find((x) => asked(x.say) && /[a-z]/i.test(asked(x.say)))!;
      expect(s, `L${n}`).toBeTruthy();
      expect(matchSpeechAny(s.speakTarget!, s.speakAlts, [asked(s.say)]).ok, `L${n} ${s.speakTarget}`).toBe(true);
    }
    expect(phTurns(741).some((s) => s.speakTarget === "Can it fly? What is it?")).toBe(true);
  });
  it("黒板で もう とおる もの・いいかたの 指示・おとの しるしは 黒板の まま", () => {
    const seg = (say: string, items: string[]) => ({ kind: "phonics", say, pauseMs: 3000, slide: { title: "", items } }) as never;
    // 黒板の はじめ 3 つで とおる → いままでどおり
    expect(speakTargetOf(seg("Your turn! shut, shin, shot, mash!", ["shut", "shin", "shot", "mash"]))).toBe("shut. shin. shot.");
    // いいかたの 指示
    expect(speakTargetOf(seg("Clap on the strong word! Your turn! Clap and say!", ["Canada", "America", "Italy"]))).toBe("Canada. America. Italy.");
    // おとの しるし
    expect(speakTargetOf(seg("Your turn! -ity.", ["equality", "diversity", "curiosity", "-ity"]))).toBe("equality. diversity. curiosity.");
    // 黒板に ない ことば だけ → 黒板
    expect(speakTargetOf(seg("Your turn! Ship. Shop.", ["wedge", "ledge", "ridge"]))).toBe("wedge. ledge. ridge.");
    // phonics いがいは かわらない
    expect(speakTargetOf({ kind: "repeat", say: "Your turn! Can it fly? What is it?", pauseMs: 3000, slide: { title: "", items: ["What is it", "Where does it live"] } } as never)).toBe(
      "What is it. Where does it live.",
    );
  });
  it("字幕 4 こ・もう はいって いる", () => {
    const all = OPS as [number, string, string, string][];
    expect(all.length).toBe(4);
    for (const [n, path, , to] of all) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      let v: any = getLesson(n);
      for (const k of path.split(".")) v = v?.[k];
      expect(v, `L${n} ${path}`).toContain(to);
      expect(path).toMatch(/subtitleJa$/);
    }
  });
});
