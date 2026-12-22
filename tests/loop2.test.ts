/** 改善ループ 2（docs/final/BACKLOG.md） */
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { TOTAL_LESSONS, getLesson } from "@/lib/curriculum";
import { segmentTtsText } from "@/lib/speech/ttsKey";
import { asRecorded, pronounceable, wordsIn } from "@/lib/speech/voice";
import { buildTeacherTimeline } from "@/lib/teacher/timeline";
import { stageLabelJa, stageTapNote } from "@/components/map/WorldMap";
import { STEP_HINTS } from "@/components/lesson/LessonGames";
import { buildLessonFlow } from "@/lib/curriculum/questions";
import { choiceTextClass, displayTextClass } from "@/components/test/QuestionView";
import { pickCurrent, type StageNode } from "@/lib/domain/progression";
import { heroTitle } from "@/lib/game/characters";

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
        expect(segmentTtsText(seg)).toBe(asRecorded(seg.units.map((u) => u.speak).join(" ")).replace(/\s+/g, " ").trim());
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
    expect(stageLabelJa({ type: "BOSS", status: "LOCKED", lessonNo: 30 })).toBe("BOSS ボステスト 30（まだ ひらいて いない）");
  });
  it("あそべない ステージを おすと わけを いう", () => {
    expect(stageTapNote({ type: "LESSON", status: "LOCKED" })).toContain("ここ！");
    expect(stageTapNote({ type: "BOSS", status: "LOCKED" })).toContain("クリアすると ひらく");
    expect(stageTapNote({ type: "CHECK", status: "WAIT_TOMORROW" })).toContain("あした");
    expect(stageTapNote({ type: "LESSON", status: "CLEARED" })).toBeNull();
  });
});

describe("きょうの クエスト（ここ！）", () => {
  const nodes = (cleared: number, checks: StageNode["status"], next: StageNode["status"] = "AVAILABLE"): StageNode[] => [
    ...Array.from({ length: cleared }, (_, i): StageNode[] => [
      { key: `L-${i + 1}`, type: "LESSON", lessonNo: i + 1, world: 1, status: "CLEARED" },
      { key: `T-check-${i + 1}`, type: "CHECK", lessonNo: i + 1, assessmentId: `check-${i + 1}`, world: 1, status: checks },
    ]).flat(),
    { key: `L-${cleared + 1}`, type: "LESSON", lessonNo: cleared + 1, world: 1, status: next },
  ];
  it("とばした 古い 復習クエストに もどらない（さいきんの 5つ だけ）", () => {
    // 改善ループ 127: さいきんの 5つの うち いちばん あたらしい もの（まえは T-check-16）
    expect(pickCurrent(nodes(20, "AVAILABLE"))?.key).toBe("T-check-20");
    const oldOnly = nodes(20, "CLEARED").map((n) => (n.key === "T-check-1" ? { ...n, status: "AVAILABLE" as const } : n));
    expect(pickCurrent(oldOnly)?.key).toBe("L-21");
  });
  it("ほかに なにも ない ときは 古い 復習クエスト", () => {
    const done = nodes(20, "CLEARED", "CLEARED").map((n) => (n.key === "T-check-1" ? { ...n, status: "AVAILABLE" as const } : n));
    expect(pickCurrent(done)?.key).toBe("T-check-1");
  });
});

describe("文字と 肩書き", () => {
  it("ながい ことばの 選択肢は 1行に 入る 大きさ", () => {
    expect(choiceTextClass("はる")).toBe("text-2xl");
    for (const e of ["🍰", "👨‍👩‍👧", "🇯🇵", "3️⃣"]) expect(choiceTextClass(e)).toContain("text-4xl");
    expect(choiceTextClass("7")).toBe("text-2xl");
    expect(choiceTextClass("ともだちに はくしゅ。")).toContain("text-lg");
    expect(choiceTextClass("ピクニックを しよう！")).toContain("text-base");
    expect(choiceTextClass("I changed 'said' to 'whispered.'")).toContain("text-sm");
  });
  it("問題の 大きな ことばも 切れない", () => {
    expect(displayTextClass("cat")).toBe("text-5xl");
    expect(displayTextClass("Storytelling Night")).toContain("text-4xl");
    expect(displayTextClass("as brave as a ＿＿（とても ゆうかん）")).toContain("text-3xl");
  });
  it("どの ステップにも エマせんせいの ひとことが ある（空の カードを 出さない）", () => {
    const kinds = new Set([1, 36, 300, 613, 900, 1105].flatMap((n) => buildLessonFlow(getLesson(n)!).map((s) => s.kind)));
    expect(kinds.has("passage")).toBe(true);
    for (const k of kinds) expect(STEP_HINTS[k], k).toBeTruthy();
  });
  it("肩書きは すすむと かわる・かなだけ", () => {
    const all = [0, 30, 200, 400, 600, 800, 1000, 1200].map(heroTitle);
    expect(new Set(all).size).toBe(8);
    for (const t of all) expect(t).not.toMatch(/[\u4e00-\u9fff]/);
  });
});
