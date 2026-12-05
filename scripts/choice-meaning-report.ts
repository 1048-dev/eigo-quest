/**
 * run20 C: 選択肢の 意味の かさなりを ぜんぶ あつめて しゅるいごとに 出す（check:data は 15 件 までしか 出さない ため）。
 *   npx tsx scripts/choice-meaning-report.ts [でる ファイル]
 */
import { writeFileSync } from "node:fs";
import { LESSONS } from "@/lib/curriculum";
import { lessonFlowProblems } from "./lib/dataCheck";

const all: string[] = [];
for (const l of LESSONS) {
  for (const seed of [l.lessonNo, 1, 2]) {
    for (const p of lessonFlowProblems(l, seed).problems) if (p.includes("意味が かさなる")) all.push(p);
  }
}
const pairs = new Map<string, number>();
for (const p of all) {
  const m = /(\S+) L\d+-[A-Z]+-\S+: (選択肢の 意味が かさなる.*)$/.exec(p);
  const k = m ? `${m[1]} ${m[2]}` : p;
  pairs.set(k, (pairs.get(k) ?? 0) + 1);
}
const lines = [...pairs].sort((a, b) => b[1] - a[1]).map(([k, n]) => `${n}\t${k}`);
console.log(`レッスンの ながれ（seed 3つ）: ${all.length} 件・${pairs.size} しゅるい`);
if (process.argv[2]) writeFileSync(process.argv[2], `${lines.join("\n")}\n`);
else console.log(lines.slice(0, 60).join("\n"));
