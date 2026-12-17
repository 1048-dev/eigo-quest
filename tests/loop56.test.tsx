/**
 * 改善ループ 56
 *  - おうちの方: LINE が まだ 設定されて いない ときに「LINE と連携すると…届きます」と いわない
 *  - おうちの方: プランが 読めない ときに「料金はかかっていません」と いわない・テストだけの 日が わかる
 *  - きょうの まとめ: もういちど みた ときに「🪙 +5」を また 出さない
 *  - ビリモ: 7日 れんぞくの あとも、きょうの レッスンを いう
 *  - おしらせ: 画面に ない ことば（翌日テスト）を つかわない
 *  - 絵を えらぶ 問題: costume に 🧙 を ならべない
 */
import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { readFileSync } from "node:fs";
import { ReportLinks, WeekStrip } from "@/components/parent/WeeklyPanel";
import { LineMonthlyPanel } from "@/components/parent/SettingsPanels";
import { BillingPanel } from "@/components/parent/BillingPanel";
import { recapAgain } from "@/components/recap/RecapPlayer";
import { companionLine } from "@/lib/game/companion";
import { offlineAnnouncements } from "@/lib/offline/announcements";
import { buildWeeklyDigest } from "@/lib/report/weeklyDigest";
import { pictureClash } from "@/lib/curriculum/pictureClash";
import { buildLessonFlow } from "@/lib/curriculum/questions";
import { getLesson } from "@/lib/curriculum";

const guard = (() => true) as never;

describe("おうちの方の ページ", () => {
  const reports = { months: [{ month: "2026-12", labelJa: "2026年12月" }], workbook: null, prevWorkbook: null } as never;
  it("LINE と 連携できない ときは、連携の さそいを 出さない", () => {
    expect(renderToStaticMarkup(<ReportLinks childId="c1" reports={reports} />)).not.toContain("LINE");
    expect(renderToStaticMarkup(<ReportLinks childId="c1" reports={reports} lineAvailable />)).toContain("LINE と連携すると");
    const off = renderToStaticMarkup(<LineMonthlyPanel guard={guard} linked={false} available={false} />);
    expect(off).toContain("準備中");
    expect(off).not.toContain("連携すると");
    expect(renderToStaticMarkup(<LineMonthlyPanel guard={guard} linked={false} available />)).toContain("LINE と連携すると");
  });

  it("プランが 読めない → 「料金はかかっていません」と いわない。課金が 無効 → いままで どおり", () => {
    const failed = renderToStaticMarkup(<BillingPanel guard={guard} initial="failed" />);
    expect(failed).toContain("読み込めませんでした");
    expect(failed).not.toContain("料金はかかっていません");
    expect(renderToStaticMarkup(<BillingPanel guard={guard} initial={null} />)).toContain("料金はかかっていません");
  });

  it("テストだけの 日は「テスト」、なにも しない 日は「—」", () => {
    const week = buildWeeklyDigest({
      today: "2026-12-18",
      completedLessons: new Map([[1, "2026-12-18"]]),
      attempts: [{ assessmentId: "check-1", passed: true, takenOn: "2026-12-17" }] as never,
    });
    const cells = renderToStaticMarkup(<WeekStrip week={week as never} />).split("</li>");
    expect(cells[6]).toContain("1回");
    expect(cells[5]).toContain(">テスト<");
    expect(cells[4]).toContain("—");
    expect(cells[4]).not.toContain(">テスト<");
  });
});

describe("きょうの まとめを もういちど みた", () => {
  it("2回めは コインの 数を 出さない。コインが なかった ときの ことばは そのまま", () => {
    const first = { ok: true, coinsAwarded: 5, alreadyToday: false, saved: true, messageJa: "きょうの まとめを みた！ コイン +5" } as never;
    expect(recapAgain(first)).toMatchObject({ coinsAwarded: 0, alreadyToday: true });
    expect(recapAgain(first)!.messageJa).toContain("もう もらったよ");
    expect(recapAgain(first)!.messageJa).not.toContain("+5");
    const none = { ok: true, coinsAwarded: 0, alreadyToday: false, saved: true, messageJa: "レッスンを クリアすると" } as never;
    expect(recapAgain(none)).toBe(none);
    expect(recapAgain(null)).toBeNull();
  });
});

describe("ビリモの ことば（7日 れんぞく から）", () => {
  const base = { playerName: "ハナ", streakDays: 8, coins: 0, lessonsCleared: 8 };
  it("れんぞくと きょうの レッスンの りょうほう。かなに 漢字は ない", () => {
    for (const kana of [true, false]) {
      const t = companionLine({ ...base, kana, current: { type: "LESSON", status: "AVAILABLE", lessonNo: 9 } }).text;
      expect(t).toContain("Lesson 9");
      expect(t).toMatch(/8(にち|日)\s?れんぞく/);
      if (kana) expect(t).not.toMatch(/[一-龠]/);
    }
    expect(companionLine({ ...base, current: null }).text).not.toContain("Lesson");
  });
});

describe("おしらせ", () => {
  it("画面の ことば（復習クエスト）と おなじ。まえの 画面を しらない 子に「パワーアップ」と いわない", () => {
    const all = JSON.stringify(offlineAnnouncements().announcements);
    expect(all).not.toMatch(/翌日テスト|つぎの ひの テスト|パワーアップ/);
    expect(all).toContain("復習クエスト");
    expect(all).toContain("ふくしゅうクエスト");
  });
});

describe("costume の 絵", () => {
  it("L58: costume を きいて 🧙 は ならばない（まじょの いしょうに 見える）", () => {
    expect(pictureClash("costume", "🧙")).toBe(true);
    expect(pictureClash("costume", "🎃")).toBe(false);
    const quiz = buildLessonFlow(getLesson(58)!).find((s) => s.kind === "quiz") as { questions: { type: string; audioText?: string; choices?: { label: string }[] }[] };
    for (const q of quiz.questions.filter((x) => x.type === "listen_choose" && x.audioText === "costume")) {
      expect(q.choices!.map((c) => c.label)).not.toContain("🧙");
      expect(q.choices).toHaveLength(4);
    }
  });
});

describe("家族の ための メモ", () => {
  it("登録の ボタンの 名まえが、はじめの 画面と おなじ", () => {
    const label = "おうちの方：とうろく";
    expect(readFileSync("src/app/welcome/page.tsx", "utf8")).toContain(label);
    expect(readFileSync("docs/final/FAMILY-TRIAL.md", "utf8")).toContain(label);
  });
});
