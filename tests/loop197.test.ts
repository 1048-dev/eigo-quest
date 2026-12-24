/**
 * 改善ループ 197:
 *  1. ループ 196 の 差分: きれい ＋ のこり（L763／L765 フォニックスの 黒板・L539 s18・L125 字幕）
 *  2. ランダム 25 レッスン: だれが いったか（L1092・L1007・L887）・クイズの こたえ（L398）・黒板（L1049・L993・L770）・L1092 いど・L111 ロールプレイ
 *  3. あたらしい みかた「アメリカ英語の ことばと いいかた」: exclamation point（ワールド 26・w26Phonics）・new term（L258）・packed lunch（ねんかん テスト）・' ' → “ ”（L175・L642）
 */
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
import { scriptMs, TEACHER_MAX_MS, TEACHER_MIN_MS, unknownSlideItems } from "@/lib/teacher/timing";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS } from "../scripts/loop197-content.mjs";

const lesson = (n: number) => getLesson(n)!;
const seg = (n: number, i: number) => lesson(n).teacher!.segments[i];
const KANJI = /[\u4e00-\u9fff]/;
type Op = [number, string, unknown, unknown];

describe("ループ 197: ないよう", () => {
  it("スクリプトを もう いちど うごかしても なにも かわらない（196・195 も）", () => {
    for (const f of ["loop197", "loop196", "loop195"])
      expect(execFileSync(process.execPath, [`scripts/${f}-content.mjs`, "--dry"], { encoding: "utf8" }), f).toMatch(/dry: 0 かえた/);
  });

  const ns = [...new Set((OPS as Op[]).map(([n]) => n))];

  it("どの 黒板も unknownSlideItems に とおる・先生の じかんも はんいの なか", () => {
    const bad: Record<number, string[]> = {};
    for (const n of ns) {
      const u = unknownSlideItems(lesson(n));
      if (u.length) bad[n] = u;
    }
    expect(bad).toEqual({});
    for (const n of ns) {
      const ms = scriptMs(lesson(n).teacher!);
      expect(ms, `L${n}`).toBeLessThanOrEqual(TEACHER_MAX_MS);
      expect(ms, `L${n}`).toBeGreaterThanOrEqual(TEACHER_MIN_MS);
    }
  });

  it("1・2年（L1〜400）の 字幕に 漢字が ない・en の say と subtitleEn が おなじ", () => {
    for (const n of ns) {
      for (const s of lesson(n).teacher!.segments) {
        if (n <= 400) expect(s.subtitleJa ?? "", `L${n}`).not.toMatch(KANJI);
      }
    }
    for (const [n, p] of OPS as Op[]) {
      if (!p.endsWith(".say")) continue;
      const s = seg(n, Number(p.split(".")[2]));
      if (s.lang === "en") expect(s.subtitleEn, `L${n} ${p}`).toBe(s.say);
    }
  });

  it("のこり: L763／L765 は だれが いったかも いう・L539 s18", () => {
    expect(seg(763, 9).say).toContain("asked the knight");
    expect(seg(765, 9).say).toContain("said the bird");
    expect(seg(539, 18).say).toContain("Did you get it?"); // ループ 207: きめつけない
    expect(seg(539, 18).say).not.toContain("I think so, too");
  });

  it("ランダム: だれが いったか・クイズの こたえ・いど・L111 ロールプレイ", () => {
    expect(seg(1092, 7).say).toContain("Riko says, That's a kind wish!");
    expect(seg(1007, 7).say).toContain("At the front desk, Birimo says, I'm sorry.");
    expect(seg(887, 8).say).toContain("I say, That's right.");
    expect(seg(398, 18).say).toContain("You have only one thousand yen.");
    expect(lesson(1092).school!.topic).not.toContain("泉");
    expect(JSON.stringify(lesson(111).conversation!.rolePlay)).toContain("tiny pencil");
  });

  it("アメリカ英語: exclamation point・new term・packed lunch・“ ”", () => {
    for (let n = 1; n <= 1200; n++) expect(JSON.stringify(lesson(n)), `L${n}`).not.toContain("exclamation mark");
    expect(readFileSync("src/lib/curriculum/w26Phonics.ts", "utf8")).toContain('"!": "exclamation point"');
    expect(seg(258, 0).say).not.toMatch(/\bterm\b/);
    expect(readFileSync("content/yearly/stage-5.json", "utf8")).not.toContain("packed lunch");
    for (const n of [175, 642]) expect(lesson(n).conversation!.lines.map((l) => l.en).join(" "), `L${n}`).not.toMatch(/(^|\s)'\w/);
  });
});
