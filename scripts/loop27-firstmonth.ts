/**
 * 改善ループ 27: 家族の はじめの 35日（12/20 → 1/23。お正月と 月の かわりめ ふくむ）を 1日ずつ すすめる。
 * 画面は つかわず、画面と おなじ サービスの 関数に「その日の 時計」を わたす（DB は 5544 の 使いすて だけ）。
 *
 *   npx tsx scripts/loop27-firstmonth.ts [--db <5544 の URL>] [--quiet]
 *
 *  まいにち の 子: 1日 1〜2 レッスン・ふくしゅう・まとめ・ボス（85% 正解）
 *  しゅうまつの 子: 土日だけ 3 レッスン
 *  にがてな 子: 60% 正解（テストに なんども おちる）
 * 見る こと: きょうの クエストが いつも ある・れんぞく・この1週間の 数・月の レポート・コインの ながれ・おたからの 回数。
 */
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { argOf } from "./lib/checkServer";
import { assertSafeDbUrl, prepareCheckDb, startCheckDb } from "./lib/checkDb";

const DAY = 86_400_000;
const START = Date.parse("2026-12-20T17:00:00+09:00");
const DAYS = 35;
const quiet = process.argv.includes("--quiet");
const results: { name: string; ok: boolean }[] = [];
const check = (name: string, ok: boolean, detail: string) => { results.push({ name, ok }); console.log(`${ok ? "✔" : "✖"} ${name}: ${detail}`); };

/** 毎回 おなじ けっかに なる 乱数 */
function rng(seed: number) {
  let s = seed >>> 0;
  return () => { s = (s + 0x6d2b79f5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

async function main() {
  const given = argOf("db");
  const own = given ? null : await startCheckDb();
  const url = given ?? own!.url;
  assertSafeDbUrl(url);
  if (own) prepareCheckDb(url);
  process.env.DATABASE_URL = url;
  process.env.DIRECT_URL = url;
  process.env.ANTHROPIC_API_KEY = "";
  const { prisma } = await import("@/lib/db");
  const P = await import("@/lib/services/progressService");
  const { getParentOverview, createChild, deleteParentAccount } = await import("@/lib/services/parentService");
  const { buildReportForChild } = await import("@/lib/services/monthlyDeliveryService");
  const { renderReportPdf } = await import("@/lib/report/pdf");
  const { getLesson } = await import("@/lib/curriculum");
  const { buildLessonFlow } = await import("@/lib/curriculum/questions");
  const { localDate } = await import("@/lib/domain/dates");
  type Q = import("@/lib/curriculum/questions").Question;
  const out = path.resolve(".tmp/loop27/firstmonth");
  mkdirSync(out, { recursive: true });

  const parent = await prisma.parent.create({ data: { email: `loop27-${Date.now()}@example.com`, passwordHash: null, pinHash: null, settings: {}, createdAt: new Date(START) } });
  try {
    const kids = [
      { name: "ハナ", right: 0.88, plays: (d: number) => (d % 3 === 0 ? 2 : 1), seed: 1 },
      { name: "ソウ", right: 0.88, plays: (_d: number, wd: number) => (wd === 0 || wd === 6 ? 3 : 0), seed: 2 },
      { name: "ユイ", right: 0.6, plays: () => 1, seed: 3 },
    ];
    for (const kid of kids) {
      const r = rng(kid.seed);
      const made = await createChild(parent.id, { nickname: kid.name, schoolGrade: 2 });
      if (!made.ok) throw new Error("createChild");
      const id = made.child.id;
      await prisma.user.update({ where: { id }, data: { createdAt: new Date(START) } });
      let alerts = 0, retries = 0, stuck = 0, noQuest = 0, maxTries = 0, studied = 0;
      const weekBad: string[] = [];
      /** 改善ループ 31: おぼえた たんごは へらない・7日で ふえた 数は ほんとうの 差と おなじ */
      const wordsBy: number[] = [];
      const wordBad: string[] = [];
      const byDay = new Map<string, number>();
      for (let d = 0; d < DAYS; d++) {
        let t = START + d * DAY;
        const now = () => new Date((t += 60_000));
        const today = localDate(new Date(t));
        const wd = new Date(`${today}T00:00:00Z`).getUTCDay();
        const answer = (q: Q) => {
          const right = r() < kid.right;
          if (q.type === "speak") return right ? "0.9" : "0.3";
          if (q.type === "spell") return right ? q.answer : "xx";
          return right ? q.answer : q.choices!.find((c) => c.id !== q.answer)!.id;
        };
        const test = async (assessmentId: string, extra: { reviewAlertId?: string } = {}) => {
          const s = await P.startTest(id, assessmentId, extra, now());
          if (!s.ok) throw new Error(`${today} ${assessmentId}: ${s.reasonJa}`);
          const res = await P.submitTest(id, { assessmentId, seed: s.seed, answers: s.questions.map((q) => ({ questionId: q.id, value: answer(q), responseMs: 2000 })), ...extra }, now());
          if (!res.ok) throw new Error(`${today} ${assessmentId}: submit`);
          return res;
        };
        const plays = kid.plays(d, wd);
        const opened = plays > 0;
        let shown = "";
        if (opened) {
          const a = await P.getOrCreateTreasureAlert(id, now(), r);
          if (a.show && a.alert) { alerts++; shown = ` おたから L${a.alert.lessonNo}`; if (r() < 0.5) await test(`treasure-${a.alert.lessonNo}`, { reviewAlertId: a.alert.id }); else await P.dismissTreasureAlert(id, a.alert.id); }
        }
        let lessons = 0;
        for (let guard = 0; opened && guard < 12; guard++) {
          const { current } = await P.getStageMap(id, now());
          if (!current) { noQuest++; break; }
          if (current.status === "WAIT_TOMORROW") break;
          if (current.type === "LESSON") {
            if (lessons >= plays) break;
            const flow = buildLessonFlow(getLesson(current.lessonNo)!);
            const quiz = flow.flatMap((x) => (x.kind === "quiz" ? x.questions : []));
            const res = await P.completeLesson(id, current.lessonNo, { quizScore: 0.9, speedListeningBest: 0.9, conversationFinished: true, logs: quiz.map((q) => ({ itemId: q.itemId, skill: q.skill, questionType: q.type, correct: r() < kid.right })) }, now());
            if (!res.ok) throw new Error(`${today} L${current.lessonNo}: ${res.reasonJa}`);
            lessons++;
            byDay.set(today, (byDay.get(today) ?? 0) + 1);
          } else {
            let tries = 0;
            for (; tries < 4; tries++) if ((await test(current.assessmentId!)).passed) break;
            retries += tries;
            maxTries = Math.max(maxTries, tries + 1);
            if (tries === 4) { stuck++; break; }
          }
        }
        if (lessons) studied++;
        const o = (await getParentOverview(parent.id, new Date(t))).find((c) => c.id === id)!;
        const want = [...byDay].filter(([x]) => Date.parse(today) - Date.parse(x) < 7 * DAY).reduce((s, [, n]) => s + n, 0);
        if (o.week!.lessonsThisWeek !== want || o.week!.days.at(-1)!.date !== today) weekBad.push(`${today} ${o.week!.lessonsThisWeek}≠${want}`);
        wordsBy.push(o.wordsLearned);
        if (d > 0 && o.wordsLearned < wordsBy[d - 1]!) wordBad.push(`${today} ${wordsBy[d - 1]} → ${o.wordsLearned}`);
        const gain = o.wordsLearned - (wordsBy[d - 7] ?? 0);
        if (o.wordsThisWeek !== gain) wordBad.push(`${today} 今週 ${o.wordsThisWeek}≠${gain}`);
        if (!quiet) console.log(`  ${kid.name} ${today} L${o.lessonsDone} 🔥${o.streakDays} 🪙${o.coins} たんご${o.wordsLearned}(+${o.wordsThisWeek}) 思い出せる${o.masteryOverall}% 週${o.week!.lessonsThisWeek}/${o.week!.studyDaysThisWeek}日 [${o.reports!.months.map((m) => m.month).join(",")}] WB${o.reports!.workbook?.pack}/${o.reports!.prevWorkbook?.pack ?? "-"}${shown}`);
      }
      const end = new Date(START + (DAYS - 1) * DAY + 3 * 3600_000);
      const u = await prisma.user.findUniqueOrThrow({ where: { id } });
      const o = (await getParentOverview(parent.id, end)).find((c) => c.id === id)!;
      check(`${kid.name} きょうの クエスト`, noQuest === 0, `${DAYS}日・L${o.lessonsDone}・クエストが ない 日 ${noQuest}`);
      check(`${kid.name} この1週間`, weekBad.length === 0, weekBad.slice(0, 3).join(" / ") || "まいにち あって いる");
      check(`${kid.name} おぼえた たんご`, wordBad.length === 0 && o.wordsLearned > 0, wordBad.slice(0, 3).join(" / ") || `へらない・${DAYS}日で ${o.wordsLearned}こ（思い出せる 割合は ${o.masteryOverall}%）`);
      console.log(`  ${kid.name}: あそんだ 日 ${studied}・おたから ${alerts}・テストの やりなおし ${retries}（さいだい ${maxTries} 回）・その日 うからず ${stuck}・コイン ${u.coins}（ぜんぶ ${u.totalCoinsEarned}）・最長 ${u.longestStreak}日`);
      for (const [month, want] of [["2026-12", "2026年12月"], ["2027-01", "2027年1月"]] as const) {
        const rep = (await buildReportForChild(id, month, end))!;
        const n = [...byDay].filter(([x]) => x.startsWith(month)).reduce((s, [, c]) => s + c, 0);
        writeFileSync(path.join(out, `${kid.name}-${month}.pdf`), (await renderReportPdf(rep)).bytes);
        writeFileSync(path.join(out, `${kid.name}-${month}.json`), JSON.stringify(rep, null, 1));
        check(`${kid.name} レポート ${month}`, rep.monthLabelJa === want && rep.lessonsThisMonth === n && o.reports!.months.some((m) => m.month === month)
          // 改善ループ 93: 1・2年（ここの 子は みんな L400 まで）に「筆記・スペル」を にがてと いわない
          && !rep.weakSkills.some((w) => w.skill === "WRITING") && !o.weakestSkills.some((w) => w.skill === "WRITING"),`${rep.monthLabelJa} レッスン ${rep.lessonsThisMonth}（ほんとう ${n}）・学習 ${rep.studyDaysThisMonth}日・合格 ${rep.testsPassedThisMonth}・${rep.commentJa}`);
      }
    }
  } finally {
    await deleteParentAccount(parent.id).catch(() => {});
    await prisma.$disconnect();
    await own?.stop();
  }
  const ng = results.filter((x) => !x.ok).length;
  console.log(`CHECK-SUMMARY: ${results.length - ng}/${results.length}`);
  process.exit(ng ? 1 : 0);
}
main().catch((e) => { console.error(e); process.exit(1); });
