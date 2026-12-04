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
import { WORLD_01 } from "../scripts/roleplay/world-01";
import { WORLD_02 } from "../scripts/roleplay/world-02";
import { WORLD_03 } from "../scripts/roleplay/world-03";
import { WORLD_04 } from "../scripts/roleplay/world-04";
import { WORLD_05 } from "../scripts/roleplay/world-05";
import { WORLD_06 } from "../scripts/roleplay/world-06";
import { WORLD_07 } from "../scripts/roleplay/world-07";
import { WORLD_08 } from "../scripts/roleplay/world-08";
import { WORLD_09 } from "../scripts/roleplay/world-09";
import { WORLD_10 } from "../scripts/roleplay/world-10";
import { WORLD_11 } from "../scripts/roleplay/world-11";
import { WORLD_12 } from "../scripts/roleplay/world-12";
import { WORLD_13 } from "../scripts/roleplay/world-13";
import { WORLD_14 } from "../scripts/roleplay/world-14";
import { WORLD_15 } from "../scripts/roleplay/world-15";
import { WORLD_16 } from "../scripts/roleplay/world-16";
import { WORLD_17 } from "../scripts/roleplay/world-17";
import { WORLD_18 } from "../scripts/roleplay/world-18";
import { WORLD_19 } from "../scripts/roleplay/world-19";
import { WORLD_20 } from "../scripts/roleplay/world-20";
import { WORLD_21 } from "../scripts/roleplay/world-21";
import { WORLD_22 } from "../scripts/roleplay/world-22";
import { WORLD_23 } from "../scripts/roleplay/world-23";
import { WORLD_24 } from "../scripts/roleplay/world-24";
import { WORLD_25 } from "../scripts/roleplay/world-25";

const SCRIPTED = [...WORLD_01, ...WORLD_02, ...WORLD_03, ...WORLD_04, ...WORLD_05, ...WORLD_06, ...WORLD_07, ...WORLD_08, ...WORLD_09, ...WORLD_10, ...WORLD_11, ...WORLD_12, ...WORLD_13, ...WORLD_14, ...WORLD_15, ...WORLD_16, ...WORLD_17, ...WORLD_18, ...WORLD_19, ...WORLD_20, ...WORLD_21, ...WORLD_22, ...WORLD_23, ...WORLD_24, ...WORLD_25];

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

  it("台本の ある レッスンは ぜんぶ 問題 0（データ・シミュレーション）", () => {
    const withRp = LESSONS.filter((l) => l.conversation?.rolePlay);
    expect(withRp.length).toBeGreaterThanOrEqual(660);
    const issues = withRp.flatMap((l) => simulateConversation(l.lessonNo, l.conversation!));
    expect(issues).toEqual([]);
  });

  it("world-NN.json の 台本は scripts/roleplay/world-NN.ts と おなじ（npm run roleplay:merge -- NN）", () => {
    expect(SCRIPTED.length).toBe(750);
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

  it("ワールド1〜25（L1〜750）は ぜんぶ 台本が あり、小1（〜L200）は 3〜4 ターン・それより あとは 4〜6 ターン", () => {
    for (let n = 1; n <= 750; n++) {
      const rp = getLesson(n)!.conversation!.rolePlay;
      expect(rp, `L${n}`).toBeDefined();
      const [min, max] = n <= 200 ? [3, 4] : [4, 6];
      expect(rp!.turns.length).toBeGreaterThanOrEqual(min);
      expect(rp!.turns.length).toBeLessThanOrEqual(max);
    }
  });
});
