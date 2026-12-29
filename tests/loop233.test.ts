/**
 * 改善ループ 233: ランダム 50 レッスン ＋ ループ 232 の のこりの なおし（ほぼ 黒板だけ・L48／L437／L1132 は say も）
 *  - 黒板に キャラの 文 ぜんぶ・先生は みじかく いう → 声が つぎの 人の あとに もう いちど 読む（ループ 227〜232 と おなじ 形）
 *  - 「Your turn」の マイクが 黒板の れいぶんを まつ・わくの きれはし（「It's under.」「On the right,.」）を 読む → 黒板を わくに
 *  - マイク: 音節で わけた お手本（vol-ca-no. cam-er-a.）に「Volcano.」と いっても again だった（53 か所）
 *  - 黒板の piñata・Café を「pi ata」と 読んで いた（アクセントつきの 字を けして いた） */
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
import { pickConversationPartner } from "@/lib/conversation/engine";
import { buildTeacherTimeline } from "@/lib/teacher/timeline";
import { unknownSlideItems } from "@/lib/teacher/timing";
import { itemSpeech } from "@/lib/teacher/listenFirst";
import { matchSpeechAny } from "@/lib/speech/speechMatch";

const timeline = (n: number) => {
  const lesson = getLesson(n)!;
  const partner = lesson.conversation ? pickConversationPartner(lesson.lessonNo, lesson.conversation) : undefined;
  return buildTeacherTimeline(lesson, { partner }).segments;
};
const raw = (n: number, i: number) => getLesson(n)!.teacher!.segments[i];
const find = (n: number, i: number) => {
  const say = raw(n, i).say;
  return timeline(n).filter((x) => x.say.startsWith(say.slice(0, 25)));
};

const fixed: Array<[number, number[]]> = [
  [94, [18, 19]], [345, [8]], [375, [18]], [419, [8]], [538, [7, 8]], [563, [8]], [832, [7]], [835, [7]], [956, [8]],
  [1073, [6]], [1132, [6, 7]], [1145, [6]], [1152, [6, 7]], [1179, [6]],
];
const frames: Array<[number, number]> = [
  [48, 15], [437, 17], [538, 16], [832, 17], [835, 17], [943, 17], [970, 17], [975, 17], [1055, 16], [1059, 16], [1132, 17],
];
const targets: Array<[number, number, string]> = [
  [653, 17, "I found it!"],
  [835, 16, "Mateo's pinata game was so much fun!"],
  [1055, 15, "I read it on a sign in the aquarium hall."],
];

describe("ループ 233: なおした 文の おわりに 黒板の 文を たさない（おなじ 文を 2 回 読まない）", () => {
  for (const [n, idx] of fixed) {
    it(`L${n} seg ${idx.join("・")}`, () => {
      for (const i of idx) expect(find(n, i).map((s) => s.say), `L${n} seg ${i}`).toEqual([raw(n, i).say]);
    });
  }
  it("L1145 seg 8: 「The Lantern of Knowing lit up!」を 2 回 つづけて いわない", () => {
    for (const s of timeline(1145)) expect(s.say).not.toContain("lit up! The Lantern of Knowing lit up!");
  });
});

describe("ループ 233: Your turn は じぶんの 文で マイクが とおる（きまった めあて なし・きれはしを 読まない）", () => {
  for (const [n, i] of frames) {
    it(`L${n} seg ${i}`, () => {
      const hit = find(n, i);
      expect(hit.length, `L${n}`).toBe(1);
      expect(hit[0].speakTarget, `L${n}`).toBeUndefined();
      expect(hit[0].say, `L${n}`).toBe(raw(n, i).say);
    });
  }
  it("L1132 seg 17: しつもんの れいを 先生が いう（つぎの クイズの こたえ How did you feel… は いわない）", () => {
    expect(raw(1132, 17).say).toContain("like, Why were you nervous?");
    expect(raw(1132, 17).say).not.toContain("How did you feel");
    expect(raw(1132, 17).subtitleEn).toBe(raw(1132, 17).say);
  });
});

describe("ループ 233: マイクは いった 文", () => {
  for (const [n, i, t] of targets) {
    it(`L${n} seg ${i}`, () => {
      const hit = find(n, i);
      expect(hit.length).toBe(1);
      expect(hit[0].say).toBe(raw(n, i).say);
      expect(hit[0].speakTarget).toBe(t);
    });
  }
});

describe("ループ 233: 音節で わけた お手本・アクセントつきの 字", () => {
  it("vol-ca-no. cam-er-a. は ふつうに いっても とおる・ちがう ことばは again", () => {
    expect(matchSpeechAny("vol-ca-no. cam-er-a. prettiest.", undefined, ["Prettiest. Peaceful. Volcano. Camera."]).ok).toBe(true);
    expect(matchSpeechAny("vol-ca-no. cam-er-a.", undefined, ["volcano camera"]).ok).toBe(true);
    expect(matchSpeechAny("vol-ca-no. cam-er-a.", undefined, ["banana apple"]).ok).toBe(false);
  });
  it("L538 の 音の ふりかえりで「Volcano. Camera.」が とおる", () => {
    const s = timeline(538).find((x) => x.speakTarget?.includes("vol-ca-no"));
    expect(s).toBeDefined();
    expect(matchSpeechAny(s!.speakTarget!, s!.speakAlts, ["Prettiest. Peaceful. Volcano. Camera."]).ok).toBe(true);
  });
  it("ハイフンの ことばは まえ どおり（twenty-one・T-shirt）", () => {
    expect(matchSpeechAny("I have twenty-one cards.", undefined, ["I have 21 cards"]).ok).toBe(true);
    expect(matchSpeechAny("I like this T-shirt.", undefined, ["I like this t shirt"]).ok).toBe(true);
  });
  it("piñata・Café は アクセントだけ とって 読む", () => {
    expect(itemSpeech("Mateo's piñata game was so much fun!")).toBe("Mateo's pinata game was so much fun!");
    expect(itemSpeech("Café")).toBe("Cafe");
    for (const s of timeline(835)) expect(s.say).not.toContain("pi ata");
  });
});

describe("ループ 233: 黒板の チェック", () => {
  it("なおした レッスンの 黒板に 先生の いわない 文が ない", () => {
    const all = new Set([...fixed.map(([n]) => n), ...frames.map(([n]) => n), ...targets.map(([n]) => n), 1145]);
    for (const n of all) expect(unknownSlideItems(getLesson(n)!), `L${n}`).toEqual([]);
  });
});
