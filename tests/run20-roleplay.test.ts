/**
 * run20 B: ロールプレイ台本（conversation.rolePlay）の エンジンと シミュレーションの チェック。
 *  - 台本が ある レッスンは 台本の とおりに すすむ（相手は 子どもの こたえに 反応する・ちがう ことを いっても やさしく つなぐ）
 *  - QA の 例（L900「Which invention do you like best?」→「Congratulations on 900 lessons!」、L150「I like Fridays. Your turn!」→「It's ten o'clock.」、
 *    相手で ない キャラへの「Great job, Haru!」、とちゅうの「Let's go to World 6!」）を チェックが みつける
 */
import { describe, expect, it } from "vitest";
import { LESSONS, getLesson } from "@/lib/curriculum";
import {
  buildSuggestions, conversationMaxTurns, matchedOptionIndex, pickConversationPartner, scriptedReply, starterLine, usedTargets,
  type ConversationTurn,
} from "@/lib/conversation/engine";
import { implausibleAnswer, rolePlayDataIssues, simulateConversation } from "@/lib/conversation/simulate";
import { buildLessonFlow } from "@/lib/curriculum/questions";
import type { LessonConversation } from "@/lib/domain/types";
import { readdirSync } from "node:fs";
import path from "node:path";
import type { LessonRolePlay } from "../scripts/roleplay/helpers";

/** scripts/roleplay/world-NN.ts を ぜんぶ よむ（ワールドを たしても テストを かえなくて よい） */
const WORLD_FILES = readdirSync(path.join(__dirname, "..", "scripts", "roleplay")).filter((f) => /^world-\d+\.ts$/.test(f)).sort();
const SCRIPTED_WORLDS: number[] = WORLD_FILES.map((f) => Number(f.match(/\d+/)![0]));
const SCRIPTED: LessonRolePlay[] = (
  await Promise.all(WORLD_FILES.map(async (f) => {
    const mod = await import(`../scripts/roleplay/world-${f.match(/\d+/)![0]}.ts`);
    return mod[`WORLD_${f.match(/\d+/)![0]}`] as LessonRolePlay[];
  }))
).flat();

const C7 = getLesson(7)!.conversation!;

describe("run20: ロールプレイ台本の エンジン（L7）", () => {
  const start: ConversationTurn[] = [{ role: "ai", text: starterLine(C7, "kiko", 7) }];
  const say = (history: ConversationTurn[], childText: string) => scriptedReply({ conversation: C7, history, childText, character: "kiko", lessonNo: 7 });

  it("相手・さいしょの ひとこと・候補・さいだい ターンは 台本から", () => {
    expect(pickConversationPartner(7, C7)).toBe("kiko");
    expect(starterLine(C7, "kiko", 7)).toBe(C7.rolePlay!.turns[0].partner.en);
    expect(buildSuggestions(C7, [], 3, "kiko", 7)).toEqual(C7.rolePlay!.turns[0].answers.map((a) => a.en));
    expect(conversationMaxTurns(C7)).toBe(6);
  });

  it("えらんだ 候補への 反応 ＋ つぎの セリフ（日本語・候補の 日本語つき）", () => {
    const r = say(start, "I like pink.");
    expect(r.replyEn).toBe(`Pink is so pretty! ${C7.rolePlay!.turns[1].partner.en}`);
    expect(r.replyJa).toContain("ピンク");
    expect(r.suggestions).toEqual(C7.rolePlay!.turns[1].answers.map((a) => a.en));
    expect(r.suggestionsJa).toEqual(C7.rolePlay!.turns[1].answers.map((a) => a.ja));
    expect(r.done).toBe(false);
  });

  it("候補に ない いろ（I like green.）は 〇〇 の 候補への 反応（ほかの いろの 反応に しない）", () => {
    const r = say(start, "I like green.");
    expect(r.replyEn.startsWith("Oh, nice color!")).toBe(true);
  });

  it("ちがう ことを いっても やさしい ひとことで つぎへ。だまったら 1かい お手本", () => {
    const off = say(start, "Banana pizza.");
    expect(off.replyEn.startsWith("Oh, I see! ")).toBe(true);
    expect(off.replyEn).not.toMatch(/^(Nice|Great|Cool|Wonderful)!/);
    const silent = say(start, "");
    expect(silent.replyEn).toContain('Say, "I like pink."');
    expect(silent.suggestions).toEqual(C7.rolePlay!.turns[0].answers.map((a) => a.en));
  });

  it("さいごの こたえ → 反応 ＋ おわりの ひとこと で おしまい", () => {
    let h = start;
    let r = say(h, "I like purple.");
    h = [...h, { role: "child", text: "I like purple." }, { role: "ai", text: r.replyEn }];
    r = say(h, "Me too!");
    h = [...h, { role: "child", text: "Me too!" }, { role: "ai", text: r.replyEn }];
    r = say(h, "Thank you, Kiko!");
    expect(r.done).toBe(true);
    expect(r.replyEn).toBe(`You're welcome! Let's play! ${C7.rolePlay!.closing.en}`);
    expect(r.suggestions).toEqual([]);
  });

  it("「I'm Ken.」は「Hello! I'm 〇〇.」に あう（はじめの あいさつは なくて よい）", () => {
    expect(matchedOptionIndex("I'm Ken.", ["Hello! I'm 〇〇.", "Hi! I'm 〇〇."])).toBe(0);
    expect(matchedOptionIndex("How are you, Riko?", ["How are you?", "How are you, Riko?"])).toBe(1);
    expect(matchedOptionIndex("How are you?", ["How are you?", "How are you, Riko?"])).toBe(0);
  });

  it("レッスンの かいわ ステップの さいだい ターンも 台本から", () => {
    const steps = buildLessonFlow(getLesson(7)!);
    const conv = steps.find((s) => s.kind === "conversation");
    expect(conv && "maxTurns" in conv ? conv.maxTurns : 0).toBe(6);
  });
});

describe("run20: こたえが しつもんに あうか（implausibleAnswer）", () => {
  it("QA の 例を みつける", () => {
    expect(implausibleAnswer("Which invention do you like best? Why do you like it?", "Congratulations on 900 lessons!")).not.toBeNull();
    expect(implausibleAnswer("I like Fridays. Your turn!", "It's ten o'clock. It's sunny. It's Sunday. Let's play tag!")).not.toBeNull();
    expect(implausibleAnswer("I like Fridays. Your turn!", "I like Saturdays.")).toBeNull();
    expect(implausibleAnswer("What color is it?", "I'm hungry.")).not.toBeNull();
    expect(implausibleAnswer("How many apples?", "It's red.")).not.toBeNull();
    expect(implausibleAnswer("Bread or rice?", "Milk, please.")).not.toBeNull();
    expect(implausibleAnswer("Here you are.", "Hello!")).not.toBeNull();
    expect(implausibleAnswer("I'm sorry!", "That's OK.")).toBeNull();
    expect(implausibleAnswer("Do you like apples?", "Yes, I do.")).toBeNull();
    expect(implausibleAnswer("What's your name?", "I'm 〇〇.")).toBeNull();
  });
});

describe("run20: ロールプレイ台本の データ チェック", () => {
  const base = getLesson(7)!.conversation!;
  const bad: LessonConversation = {
    ...base,
    rolePlay: {
      partner: "kiko",
      turns: [
        { partner: { en: "Which color do you like best? Why do you like it?", ja: "どの いろが すき？ どうして？" }, answers: [
          { en: "Congratulations on 900 lessons!", ja: "900 レッスン おめでとう！", reply: { en: "Great job, Haru!", ja: "すごいね！" } },
          { en: "I like pink.", ja: "ピンクが すき。", reply: { en: "Let's go to World 6!", ja: "ワールド6へ いこう！" } },
        ] },
      ],
      closing: { en: "See you!", ja: "またね！" },
    },
  };

  it("QA の 問題（こたえが あわない・ほかの キャラの なまえ・とちゅうの ワールドへ いく・ターンが みじかい）を みつける", () => {
    const kinds = new Set(rolePlayDataIssues(7, bad).map((i) => i.kind));
    expect(kinds).toContain("roleplay-implausible-answer");
    expect(kinds).toContain("partner-calls-child-by-name");
    expect(kinds).toContain("roleplay-world-travel");
    expect(kinds).toContain("roleplay-turn-count");
    expect(kinds).toContain("roleplay-target-unused");
  });

  it("L1〜400 の 日本語に 漢字が あれば みつける", () => {
    const kanji: LessonConversation = { ...base, rolePlay: { ...base.rolePlay!, closing: { en: "Bye!", ja: "また 明日！" } } };
    expect(rolePlayDataIssues(7, kanji).map((i) => i.kind)).toContain("roleplay-kanji");
  });

  it("22語より ながい 候補は だめ。ただし 目標の 文 そのもの（L845 の 25語）は よい", () => {
    const c845 = getLesson(845)!.conversation!;
    const long = c845.aiTask.targetExpressions.find((t) => t.split(/\s+/).length > 22)!;
    expect(long).toBeDefined();
    expect(rolePlayDataIssues(845, c845).map((i) => i.kind)).not.toContain("long-suggestion");
    const rp = c845.rolePlay!;
    const t0 = rp.turns[0];
    const longer: LessonConversation = {
      ...c845,
      rolePlay: { ...rp, turns: [{ ...t0, answers: [{ ...t0.answers[0], en: `Yes! ${long}` }, ...t0.answers.slice(1)] }, ...rp.turns.slice(1)] },
    };
    expect(rolePlayDataIssues(845, longer).map((i) => i.kind)).toContain("long-suggestion");
  });

  it("目標の 文の なかの 引用（L1172「We said, Hello! I'm Haru.」）は 名のりと しない。目標の そとで 名のれば みつける", () => {
    const c = getLesson(1172)!.conversation!;
    expect(simulateConversation(1172, c)).toEqual([]);
    const rp = c.rolePlay!;
    const t0 = rp.turns[0];
    const claims: LessonConversation = {
      ...c,
      rolePlay: { ...rp, turns: [{ ...t0, answers: [{ ...t0.answers[0], en: "Hello! I'm Haru. Nice to meet you." }, ...t0.answers.slice(1)] }, ...rp.turns.slice(1)] },
    };
    expect(rolePlayDataIssues(1172, claims).map((i) => i.kind)).toContain("child-told-character-name");
  });

  it("1,200 レッスン ぜんぶに 台本が あり、ぜんぶ 問題 0（データ・シミュレーション）", () => {
    const withRp = LESSONS.filter((l) => l.conversation?.rolePlay);
    expect(LESSONS.length).toBe(1200);
    expect(LESSONS.filter((l) => !l.conversation?.rolePlay).map((l) => l.lessonNo)).toEqual([]);
    expect(withRp.length).toBe(1200);
    const issues = withRp.flatMap((l) => simulateConversation(l.lessonNo, l.conversation!));
    expect(issues).toEqual([]);
  }, 120_000); // ふだん 約 14 秒。PC が 重い（check:all の とちゅう）と 30 秒を こえた

  it("world-NN.json の 台本は scripts/roleplay/world-NN.ts と おなじ（npm run roleplay:merge -- NN）", () => {
    expect(SCRIPTED.length).toBe(SCRIPTED_WORLDS.length * 30);
    for (const d of SCRIPTED) {
      const conv = getLesson(d.lessonNo)!.conversation!;
      expect(conv.rolePlay, `L${d.lessonNo}`).toEqual(d.rolePlay);
      expect(conv.aiTask.starterEn).toBe(d.rolePlay.turns[0].partner.en);
    }
  });

  it("目標「～ said, ～.」は 引用の \"…\" が あっても つかった ことに なる（L308）", () => {
    expect(usedTargets('Our teacher said, "Well done!"', ["～ said, ～."])).toEqual(["～ said, ～."]);
    expect(usedTargets("Our teacher said, 'Well done!'", ["～ said, ～."])).toEqual(["～ said, ～."]);
  });

  it("台本の ない レッスンは シミュレーションで roleplay-missing に なる（1,200 レッスン ぜんぶに 台本が いる）", () => {
    const { rolePlay: _rp, ...noRp } = getLesson(700)!.conversation!;
    void _rp;
    const kinds = simulateConversation(700, noRp).map((i) => i.kind);
    expect(kinds).toContain("roleplay-missing");
    expect(simulateConversation(700, getLesson(700)!.conversation!).map((i) => i.kind)).not.toContain("roleplay-missing");
  });

  it("ワールド1〜40（L1〜1200）ぜんぶに 台本ファイルと 台本が あり、小1（〜L200）は 3〜4 ターン・それより あとは 4〜6 ターン", () => {
    for (let w = 1; w <= 40; w++) expect(SCRIPTED_WORLDS, `world-${w}`).toContain(w);
    const nos = SCRIPTED_WORLDS.flatMap((w) => Array.from({ length: 30 }, (_, i) => (w - 1) * 30 + i + 1));
    for (const n of nos) {
      const rp = getLesson(n)!.conversation!.rolePlay;
      expect(rp, `L${n}`).toBeDefined();
      const [min, max] = n <= 200 ? [3, 4] : [4, 6];
      expect(rp!.turns.length).toBeGreaterThanOrEqual(min);
      expect(rp!.turns.length).toBeLessThanOrEqual(max);
    }
  });
});
