import { describe, expect, it } from "vitest";
import { LESSONS } from "@/lib/curriculum";

// 改善ループ 107: 4年（L601〜L800）の 先生の 声（ElevenLabs は say を そのまま よむ）の 内容レビュー [tts] しらせ 73 こ（say）。
// - 大文字の つよい ところ（SCI・PHO・TOG・MER・FOOT・KEY…）を もじで よまない → 小文字・strong at the start
// - モデルの 文の まえに Say,／We say,（エマ じしんの ことばに きこえない）
// - 文の とちゅうの ? ! の あとの かけら（Who's there? in a deep voice.）
// - Yaaawn・Zzz・Hel… lo…・Nt, nt・P, p・id・ic・11:00・HELLO・A-wake・Gi-ant
// 字幕（subtitleEn）は 大文字の つよい ところ・11:00 を のこす（NOSUB）。subtitleJa は さわらない。
const G4 = LESSONS.filter((l) => l.lessonNo > 600 && l.lessonNo <= 800 && l.teacher?.segments);
const seg = (n: number) => LESSONS.find((l) => l.lessonNo === n)!.teacher!.segments!;
const each = (f: (say: string, where: string) => void) => {
  for (const l of G4) l.teacher!.segments!.forEach((s, i) => f(s.say, `L${l.lessonNo} seg${i}: ${s.say}`));
};

describe("4年の 先生の 声（ループ 107）", () => {
  it("つよい ところの 大文字（2〜4 もじ）を 声に しない", () => {
    for (const n of [671, 672, 673, 674, 675, 691, 717, 718, 720, 731, 733, 734]) {
      seg(n).forEach((s, i) => expect(s.say, `L${n} seg${i}`).not.toMatch(/\b(SCI|TIF|EN|GET|PHO|TOG|GRAPH|LEC|TRIC|OL|LOG|NET|MAG|PER|MEN|CAN|MER|IT|MEX|TRA|FOOT|FLASH|SOME|FINGER|KEY|MOON|WATER|DOOR|STAIR|BOOK|NOTE)\b/));
    }
    expect(seg(672)[9].say).toContain("Energetic, strong on jet!");
    expect(seg(691)[9].say).toContain("America, strong on mer.");
    // 字幕は 大文字の まま（目で 見る）
    expect(seg(731)[10].subtitleEn).toContain("FOOT, print.");
    expect(seg(695)[17].subtitleEn).toContain("11:00");
    expect(seg(695)[17].say).toContain("eleven o'clock");
  });

  it("のばし・いびき・ハイフンの かけら・子音だけ を 声に しない", () => {
    each((say, w) => expect(say, w).not.toMatch(/Yaaawn|\bZzz\b|Hel… ?lo|\bNt, nt\b|\bP, p\b|A-wake|Gi-ant|\bHELLO\b|\d{1,2}:00\b|\bends with id\b|before ic\b|before I C\b/));
    expect(seg(771)[9].say).toContain("Puh, puh.");
    expect(seg(767)[12].say).toContain("Hello, nice and slow.");
  });

  it("モデルの 文が エマ じしんの ことばに きこえない", () => {
    expect(seg(603)[1].say).toContain("Say, Hold on, please.");
    expect(seg(604)[1].say).toContain("Say, I'm sorry.");
    expect(seg(607)[1].say).toContain("Say, You're on mute.");
    expect(seg(620)[8].say).toContain("We say, It's OK, Pip.");
    expect(seg(612)[6].say).toContain("Birimo answers, Sorry, she's out right now.");
  });

  it("? ! の あとに かけらを のこさない", () => {
    each((say, w) => expect(say, w).not.toMatch(/[?!] (in a deep voice|in a big dragon voice|in the dark|with a big smile|with feeling)\./));
    expect(seg(770)[11].say).toContain("ask in a deep voice, Who's there?");
  });

  it("字幕（subtitleEn）は say と おなじ（NOSUB の ほかは）", () => {
    for (const [n, i] of [[605, 1], [609, 8], [629, 1], [711, 8], [762, 7], [785, 17]] as const) {
      expect(seg(n)[i].subtitleEn, `L${n}`).toBe(seg(n)[i].say);
    }
  });
});
