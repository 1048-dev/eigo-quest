/**
 * run20 A: scripts/roleplay/world-NN.ts の 台本を JSON に 入れる まえに シミュレーションで しらべる。
 *   npx tsx scripts/roleplay-sim.ts 5  （問題が あれば ならべて exit 1。ターン数の うちわけも 出す）
 */
import path from "node:path";
import { pathToFileURL } from "node:url";
import { getLesson } from "@/lib/curriculum";
import { simulateConversation } from "@/lib/conversation/simulate";
import type { LessonRolePlay } from "./roleplay/helpers";

async function main() {
  const world = Number(process.argv[2]);
  if (!Number.isInteger(world) || world < 1) throw new Error("ワールド番号を わたしてね（例: npx tsx scripts/roleplay-sim.ts 5）");
  const nn = String(world).padStart(2, "0");
  const mod = await import(pathToFileURL(path.join(__dirname, "roleplay", `world-${nn}.ts`)).href);
  const data: LessonRolePlay[] = mod[`WORLD_${nn}`] ?? mod.default;
  const turns = new Map<number, number>();
  let n = 0;
  for (const d of data) {
    const lesson = getLesson(d.lessonNo);
    if (!lesson?.conversation) { console.log(`L${d.lessonNo}: レッスンが ない`); n++; continue; }
    turns.set(d.rolePlay.turns.length, (turns.get(d.rolePlay.turns.length) ?? 0) + 1);
    const issues = simulateConversation(d.lessonNo, { ...lesson.conversation, rolePlay: d.rolePlay });
    for (const i of issues) { console.log(`L${d.lessonNo}: ${JSON.stringify(i)}`); n++; }
  }
  console.log(`world-${nn}: ${data.length} レッスン・問題 ${n}・ターン数 ${[...turns].sort().map(([k, v]) => `${k}:${v}`).join(" ")}`);
  if (n > 0) process.exit(1);
}

main().catch((e) => { console.error(e); process.exit(1); });
