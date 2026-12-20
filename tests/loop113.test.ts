/**
 * 改善ループ 113: 内容レビューの 1票の のこり（quiz 2・tts 13）。
 *  - 便名は 2けたずつ よむ（Flight 205 = two oh five）。声だけ。クイズで two hundred five と くらべる 文は そのまま
 *  - 行 まるごとの ト書き（L607）は 声に しない。かいわの「みんな エマ先生の 声か」の かずにも 入れない
 *  - L450 live（ライブの）と L791 live（すむ）が おなじ 声だった → L450 は live show
 *  - L1184 mumble mumble → Mmf（台本と おなじ）・L1115 よほう・L662 scope の tip
 */
import { describe, expect, it } from "vitest";
import { LESSONS } from "@/lib/curriculum";
import { cleanForSpeech, flightNumberWords } from "@/lib/speech/voice";
import { speakTtsText, ttsHash } from "@/lib/speech/ttsKey";
import { lessonTtsJobs } from "@/lib/speech/ttsPlan";
import type { TimelineLesson } from "@/lib/teacher/timeline";

const lesson = (n: number) => LESSONS.find((l) => l.lessonNo === n)!;
const json = (n: number) => JSON.stringify(lesson(n));

describe("ループ 113: 便名の よみ", () => {
  it("2けたずつ", () => {
    expect(flightNumberWords("205")).toBe("two oh five");
    expect(flightNumberWords("318")).toBe("three eighteen");
    expect(flightNumberWords("760")).toBe("seven sixty");
    expect(flightNumberWords("1120")).toBe("eleven twenty");
    expect(flightNumberWords("1100")).toBe("eleven hundred");
    expect(flightNumberWords("1005")).toBe("ten oh five");
    expect(flightNumberWords("442")).toBe("four forty-two");
  });

  it("かいわの 声は two oh five・字幕は そのまま", () => {
    expect(cleanForSpeech("Ding, dong! Flight 205 is now boarding at gate 23B. Did you hear that?"))
      .toBe("Ding, dong! Flight two oh five is now boarding at gate 23B. Did you hear that?");
    expect(cleanForSpeech("And where does Flight 1120 leave from?")).toBe("And where does Flight eleven twenty leave from?");
    expect(json(994)).toContain("Flight 205 leaves at 10:45.");
  });

  it("two hundred five と くらべる クイズは こたえを いわない", () => {
    const q = "Quiz time! How do we read Flight 205? A, flight two hundred five. B, flight two oh five. Think!";
    expect(cleanForSpeech(q)).toContain("Flight 205?");
  });

  it("L991〜L998 の 声の 計画に「Flight 205」の まま の 文が ない", () => {
    for (let n = 991; n <= 998; n++) {
      for (const j of lessonTtsJobs(lesson(n) as unknown as TimelineLesson)) {
        if (j.kind === "segment") continue; // 先生の 声は もう ことばで かいて ある
        if (/hundred/i.test(j.text)) continue;
        expect(j.text, `L${n}`).not.toMatch(/Flight \d/);
      }
    }
  });
});

describe("ループ 113: ト書きの 行", () => {
  it("L607 の ト書きは 声に しない", () => {
    const line = "(Birimo is talking, but there is no sound.)";
    expect(json(607)).toContain(line);
    expect(cleanForSpeech(line)).toBe("");
    expect(ttsHash(speakTtsText(line))).toBe("");
    expect(lessonTtsJobs(lesson(607) as unknown as TimelineLesson).some((j) => /no sound\.$/.test(j.text) && /^Birimo is talking/.test(j.text))).toBe(false);
  });

  it("(whispering) は まえから よまない", () => {
    expect(cleanForSpeech("(whispering) The bus leaves at nine.")).toBe("The bus leaves at nine.");
  });
});

describe("ループ 113: ことば", () => {
  it("L450 の live は live show（L791 の live＝すむ と おなじ 声に ならない）", () => {
    const v450 = lesson(450).vocab.map((v) => v.en);
    const v791 = lesson(791).vocab.map((v) => v.en);
    expect(v450).toContain("live show");
    expect(v450).not.toContain("live");
    expect(v791).toContain("live");
  });

  it("L1184 は Mmf（台本と おなじ）", () => {
    expect(json(1184)).not.toContain("mumble mumble");
    expect(json(1184)).toContain("Oops, my mouth is full of pancake! Mmf, what's your mmf season?");
  });

  it("L1115 forecast と weather report が おなじ こたえに 見えない・L662 scope", () => {
    expect(lesson(1115).vocab.find((v) => v.en === "forecast")?.ja).toBe("よほう（これからの よそう）");
    expect(json(662)).toContain("scope は「みる・しらべる どうぐ」");
  });
});
