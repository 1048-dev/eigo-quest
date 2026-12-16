/**
 * 改善ループ 36:
 *  - 「I want to be a baker. Because I like bread.」は 学校の テストで まちがい → 1つの 文に する
 *  - 「Say, Hello!」の ような めいれいに “ ” を つける
 *  - どちらも 声（mp3 の 名前）は まえの まま（あたらしい 声を つくらない）
 */
import { describe, expect, it } from "vitest";
import { LESSONS } from "@/lib/curriculum";
import { speakTtsText, ttsHash } from "@/lib/speech/ttsKey";
import { asRecorded, speechSentences } from "@/lib/speech/voice";

function strings(v: unknown, out: string[] = []): string[] {
  if (typeof v === "string") out.push(v);
  else if (Array.isArray(v)) for (const x of v) strings(x, out);
  else if (v && typeof v === "object") for (const x of Object.values(v)) strings(x, out);
  return out;
}
const all = LESSONS.flatMap((l) => strings(l));

describe("Because の 文（ループ 36）", () => {
  it("じぶんから 言う 文を「. Because I …」で きらない", () => {
    const bad = /(want to (be|join)[^.?!]*|My dream is[^.?!]*|like \w+ better)\. Because I /;
    expect(all.filter((t) => bad.test(t))).toEqual([]);
    expect(all.filter((t) => t.includes("I want to be a baker because I like bread.")).length).toBeGreaterThan(0);
  });

  it("声は ろくおんした 文と おなじ", () => {
    for (const [now, old] of [
      ["I want to be a baker because I like bread.", "I want to be a baker. Because I like bread."],
      ["I want to join the tennis team because I like tennis.", "I want to join the tennis team. Because I like tennis."],
      ["Wave and say, “Jambo!”", "Wave and say, Jambo!"],
    ]) {
      expect(asRecorded(now)).toBe(old);
      expect(ttsHash(speakTtsText(now, "en"))).toBe(ttsHash(speakTtsText(old, "en")));
      expect(speechSentences(now, "en")).toEqual(speechSentences(old, "en"));
    }
  });

  it("ほかの because は さわらない", () => {
    for (const t of ["I was late because I missed the bus.", "Because of you, I am happy.", "He is a teacher because he likes kids."]) expect(asRecorded(t)).toBe(t);
  });
});

describe("めいれいの “ ”（ループ 36）", () => {
  it("say, の あとの 文には “ ” が ある", () => {
    const items = LESSONS.flatMap((l) => [...l.tpr, ...l.school.expressions].map((x) => x.en));
    expect(items.filter((t) => /\b(say|says|said|shout|whisper), [A-Z]/.test(t))).toEqual([]);
    for (const t of items) expect(/^[^“”]*(“[^“”]+”[^“”]*)*$/.test(t), t).toBe(true);
    expect(items.filter((t) => t.includes("“")).length).toBeGreaterThanOrEqual(42);
  });
});
