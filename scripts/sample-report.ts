/**
 * 改善ループ 9: 体験中・登録前の 家族に 見せる「サンプルの 学習レポート」（A4 1ページ・架空の 子）を つくる。
 *
 *   npx tsx scripts/sample-report.ts     # → public/samples/report-sample.pdf
 *
 * ほんものの レポートと おなじ 関数（buildMonthlyReport → renderReportWithPdfLib）。DB は つかわない。
 * 名前は「サンプル」と わかる ように する。料金ページ（/pricing）から リンク。
 */
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { getLesson, itemsOfLesson } from "@/lib/curriculum";
import { buildMonthlyReport } from "@/lib/report/monthlyReport";
import { renderReportWithPdfLib } from "@/lib/report/pdf";

export const SAMPLE_REPORT_PATH = "public/samples/report-sample.pdf";

async function main() {
  const month = "2026-11";
  const now = new Date("2026-11-30T12:00:00+09:00");
  // 10月に L1〜12、11月に L13〜38（週 5〜6日 ペース）
  const completed = new Map<number, string>();
  for (let n = 1; n <= 12; n++) completed.set(n, `2026-10-${String(8 + n).padStart(2, "0")}`);
  let day = 1;
  for (let n = 13; n <= 38; n++) {
    completed.set(n, `2026-11-${String(day).padStart(2, "0")}`);
    day += n % 5 === 0 ? 2 : 1;
  }
  const weakestItemIds = [21, 27, 33].flatMap((n) => itemsOfLesson(getLesson(n)!).slice(0, 2).map((i) => i.id));
  const report = buildMonthlyReport({
    child: { id: "sample", nickname: "サンプル（ハルくん）", streakDays: 6, longestStreak: 11, lastStudyDate: "2026-11-30" },
    month,
    completedLessons: completed,
    attempts: [
      { assessmentId: "mini-16-20", passed: true, takenOn: "2026-11-07" },
      { assessmentId: "mini-21-25", passed: true, takenOn: "2026-11-13" },
      { assessmentId: "boss-1-30", passed: true, takenOn: "2026-11-24" },
      { assessmentId: "mini-31-35", passed: true, takenOn: "2026-11-28" },
    ],
    mastery: { scores: { SCHOOL_TEST: 72, PHONICS: 64, LISTENING: 81, SPEAKING: 58, VOCABULARY: 76, WRITING: 40 }, overall: 68, coverage: 30, weakestItemIds },
    // 架空の 子: ならった 単語の 8わりを、その レッスンの 日に 1回は 正解
    words: new Map([...completed].flatMap(([n, d]) => getLesson(n)!.vocab.filter((_, i) => i % 5 !== 4).map((v) => [v.en.toLowerCase(), d] as const)).reverse()),
    now,
  });
  const bytes = await renderReportWithPdfLib(report, { now });
  const out = path.resolve(SAMPLE_REPORT_PATH);
  mkdirSync(path.dirname(out), { recursive: true });
  writeFileSync(out, bytes);
  console.log(`✔ ${SAMPLE_REPORT_PATH}（${Math.round(bytes.length / 1024)} KB）L${completed.size} まで・${report.lessonsThisMonth} レッスン／${report.monthLabelJa}`);
}

void main();
