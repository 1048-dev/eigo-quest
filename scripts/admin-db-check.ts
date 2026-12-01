/**
 * run16 B: 運営ページ /admin の 数字と ステップの 到達を 本物の PostgreSQL（ポート 5544・使いすて）で たしかめる。
 *   npm run check:admin-db
 *  - prisma migrate deploy（LessonStepReach の migration が 通るか）
 *  - recordStepReach: 1人・1レッスン・1ステップに 1行
 *  - getAdminStats: ご家庭・お子さま・完了・止まった ところ・発音・ご意見（生の id は 出ない）
 *  - お子さまを 消すと ステップの 到達も 消える（外部キーの CASCADE）
 */
import { startCheckDb, prepareCheckDb } from "./lib/checkDb";
import { installDeadline, timeoutArg } from "./lib/checkKit";

// ぜんたいの時間制限（--timeout 秒。既定 300）
installDeadline(timeoutArg(300));

let failed = 0;
const ok = (cond: unknown, label: string) => {
  console.log(`${cond ? "OK" : "NG"}  ${label}`);
  if (!cond) failed++;
};

async function main() {
  const db = await startCheckDb();
  try {
    prepareCheckDb(db.url, { seed: false });
    process.env.DATABASE_URL = db.url;
    process.env.DIRECT_URL = db.url;
    const { prisma } = await import("../src/lib/db");
    const { recordStepReach } = await import("../src/lib/services/stepReachService");
    const { getAdminStats } = await import("../src/lib/services/adminStatsService");
    const { saveFeedback } = await import("../src/lib/services/feedbackService");

    const parent = await prisma.parent.create({ data: { email: "admin-check@example.invalid" } });
    const kid = await prisma.user.create({ data: { parentId: parent.id, nickname: "チェックくん", friendCode: "ADMCHK01", schoolGrade: 3 } });
    const trial = await prisma.user.create({ data: { nickname: "おためし", friendCode: "ADMCHK02", isTrial: true } });

    for (const [step, kind] of (["teacher_video", "flashcards", "tpr"] as const).entries()) await recordStepReach(kid.id, 1, step, kind);
    await recordStepReach(kid.id, 1, 2, "tpr");
    await recordStepReach(trial.id, 1, 0, "teacher_video");
    ok((await prisma.lessonStepReach.count({ where: { userId: kid.id } })) === 3, "おなじ ステップは 1行だけ");

    // L1 は おわった・L2 は とちゅう（フォニックスで 止まった）
    await prisma.$executeRawUnsafe(`INSERT INTO "Lesson" ("lessonNo","world","title","titleJa","schoolGrade","schoolTopic","phonicsRule","teacherScript","content") VALUES (1,1,'t','t','小3','x','x','x','{}') ON CONFLICT DO NOTHING`);
    await prisma.lessonProgress.create({ data: { userId: kid.id, lessonNo: 1, status: "COMPLETED", completedAt: new Date(), completedOn: new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Tokyo" }).format(new Date()), quizScore: 0.9 } });
    for (const [step, kind] of (["teacher_video", "flashcards", "tpr", "phonics"] as const).entries()) await recordStepReach(kid.id, 2, step, kind);

    await prisma.$executeRawUnsafe(`INSERT INTO "LearningItem" ("id","lessonNo","kind","text","ja","skills") VALUES ('L001-W-check',1,'WORD','cat','ねこ','{SPEAKING}') ON CONFLICT DO NOTHING`);
    await prisma.itemResponse.createMany({ data: [
      { userId: kid.id, itemId: "L001-W-check", skill: "SPEAKING", questionType: "speak_check", correct: true, score: 1, answer: "tries=1 mode=mic heard=cat" },
      { userId: kid.id, itemId: "L001-W-check", skill: "SPEAKING", questionType: "speak_check", correct: false, score: 0, answer: "tries=3 mode=skip" },
    ] });
    await saveFeedback({ clientId: "admin-check-fb-1", page: "lesson_end", lessonNo: 1, rating: 5, message: "よかったです" }, { parentId: parent.id, userId: kid.id, userAgent: null });

    const s = await getAdminStats();
    ok(s.totals.families === 1 && s.totals.children === 1 && s.totals.trialLearners === 1, `ご家庭 1・お子さま 1・おためし 1（${s.totals.families}/${s.totals.children}/${s.totals.trialLearners}）`);
    ok(s.totals.activeChildrenToday === 1 && s.totals.lessonsCompleted14d === 1, "きょう 学習 1人・完了 1回");
    const c = s.children[0];
    ok(c?.nickname === "チェックくん" && c.furthestLesson === 1 && c.stoppedAt?.lessonNo === 2 && c.stoppedAt.kind === "phonics", "お子さまの 進みと 止まった ところ");
    ok(s.funnel.started === 3 && s.funnel.completed === 1, `ステップの 記録 3件・クリア 1件（${s.funnel.started}/${s.funnel.completed}）`);
    ok(s.speaking.all.micTotal === 2 && s.speaking.all.rate === 0.5, "発音の 成功率 50%");
    ok(s.feedback.length === 1 && s.feedback[0]!.rating === 5 && s.feedback[0]!.familyAnonId?.startsWith("F-"), "ご意見の 一覧");
    const json = JSON.stringify(s);
    ok(!json.includes(kid.id) && !json.includes(parent.id) && !json.includes("admin-check@"), "生の id・メールは 出ない");

    await prisma.itemResponse.deleteMany({ where: { userId: kid.id } });
    await prisma.lessonProgress.deleteMany({ where: { userId: kid.id } });
    await prisma.user.delete({ where: { id: kid.id } });
    ok((await prisma.lessonStepReach.count({ where: { userId: kid.id } })) === 0, "お子さまを 消すと ステップの 到達も 消える");
    await prisma.$disconnect();
  } catch (e) {
    failed++;
    console.error("NG ", e instanceof Error ? e.message : e);
  } finally {
    await db.stop();
  }
  console.log(failed ? `NG ${failed}` : "ぜんぶ OK");
  process.exit(failed ? 1 : 0);
}

void main();
