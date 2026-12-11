/** 改善ループ 10 */
import { describe, expect, it } from "vitest";
import { pickHeard } from "@/lib/conversation/heard";
import { matchOne } from "@/lib/speech/speechMatch";
import { gradeLocally, sameWriting } from "@/lib/grading/localGrader";

describe("ことば 1つの お手本", () => {
  it("その ことばを ふくむ べつの 文は「いえた」に しない", () => {
    expect(matchOne("desk", "Drum on the desk.").ok).toBe(false);
    expect(matchOne("always", "Kiko always tries her best.").ok).toBe(false);
    expect(matchOne("my", "My family had a party for me.").ok).toBe(false);
  });
  it("「a desk」「It's a desk.」「desk desk」・にた 音は いえた の まま", () => {
    expect(matchOne("desk", "desk").ok).toBe(true);
    expect(matchOne("desk", "a desk").ok).toBe(true);
    expect(matchOne("desk", "It's a desk.").ok).toBe(true);
    expect(matchOne("desk", "desk desk desk").ok).toBe(true);
    expect(matchOne("hello", "hell oh").ok).toBe(true);
  });
});

describe("書く 問題: つづりの あとの スペース なし", () => {
  it("「H-A-R-U.Haru.」は ○・P.E. や a.m. は いままでどおり", () => {
    expect(gradeLocally("H-A-R-U. Haru.", "H-A-R-U.Haru.", "school").verdict).toBe("PASS");
    expect(sameWriting("I have P.E. today.")).toBe("I have P.E. today.");
    expect(sameWriting("It is 7 a.m.")).toBe("It is 7 a.m.");
    expect(sameWriting("I like U.S.A.")).toBe("I like U.S.A.");
  });
});

describe("かいわ「I'm 〇〇ing.」", () => {
  it("〇〇ing ぜんぶが 子どもの ことば", () => {
    const p = pickHeard(["I'm 〇〇ing.", "I'm sleeping."], ["I'm swimming"]);
    expect(p.ok).toBe(true);
    expect(p.heard).toBe("I'm swimming");
  });
  it("「I'm」で おわったら まだ（〇〇 を いれてと いう）", () => {
    const p = pickHeard(["I'm 〇〇ing."], ["I'm"]);
    expect(p.ok).toBe(false);
    expect(p.incomplete).toBe(true);
  });
  it("候補の 文は いままでどおり", () => {
    expect(pickHeard(["I'm 〇〇ing.", "I'm sleeping."], ["I'm sleeping"]).heard).toBe("I'm sleeping.");
  });
});
