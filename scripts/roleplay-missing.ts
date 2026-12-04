/**
 * run20 B: 1,200 レッスンの うち ロールプレイ台本（conversation.rolePlay）の ない レッスンと、シミュレーションの 問題の かずを 出す。
 *   npx tsx scripts/roleplay-missing.ts   （ない レッスン・問題が あれば exit 1）
 */
import { LESSONS } from "@/lib/curriculum";
import { simulateConversation } from "@/lib/conversation/simulate";

const missing: number[] = [];
const other: string[] = [];
for (const l of LESSONS) {
  if (!l.conversation) { missing.push(l.lessonNo); continue; }
  for (const i of simulateConversation(l.lessonNo, l.conversation)) {
    if (i.kind === "roleplay-missing") missing.push(l.lessonNo);
    else other.push(`L${l.lessonNo} [${i.kind}] ${i.detail}`);
  }
}
const ranges: string[] = [];
for (let k = 0; k < missing.length; k++) {
  const start = missing[k];
  while (k + 1 < missing.length && missing[k + 1] === missing[k] + 1) k++;
  ranges.push(start === missing[k] ? `L${start}` : `L${start}〜${missing[k]}`);
}
for (const o of other.slice(0, 50)) console.log(o);
console.log(`レッスン ${LESSONS.length}・台本が ない ${missing.length}（${ranges.join(", ") || "なし"}）・ほかの 問題 ${other.length}`);
if (missing.length > 0 || other.length > 0) process.exit(1);
