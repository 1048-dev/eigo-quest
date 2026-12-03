/**
 * run19 P2・P6: かいわの ロールプレイ（台本エンジン）・目標の 文・まとめ動画の 話し手。
 *  - QA で 見つかった こと（ハルが「I'm Riko.」・ハルと 話して いるのに「I'm Haru.」を すすめる・「Haru, your turn!」・
 *    とちゅうの「See you in World 2!」・2人の セリフを「—」で つないだ 候補・「AI の セレスト」）が もう おきない
 *  - 1,200 レッスン ぜんぶの シミュレーションで 問題 0。チェックが わざと 入れた まちがいを 見のがさない
 */
import { describe, expect, it } from "vitest";
import { LESSONS, getLesson } from "@/lib/curriculum";
import { pickConversationPartner, scriptedReply, starterLine, type ConversationCharacter, type ConversationTurn } from "@/lib/conversation/engine";
import { NAME_SLOT, buildRolePlay } from "@/lib/conversation/roleplay";
import { goalIssues, simulateAllConversations, simulateConversation } from "@/lib/conversation/simulate";
import { buildRecapScript, recapSpeakerIssues, speakerLabelJa, type RecapScript } from "@/lib/recap/script";
import type { LessonConversation } from "@/lib/domain/types";
import { rewriteGoal } from "../scripts/run19-goals";

/** 候補の さいしょを タップしつづけた ときの かいわ */
function talk(n: number, pick: (s: string[]) => string = (s) => s[0]) {
  const conv = getLesson(n)!.conversation!;
  const character = pickConversationPartner(n, conv);
  const rp = buildRolePlay(n, conv, character);
  const history: ConversationTurn[] = [{ role: "ai", text: starterLine(conv, character, n) }];
  const suggestionsSeen: string[][] = [rp.steps[0].child];
  let s = rp.steps[0].child;
  for (let t = 0; t < 6; t++) {
    const said = pick(s);
    const r = scriptedReply({ conversation: conv, history, childText: said, character, lessonNo: n });
    history.push({ role: "child", text: said }, { role: "ai", text: r.replyEn });
    suggestionsSeen.push(r.suggestions);
    s = r.suggestions;
    if (r.done) return { conv, character, rp, history, suggestionsSeen, done: true };
  }
  return { conv, character, rp, history, suggestionsSeen, done: false };
}

describe("run19 P2: ロールプレイ（QA の 例）", () => {
  it("L1: ハルは ハルの まま。子どもには「I'm 〇〇.」（ハルの なまえを 名のらせない）", () => {
    const t = talk(1);
    expect(t.character).toBe("haru");
    const ai = t.history.filter((h) => h.role === "ai").map((h) => h.text).join(" ");
    expect(ai).not.toMatch(/I'm Riko/);
    expect(t.suggestionsSeen.flat().join(" ")).not.toMatch(/I'm (Haru|Riko|Kiko|Birimo)/);
    expect(t.rp.steps[0].child[0]).toContain(`I'm ${NAME_SLOT}`);
    expect(t.done).toBe(true);
  });

  it("相手は 子どもを キャラの なまえで よばない・とちゅうで「See you in World 2!」と いわない（1〜60 の かいわ）", () => {
    for (let n = 1; n <= 60; n++) {
      const t = talk(n);
      const ai = t.history.filter((h) => h.role === "ai").map((h) => h.text);
      for (const [i, a] of ai.entries()) {
        const own = a.replace(/"[^"]*"/g, "");
        expect(own, `L${n}`).not.toMatch(/(^|[.!?]\s)(Haru|Riko|Kiko|Birimo), (your turn|it's your turn)/i);
        if (i < ai.length - 1) expect(own, `L${n}`).not.toMatch(/See you in World|See you next time/);
      }
    }
  });

  it("候補は 子どもの セリフ だけ（2人の セリフを「—」で つながない・目標の「Q ― A」も わける）", () => {
    for (const l of LESSONS) {
      const rp = buildRolePlay(l.lessonNo, l.conversation!);
      for (const s of rp.steps) for (const c of s.child) expect(c, `L${l.lessonNo}`).not.toMatch(/[―—]/);
    }
  });

  it("ほめことばは 子どもが 候補や 目標を いった ときだけ（「Banana.」には ほめない・「Good job!」は つかわない）", () => {
    for (const n of [30, 93, 107, 117, 321, 602, 843]) {
      const t = talk(n, () => "Banana.");
      for (const h of t.history.filter((x) => x.role === "ai").slice(1)) {
        expect(h.text, `L${n}`).not.toMatch(/^(Nice!|Great!|Cool!|Wonderful!|Good job!|Great job!)/);
        expect(h.text, `L${n}`).not.toMatch(/Good job!/);
      }
    }
  });

  it("「Let's pretend I'm Celeste.」の ときも 相手は ほかの キャラを 名のらない（L1200 は ビリモ）", () => {
    const t = talk(1200);
    expect(t.character).toBe("birimo");
    expect(t.rp.acting).toBe("Celeste");
    const ai = t.history.filter((h) => h.role === "ai").map((h) => h.text).join(" ");
    expect(ai).not.toMatch(/I'm (Haru|Riko|Kiko|Emma)\b/);
  });

  it("だまる → ちがう ことを いう → 候補 でも すすめる（1かいは お手本、2かいめは つぎへ）", () => {
    const conv = getLesson(6)!.conversation!;
    const ch = pickConversationPartner(6, conv);
    const h: ConversationTurn[] = [{ role: "ai", text: starterLine(conv, ch, 6) }];
    const a = scriptedReply({ conversation: conv, history: h, childText: "", character: ch, lessonNo: 6 });
    expect(a.replyEn).toMatch(/Say, "/);
    h.push({ role: "child", text: "" }, { role: "ai", text: a.replyEn });
    const b = scriptedReply({ conversation: conv, history: h, childText: "Banana.", character: ch, lessonNo: 6 });
    expect(b.replyEn).not.toMatch(/Say, "/);
  });
});

describe("run19 P2: シミュレーション（1,200 レッスン）", () => {
  it("ぜんぶの レッスンで 問題 0（相手の なまえ・よびかけ・候補・とちゅうの さよなら・ほめことば・目標）", () => {
    const issues = simulateAllConversations(LESSONS);
    expect(issues.slice(0, 10)).toEqual([]);
  }, 120_000);

  it("チェックは わざと 入れた まちがいを 見のがさない", () => {
    const bad: LessonConversation = {
      scene: "Park", sceneJa: "こうえん",
      lines: [
        { speaker: "Haru", en: "Hello!", ja: "こんにちは！" },
        { speaker: "Riko", en: "Hi! I'm Riko.", ja: "やあ！ わたしは リコ。" },
      ],
      aiTask: { goalJa: "AI の セレストと はなそう", starterEn: "Hello! I'm Riko. Haru, your turn! See you in World 2!", targetExpressions: ["Hi! ― Hello!"] },
    };
    const kinds = new Set(simulateConversation(1, bad, "haru").map((i) => i.kind));
    expect(kinds).toContain("goal-says-ai");
    expect(kinds).toContain("goal-missing-partner");
    expect(kinds.has("partner-claims-other-name") || kinds.has("partner-calls-child-by-name")).toBe(true);
    expect(kinds).toContain("farewell-mid-talk");
    expect(goalIssues(1, { ...bad, aiTask: { ...bad.aiTask, goalJa: "キコと おはなし しよう" } }, "haru").map((i) => i.kind)).toContain("goal-names-other-partner");
  });
});

describe("run19 P2: 目標の 文（goalJa）", () => {
  it("ぜんぶの レッスンで 相手の なまえが あり、「AI」と 書かない", () => {
    for (const l of LESSONS) {
      const g = l.conversation!.aiTask.goalJa;
      expect(g, `L${l.lessonNo}`).not.toMatch(/AI/);
      expect(goalIssues(l.lessonNo, l.conversation!), `L${l.lessonNo}`).toEqual([]);
    }
  });

  it("L1200: 「AI の セレスト」→ ビリモが セレストの やくを する", () => {
    const g = getLesson(1200)!.conversation!.aiTask.goalJa;
    expect(g).toMatch(/^ビリモが セレストの やくを するよ。/);
  });

  it("かきかえの きまり", () => {
    expect(rewriteGoal("AI が でんわを かけて くるよ", "キコ")).toBe("キコが でんわを かけて くるよ");
    expect(rewriteGoal("AI の キコと はなそう", "キコ")).toBe("キコと はなそう");
    expect(rewriteGoal("AI の セレストと はなそう", "ビリモ")).toBe("ビリモが セレストの やくを するよ。セレストと はなそう");
    expect(rewriteGoal("AI の しつもんに こたえよう", "ハル")).toBe("ハルの しつもんに こたえよう");
    expect(rewriteGoal("あいさつ しよう", "リコ")).toBe("リコと、あいさつ しよう");
    expect(rewriteGoal("キコに きいて みよう", "ハル")).toBe("ハルに きいて みよう");
  });
});

describe("run19 P2: AI の 返事も おなじ きまり", () => {
  it("isAcceptableReply: 相手 いがいの キャラを 名のる・キャラの なまえで よぶ 返事は だめ", async () => {
    const { isAcceptableReply } = await import("@/lib/conversation/aiConversation");
    const c: ConversationCharacter = "haru";
    expect(isAcceptableReply("Hi! I'm Riko.", c)).toBe(false);
    expect(isAcceptableReply("Haru, your turn!", "riko")).toBe(false);
    expect(isAcceptableReply("Hi! I'm Haru. Nice to meet you!", c)).toBe(true);
    expect(isAcceptableReply("Let's pretend I'm Celeste. Hello!", "birimo", "Celeste")).toBe(true);
  });
});

describe("run19 P6: まとめ動画の 話し手", () => {
  it("L1: 「Hi! I'm Riko.」は リコの ふきだし（ハルの ふきだしで「わたしは リコです。」と いわない）", () => {
    const s = buildRecapScript(getLesson(1)!);
    const seg = s.segments.find((x) => x.en === "Hi! I'm Riko.")!;
    expect(seg.speaker).toBe("Riko");
    expect(speakerLabelJa(seg.speaker, seg.host)).toBe("リコ");
    expect(recapSpeakerIssues(s)).toEqual([]);
  });

  it("さいしょの 画面は アイコンだけ では ない（きょうの ことばの 絵）", () => {
    const s = buildRecapScript(getLesson(1)!);
    expect(s.segments[0].preview?.length).toBeGreaterThan(0);
  });

  it("ぜんぶの レッスンで 話し手と セリフが あう", () => {
    for (const l of LESSONS) expect(recapSpeakerIssues(buildRecapScript(l)), `L${l.lessonNo}`).toEqual([]);
  });

  it("チェックは まちがいを 見のがさない", () => {
    const s = buildRecapScript(getLesson(1)!);
    const broken: RecapScript = {
      ...s,
      segments: s.segments.map((x, i) => (i === 0 ? { ...x, preview: undefined } : x.en === "Hi! I'm Riko." ? { ...x, speaker: undefined, host: "haru" as const } : x)),
    };
    const issues = recapSpeakerIssues(broken);
    expect(issues.some((p) => p.includes("Haru の ふきだし"))).toBe(true);
    expect(issues.some((p) => p.includes("アイコンだけ"))).toBe(true);
  });
});
