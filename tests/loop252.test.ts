/**
 * 改善ループ 252（声 0）: フォニックスの「Your turn! ○○. ○○. ○○.」で、先生が いった とおりに いうと「もういちど」だった ところ
 *  - 黒板の ならびを かえる／先生が いう ことばを 黒板に たす（19 か所・ことばは ぜんぶ say に ある → 声は かわらない）
 *  - 黒板に おなじ ことばが 2 回（Thanks to you ／ thanks to YOU…）→ マイクの こたえは 1 回だけ（speakTargetOf）
 */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
import { buildTeacherTimeline, withoutStressMarkup } from "@/lib/teacher/timeline";
import { speakTargetOf } from "@/lib/teacher/listenFirst";
import { matchSpeechAny } from "@/lib/speech/speechMatch";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS } from "../scripts/loop252-content.mjs";

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9' ]/g, " ").replace(/\s+/g, " ").trim();
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const asked = (say: string) => /your turn[!.,]?\s*(.*)$/i.exec(say)![1];

describe("ループ 252: フォニックスの Your turn の マイク", () => {
  const all = OPS as [number, string, string | null, unknown][];
  const ops = all.filter(([, p]) => /\.slide\.items$/.test(p)) as [number, string, null, string[]][];
  it("21 こ（黒板 19・L700 ownAnswer・L471 字幕）・もう はいって いる", () => {
    expect(all.length).toBe(21);
    expect(ops.length).toBe(19);
    for (const [n, path, from, to] of all) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      let v: any = getLesson(n);
      for (const k of path.split(".")) v = v?.[k];
      if (from === null) expect(v, `L${n} ${path}`).toEqual(to);
      else expect(v, `L${n} ${path}`).toContain(to);
    }
  });
  it("黒板の ことばは ぜんぶ 先生の say に ある・先生が いった とおりに いえば いえた", () => {
    for (const [n, path] of ops) {
      const i = Number(path.split(".")[2]);
      const seg = withoutStressMarkup(getLesson(n)!.teacher!.segments[i]);
      const say = ` ${norm(seg.say)} `;
      for (const it of (seg.slide!.items as string[]).slice(0, 3)) if (/[a-z]{2}/i.test(it) && !/\d/.test(it) && !it.startsWith("-") && !it.startsWith("/")) expect(say, `L${n} ${it}`).toContain(` ${norm(it)} `);
      const tl = (buildTeacherTimeline(getLesson(n)! as never).segments as { kind: string; say: string; subtitleJa?: string; speakTarget?: string; speakAlts?: string[] }[]).find(
        (s) => s.kind === "phonics" && s.subtitleJa === seg.subtitleJa && s.speakTarget,
      )!;
      expect(matchSpeechAny(tl.speakTarget!, tl.speakAlts, [asked(seg.say)]).ok, `L${n} ${tl.speakTarget}`).toBe(true);
    }
  });
  it("おなじ ことばが 2 回 ある 黒板 → めあては 1 回", () => {
    expect(speakTargetOf({ kind: "phonics", say: "Your turn! Thanks to YOU.", pauseMs: 3000, slide: { title: "", items: ["Thanks to you", "thanks to YOU…"] } } as never)).toBe("Thanks to you.");
    for (const n of [1135, 1195, 1197, 1198, 1199, 1200]) {
      const segs = buildTeacherTimeline(getLesson(n)! as never).segments as { kind: string; say: string; speakTarget?: string; speakAlts?: string[] }[];
      const s = segs.find((x) => x.kind === "phonics" && x.speakTarget && /your turn/i.test(x.say))!;
      expect(matchSpeechAny(s.speakTarget!, s.speakAlts, [asked(s.say)]).ok, `L${n} ${s.speakTarget}`).toBe(true);
    }
  });
});
