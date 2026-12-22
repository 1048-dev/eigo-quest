/**
 * 改善ループ 138（C: の あきが 1.3 GB で ビルド なし。コードと テストだけ）:
 *  1. プランが おわった マップ（ステージ なしの planLocked）を「とどかない」と みなさない
 *  2・3. ステータス・レッスン・テストの 出題の 402 → おわりの カード（まえは でんぱの カード・ふつうの エラー）
 *  4. おうちの方の ?add=1&welcome=1 などは 1回 よんだら けす
 *  5. 子どもの 画面の 401（ログインしてください。）・403 BAD_ORIGIN は かなで
 *  6. 書く 問題の AI の ことばを 学年で
 *  7・8. 1・2年（かなモード）の 子の L401〜: 漢字の ある 字幕・やく・こつ・題・まとめ を 出さない（いみ・問題文は のこす）
 *  9. 申し込んだ おためしの おわりは はじめての 請求の 日
 * 10. 最終学習日の「今日」は 日本時間
 */
import { afterEach, describe, expect, it, vi } from "vitest";
import { readFileSync } from "node:fs";
import { LESSONS, getLesson } from "@/lib/curriculum";
import { lessonForChild, GOAL_KANA_FALLBACK, EXPLAIN_KANA_FALLBACK } from "@/lib/kana/lessonForChild";
import { contentJaForChild, writtenFeedbackForChild } from "@/lib/kana/gradeKanji";
import { hasKanji } from "@/lib/kana";
import { buildTeacherTimeline } from "@/lib/teacher/timeline";
import { planState } from "@/lib/billing/access";
import { formatStudyDate } from "@/components/parent/ChildCard";
import { apiGet, LOGIN_GONE_KID, PAGE_OLD_KID } from "@/lib/api/client";
import { ErrorBodySchema } from "@/lib/api/contracts";

const src = (p: string) => readFileSync(p, "utf8").replace(/\r\n/g, "\n");

describe("1〜3. プランが おわった とき の 画面", () => {
  it("マップ: planLocked で ステージ なしは そのまま 出す（内蔵の L1 マップ・でんぱの カードに しない）", () => {
    const s = src("src/app/map/page.tsx");
    const i = s.indexOf("if (r.ok && r.data.planLocked && !r.data.user && !r.data.offline) {");
    expect(i).toBeGreaterThan(0);
    expect(i).toBeLessThan(s.indexOf("const usable = "));
  });
  it("ステータス・レッスン・テストの 出題は 402 で おわりの カード", () => {
    const d = src("src/app/dashboard/page.tsx");
    expect(d).toContain("if (r.status === 402) { setPlanEnded(true); return; }");
    expect(d.indexOf("if (planEnded) return <OtherChildCard plan />;")).toBeLessThan(d.indexOf("if (!d) return"));
    const l = src("src/app/lesson/[lessonNo]/page.tsx");
    expect(l).toContain("if (r.status === 402) { setPlanEnded(true); return; }");
    expect(l).toContain("if (planEnded) return <OtherChildCard plan />;");
    const t = src("src/components/test/TestRunner.tsx");
    expect(t).toContain(`if (res.status === 402) { setOtherChild("plan"); return; }`);
  });
});

describe("4. おうちの方の アドレスの しるし", () => {
  it("add・welcome・line・pdf は よんだら replace で けす", () => {
    const s = src("src/app/parent/page.tsx");
    expect(s).toContain(`if (["add", "welcome", "line", "pdf"].some((x) => params.has(x))) router.replace(`);
  });
});

describe("5. 子どもの 画面の 401・403 は かなで", () => {
  const realFetch = globalThis.fetch;
  afterEach(() => { globalThis.fetch = realFetch; });
  const reply = (status: number, body: unknown) => { globalThis.fetch = vi.fn(async () => new Response(JSON.stringify(body), { status })) as typeof fetch; };
  it("NOT_LOGGED_IN → ログインが きれたみたい", async () => {
    reply(401, { error: "ログインしてください。", code: "NOT_LOGGED_IN" });
    const r = await apiGet("/api/x", ErrorBodySchema);
    expect(r.error).toBe(LOGIN_GONE_KID);
    expect(hasKanji(r.error ?? "")).toBe(false);
  });
  it("BAD_ORIGIN → がめんが ふるく なった", async () => {
    reply(403, { error: "このリクエストは受け付けられません。ページを開き直してください。", code: "BAD_ORIGIN" });
    expect((await apiGet("/api/x", ErrorBodySchema)).error).toBe(PAGE_OLD_KID);
  });
  it("ほかの 4xx（暗証番号 など）は いままで どおり", async () => {
    reply(400, { error: "暗証番号がちがいます。", code: "PIN_WRONG" });
    expect((await apiGet("/api/x", ErrorBodySchema)).error).toBe("暗証番号がちがいます。");
  });
});

describe("6. 書く 問題の AI の ことば", () => {
  const ai = { verdict: "WRONG", feedbackJa: "綴りが違います。最後の文字を確認しよう。" };
  it("1・2年（かな）・3年の 4月 には 出さない → かなの ことば", () => {
    expect(writtenFeedbackForChild(ai, true, 1)).toBe("もういちど かいてみよう！");
    expect(writtenFeedbackForChild({ ...ai, verdict: "RETRY" }, false, 3, new Date("2027-04-20T03:00:00Z"))).toBe("おしい！ もういちど かいてみよう。");
  });
  it("ならった 漢字 だけ・学年が わからない ときは そのまま", () => {
    expect(writtenFeedbackForChild({ verdict: "PASS", feedbackJa: "正しく 書けたね！" }, false, 3)).toBe("正しく 書けたね！");
    expect(writtenFeedbackForChild(ai, false, null)).toBe(ai.feedbackJa);
    expect(writtenFeedbackForChild({ verdict: "PASS", feedbackJa: "" }, true, 1)).toBe("");
  });
  it("レッスン・テストの 画面で つかう", () => {
    expect(src("src/components/lesson/LessonSteps.tsx")).toContain("writtenFeedbackForChild(res, kanaMode.kana, kanaMode.schoolGrade, undefined, gradeJa)");
    expect(src("src/components/test/TestRunner.tsx")).toContain("writtenFeedbackForChild(f, kanaMode.kana, kanaMode.schoolGrade, undefined, gradeJa)");
  });
});

describe("7・8. 1・2年の 子の L401〜", () => {
  const big = LESSONS.filter((l) => l.lessonNo > 400);
  const pick = (l: ReturnType<typeof getLesson>) => ({ lesson: l, items: [], steps: [] });
  it("たすけの 日本語（字幕・ばめん・めあて・こつ・題・やく・うごき・まとめ）に 漢字が のこらない", () => {
    let hidden = 0;
    for (const l of big) {
      const out = lessonForChild(pick(l), true).lesson!;
      const c = out.conversation;
      const texts = [
        out.titleJa, out.phonics.tipJa, c?.sceneJa ?? "", c?.aiTask.goalJa ?? "",
        ...(c?.lines ?? []).map((x) => x.ja),
        ...(c?.rolePlay?.turns ?? []).flatMap((t) => [t.partner.ja, ...t.answers.flatMap((a) => [a.ja, a.reply.ja]), t.other?.ja ?? ""]),
        c?.rolePlay?.closing.ja ?? "",
        ...(out.teacher?.segments ?? []).map((s) => s.subtitleJa ?? ""),
        ...(out.recap?.highlightsJa ?? []),
        ...out.tpr.map((t) => t.action),
      ];
      for (const t of texts) expect(hasKanji(t), `L${l.lessonNo}: ${t}`).toBe(false);
      if (l.titleJa && !out.titleJa) hidden++;
      // こたえに ひつような いみは のこす
      expect(out.vocab.map((v) => v.ja)).toEqual(l!.vocab.map((v) => v.ja));
      expect(out.school.expressions.map((v) => v.ja)).toEqual(l!.school.expressions.map((v) => v.ja));
      // 声は かえない
      expect((out.teacher?.segments ?? []).map((s) => s.say)).toEqual((l!.teacher?.segments ?? []).map((s) => s.say));
    }
    expect(hidden).toBeGreaterThan(100);
  });
  it("めあて は かなの きまった 文・3〜6年（かなモード で ない）は なにも かえない", () => {
    const l = big.find((x) => hasKanji(x.conversation?.aiTask.goalJa ?? ""))!;
    expect(lessonForChild(pick(l), true).lesson!.conversation!.aiTask.goalJa).toBe(GOAL_KANA_FALLBACK);
    const same = pick(l);
    expect(lessonForChild(same, false)).toBe(same);
  });
  it("L1〜400 は かなモードでも そのまま（もとから かな）", () => {
    for (const l of LESSONS.filter((x) => x.lessonNo <= 400)) expect(lessonForChild(pick(l), true)).toEqual(pick(l));
  });
  it("クイズの 解説は 空に しない", () => {
    const q = { steps: [{ kind: "quiz", questions: [{ explanationJa: "正解は dog（犬）", promptJa: "「犬」は どれ？" }] }] };
    const out = lessonForChild(q, true);
    expect(out.steps[0].questions[0].explanationJa).toBe(EXPLAIN_KANA_FALLBACK);
    expect(out.steps[0].questions[0].promptJa).toBe("「犬」は どれ？"); // 問題文は のこす
  });
  it("字幕・シールも 画面で 見る・題が ない ときの あいさつは 英語の 題", () => {
    expect(contentJaForChild("犬の シール", true)).toBe("");
    expect(contentJaForChild("犬の シール", false)).toBe("犬の シール");
    expect(src("src/components/teacher/VirtualClassroom.tsx")).toContain("!!contentJaForChild(seg?.subtitleJa, kanaMode)");
    const l = { ...getLesson(450)!, titleJa: "", teacher: null };
    const greet = buildTeacherTimeline(l).segments.find((s) => s.kind === "greet")!;
    expect(greet.subtitleJa).not.toContain("「」");
  });
});

describe("9. 申し込んだ おためしの おわり", () => {
  it("はじめての 請求の 日（currentPeriodEnd）を 出す", () => {
    const now = new Date("2027-01-20T00:00:00Z");
    const p = { createdAt: new Date("2027-01-07T00:00:00Z"), subscriptionStatus: "TRIALING" as const, stripeSubscriptionId: "sub_1",
      trialEndsAt: new Date("2027-01-21T00:00:00Z"), currentPeriodEnd: new Date("2027-01-22T01:00:00Z"), cancelAtPeriodEnd: false };
    const s = planState(p, { enabled: true, trialDays: 14, startsAt: null }, now);
    expect(s).toMatchObject({ kind: "trial", subscribed: true, daysLeft: 3 });
  });
});

describe("10. 最終学習日の 今日は 日本時間", () => {
  it("UTC 12/22 16:00（日本 12/23 01:00）に 12/23 は 今日", () => {
    expect(formatStudyDate("2026-12-23", new Date("2026-12-22T16:00:00Z"))).toBe("12月23日（今日）");
    expect(formatStudyDate("2026-12-22", new Date("2026-12-22T16:00:00Z"))).toBe("12月22日（昨日）");
    expect(formatStudyDate("2026-12-20", new Date("2026-12-22T03:00:00Z"))).toBe("12月20日（2日前）");
  });
});
