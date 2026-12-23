/**
 * コイン獲得ロジック（純粋関数）。
 * どのイベントで何コインを付与するかをここだけで決め、DB層は結果を CoinLedger に追記するだけ。
 */
import { COIN_RULES as C, CURRICULUM_RULES } from "./config";
import { daysBetween } from "./dates";
import type { AssessmentKind } from "./types";

export type CoinReason =
  | "LESSON_COMPLETE"
  | "DAILY_CHECK_FIRST_TRY"
  | "DAILY_CHECK_PASS"
  | "MINI_TEST_PASS"
  | "BOSS_TEST_PASS"
  | "TREASURE_ALERT_CLEAR"
  | "ARENA_PLAY"
  | "STREAK_BONUS"
  | "RECAP_WATCHED"
  | "CONVERSATION_FINISHED"
  | "LIBRARY_DAILY";

export interface CoinAward {
  amount: number;
  reason: CoinReason;
  multiplier: number;
  /** 演出用の一言 */
  labelJa: string;
  /** run20 D: 演出用の一言の かな（小1・小2 の 画面用） */
  labelKana: string;
}

export interface Reward {
  coins: CoinAward[];
  rareGachaTickets: number;
  total: number;
}

const award = (amount: number, reason: CoinReason, label: string | readonly [string, string], multiplier = 1): CoinAward => ({
  amount: Math.round(amount * multiplier),
  reason,
  multiplier,
  labelJa: typeof label === "string" ? label : label[0],
  labelKana: typeof label === "string" ? label : label[1],
});

const finalize = (coins: CoinAward[], rareGachaTickets = 0): Reward => ({
  coins,
  rareGachaTickets,
  total: coins.reduce((s, c) => s + c.amount, 0),
});

/** その日 k 回目（0始まり＝今日これまでに完了した新しいレッスン数）の新しいレッスンのコイン */
export function lessonCoinsForDailyIndex(completedTodayBefore: number): number {
  const k = Math.max(0, Math.floor(completedTodayBefore));
  return C.lessonCoinsByDailyIndex[k] ?? C.lessonCoinsAfterTable;
}

/** 通常レッスン完了。completedTodayBefore = 今日これまでに完了した新しいレッスンの数（今回を含まない） */
export function rewardForLesson(input: { alreadyCompleted: boolean; completedTodayBefore?: number }): Reward {
  if (input.alreadyCompleted) return finalize([]); // 復習受講は経験値のみ（コイン稼ぎはアリーナへ誘導）
  return finalize([award(lessonCoinsForDailyIndex(input.completedTodayBefore ?? 0), "LESSON_COMPLETE", "レッスンクリア！")]);
}

/** 改善ループ 4: 返事が とどかず もういちど おくられた レッスン。もう 入って いる ごほうび（台帳の 行）を そのまま 見せる（まえは「+0」） */
export function rewardFromLessonLedger(rows: readonly { amount: number; reason: string }[]): Reward {
  return finalize(rows.flatMap((r) =>
    r.reason === "LESSON_COMPLETE" ? [award(r.amount, r.reason, "レッスンクリア！")] : r.reason === "CONVERSATION_FINISHED" ? [award(r.amount, r.reason, "かいわ クリア！")] : []));
}

export interface TestResultInput {
  kind: AssessmentKind;
  passed: boolean;
  score: number; // 0..1
  /** そのテストへの初回挑戦か（一発合格判定） */
  isFirstAttempt: boolean;
  /** 既に合格済みのテストを再受験した（ゲート系テストの二重取り防止） */
  alreadyPassed: boolean;
  /** アリーナ: 今日すでに何回プレイしたか（今回を含まない） */
  arenaPlaysToday?: number;
  /** お宝アラート経由のプレイか */
  viaTreasureAlert?: boolean;
}

export function rewardForTest(t: TestResultInput): Reward {
  switch (t.kind) {
    case "DAILY_CHECK":
      if (!t.passed || t.alreadyPassed) return finalize([]);
      return t.isFirstAttempt
        ? finalize([award(C.dailyCheckFirstTry, "DAILY_CHECK_FIRST_TRY", ["復習クエスト 一発クリアボーナス！", "ふくしゅうクエスト 1かいで クリア ボーナス！"])])
        : finalize([award(C.dailyCheckRetryPass, "DAILY_CHECK_PASS", ["復習クエスト クリア！", "ふくしゅうクエスト クリア！"])]);

    case "MINI":
      if (!t.passed || t.alreadyPassed) return finalize([]);
      return finalize([
        award(t.isFirstAttempt ? C.miniTestFirstTry : C.miniTestRetryPass, "MINI_TEST_PASS",
          t.isFirstAttempt ? ["まとめテスト 一発合格！", "まとめテスト 1かいで ごうかく！"] : ["まとめテスト合格！", "まとめテスト ごうかく！"]),
      ]);

    case "BOSS":
      if (!t.passed || t.alreadyPassed) return finalize([]);
      return finalize(
        [award(t.isFirstAttempt ? C.bossFirstTry : C.bossRetryPass, "BOSS_TEST_PASS", "ボスをたおした！")],
        C.bossRareTickets,
      );

    case "TREASURE":
      if (!t.passed) return finalize([]);
      return finalize([award(C.treasureBase, "TREASURE_ALERT_CLEAR", ["お宝ゲット！コイン2倍！", "おたから ゲット！コイン 2ばい！"], C.treasureMultiplier)]);

    case "ARENA": {
      // 周回モード: 合否ではなく「最低正答率」を満たせば毎回もらえる（ただし1日の満額回数に上限）
      if (t.score < CURRICULUM_RULES.arenaCoinMinScore) return finalize([]);
      const plays = t.arenaPlaysToday ?? 0;
      const base = plays < C.arenaFullRewardPlaysPerDay ? C.arenaPlay : C.arenaPlayAfterCap;
      const coins = [award(base, "ARENA_PLAY", plays < C.arenaFullRewardPlaysPerDay ? ["アリーナ ボーナス", "アリーナ ボーナス"] : ["アリーナ（今日の ボーナスは おわり）", "アリーナ（きょうの ボーナスは おわり）"])];
      if (t.score === 1) coins.push(award(C.arenaPerfectBonus, "ARENA_PLAY", "パーフェクト！"));
      if (t.viaTreasureAlert) return finalize(coins.map((c) => award(c.amount, c.reason, [c.labelJa, c.labelKana], C.treasureMultiplier)));
      return finalize(coins);
    }
  }
}

/**
 * 連続学習ボーナス（いちばん大きな報酬）。その日はじめて学習したときに1回だけ呼ぶ。
 *   毎日 +min(連続日数, 10) / 7日ごと +50 / 30日ごと +300 とレアガチャ券1枚
 */
export function rewardForStreak(newStreakDays: number): Reward {
  const d = Math.floor(newStreakDays);
  if (d <= 0) return finalize([]);
  const coins = [award(Math.min(d, C.streakDailyMax), "STREAK_BONUS", [`${d}日れんぞく！まいにちボーナス`, `${d}にち れんぞく！まいにちボーナス`])];
  // 改善ループ 94: まえは「7にち れんぞく！まいにちボーナス」と「7にち れんぞく ボーナス！」が ならび、おなじ ことを 2回 いって いる ように 見えた
  const weeks = d / C.streakBonusEvery;
  if (d % C.streakBonusEvery === 0) coins.push(award(C.streakBonus, "STREAK_BONUS", [`${weeks}週間 たっせいボーナス！`, `${weeks}しゅうかん たっせい ボーナス！`]));
  let tickets = 0;
  if (d % C.streakBigBonusEvery === 0) {
    coins.push(award(C.streakBigBonus, "STREAK_BONUS", [`${d}日連続！だいボーナス！`, `${d}にち れんぞく！だいボーナス！`]));
    tickets = C.streakBigBonusRareTickets;
  }
  return finalize(coins, tickets);
}

/** 「きょうのまとめ」動画を最後まで見た。1日1回だけ（alreadyRewardedToday なら 0） */
export function rewardForRecap(input: { alreadyRewardedToday: boolean }): Reward {
  if (input.alreadyRewardedToday) return finalize([]);
  return finalize([award(C.recapWatched, "RECAP_WATCHED", "きょうの まとめを みた！")]);
}

/** レッスンさいごの AIキャラとの かいわを さいごまで やった。レッスンごとに1回だけ（alreadyRewarded なら 0） */
export function rewardForConversation(input: { finished: boolean; alreadyRewarded: boolean }): Reward {
  if (!input.finished || input.alreadyRewarded) return finalize([]);
  return finalize([award(C.conversationFinished, "CONVERSATION_FINISHED", "かいわ クリア！")]);
}

/** えいごの としょかんで おはなしを よめた・チャンツを さいごまで・フリートークを した。1日1回だけ（alreadyRewardedToday なら 0） */
export function rewardForLibrary(input: { completed: boolean; alreadyRewardedToday: boolean }): Reward {
  if (!input.completed || input.alreadyRewardedToday) return finalize([]);
  return finalize([award(C.libraryDaily, "LIBRARY_DAILY", "としょかんで えいごに ふれた！")]);
}

/**
 * 画面に おくる 形。改善ループ 5: れんぞくボーナス（いちばん 大きな ごほうび・30日で 300）も いっしょに おくる。
 * まえは コインだけ ふえて、レッスンにも テストにも 何も 出なかった
 */
export const publicReward = (r: Reward) => ({ total: r.total, rareGachaTickets: r.rareGachaTickets, coins: r.coins.map((c) => ({ amount: c.amount, labelJa: c.labelJa, labelKana: c.labelKana })) });

/** 2つの ごほうびを 1つに まとめる（表示用） */
export function mergeRewards(a: Reward, b: Reward): Reward {
  return finalize([...a.coins, ...b.coins], a.rareGachaTickets + b.rareGachaTickets);
}

/**
 * いま つづいて いる れんぞく日数（表示用）。DB の streakDays は さいごに べんきょうした 日の 数の ままなので、
 * きのう・きょう べんきょうして いなければ 0（改善ループ 5: まえは 何日 やすんでも「12日 れんぞく」と 出て、つぎに やると 1 に なった）
 */
export function currentStreak(u: { streakDays: number; lastStudyDate: string | null }, today: string): number {
  return u.lastStudyDate && daysBetween(u.lastStudyDate, today) <= 1 ? u.streakDays : 0;
}

/**
 * 改善ループ 130: すぎた 日（asOf）の れんぞく日数。DB の streakDays は いまの 数なので、さいごに べんきょうした 日が
 * asOf より あとなら つかえない（11月の レポートに 12月の 連続が 出た）→ べんきょうした 日の 一覧から 数えなおす。
 * asOf の 日か その まえの 日から さかのぼって つづいて いる 日数（currentStreak と おなじ「きのう まで OK」）。
 */
/**
 * loop132: テストの きろくが 連続の 日に なるか（progressService の touchStreak と おなじ きまり）。
 * ふつうの テスト・コインが もらえる 正答率の アリーナ・ごうかくした おたから。てきとうに おした アリーナ・おちた おたからは 入れない。
 * source・score が ない（古い 形）は いままでどおり 入れる
 */
export function attemptCountsForStreak(a: { source?: string | null; score?: number | null; passed: boolean }): boolean {
  if (!a.source || a.source === "NORMAL") return true;
  if (a.source === "ARENA") return (a.score ?? 1) >= CURRICULUM_RULES.arenaCoinMinScore;
  return a.passed;
}

export function streakAsOf(
  u: { streakDays: number; lastStudyDate: string | null },
  studyDays: Iterable<string>,
  asOf: string,
): number {
  if (!u.lastStudyDate || u.lastStudyDate <= asOf) return currentStreak(u, asOf);
  const days = new Set([...studyDays].filter((d) => d <= asOf));
  const prev = (d: string) => new Date(Date.parse(d + "T00:00:00Z") - 86_400_000).toISOString().slice(0, 10);
  let d = days.has(asOf) ? asOf : prev(asOf);
  let n = 0;
  while (days.has(d)) {
    n++;
    d = prev(d);
  }
  return n;
}

/**
 * loop135: すぎた 月の「最長連続」。さいごに べんきょうした 日が asOf より あと なら、asOf までの べんきょうした 日で いちばん 長い 連続
 * （まえは いまの longestStreak で、11月の レポートに 12月に できた「最長 22日」が 出た）。いまの 月は そのまま
 */
export function longestStreakAsOf(
  u: { longestStreak: number; lastStudyDate: string | null },
  studyDays: Iterable<string>,
  asOf: string,
): number {
  if (!u.lastStudyDate || u.lastStudyDate <= asOf) return u.longestStreak;
  const days = [...new Set([...studyDays].filter((d) => d <= asOf))].sort();
  const dayNo = (d: string) => Math.round(Date.parse(d + "T00:00:00Z") / 86_400_000);
  let best = 0;
  let run = 0;
  for (let i = 0; i < days.length; i++) {
    run = i > 0 && dayNo(days[i]) - dayNo(days[i - 1]) === 1 ? run + 1 : 1;
    best = Math.max(best, run);
  }
  return Math.min(best, u.longestStreak);
}

/** 連続日数の更新（同日2回目は変化なし、1日空いたらリセット） */
export function nextStreak(prev: { streakDays: number; lastStudyDate: string | null }, today: string, daysBetween: (a: string, b: string) => number): number {
  if (!prev.lastStudyDate) return 1;
  const gap = daysBetween(prev.lastStudyDate, today);
  if (gap <= 0) return prev.streakDays;
  if (gap === 1) return prev.streakDays + 1;
  return 1;
}
