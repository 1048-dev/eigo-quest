/**
 * 改善ループ 110: ロールプレイの 〇〇 の ある お手本の 🔊。まえは 〇〇 を ぬいて「I'm ing.」「I have on Monday.」
 * 「My favorite food is.」と よんで いた → 〇〇 は「…」（間）に する。声の 計画（conversationTtsLines）と 画面（ConversationStep）は おなじ 文。
 */
import { describe, expect, it } from "vitest";
import { LESSONS } from "@/lib/curriculum";
import { NAME_SLOT, buildRolePlay, spokenSlotModel } from "@/lib/conversation/roleplay";
import { conversationTtsLines, pickConversationPartner } from "@/lib/conversation/engine";
import { speechSentences } from "@/lib/speech/voice";
import { speakTtsText } from "@/lib/speech/ttsKey";
import { readFileSync } from "node:fs";

describe("〇〇 の お手本の 声", () => {
  it("〇〇 は「…」に なる", () => {
    expect(spokenSlotModel("My favorite food is 〇〇.")).toBe("My favorite food is…");
    expect(spokenSlotModel("I'm 〇〇ing.")).toBe("I'm…");
    expect(spokenSlotModel("I have 〇〇 on Wednesday.")).toBe("I have… on Wednesday.");
    expect(spokenSlotModel("A 〇〇, please.")).toBe("A… please.");
    expect(spokenSlotModel("Hi! I'm 〇〇. Nice to meet you.")).toBe("Hi! I'm… Nice to meet you.");
    expect(spokenSlotModel("Do you like 〇〇?")).toBe("Do you like…?");
    expect(spokenSlotModel("Once upon a time, 〇〇 lived here.")).toBe("Once upon a time, … lived here.");
    expect(spokenSlotModel("I like cats.")).toBe("I like cats.");
  });

  it("「…」で 文が わかれない（I have… on Wednesday. は 1つの 声）", () => {
    expect(speechSentences(spokenSlotModel("I have 〇〇 on Wednesday."), "en")).toEqual(["I have… on Wednesday."]);
    expect(speechSentences(spokenSlotModel("Hi! I'm 〇〇. Nice to meet you."), "en")).toEqual(["Hi!", "I'm… Nice to meet you."]);
  });

  it("ぜんぶの レッスン: 〇〇 の お手本は 声の 計画に「…」で 入り、ぬいた かたち（I'm ing・is.）は ない", () => {
    let n = 0;
    for (const L of LESSONS) {
      const conv = (L as { conversation?: Parameters<typeof buildRolePlay>[1] }).conversation;
      if (!conv?.aiTask) continue;
      const who = pickConversationPartner(L.lessonNo, conv);
      const lines = new Set(conversationTtsLines(conv, who, L.lessonNo));
      for (const s of buildRolePlay(L.lessonNo, conv, who).steps) for (const c of s.child) {
        if (!c?.includes(NAME_SLOT)) continue;
        n++;
        const spoken = spokenSlotModel(c);
        expect(lines.has(spoken), `L${L.lessonNo} ${c}`).toBe(true);
        expect(spoken, `L${L.lessonNo} ${c}`).toContain("…");
        expect(spoken, `L${L.lessonNo} ${c}`).not.toMatch(/〇|\b(?:is|to|a|the|at|I'm|We're)[.!?]$|\s(?:ing)\b|  /);
      }
    }
    expect(n).toBeGreaterThan(400);
  });

  it("ハイフンの つづり・Zzz は 先生の 声と おなじ よみ（字幕は かわらない）", () => {
    expect(speakTtsText("Thank you! My name is Riko. R-I-K-O. I like swimming.", "en")).toBe("Thank you! My name is Riko. R, I, K, O. I like swimming.");
    expect(speakTtsText("Zzz... Me too!", "en")).toBe("Snore, snore. Me too!");
    expect(speakTtsText("It's Sunday! Sleep in! Zzz...", "en")).toBe("It's Sunday! Sleep in! Snore, snore.");
    expect(speakTtsText("tug-of-war T-shirt", "en")).toBe("tug-of-war T-shirt");
  });

  it("画面の 🔊 と だまった ときの お手本も おなじ 関数", () => {
    const src = readFileSync("src/components/lesson/ConversationStep.tsx", "utf8");
    expect(src).toContain("const spokenModel = spokenSlotModel;");
    expect(src).not.toMatch(/split\(NAME_SLOT\)\.join\(""\)/);
  });
});
