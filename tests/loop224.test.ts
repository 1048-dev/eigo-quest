/**
 * 改善ループ 224: QA（マイクで ほんとうに いえた に なるか）で 見つけた なおし
 *  1. phonics の 黒板の「おとの しるし」（sh・-nd・st・/dʒ/・i_e・geo）は マイクの めあてに しない。
 *     ブラウザの 認識は これを ことばと して 書かないので、ただしく いっても「もういちど」だった（phonics の めあて 2,362 の うち 511）。
 *     しるし だけの 黒板は マイク なし（まち時間）。
 *  2. 「How are you today?」に じぶんの きもちで こたえる ばん（L122）で「I'm fine.」「I'm great.」も いえた に する。
 */
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
import { isPhonemeNotation, isSoundLabel, speakAltsOf, type ListenSegment } from "@/lib/teacher/listenFirst";
import { buildTeacherTimeline } from "@/lib/teacher/timeline";
import { matchSpeechAny } from "@/lib/speech/speechMatch";

const segsOf = (n: number) => buildTeacherTimeline(getLesson(n)! as never).segments;
const seg = (say: string, items: string[], kind = "repeat") =>
  ({ kind, lang: "en", say, subtitleEn: say, pauseMs: 4000, slide: { title: "", items } }) as unknown as ListenSegment;

describe("ループ 224", () => {
  it("おとの しるしを みわける（ふつうの ことばは しるしで ない）", () => {
    for (const t of ["sh", "-nd", "st", "/dʒ/", "i_e", "s", "'ll", "n't"]) expect(isSoundLabel(t, [], "phonics"), t).toBe(true);
    expect(isSoundLabel("geo", ["geo", "geothermal", "geopark"], "phonics")).toBe(true);
    for (const t of ["sun", "ship", "I", "A", "go", "Hmm", "Mr", "It will rain."]) expect(isSoundLabel(t, ["sun", "ship"], "phonics"), t).toBe(false);
    expect(isPhonemeNotation("/jʊr/")).toBe(true);
    expect(isPhonemeNotation("he/she")).toBe(false);
  });

  it("phonics の マイクの めあてに おとの しるしが のこって いない（1,200 レッスン）", () => {
    const bad: string[] = [];
    for (let w = 1; w <= 40; w++) {
      const data = JSON.parse(readFileSync(`content/curriculum/worlds/world-${String(w).padStart(2, "0")}.json`, "utf8"));
      for (const l of data.lessons) {
        for (const s of buildTeacherTimeline(l).segments) {
          if (s.kind !== "phonics" || s.focus || !s.speakTarget) continue;
          const board = s.slide.items;
          const parts = s.speakTarget.split(/(?<=[.!?])\s+/).map((p) => p.replace(/[.!?]+$/, ""));
          if (parts.some((p) => isSoundLabel(p, board, "phonics"))) bad.push(`L${l.lessonNo} #${s.index} ${s.speakTarget}`);
        }
      }
    }
    expect(bad).toEqual([]);
  });

  it("L933 の geo は めあてに しない・ことばを いえば いえた", () => {
    const s = segsOf(933).find((x) => x.kind === "phonics" && x.speakTarget)!;
    expect(s.speakTarget).not.toMatch(/^geo\./);
    expect(matchSpeechAny(s.speakTarget!, s.speakAlts, ["Geothermal. Geopark. Geoglyph."]).ok).toBe(true);
  });

  it("How are you の じぶんの きもち: I'm fine. ／ I'm great. も いえた（L122）", () => {
    const s = segsOf(122).find((x) => x.speakAlts?.includes("I'm good."))!;
    expect(s).toBeTruthy();
    for (const say of ["I'm good.", "I'm fine.", "I'm great.", "I'm sleepy."]) expect(matchSpeechAny(s.speakTarget!, s.speakAlts, [say]).ok, say).toBe(true);
    // 先生の しつもんを くりかえす だけ では いえた に しない（ループ 202）
    expect(matchSpeechAny(s.speakTarget!, s.speakAlts, ["How are you?"]).ok).toBe(false);
  });

  it("きもちの こたえ では ない えらぶ こたえには たさない", () => {
    expect(speakAltsOf(seg("Your turn! It will be sunny. It will rain.", ["It will be sunny.", "It will rain."]))).toEqual(["It will be sunny.", "It will rain."]);
  });
});
