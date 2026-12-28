/**
 * 改善ループ 223: QA（3〜6年の 文法の ことば・マイクの めあて）で 見つけた なおし
 *  1. 「Your turn」で 黒板に ～ の わくが あり、ほかは 先生の しつもん・ことば 1つ だけ → マイクの きまった めあて なし
 *     （まえは 先生の しつもんや「Your turn! I want...」が めあてで、ほんとうの こたえが「もういちど」に なった）
 *  2. 「Make your own!」「Say yours!」「You choose!」で 黒板の 文が 1つ → きまった めあて なし
 *  3. 1・2年の「あなたの ばん」も えらぶ こたえ（どれか 1つで いえた）
 *  4. 黒板 14（L337・L379・L513・L523・L556・L566・L623・L739・L745・L779・L851・L855・L856・L858）
 *  5. こどもが 見る testPoints／tipJa の 強勢・動詞・名詞・句動詞・過去分詞・しいん／ぼいん → こどもの ことば（声 なし）
 */
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { getLesson } from "@/lib/curriculum";
import { speakAltsOf, speakTargetOf, type ListenSegment } from "@/lib/teacher/listenFirst";
import { buildTeacherTimeline } from "@/lib/teacher/timeline";

const seg = (say: string, items: string[], kind = "repeat") =>
  ({ kind, lang: "en", say, subtitleEn: say, pauseMs: 4000, slide: { title: "", items } }) as unknown as ListenSegment;

const targetsOf = (n: number) => buildTeacherTimeline(getLesson(n)! as never).segments.filter((s) => s.speakTarget).map((s) => s.speakTarget!);

describe("ループ 223", () => {
  it("スクリプトを もう いちど うごかしても なにも かわらない", () => {
    expect(execFileSync(process.execPath, ["scripts/loop223-content.mjs", "--dry"], { encoding: "utf8" })).toMatch(/dry: 0 かえた/);
  });

  it("わく（～）＋ 先生の しつもん だけ → きまった めあて なし", () => {
    expect(speakTargetOf(seg("Your turn! What do you like? I like ～.", ["What do you like?", "I like ～."]))).toBeUndefined();
    expect(speakTargetOf(seg("Your turn! I want...", ["I want ～."]))).toBeUndefined();
    // 子どもが たずねる ばめんは しつもんが めあての まま
    expect(speakTargetOf(seg("Your turn! Ask me. What do you like?", ["What do you like?", "I like ～."]))).toBe("What do you like?");
    // ふつうの くりかえしは そのまま
    expect(speakTargetOf(seg("Repeat after me. I like dogs.", ["I like dogs."]))).toBe("I like dogs.");
  });

  it("Make your own! ／ Say yours! で 黒板の 文が 1つ → きまった めあて なし。Now you! だけ では けさない", () => {
    expect(speakTargetOf(seg("Your turn! Think of a snowy day. I wear a thick coat to keep warm. Say yours!", ["I wear a thick coat to keep warm."]))).toBeUndefined();
    expect(speakTargetOf(seg("Your turn! Make your own. We should share the ball.", ["We should share the ball."]))).toBeUndefined();
    expect(speakTargetOf(seg("Your turn! Now you. I can swim.", ["I can swim."]))).toBe("I can swim.");
  });

  it("1・2年の「あなたの ばん」も どれか 1つで いえた", () => {
    expect(speakAltsOf(seg("あなたの ばん！ I'm fine. I'm great!", ["I'm fine.", "I'm great!"]))).toEqual(["I'm fine.", "I'm great!"]);
  });

  it("ぜんぶの レッスンで けした めあては 「Your turn」系 だけ（ほかの くりかえしは のこる）", () => {
    // L933: 先生の れい（A library is a place where I read.）と ちがう 黒板の 文が めあてに ならない
    const own = buildTeacherTimeline(getLesson(933)! as never).segments.filter((s) => /library is a place where I read/.test(s.subtitleEn));
    expect(own.length).toBeGreaterThan(0);
    expect(own.every((s) => !s.speakTarget)).toBe(true);
    // L1: ふつうの まね（Hello! I'm Haru.）は めあてが のこる
    expect(targetsOf(1).length).toBeGreaterThan(3);
  });

  it("黒板: 先生の いう 文と あう（L566 Squeeze/Push/Shake・L623 Take care.・L745 First/Then）", () => {
    expect(getLesson(566)!.teacher!.segments[17].slide!.items).toEqual(["Squeeze it.", "Push it.", "Shake it."]);
    expect(getLesson(623)!.teacher!.segments[17].slide!.items).toEqual(["Take care.", "Talk to you later."]);
    expect(getLesson(745)!.teacher!.segments[17].slide!.items).toEqual(["First, ～.", "Then, ～."]);
  });

  it("1〜3年の クイズの 解説（w13・w14・questions.ts の y）に ぼいん／しいん を つかわない（コメント いがい）", () => {
    for (const f of ["src/lib/curriculum/phonicsQ/w13.ts", "src/lib/curriculum/w14Phonics.ts", "src/lib/curriculum/questions.ts"]) {
      const code = readFileSync(f, "utf8").split(/\r?\n/).filter((l) => !/^\s*(\/\/|\/?\*)/.test(l)).map((l) => l.replace(/\/\/.*$/, ""));
      expect(code.filter((l) => /ぼいん|しいん/.test(l)), f).toEqual([]);
    }
  });

  it("こどもが 見る testPoints に 文法の むずかしい ことばが ない（L801〜1200）", () => {
    const bad = /強勢|動詞|名詞|形容詞|句動詞|過去分詞|関係代名詞|母音/;
    const hits: string[] = [];
    for (let n = 801; n <= 1200; n++) for (const t of getLesson(n)!.school?.testPoints ?? []) if (bad.test(t)) hits.push(`L${n}: ${t}`);
    expect(hits).toEqual([]);
  });
});
