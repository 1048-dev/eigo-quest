/**
 * 改善ループの QA で あそぶ ものを 種つきの 乱数で えらぶ（手で えらばない。おなじ 種なら おなじ もの）。
 *
 *   npx tsx scripts/qa-pick.ts --seed 20261207 [--lessons 60] [--tests 15]
 *
 * レッスンは L1〜1200 から かたよりなく。テストは 種類（まとめ・ボス・アリーナ・ふくしゅう）ごとに おなじ 数。
 */
import { ASSESSMENTS, TOTAL_LESSONS, getLesson } from "../src/lib/curriculum";
import { argOf } from "./lib/checkServer";

let s = Number(argOf("seed", "1")) >>> 0;
/** mulberry32 */
function rnd() {
  s = (s + 0x6d2b79f5) >>> 0;
  let t = s;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}
function pick<T>(list: T[], n: number): T[] {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a.slice(0, n);
}

const lessons = pick(Array.from({ length: TOTAL_LESSONS }, (_, i) => i + 1).filter((n) => getLesson(n)), Number(argOf("lessons", "60"))).sort((a, b) => a - b);
const kinds = [...new Set(ASSESSMENTS.map((a) => a.kind))].sort();
const per = Math.ceil(Number(argOf("tests", "16")) / kinds.length);
const tests = kinds.flatMap((k) => pick(ASSESSMENTS.filter((a) => a.kind === k), per).map((a) => a.id));
console.log(`--lessons ${lessons.join(",")} --tests ${tests.join(",")}`);
