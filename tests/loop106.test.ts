import { describe, expect, it } from "vitest";
import { LESSONS } from "@/lib/curriculum";

// 改善ループ 106: 3年（L401〜L600）の 先生の 声（ElevenLabs は say を そのまま よむ）の 内容レビュー [tts] しらせ 72 こ（say）。
// - 日本語の なかの ed／er／est／st／ew → E D・e r・e s t（エド・ためらいの アー・エスト に きこえる）
// - kw／skw（もじ K-W と よむ）→ kwuh／skwuh・Ts／Ns／Ps → T's／N's／P's
// - singed（やけた の いみの ほんとうの ことば）→ We never add E D to sing
// - ～・〜・人・Zzz・Creeeak・Hel-lo・I'm... ing（ing だけ よむ）
// - せりふの ぬし（I say,・Kiko looks around and says,）
// あわせて: ループ 105 の fix105 が 日本語の 字幕（subtitleJa）の なかの 英語を まちがえて かえた 7 こを もどした。
const G3 = LESSONS.filter((l) => l.lessonNo > 400 && l.lessonNo <= 600 && l.teacher?.segments);
const seg = (n: number) => LESSONS.find((l) => l.lessonNo === n)!.teacher!.segments!;
const each = (f: (say: string, where: string) => void) => {
  for (const l of G3) l.teacher!.segments!.forEach((s, i) => f(s.say, `L${l.lessonNo} seg${i}: ${s.say}`));
};

describe("3年の 先生の 声（ループ 106）", () => {
  it("kw／skw を もじで よまない", () => {
    each((say, w) => expect(say, w).not.toMatch(/\b(kw|skw)\b/));
    expect(seg(556)[9].say).toContain("say kwuh.");
    expect(seg(560)[9].say).toContain("it says skwuh.");
  });

  it("ing だけ・singed・～ を 声に しない", () => {
    each((say, w) => expect(say, w).not.toMatch(/\.\.\. ?ing\b|\bsinged\b|[～〜]/));
    expect(seg(456)[10].say).toContain("We never add E D to sing or swim.");
  });

  it("日本語の なかの er／est／ed／ew は もじで", () => {
    expect(seg(451)[1].say).toContain("むかし の ことは E D!");
    expect(seg(511)[9].say).toContain("e r は もっと、e s t は いちばん.");
    expect(seg(464)[9].say).toContain("E W は ウー!");
    expect(seg(539)[9].say).toContain("E R, E S T, L Y, L E S S, and un!");
    expect(seg(547)[9].say).toMatch(/^Sound time! E R at the end can mean a tool\..*two T's\..*two N's\.$/);
  });

  it("せりふの ぬしが わかる", () => {
    expect(seg(413)[6].say).toContain("I say, It comes from a farm");
    expect(seg(584)[6].say).toContain("Why? I say, They were too loud.");
    expect(seg(585)[7].say).toContain("I say, Fish soup with lemon.");
    expect(seg(581)[7].say).toMatch(/^Kiko looks around and says, Thank you\./);
  });

  it("日本語の 字幕に the word ／ word are, を まぜない", () => {
    for (const l of LESSONS) for (const s of l.teacher?.segments ?? []) {
      expect(s.subtitleJa ?? "", `L${l.lessonNo}`).not.toMatch(/The word Let's|That question は|the word (and|are|then)|word are,|The word then add/);
    }
    expect(seg(598)[12].subtitleJa).toContain("Hello, everyone。");
    expect(seg(403)[1].subtitleJa).toContain("Then add some salt. Then は");
  });
});
