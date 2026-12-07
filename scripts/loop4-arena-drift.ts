/**
 * 改善ループ 4: アリーナの 採点は、こたえを うけとった ときに 問題を 作りなおす。出題から 採点までに 時間が たつ（忘れぐあいが かわる）と
 * べつの 問題に ならないか（なると 正しい こたえが ❌ に なる）を かぞえる。
 *   npx tsx scripts/loop4-arena-drift.ts [--runs 300]
 */
import { ASSESSMENTS, itemsInRange } from "../src/lib/curriculum";
import { audioKeyOf, buildTestQuestions, seededRng } from "../src/lib/curriculum/questions";
import { initialMemory, updateMemory } from "../src/lib/domain/memory";
import type { MemoryState } from "../src/lib/domain/types";
import { argOf } from "./lib/checkServer";

const RUNS = Number(argOf("runs", "300"));
const t0 = Date.now();
const DAY = 86_400_000;
let bad = 0;
for (const id of ["arena-1-30", "arena-1-450", "arena-511-540"]) {
  const a = ASSESSMENTS.find((x) => x.id === id)!;
  const rng = seededRng(7);
  const mem = new Map<string, MemoryState>();
  for (const it of itemsInRange(a.rangeStart, a.rangeEnd)) {
    const at = new Date(t0 - (a.rangeEnd - it.lessonNo + 1) * DAY * rng() - 600_000);
    mem.set(it.id, updateMemory(initialMemory(it.id, rng() < 0.8, at), it.id, rng() < 0.85, new Date(at.getTime() + (t0 - at.getTime()) * rng() * 0.9)));
  }
  for (const min of [3, 10]) {
    let changed = 0, lost = 0, after = 0;
    for (let seed = 1; seed <= RUNS; seed++) {
      const asked = buildTestQuestions(a, { seed, memories: mem, now: new Date(t0), arenaMode: "MIXED" });
      const at = { seed, memories: mem, now: new Date(t0 + min * 60_000), arenaMode: "MIXED" as const };
      const right = (qs: typeof asked) => qs.filter((q, i) => asked[i]?.answer === q.answer && asked[i]?.itemId === q.itemId).length;
      const n = right(buildTestQuestions(a, at));
      if (n < asked.length) { changed++; lost += asked.length - n; }
      if (right(buildTestQuestions(a, { ...at, askedKeys: asked.map((q) => audioKeyOf(q.itemId)) })) < asked.length) after++;
    }
    bad += after;
    console.log(`${id} ${min}分 あと: べつの 問題で 採点される 回 ${changed}/${RUNS}（その 回は 平均 ${(lost / Math.max(1, changed)).toFixed(1)}もん ちがう） → askedKeys あり ${after}/${RUNS}`);
  }
}
process.exit(bad ? 1 : 0);
