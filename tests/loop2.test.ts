/** 改善ループ 2（docs/final/BACKLOG.md） */
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { TOTAL_LESSONS, getLesson } from "@/lib/curriculum";
import { segmentTtsText } from "@/lib/speech/ttsKey";
import { pronounceable, wordsIn } from "@/lib/speech/voice";
import { buildTeacherTimeline } from "@/lib/teacher/timeline";
import { stageLabelJa, stageTapNote } from "@/components/map/WorldMap";

describe("先生の 声（ブラウザの 読み上げ）", () => {
  const known = wordsIn("stomp banana tug-of-war technology");
  it("音の くぎりは ことばで、つよい はくの 大文字は 小文字で よむ", () => {
    expect(pronounceable("St-o-mp, stomp.", known)).toBe("Stomp, stomp.");
    expect(pronounceable("ba-na-na.", known)).toBe("banana.");
    expect(pronounceable("The strong beat is on NOL.", known)).toBe("The strong beat is on nol.");
    expect(pronounceable("Together they say eɪ.", known)).toBe("Together they say ay.");
  });
  it("ほんとうの ハイフン・つづり・りゃくごは そのまま", () => {
    for (const s of ["It's a tug-of-war!", "K-I-K-O.", "OK! Turn on the TV.", "I have a T-shirt."]) expect(pronounceable(s, known)).toBe(s);
  });
  it("どの レッスンも「pause here」と 声に 出さない・声の キーは voice を つかわない", () => {
    let changed = 0;
    for (let n = 1; n <= TOTAL_LESSONS; n++) {
      for (const seg of buildTeacherTimeline(getLesson(n)!).segments) {
        expect(seg.say, `L${n}`).not.toMatch(/, pause here|(?<!slowly), pause[,.]/);
        expect(segmentTtsText(seg)).toBe(seg.units.map((u) => u.speak).join(" ").replace(/\s+/g, " ").trim());
        changed += seg.units.filter((u) => u.voice).length;
      }
    }
    expect(changed).toBeGreaterThan(200);
  });
  it("プレイヤーは voice を つかう", () => {
    expect(readFileSync("src/components/teacher/useTeacherPlayer.ts", "utf8")).toContain("u.voice ?? u.speak");
  });
});

describe("マップの ステージ", () => {
  it("名前は 日本語（中の きごうを 出さない）", () => {
    expect(stageLabelJa({ type: "LESSON", status: "AVAILABLE", lessonNo: 3 })).toBe("レッスン 3（あそべる）");
    expect(stageLabelJa({ type: "BOSS", status: "LOCKED", lessonNo: 30 })).not.toMatch(/[A-Z]/);
  });
  it("あそべない ステージを おすと わけを いう", () => {
    expect(stageTapNote({ type: "LESSON", status: "LOCKED" })).toContain("ここ！");
    expect(stageTapNote({ type: "BOSS", status: "LOCKED" })).toContain("クリアすると ひらく");
    expect(stageTapNote({ type: "CHECK", status: "WAIT_TOMORROW" })).toContain("あした");
    expect(stageTapNote({ type: "LESSON", status: "CLEARED" })).toBeNull();
  });
});
