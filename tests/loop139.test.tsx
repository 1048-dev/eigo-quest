/**
 * 改善ループ 139（C: の あきが 1.3 GB で ビルド なし。コードと テストだけ）:
 *  1. 台本の かいわの 返事（サーバーの レッスン）も 1・2年（かなモード）なら 漢字の やくを 出さない
 *  2. クイズの うごきの 選択肢（tpr_reflex）は かなモードで 漢字が あれば 絵だけ・漢字の 問題文は かなの きまった 文
 *  3. テストの かいせつ・こたえ・まちがえた もんだいの れんしゅうの かいせつも かなモードで 漢字を 出さない
 *  4. まとめ（/recap）の 題・ふきだし・いみも
 *  5. 暗証番号の 15分 5回は 端末ごと（子どもの 端末で まちがえても 保護者の 端末は 入れる）
 *  6. 「1380分ほど」→「23時間ほど」・暗証番号の 429 に「暗証番号を忘れた」の 道
 *  7. ワークブックは No.1 から ぜんぶ ひらける（まえは いまと 1つ まえ だけ）
 *  8. 申し込んだ おためしを 解約した ときの ことば
 *  9. 「おとで えらぼう」は かなモードで 漢字の いみの 問題を 出さない
 * 10. 学習レポートの ファイル名に 子の 名前
 */
import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { choiceLabelForChild, promptJaForChild, PROMPT_KANA_FALLBACK } from "@/lib/kana/gradeKanji";
import { hasKanji } from "@/lib/kana";
import { KanaModeProvider } from "@/lib/kana/KanaMode";
import { QuestionView } from "@/components/test/QuestionView";
import { tooManyAttempts, waitJa, PIN_LOCK_HINT_JA } from "@/lib/auth/api";
import { pinKeys, pinLimiter, pinParentLimiter, resetAllLimiters } from "@/lib/auth/rateLimit";
import { reportLinks } from "@/lib/services/parentService";
import { planLabelJa, planState } from "@/lib/billing/access";
import { reportContentDisposition } from "@/lib/report/fileName";

const src = (p: string) => readFileSync(p, "utf8").replace(/\r\n/g, "\n");

describe("1・2年（かなモード）の クイズの 文字", () => {
  it("うごきの 選択肢は 漢字が あれば 絵だけ（かなの 選択肢・3〜6年・ほかの 形式は そのまま）", () => {
    expect(choiceLabelForChild("🍽️ 大きく ひとくち たべて。", "tpr_reflex", true)).toBe("🍽️");
    expect(choiceLabelForChild("👏 てを たたいて。", "tpr_reflex", true)).toBe("👏 てを たたいて。");
    expect(choiceLabelForChild("🍽️ 大きく ひとくち たべて。", "tpr_reflex", false)).toBe("🍽️ 大きく ひとくち たべて。");
    expect(choiceLabelForChild("大地", "meaning_choose", true)).toBe("大地");
    expect(choiceLabelForChild("大きく たべて", "tpr_reflex", true)).toBe("大きく たべて");
  });

  it("漢字の 問題文は かなの きまった 文（なければ みじかい かなの ことば）", () => {
    expect(promptJaForChild("英語で なんと よむ？", true)).toBe("えいごで なんと よむ？");
    expect(promptJaForChild("気持ちの 慣用句。＿＿ に 入る ことばは どれ？", true)).toBe(PROMPT_KANA_FALLBACK);
    expect(promptJaForChild("英語で なんと よむ？", false)).toBe("英語で なんと よむ？");
    expect(promptJaForChild("えいごを きいたら すぐに うごきを えらぼう！", true)).toBe("えいごを きいたら すぐに うごきを えらぼう！");
    // きまった かなの 文に 漢字が まざって いない
    for (const p of ["英語で なんと よむ？", "空港の 数字。英語で なんと よむ？", "数と たんいの 読みかた。英語で どう よむ？", "大きな 数と わりあい。英語で どう よむ？",
      "苦手な 音の 総点検。きこえた ことばは どれ？", "音の ことば。この 場面の 音は どれ？", "英語で いうと、つよく よむ ところは どれ？",
      "英語に なった 日本語。英語の つづりは どれ？", "アメリカ英語の やわらかい t。きこえる 音に ちかいのは どれ？"]) {
      const k = promptJaForChild(p, true)!;
      expect(hasKanji(k), k).toBe(false);
      expect(k).not.toBe(PROMPT_KANA_FALLBACK);
    }
  });

  it("QuestionView: かなモードでは 漢字の うごきが 絵だけ・問題文も かな（こたえの id は おなじ）", () => {
    const q = { id: "q1", type: "tpr_reflex", promptJa: "英語で なんと よむ？", choices: [{ id: "a", label: "🍽️ 大きく ひとくち たべて。" }, { id: "b", label: "👏 てを たたいて。" }] } as never;
    const kana = renderToStaticMarkup(createElement(KanaModeProvider, { fixed: { kana: true, currentLesson: 450, schoolGrade: 1 }, children: createElement(QuestionView, { q, onAnswer: () => {} }) }));
    expect(kana).not.toContain("大きく");
    expect(kana).not.toContain("英語");
    expect(kana).toContain("🍽️");
    expect(kana).toContain("👏 てを たたいて。");
    const g5 = renderToStaticMarkup(createElement(KanaModeProvider, { fixed: { kana: false, currentLesson: 450, schoolGrade: 5 }, children: createElement(QuestionView, { q, onAnswer: () => {} }) }));
    expect(g5).toContain("🍽️ 大きく ひとくち たべて。");
    expect(g5).toContain("英語で なんと よむ？");
  });
});

describe("1・2年（かなモード）の かいわ・テスト・まとめ・おとで えらぼう（ソース）", () => {
  it("台本の 返事も contentJaForChild", () => {
    expect(src("src/components/lesson/ConversationStep.tsx")).toMatch(/reply\.source === "ai" \? aiJaForChild\(t \? gradeJa\(t\) : t, aiKana, kanaMode\.schoolGrade\) : contentJaForChild\(t, kanaMode\.kana\) \|\| undefined/); // loop148
  });
  it("テストの かいせつ・こたえ・れんしゅう", () => {
    const t = src("src/components/test/TestRunner.tsx");
    expect(t).toContain("contentJaForChild(f.explanationJa, kanaMode.kana)");
    // loop147: 3〜6年の よみ（labelsForGrade）を とおした こたえ
    expect(t).toContain("choiceLabelForChild(answerLabel, q?.type");
    expect(t).not.toMatch(/\{f\.correctAnswer\}<\/b>/);
    expect(src("src/components/test/WrongPractice.tsx")).toContain("contentJaForChild(item.explainJa, kana)");
  });
  it("まとめの 題・ふきだし・いみ", () => {
    const r = src("src/components/recap/RecapPlayer.tsx");
    expect(r).toContain("contentJaForChild(script.titleJa, kana)");
    expect(r).toContain("contentJaForChild(seg.sayJa, kana)");
    expect(r).toContain("contentJaForChild(seg.ja, kana)");
    expect(r).not.toMatch(/\{script\.titleJa\}/);
  });
  it("おとで えらぼう: かなモードで 漢字の いみを 出さない", () => {
    // loop140: 問題は のぞかず「🔊 おてほん」と おなじ ものを えらぶ 形に（tests/loop140 で 画面を たしかめる）
    const l = src("src/components/lesson/LessonSteps.tsx");
    expect(l).toContain("const pickJa = p ? contentJaForChild(p.ja, kana) : undefined;");
    expect(l).toContain("contentJaForChild(e.ja, kana) || LIST_MARKS[items.indexOf(e)] || items.indexOf(e) + 1");
  });
});

describe("暗証番号の まちがいの 回数", () => {
  it("15分 5回は 端末ごと（子どもの 端末で 5回 まちがえても 保護者の 端末は ためせる）・保護者 ぜんたいは 15回", async () => {
    resetAllLimiters();
    const kid = pinKeys("p1", "s-kid");
    const mom = pinKeys("p1", "s-mom");
    expect(kid.parent).toBe(mom.parent);
    for (let i = 0; i < 5; i++) expect((await pinLimiter.hit(kid.device)).ok).toBe(true);
    expect((await pinLimiter.hit(kid.device)).ok).toBe(false);
    expect((await pinLimiter.hit(mom.device)).ok).toBe(true);
    for (let i = 0; i < 15; i++) expect((await pinParentLimiter.hit(kid.parent)).ok).toBe(true);
    expect((await pinParentLimiter.hit(kid.parent)).ok).toBe(false);
    resetAllLimiters();
  });
  it("verify-pin・reset-pin が 端末の キーを つかう", () => {
    const v = src("src/app/api/parent/verify-pin/route.ts");
    expect(v).toContain("pinLimiter.hit(keys.device)");
    expect(v).toContain("pinParentLimiter.hit(keys.parent)");
    // loop140: 1日 40回も 端末ごと（保護者 ぜんたいは pinParentDayLimiter）
    expect(v).toContain("pinDayLimiter.hit(keys.device)");
    expect(v).toContain("pinParentDayLimiter.hit(keys.parent)");
    expect(v).not.toMatch(/pinLimiter\.hit\(key\)/);
    const r = src("src/app/api/parent/reset-pin/route.ts");
    for (const s of ["pinLimiter.reset(keys.device)", "pinParentLimiter.reset(keys.parent)", "pinDayLimiter.reset(keys.parent)"]) expect(r).toContain(s);
  });
  it("待ち時間は 60分を こえたら 時間で・暗証番号の 429 は 解除の 道つき", async () => {
    expect(waitJa(23 * 3600)).toBe("23時間ほど");
    expect(waitJa(82_800 - 60)).toBe("23時間ほど");
    expect(waitJa(3600)).toBe("60分ほど");
    expect(waitJa(5)).toBe("1分ほど");
    const body = await tooManyAttempts(82_000, PIN_LOCK_HINT_JA).json();
    expect(body.messageJa ?? body.error ?? JSON.stringify(body)).toContain("時間ほど");
    expect(JSON.stringify(body)).toContain("暗証番号を忘れた");
    expect(JSON.stringify(body)).not.toMatch(/\d{3,}分/);
  });
});

describe("ワークブックは No.1 から", () => {
  it("L61 の 子: いま No.4・まえ No.3・それより まえ No.2, No.1", () => {
    const m = new Map(Array.from({ length: 60 }, (_, i) => [i + 1, "2026-12-10"] as [number, string]));
    const r = reportLinks(m, new Date("2026-12-20T03:00:00Z"));
    expect(r.workbook?.pack).toBe(4);
    expect(r.prevWorkbook?.pack).toBe(3);
    expect(r.olderWorkbooks.map((w) => w.pack)).toEqual([2, 1]);
    expect(r.olderWorkbooks[1]).toEqual({ pack: 1, start: 1, end: 20, url: "/workbooks/month-01.pdf" });
  });
  it("はじめの 40 レッスンでは それより まえは ない", () => {
    expect(reportLinks(new Map(), new Date("2026-12-20T03:00:00Z")).olderWorkbooks).toEqual([]);
    const m = new Map(Array.from({ length: 25 }, (_, i) => [i + 1, "2026-12-10"] as [number, string]));
    expect(reportLinks(m, new Date("2026-12-20T03:00:00Z")).olderWorkbooks).toEqual([]);
  });
  it("画面は「それより前のワークブック」を たたんで 出す", () => {
    expect(src("src/components/parent/WeeklyPanel.tsx")).toContain("それより前のワークブック");
  });
});

describe("申し込んだ おためしを 解約", () => {
  const cfg = { enabled: true, trialDays: 14, startsAt: null };
  const base = { createdAt: new Date("2026-12-01T00:00:00Z"), subscriptionStatus: "TRIALING" as const, stripeSubscriptionId: "sub_1", trialEndsAt: new Date("2026-12-15T00:00:00Z"), currentPeriodEnd: new Date("2026-12-15T00:00:00Z") };
  const now = new Date("2026-12-10T00:00:00Z");
  it("解約の 手続きずみ なら「請求は ありません」", () => {
    const s = planState({ ...base, cancelAtPeriodEnd: true }, cfg, now);
    expect(planLabelJa(s)).toContain("無料体験のあとの請求はありません");
    expect(planLabelJa(s)).not.toContain("お支払いが始まります");
  });
  it("解約して いなければ いままでどおり", () => {
    const s = planState({ ...base, cancelAtPeriodEnd: false }, cfg, now);
    expect(s).toEqual({ kind: "trial", endsAt: base.currentPeriodEnd, daysLeft: 5, subscribed: true });
    expect(planLabelJa(s)).toContain("お支払いが始まります");
  });
});

describe("学習レポートの ファイル名", () => {
  it("きょうだいで ちがう 名前（ASCII ＋ UTF-8 の 名前）", () => {
    const a = reportContentDisposition("2026-12", "はると", "cmabc1234");
    const b = reportContentDisposition("2026-12", "ゆい", "cmxyz9876");
    expect(a).toContain('filename="eigo-quest-report-2026-12-1234.pdf"');
    expect(b).toContain('filename="eigo-quest-report-2026-12-9876.pdf"');
    expect(a).toContain(`filename*=UTF-8''${encodeURIComponent("eigo-quest-2026-12-はると.pdf")}`);
    expect(a).not.toBe(b);
  });
  it("ファイル名に つかえない 文字・空の 名前", () => {
    expect(reportContentDisposition("2026-12", 'a/b"c\u200b', "x1")).toContain(`filename*=UTF-8''${encodeURIComponent("eigo-quest-2026-12-abc.pdf")}`);
    expect(reportContentDisposition("2026-12", "\u200b", "x1")).toBe('inline; filename="eigo-quest-report-2026-12-x1.pdf"');
  });
  it("ルートが つかう", () => {
    expect(src("src/app/api/parent/report/route.ts")).toContain("reportContentDisposition(month, child.nickname, child.id)");
  });
});
