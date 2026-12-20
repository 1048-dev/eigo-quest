import { describe, expect, it } from "vitest";
import { LESSONS } from "@/lib/curriculum";

// 改善ループ 105: 1年（L1〜L200）の 先生の 声（ElevenLabs は say を そのまま よむ）の 内容レビュー [tts] しらせ 104 こ。
// - 日本語の まえで 文が きれる「I see a で」「Let's go to the で」→ a が もじの なまえ（エー）に きこえる → a... ／ れいぶん
// - ha-nd・ca-mp・Tues-day・pre-sen-ta-tion・hos, pi, tal の かけら → ことば ぜんたい（かけらは もじや べつの ことばに なる）
// - Nt, nt・Lk, lk・nch, nch（ことばで ない）→ けす か ほんとうの ことば（lunch, bench）
// - ＋・〜（声が「プラス」「から」と よむ）・1ぽ・ィエ
// - 1つの 声で 2〜3 人の せりふ → Kiko says, ／ ハルくんが きくよ。 など
// - えらぶ クイズ「A, I like …」→ Choice A（a が「アッ」と きこえる）・それとも の まえ・Or の あとに「?」
const G1 = LESSONS.filter((l) => l.lessonNo <= 200 && l.teacher?.segments);
const seg = (n: number) => LESSONS.find((l) => l.lessonNo === n)!.teacher!.segments!;
const each = (f: (say: string, where: string) => void) => {
  for (const l of G1) l.teacher!.segments!.forEach((s, i) => f(s.say, `L${l.lessonNo} seg${i}: ${s.say}`));
};

describe("1年の 先生の 声（ループ 105）", () => {
  it("a／the の すぐ あとに 日本語が こない（a が エーと よまれる）", () => {
    // もじ／ことばと しての「a は」「a を つけて」は よい。文の かた（It's a・I see a・Let's go to the）で とぎれる のが だめ。
    each((say, w) => expect(say, w).not.toMatch(/\b(It's|I see|Is it|This is|I'm|to|It's the|This is the) (a|an|the|a small)\s+[ぁ-んァ-ヶ]/));
    expect(seg(93)[1].say).toContain("I see a... で");
  });

  it("ハイフンで わけた ことばの かけらを よまない", () => {
    // Bye-bye・Ding-dong・hide-and-seek・so-so・Ta-da は ほんとうの ことば なので よい。
    // ことばで ない かけら（ha-nd・Tues-day・pre-sen-ta-tion）と もじの つづり（s-i-t）は だめ。
    const bad = /\b(ha-nd|sa-nd|ca-mp|ju-mp|mu-st|la-nd|pu-mp|ve-st|te-nt|hu-nt|mi-lk|si-lk|gi-ft|li-ft|so-ft|Tues-day|Thurs-day|Sat-ur-day|Sched-ule|pre-sen-ta-tion|s-i-t)\b/i;
    each((say, w) => expect(say, w).not.toMatch(bad));
    expect(seg(51)[4].say).not.toContain("hos, pi, tal");
    expect(seg(41)[3].say).toContain("butter, fly. butterfly!");
  });

  it("ことばで ない 子音の かたまり（Nt, nt・Lk, lk・nch, nch）を よまない", () => {
    each((say, w) => expect(say, w).not.toMatch(/\b(Nt, nt|Lk, lk|nch, nch)\b/));
    expect(seg(69)[9].say).toContain("lunch, bench!");
  });

  it("＋ は 声に しない（プラスと よむ）・「〜が とくい」の 〜 も", () => {
    each((say, w) => expect(say, w).not.toMatch(/＋/));
    expect(seg(196)[5].say).not.toContain("〜");
    expect(seg(199)[2].say).not.toContain("〜");
  });

  it("せりふの ぬしが わかる", () => {
    expect(seg(92)[6].say).toContain("Kiko says, Q, please!");
    expect(seg(95)[7].say).toContain("Haru says, Here you are. Riko says, Thank you!");
    expect(seg(100)[7].say).toContain("Kiko says, Ms. Emma!");
    expect(seg(189)[7].say).toContain("Kiko says, Thank you!");
  });

  it("えらぶ クイズは Choice A／Or choice B", () => {
    for (const n of [191, 192, 193, 194]) {
      const s = LESSONS.find((l) => l.lessonNo === n)!.teacher!.segments!.find((x) => /Choice A/.test(x.say))!;
      expect(s.say, `L${n}`).toMatch(/Choice A, .*Or choice B, /);
      expect(s.subtitleEn, `L${n}`).toMatch(/Choice A, .*Or choice B, /);
    }
    expect(seg(43)[16].say).toContain("ladybug？ それとも spider？");
  });
});

// 2年（L201〜L400）の [tts] しらせ 92 こ（BA-na-na の 3 こは しない）。
const G2 = LESSONS.filter((l) => l.lessonNo > 200 && l.lessonNo <= 400 && l.teacher?.segments);
describe("2年の 先生の 声（ループ 105）", () => {
  const each2 = (f: (say: string, where: string) => void) => {
    for (const l of G2) l.teacher!.segments!.forEach((s, i) => f(s.say, `L${l.lessonNo} seg${i}: ${s.say}`));
  };
  it("le の おとを ul（ユー・エル）と かかない・-er／-ed／-est の ハイフン（マイナス）を 声に しない", () => {
    each2((say, w) => expect(say, w).not.toMatch(/\bul\b/));
    each2((say, w) => expect(say, w).not.toMatch(/(^|\s)-(er|ed|est)\b/));
  });
  it("おわりの おとを 1もじ（t・d・s・k・j・g）で いわない", () => {
    expect(seg(275)[10].say).toBe("Soft or hard? Listen. City, sss! Cat, kuh! Ice, sss! Cup, kuh! Your turn. City, cat, ice, cup.");
    expect(seg(280)[10].say).toContain("Giant, juh! Goat, guh!");
    expect(seg(301)[10].say).toContain("Just jump, tuh, jumped!");
    expect(seg(302)[10].say).toContain("Play, duh, played!");
    expect(seg(329)[18].say).toContain("Is it A, ト? Or B, ド?");
  });
  it("せりふの ぬし・ローマ字・→", () => {
    expect(seg(354)[6].say).toContain("Haru says, I want to go to Brazil. Kiko asks, Why");
    expect(seg(278)[20].say).toMatch(/^ごちそうさま！/);
    // 「ア～」（のばす おと）・「〜も」（いみの せつめい）は のこす
    each2((say, w) => expect(say, w).not.toMatch(/→/));
  });
});
