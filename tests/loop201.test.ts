/**
 * 改善ループ 201:
 *  1. ループ 200 の 差分: きれい ＋ のこり: くりかえしの 黒板が 先生の 1文と ちがう 17 レッスン ＋ Your turn の 黒板 L1063／L1067
 *  2. ランダム 25 レッスン: くりかえしの 黒板 L1032／L1106・L754 キコ・L418 I washes・L427・L252・L347・L451・ロールプレイ L403
 *  3. あたらしい みかた「クイズの こたえと 先生の こたえあわせが あうか」: まちがい 0・黒板 L37／L970／L238・Answer の 題 8
 *  4. src: 「Your turn」で 黒板に えらぶ 文が 2〜3 → どれか 1つ いえれば いえた（speakAltsOf・matchSpeechAny）
 */
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
import { scriptMs, TEACHER_MAX_MS, TEACHER_MIN_MS, unknownSlideItems } from "@/lib/teacher/timing";
import { buildTeacherTimeline } from "@/lib/teacher/timeline";
import { speakAltsOf } from "@/lib/teacher/listenFirst";
import { matchSpeech, matchSpeechAny } from "@/lib/speech/speechMatch";
// @ts-expect-error -- .mjs の スクリプト（型 なし）
import { OPS } from "../scripts/loop201-content.mjs";

const lesson = (n: number) => getLesson(n)!;
const seg = (n: number, i: number) => lesson(n).teacher!.segments[i];
const KANJI = /[\u4e00-\u9fff]/;
type Op = [number, string, unknown, unknown];

describe("ループ 201: ないよう", () => {
  it("スクリプトを もう いちど うごかしても なにも かわらない（200・199 も）", () => {
    for (const f of ["loop201", "loop200", "loop199"])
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
      if (n > 400) continue;
      for (const s of lesson(n).teacher!.segments) expect(s.subtitleJa ?? "", `L${n}`).not.toMatch(KANJI);
    }
    for (const [n, p] of OPS as Op[]) {
      if (!p.endsWith(".say")) continue;
      const s = seg(n, Number(p.split(".")[2]));
      if (s.lang === "en") expect(s.subtitleEn, `L${n} ${p}`).toBe(s.say);
    }
  });

  it("くりかえしの 黒板は 先生が いった 1文（のこり・ランダム）", () => {
    expect(seg(464, 16).slide!.items).toEqual(["Yes, I was."]);
    expect(seg(1032, 15).slide!.items).toEqual(["Who is responsible for feeding the cat?"]);
    expect(seg(1106, 14).slide!.items).toEqual(["Why did the king change his mind?"]);
    expect(seg(928, 14).slide!.items.join(" ")).not.toMatch(/1950/);
  });

  it("ランダム: L418 I washes → I washed・L754 キコの 文 なし・ロールプレイ L403", () => {
    expect(JSON.stringify(lesson(418))).not.toContain("I washes");
    expect(seg(754, 7).slide!.items.join(" ")).not.toMatch(/Kiko/);
    expect(readFileSync("scripts/roleplay/world-14.ts", "utf8")).toContain("Don't stop! Keep mixing!");
  });

  it("クイズ: こたえの 黒板 L37／L970／L238・こたえの 題は Answer", () => {
    expect(seg(37, 16).slide!.items).toEqual(["I want juice.", "I want juice, please."]);
    expect(seg(970, 19).slide!.items[0]).toMatch(/^False!/);
    expect(seg(238, 19).slide!.items).toEqual(["It's 600 yen."]);
    for (const n of [871, 872, 873, 874, 875, 876, 877, 878, 879, 880]) expect(seg(n, 19).slide!.title, `L${n}`).toBe("Answer");
  });
});

describe("ループ 201: Your turn の えらぶ こたえ", () => {
  it("L487 s17: 黒板の 2つの 文が それぞれ えらぶ こたえ に なる", () => {
    const tl = buildTeacherTimeline(lesson(487));
    const s = tl.segments.find((x) => x.say.startsWith("Your turn, reporter"))!;
    expect(s.speakTarget).toBe("It will be sunny. It will rain.");
    expect(s.speakAlts).toEqual(["It will be sunny.", "It will rain."]);
  });

  it("どれか 1つ いえれば いえた（まえは 半分しか あわず だめ）", () => {
    const target = "It will be sunny. It will rain.";
    expect(matchSpeech(target, ["it will rain"]).ok).toBe(false);
    expect(matchSpeechAny(target, ["It will be sunny.", "It will rain."], ["it will rain"]).ok).toBe(true);
    expect(matchSpeechAny(target, ["It will be sunny.", "It will rain."], ["it will be sunny"]).ok).toBe(true);
    expect(matchSpeechAny(target, ["It will be sunny.", "It will rain."], ["I like cats"]).ok).toBe(false);
    // alts が ない ときは いままでと おなじ
    expect(matchSpeechAny("Hello!", undefined, ["hello"])).toEqual(matchSpeech("Hello!", ["hello"]));
  });

  it("「Your turn」で ない セグメント・黒板が 1つ → えらぶ こたえ なし", () => {
    const sg = (say: string, items: string[]) =>
      ({ kind: "repeat", lang: "en", say, subtitleEn: say, subtitleJa: "", pauseMs: 3000, slide: { title: "", items } }) as unknown as Parameters<typeof speakAltsOf>[0];
    expect(speakAltsOf(sg("Repeat after me. Yes, I was.", ["Yes, I was.", "No, I wasn't."]))).toBeUndefined();
    expect(speakAltsOf(sg("Your turn!", ["I like cats."]))).toBeUndefined();
    expect(speakAltsOf(sg("Your turn!", ["Yes, I do.", "No, I don't."]))).toEqual(["Yes, I do.", "No, I don't."]);
  });

  it("ぜんぶの レッスンで えらぶ こたえが つく セグメントは Your turn の 黒板 2〜3 文 だけ", () => {
    let count = 0;
    for (let n = 1; n <= 1200; n++) for (const s of buildTeacherTimeline(lesson(n)).segments) if (s.speakAlts) {
      count++;
      expect(s.speakTarget, `L${n}`).toBeTruthy();
      // ループ 202: しつもん ＋ こたえ の 黒板は こたえ だけ（1つ でも よい）
      expect(s.speakAlts.length, `L${n}`).toBeGreaterThanOrEqual(1);
    }
    expect(count).toBeGreaterThan(20);
    // Your turn の 黒板 2〜3 文（Q ＋ こたえ・えらぶ こたえ）: こたえ 1つ でも いえた で よい。
    // ループ 202: phonics の「ぜんぶ よもう」（約 1,050）は ふくまない → repeat の 約 120 だけ
    expect(count).toBeLessThan(200);
  }, 120_000);
});
