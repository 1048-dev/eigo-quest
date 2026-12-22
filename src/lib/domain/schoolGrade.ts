/**
 * 改善ループ 9: 学年は 4月に 1つ すすむ（日本の 学校の 年度。まえは 登録した ときの 学年の まま）。
 *
 * DB の User.schoolGrade は「登録した 年度（createdAt）での 学年」として もつ（DB の 形は かえない）。
 *  - 読む とき: 登録した 年度から いまの 年度まで すすんだ ぶんを たす（0〜6 に おさめる。6年生の あとも 6）
 *  - 書く とき: おうちの方が えらんだ いまの 学年から、すすんだ ぶんを ひいて しまう
 * 登録した 年度の うちは 今までと おなじ 数字（すでに いる 家族の 数字は かわらない）。
 */
import { localDate } from "./dates";

/** 年度（4月 はじまり。APP_TIMEZONE）: 2027-03-31 → 2026・2027-04-01 → 2027 */
export function schoolYearOf(d: Date): number {
  const [y, m] = localDate(d).split("-").map(Number);
  return m >= 4 ? y : y - 1;
}

const yearsSince = (createdAt: Date, now: Date) => Math.max(0, schoolYearOf(now) - schoolYearOf(createdAt));

/** DB の 数字 → いまの 学年（0=未就学〜6） */
export function currentSchoolGrade(stored: number | null | undefined, createdAt: Date | null | undefined, now = new Date(), max = 6): number | null {
  if (stored === null || stored === undefined) return null;
  const g = stored + (createdAt ? yearsSince(createdAt, now) : 0);
  return Math.min(max, Math.max(0, g));
}

/**
 * loop145: 漢字の 学年（kana-mode）用。6年生の つぎの 4月（中1）も 6 で とめると、4〜8月は「6年の 漢字は まだ」に なり
 * 6年の 漢字が かなに もどって いた → 7（中1 いじょう）まで ゆるす（maxKanjiGrade は 6 で とまる）
 */
export const KANJI_SCHOOL_GRADE_MAX = 7;

/** おうちの方が えらんだ いまの 学年 → DB に しまう 数字（登録した 年度での 学年。マイナスにも なりうる） */
export function storedSchoolGrade(current: number, createdAt: Date | null | undefined, now = new Date()): number {
  return current - (createdAt ? yearsSince(createdAt, now) : 0);
}
