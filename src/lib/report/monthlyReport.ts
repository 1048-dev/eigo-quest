/**
 * 月ごとの学習レポート（保護者向け・A4 1ページ）の中身を作る純粋関数。
 * DB には触らない（サービス層 src/lib/services/monthlyDeliveryService.ts が材料を集めて渡す）。
 *
 *  - 今月のレッスン数・学習した日数・合格したテスト
 *  - 連続日数・最長連続日数
 *  - おぼえた たんご（1回は 正解した 単語の 数。へらない）と その月に ふえた 数（改善ループ 31: いちばん 大きく 見せる 数）
 *  - 6つの力（いま思い出せる割合・送信時点）。全体の 割合は 小さい ことわりだけ
 *  - にがて（習得率の低い力・忘れかけの項目）
 *  - 来月の予定（次に進むレッスンからの 単元・フォニックス）
 *  - 同封するワークシート: これから進む 20 レッスンの 1か月ワークブック（run7: ワールドごと → 20レッスンごと）
 *  - run7: いまの ステージ・レベル、学校の英語「○○ まで修了」
 */
import { getItem, getLesson, TOTAL_LESSONS } from "@/lib/curriculum";
import { levelOfLesson, monthPackOfLesson, schoolGradeCompleted, stageDef, stageOfLesson, type MonthPack } from "@/lib/curriculum/stages";
import { CURRICULUM_RULES } from "@/lib/domain/config";
import { attemptCountsForStreak, longestStreakAsOf, streakAsOf } from "@/lib/domain/coins";
import { daysBetween, localDate } from "@/lib/domain/dates";
import { SKILL_LABELS_JA, weakSkillsOf, type MasteryResult } from "@/lib/domain/mastery";
import { SKILLS, type Skill } from "@/lib/domain/types";
import { learnedBetween, type LearnedWords } from "./learnedWords";
import { countPassedTests, FINAL_BOSS_AHEAD_JA, parentTopicJa } from "./weeklyDigest";
import { WORLD_COUNT, worldName } from "@/lib/game/worlds";

// ---------------------------------------------------------------------------
// 月（"YYYY-MM"、APP_TIMEZONE 基準）
// ---------------------------------------------------------------------------
const MONTH_RE = /^(\d{4})-(0[1-9]|1[0-2])$/;

export function isValidMonth(m: unknown): m is string {
  return typeof m === "string" && MONTH_RE.test(m);
}

/** その日時が属する月（APP_TIMEZONE） */
export function monthOf(d: Date): string {
  return localDate(d).slice(0, 7);
}

export function previousMonth(month: string): string {
  const [y, m] = month.split("-").map(Number) as [number, number];
  return m === 1 ? `${y - 1}-12` : `${y}-${String(m - 1).padStart(2, "0")}`;
}

export function nextMonth(month: string): string {
  const [y, m] = month.split("-").map(Number) as [number, number];
  return m === 12 ? `${y + 1}-01` : `${y}-${String(m + 1).padStart(2, "0")}`;
}

export function monthLabelJa(month: string): string {
  const [y, m] = month.split("-").map(Number);
  return `${y}年${m}月`;
}

/** "YYYY-MM-DD" がその月か */
export function inMonth(day: string | null | undefined, month: string): boolean {
  return !!day && day.startsWith(`${month}-`);
}

/** DB で月の範囲を文字列で絞りこむための上下限（"YYYY-MM-01" 〜 "YYYY-MM-31"） */
/**
 * 改善ループ 129: おうちの方の ページで ひらく「すぎた 月」の レポートは、その 月の おわり（日本時間 23:59:59）までの きろくで 作る。
 * まえは きょう までの きろくで、11月の レポートに 12月に おぼえた たんご・いまの ステージ・「Lesson X から」まで 入り、
 * 12/1 に LINE で とどいた おなじ 月の レポートと 数が ちがって いた。いまの 月は いままでどおり now
 */
export function reportAsOf(month: string, now: Date): Date {
  if (month >= monthOf(now)) return now;
  // monthDayRange の lte は いつも 31日（文字の くらべ 用）なので、ほんとうの さいごの 日を だす
  const [y, m] = month.split("-").map(Number);
  const last = new Date(Date.UTC(y, m, 0)).getUTCDate();
  const end = new Date(`${month}-${String(last).padStart(2, "0")}T23:59:59+09:00`);
  return Number.isNaN(end.getTime()) || end > now ? now : end;
}

export function monthDayRange(month: string): { gte: string; lte: string } {
  return { gte: `${month}-01`, lte: `${month}-31` };
}

// ---------------------------------------------------------------------------
// どこまで進んだか
// ---------------------------------------------------------------------------
/** 次に進むレッスン（1から順に、まだ完了していない最初のレッスン）。全部おわっていれば null */
export function nextLessonNo(completed: ReadonlyMap<number, string> | ReadonlySet<number>, total = TOTAL_LESSONS): number | null {
  for (let n = 1; n <= total; n++) if (!completed.has(n)) return n;
  return null;
}

/** いま いる（これから始める）ワールド。ワールドの最後まで終えたら 次のワールド。全部おわったら最後のワールド */
export function currentWorld(completed: ReadonlyMap<number, string> | ReadonlySet<number>, total = TOTAL_LESSONS): number {
  const next = nextLessonNo(completed, total);
  if (next == null) return Math.min(WORLD_COUNT, Math.max(1, Math.ceil(total / CURRICULUM_RULES.lessonsPerWorld)));
  return getLesson(next)?.world ?? Math.ceil(next / CURRICULUM_RULES.lessonsPerWorld);
}

// ---------------------------------------------------------------------------
// レポート
// ---------------------------------------------------------------------------
export interface ReportInput {
  child: { id: string; nickname: string; streakDays: number; longestStreak: number; lastStudyDate: string | null };
  month: string;
  /** 完了したレッスン → 完了した日（"YYYY-MM-DD"） */
  completedLessons: ReadonlyMap<number, string>;
  /** その月のテストの記録（ふつうのテスト・アリーナ・お宝） */
  attempts: readonly { assessmentId: string; passed: boolean; takenOn: string; source?: string; score?: number }[];
  /** 改善ループ 59: レッスンを した 日（クリアずみの レッスンの おさらいも。ほかの 月の 日が 入って いても よい） */
  lessonDays?: ReadonlySet<string>;
  /** loop149: さいごの ボスに ごうかく したか（ない ときは した ことに する） */
  finalBossPassed?: boolean;
  mastery: MasteryResult;
  /** おぼえた たんご（単語 → はじめて 正解した 日） */
  words: LearnedWords;
  now: Date;
  /** loop131: PDF の「作成日」（ない ときは now）。すぎた 月の now は その 月の おわり なので「作成日 11-30」に なって いた */
  createdAt?: Date;
}

/** メッセージ・ダウンロードページに出す要約（DB の ReportDelivery.summary にも入れる） */
export interface ReportSummary {
  childName: string;
  month: string;
  monthLabelJa: string;
  lessonsThisMonth: number;
  studyDaysThisMonth: number;
  testsPassedThisMonth: number;
  streakDays: number;
  longestStreak: number;
  overall: number;
  lessonsDone: number;
  totalLessons: number;
  world: number;
  worldNameJa: string;
  // run7（古い 記録には 無い）
  /** いまの ステージ（1〜5）と その名前・レベル（CEFR の めやす） */
  stage?: number;
  stageNameJa?: string;
  level?: string;
  /** 学校の英語「小6 の内容まで修了」など */
  schoolLineJa?: string;
  /** おぼえた たんご（1回は 正解した 単語の数。改善ループ 31 より 前の 記録は レッスンの 単語の数） */
  wordsLearned?: number;
  /** その月に ふえた おぼえた たんご（改善ループ 31 より 前の 記録には 無い） */
  wordsThisMonth?: number;
  /** 同封する 1か月ワークブックの 番号と 範囲 */
  pack?: number;
  packStart?: number;
  packEnd?: number;
  /**
   * loop143: おくった ときの 力の バー・にがて（あとから つくりなおせない。記憶は いまの じょうたいしか ない ので、12月の PDF を
   * 1月に ひらくと バーが いまの 記憶で 出て、LINE で おくった ものと ちがった）。古い きろくには 無い
   */
  mastery?: { skill: Skill; labelJa: string; score: number; untried?: boolean }[];
  weakSkills?: { skill: Skill; labelJa: string; score: number }[];
  weakItems?: { text: string; ja: string; lessonNo: number }[];
  /** loop145: おくった ときの コメント（にがてと あう もの）。古い きろくには 無い */
  commentJa?: string;
}

export interface MonthlyReport extends ReportSummary {
  stage: number;
  stageNameJa: string;
  level: string;
  schoolLineJa: string;
  wordsLearned: number;
  wordsThisMonth: number;
  pack: number;
  packStart: number;
  packEnd: number;
  generatedOn: string;
  /** 改善ループ 129: untried = まだ 1回も 出題されて いない 力（PDF は「まだ」。古い きろくには 無い） */
  mastery: { skill: Skill; labelJa: string; score: number; untried?: boolean }[];
  weakSkills: { skill: Skill; labelJa: string; score: number }[];
  weakItems: { text: string; ja: string; lessonNo: number }[];
  nextLessonNo: number | null;
  nextTopics: { lessonNo: number; topicJa: string; titleJa: string }[];
  nextPhonics: string[];
  commentJa: string;
}

const MAX_WEAK_ITEMS = 6;
const MAX_TOPICS = 6;
const MAX_PHONICS = 6;
/** 来月の予定に入れるレッスン数の下限・上限（今月のペースで見積もる） */
const PLAN_MIN = 10;
const PLAN_MAX = CURRICULUM_RULES.lessonsPerWorld;

export function buildMonthlyReport(input: ReportInput): MonthlyReport {
  const { child, month, completedLessons, attempts, mastery, words, now } = input;

  const lessonDays = [...completedLessons.values()].filter((d) => inMonth(d, month));
  const monthAttempts = attempts.filter((a) => inMonth(a.takenOn, month));
  const studyDays = new Set([...lessonDays, ...monthAttempts.filter(attemptCountsForStreak).map((a) => a.takenOn), ...[...(input.lessonDays ?? [])].filter((d) => inMonth(d, month))]);

  const lessonsDone = completedLessons.size;
  const untried = new Set(mastery.untried ?? []);
  const masteryList = SKILLS.map((skill) => ({ skill, labelJa: SKILL_LABELS_JA[skill], score: mastery.scores[skill] ?? 0, ...(untried.has(skill) ? { untried: true } : {}) }));
  const weakSkills = lessonsDone === 0 ? [] : weakSkillsOf(mastery, { farthestLesson: Math.max(0, ...completedLessons.keys()) }).slice(0, 2).map((skill) => masteryList.find((m) => m.skill === skill)!);

  const weakItems = lessonsDone === 0 ? [] : mastery.weakestItemIds
    .map((id) => getItem(id))
    .filter((i): i is NonNullable<typeof i> => !!i)
    .slice(0, MAX_WEAK_ITEMS)
    // 改善ループ 27: フォニックスの ja は 口の 形の せつめい（意味では ない）ので 出さない
    .map((i) => ({ text: i.text, ja: i.kind === "PHONICS" ? "" : i.ja, lessonNo: i.lessonNo }));

  const next = nextLessonNo(completedLessons);
  const planCount = Math.min(PLAN_MAX, Math.max(PLAN_MIN, lessonDays.length));
  const nextTopics: MonthlyReport["nextTopics"] = [];
  const phonics: string[] = [];
  if (next != null) {
    const seenTopic = new Set<string>();
    for (let n = next; n < next + planCount && n <= TOTAL_LESSONS; n++) {
      const l = getLesson(n);
      if (!l) continue;
      // 改善ループ 83: おうちの方の「この1週間」と おなじ 短い 単元名。まえは そのままで、PDF に 英文の 見出しと
      // 「。」の あとの おはなしの 文（「にじの はしの 上で ゆうじょうフェスティバル。あおと あいいろが もどる」）まで 出て いた
      const topicJa = parentTopicJa(l);
      if (!seenTopic.has(topicJa) && nextTopics.length < MAX_TOPICS) {
        seenTopic.add(topicJa);
        nextTopics.push({ lessonNo: n, topicJa, titleJa: l.titleJa });
      }
      for (const f of l.phonics.focus) if (!phonics.includes(f) && phonics.length < MAX_PHONICS) phonics.push(f);
    }
  }

  const allStudyDays = [...completedLessons.values(), ...attempts.filter(attemptCountsForStreak).map((a) => a.takenOn), ...(input.lessonDays ?? [])];
  const world = currentWorld(completedLessons);
  // いまの いる レッスン（つぎに進む レッスン。全部おわっていれば さいご）→ ステージ・レベル・ワークブック
  const here = Math.max(1, Math.min(next ?? TOTAL_LESSONS, TOTAL_LESSONS));
  const stage = stageOfLesson(here);
  const pack: MonthPack = monthPackOfLesson(here);
  const cleared = next == null ? TOTAL_LESSONS : next - 1;
  const summary: ReportSummary & Pick<MonthlyReport, "stage" | "stageNameJa" | "level" | "schoolLineJa" | "wordsLearned" | "wordsThisMonth" | "pack" | "packStart" | "packEnd"> = {
    childName: child.nickname,
    month,
    monthLabelJa: monthLabelJa(month),
    lessonsThisMonth: lessonDays.length,
    studyDaysThisMonth: studyDays.size,
    testsPassedThisMonth: countPassedTests(monthAttempts),
    // 改善ループ 130: すぎた 月（さいごに べんきょうした 日が now より あと）は いまの 連続で なく その 日までの 連続
    streakDays: streakAsOf(child, allStudyDays, localDate(now)),
    longestStreak: longestStreakAsOf(child, allStudyDays, localDate(now)), // loop135: すぎた 月は その 月の おわりまでの 最長
    overall: mastery.overall,
    lessonsDone,
    totalLessons: TOTAL_LESSONS,
    world,
    worldNameJa: worldName(world),
    stage,
    stageNameJa: stageDef(stage).nameJa,
    level: levelOfLesson(here),
    schoolLineJa: schoolGradeCompleted(cleared).lineJa,
    wordsLearned: words.size,
    wordsThisMonth: learnedBetween(words, monthDayRange(month).gte, monthDayRange(month).lte),
    pack: pack.pack,
    packStart: pack.start,
    packEnd: Math.min(pack.end, TOTAL_LESSONS),
  };

  return {
    ...summary,
    generatedOn: localDate(input.createdAt ?? now),
    mastery: masteryList,
    weakSkills,
    weakItems,
    nextLessonNo: next,
    nextTopics,
    nextPhonics: phonics,
    commentJa: commentFor(summary, weakSkills[0]?.labelJa ?? null, monthSpan(month, localDate(input.createdAt ?? now), [...completedLessons.values()], studyDays), input.finalBossPassed ?? true),
  };
}

/** 月が はじまって すぐ（この日 まで）は、まだ レッスンが 0回でも「ありませんでした」と いわない */
const MONTH_START_DAYS = 7;

/**
 * 改善ループ 58: その月に「学習できた 日」の 数。
 *  - はじめの レッスンより まえ・これからの 日は かぞえない。きょう まだ して いなければ、きょうも かぞえない
 *  - justStarted: その月が はじまった ばかり（いまの 月の 1〜7日）
 */
export function monthSpan(month: string, today: string, lessonDays: readonly string[], studyDays: ReadonlySet<string>): { days: number; justStarted: boolean } {
  const ongoing = inMonth(today, month);
  const lastDay = new Date(Date.UTC(Number(month.slice(0, 4)), Number(month.slice(5)), 0)).getUTCDate();
  const end = ongoing ? today : `${month}-${lastDay}`;
  const first = lessonDays.reduce((a, b) => (b < a ? b : a), end);
  const start = first > `${month}-01` ? first : `${month}-01`;
  const days = daysBetween(start, end) + (ongoing && !studyDays.has(today) ? 0 : 1);
  return { days: Math.max(0, days), justStarted: ongoing && Number(today.slice(8)) <= MONTH_START_DAYS };
}

/**
 * 保護者への ひとこと（数字から決める。ほめる → 次の一歩の順）。
 * 改善ループ 58: まえは 日数だけで きめたので、12/19 に はじめて まいにち した 子の 12月や、月の はじめの 子に「少しずつ」、
 * 13日 れんぞくの 子の 1月1日に「この月はレッスンがありませんでした。…再開してみましょう」と 出た（「この1週間」は「ほぼ毎日」）→ 学習できた 日の うちの 割合も 見る
 */
export function commentFor(s: Pick<ReportSummary, "lessonsThisMonth" | "studyDaysThisMonth" | "streakDays" | "lessonsDone" | "totalLessons">, weakestLabel: string | null, span?: { days: number; justStarted: boolean }, finalBossPassed = true): string {
  if (s.lessonsDone >= s.totalLessons && !finalBossPassed) return FINAL_BOSS_AHEAD_JA;
  if (s.lessonsDone >= s.totalLessons) return "すべてのレッスンを終えました。復習アリーナで、にがてな所をくり返すと、さらに定着します。";
  if (s.lessonsThisMonth === 0) {
    return s.lessonsDone === 0
      ? "まだレッスンを始めていません。1日1レッスン（25〜30分ほど）から、いっしょに始めてみましょう。"
      // 改善ループ 54: テストや復習だけの月（ボスに なんども 挑戦・アリーナ）も「レッスンがありませんでした。再開してみましょう」だった（週の ほうは ループ 50 で なおした）
      : s.studyDaysThisMonth > 0 ? `この月は、テストや復習に${s.studyDaysThisMonth}日取り組みました。習ったことを思い出す、大切な学習です。`
      : span?.justStarted ? "新しい月が始まりました。この月のレッスンは、これからです。1日1レッスンを目安に進めていきましょう。"
      : "この月はレッスンがありませんでした。前に習ったことを忘れないうちに、1日1レッスンから再開してみましょう。";
  }
  // 「この1週間」と おなじ めやす（7日の うち 5日・3日）
  const rate = span && span.days > 0 ? s.studyDaysThisMonth / span.days : 0;
  const praise = s.studyDaysThisMonth >= 20 || (s.studyDaysThisMonth >= 5 && rate >= 5 / 7) ? "ほぼ毎日の学習、すばらしいです！"
    // 改善ループ 59: 100日 れんぞくの 子でも、月の はじめの 1・2日は「少しずつ」だった
    : span?.justStarted && s.studyDaysThisMonth < 3 && rate >= 5 / 7 ? "よいスタートです！"
    : s.studyDaysThisMonth >= 10 || (s.studyDaysThisMonth >= 3 && rate >= 3 / 7) ? "よいペースで続けられています。"
      : "少しずつ前に進んでいます。";
  return praise + weakTipJa(weakestLabel);
}

const weakTipJa = (label: string | null) => (label ? `「${label}」がまだ伸びしろです。1か月ワークブックや復習クエストで、お子さまといっしょに声に出して練習してみてください。` : "");
const WEAK_TIP_RE = /「[^」]*」がまだ伸びしろです。1か月ワークブックや復習クエストで、お子さまといっしょに声に出して練習してみてください。$/;

/**
 * loop145: すぎた 月の レポートに おくった ときの 数を かさねる。コメントも おくった ときの もの
 * （まえは 力の バー・にがては 12月の まま なのに、コメントの「『読む』がまだ伸びしろ」は いまの にがてで 書かれて いた）。
 * コメントを のこして いない 古い きろく（loop143〜144）は、にがての ぶんだけ のこした にがてで 書きなおす
 */
export function withSavedSummary<T extends MonthlyReport>(report: T, saved: Partial<ReportSummary>): T {
  const merged = { ...report, ...saved } as T;
  if (typeof saved.commentJa !== "string" && Array.isArray(saved.weakSkills)) {
    // にがての 文が つくのは レッスンが あった 月（すべて おわった 子は つかない）＝ commentFor と おなじ
    const withTip = report.lessonsThisMonth > 0 && report.lessonsDone < report.totalLessons;
    merged.commentJa = report.commentJa.replace(WEAK_TIP_RE, "") + (withTip ? weakTipJa(saved.weakSkills[0]?.labelJa ?? null) : "");
  }
  return merged;
}

/** "2026-11" → "11月" */
export const shortMonthJa = (month: string) => `${Number(month.slice(5))}月`;

/** いちばん 大きく 見せる 数（PDF・LINE・ダウンロードページで おなじ）。plus は その月に ふえた 数（0 や 古い 記録では なし） */
export function wordsHeadlineJa(s: Pick<ReportSummary, "month" | "wordsLearned" | "wordsThisMonth">): { label: string; value: string; plus: string | null } {
  return { label: "おぼえた たんご", value: `${s.wordsLearned ?? 0}こ`, plus: s.wordsThisMonth ? `+${s.wordsThisMonth}こ（${shortMonthJa(s.month)}）` : null };
}

/** メッセージの短い説明（Flex の本文用。おぼえた たんごは wordsHeadlineJa で 大きく） */
export function summaryLinesJa(s: ReportSummary): string[] {
  return [
    `${s.monthLabelJa}のレッスン: ${s.lessonsThisMonth}回（学習した日 ${s.studyDaysThisMonth}日）`,
    // loop141: 月末に 休んで いると「連続: 0日」に なる（学習した日は 上の 行に ある）→ 0 の ときは 最長 だけ
    s.streakDays > 0 ? `連続: ${s.streakDays}日（最長 ${s.longestStreak}日）` : `最長連続: ${s.longestStreak}日`,
    `いまのワールド: ${s.world}「${s.worldNameJa}」`,
    ...(s.stage ? [`ステージ${s.stage}${s.level ? `（${s.level}）` : ""}`] : []),
    ...(s.schoolLineJa ? [s.schoolLineJa] : []),
  ];
}
