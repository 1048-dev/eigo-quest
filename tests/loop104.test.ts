import { describe, expect, it } from "vitest";
import { LESSONS } from "@/lib/curriculum";

// 改善ループ 104: 先生の 声（ElevenLabs）は say を そのまま よむ。
// 1) 声の クイズ「A, ... Or B, ...」で、A と B が 声では おなじに きこえる もの（washs／washes・studyed／studied・
//    one／won・blue／blew）→ きこえる まちがい（wash）か、つづりを 1もじずつ（Spelling A, S T U D Y E D）に した。
// 2) おとの こたえを 1もじ（z・f・j・ch）や ことばで ない つづり（eez・duz・dooz）で かいて いた → 声は もじの なまえ
//    （ズィー・エフ・ジェイ・シーエイチ）で よむ。zzz・fff・ことばの はじめの おと（chair・jump）・knees／buzz に した。
const seg = (n: number) => LESSONS.find((l) => l.lessonNo === n)!.teacher!.segments!;
const ALL = LESSONS.filter((l) => l.teacher?.segments);

describe("声の クイズで A と B が ききわけ られる（ループ 104）", () => {
  it("声で よめない まちがいの かたち（washs・teachs）を つかわない", () => {
    for (const l of ALL) for (const s of l.teacher!.segments!) {
      expect(s.say, `L${l.lessonNo}`).not.toMatch(/\b(washs|teachs|watchs|fixs|boxs|studyed|droped)\b/i);
    }
  });

  it("L366・L367 は きこえる まちがい（wash・teach）", () => {
    expect(seg(366)[18].say).toContain("A, My mom wash the car. Or B, My mom washes the car.");
    expect(seg(366)[18].subtitleJa).toContain("A「My mom wash the car.」");
    expect(seg(367)[18].say).toContain("A, She teach me their names. Or B, She teaches me their names.");
  });

  it("つづりの クイズ（L452・L453・L497・L498）は つづりを 1もじずつ よむ", () => {
    const cases: [number, string, string][] = [
      [452, "S T U D Y E D", "S T U D I E D"],
      [453, "D R O P E D", "D R O P P E D"],
      [497, "O N E", "W O N"],
      [498, "B L U E", "B L E W"],
    ];
    for (const [n, a, b] of cases) {
      const s = seg(n)[18];
      expect(s.say).toContain(`Spelling A, ${a}. Or spelling B, ${b}.`);
      expect(s.subtitleEn).toBe(s.say);
      expect(s.say).not.toMatch(/\bblank\b/);
    }
    // こたえの ほめことばも「きく」でなく「つづり」
    // ループ 208: こたえの だんで きめつけない（Great spelling!／Super eyes! → たずねる かたち）
    expect(seg(497)[19].say).toContain("Did you get it?");
    expect(seg(498)[19].say).toContain("Did you see it?");
    expect(seg(497)[19].say).not.toMatch(/listening|ears/i);
  });
});

describe("おとを もじの なまえで よまない（ループ 104）", () => {
  it("ことばで ない つづり（eez・duz・dooz）を 声に しない", () => {
    for (const l of ALL) for (const s of l.teacher!.segments!) {
      expect(s.say, `L${l.lessonNo}`).not.toMatch(/\b(eez|duz|dooz)\b/i);
    }
  });

  it("おとの こたえが 1もじ（C says s・G says j・P H says f・buzzy z・the ch sound）に ならない", () => {
    const bad = /\b(says|say|sounds like) (s|j|k|t|f|z|ch)\b(?=[!.,?]| )|\bthe (ch|j) sound\b|\bbuzzy z\b|\blike z\b|\bends with z\b|\bJ, j, j\b|\bCh, ch, ch\b/;
    const hits: string[] = [];
    for (const l of ALL) for (const s of l.teacher!.segments!) {
      if (s.lang === "ja") continue;
      if (bad.test(s.say)) hits.push(`L${l.lessonNo}: ${s.say}`);
    }
    expect(hits).toEqual([]);
  });

  it("2年の やわらかい c・g（L271〜L359・mix）は かなの おと", () => {
    expect(seg(271)[9].say).toContain("C often says ク, like cat. But with E, I or Y after it, C says ス!");
    expect(seg(276)[9].say).toContain("after it says ジ.");
    expect(seg(300)[9].say).toContain("C says ス. G says ジ.");
    expect(seg(350)[9].say).toContain("the E D says トゥ.");
    for (const n of [271, 276, 300, 350]) expect(seg(n)[9].lang).toBe("mix");
  });

  it("W13 の まとめ（L386・L390）は sss・zzz・iz", () => {
    expect(seg(386)[9].say).toContain("Works ends with sss. Rides ends with zzz. Fixes and washes end with iz.");
    expect(seg(386)[10].say).toContain("Sss, zzz, iz!");
    expect(seg(390)[9].say).toContain("Likes ends with sss. Plays ends with zzz.");
    expect(seg(388)[9].say).toContain("the sound at the start of chair is T C H");
  });

  it("英語だけの セグメントに かなを いれて いない", () => {
    for (const n of [366, 367, 371, 372, 373, 375, 376, 380, 381, 385, 386, 387, 388, 390, 394, 395, 409, 410, 418, 420, 452, 453, 497, 498]) {
      for (const s of seg(n)) if (s.lang === "en") expect(s.say, `L${n}`).not.toMatch(/[ぁ-んァ-ヶ]/);
    }
  });
});
