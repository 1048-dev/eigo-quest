// 改善ループ 22: かいわの 文を 声の 計画に 入れたら 何文・何文字 ふえるか（つくらない・見つもるだけ）
import { LESSONS } from "@/lib/curriculum";
import { allTtsJobs, ttsChars } from "@/lib/speech/ttsPlan";
import { readFileSync } from "node:fs";
import { parseTtsIndex, ttsIndexId } from "@/lib/speech/ttsConfig";

const jobs = allTtsJobs(LESSONS);
const index = parseTtsIndex(readFileSync("public/tts/index.txt", "utf8"));
const conv = jobs.filter((j) => j.kind === "conversation");
const missing = jobs.filter((j) => !index.has(ttsIndexId(j.hash)));
const missConv = conv.filter((j) => !index.has(ttsIndexId(j.hash)));
const sum = (a: typeof jobs) => a.reduce((s, j) => s + ttsChars(j.text), 0);
console.log(`jobs ${jobs.length}・conversation ${conv.length}（${sum(conv)} 文字）・そのうち まだ ${missConv.length}（${sum(missConv)} 文字）`);
console.log(`まだ ぜんぶ ${missing.length}（${sum(missing)} 文字）`);
const upto = (n: number) => missConv.filter((j) => j.lessonNo <= n);
for (const n of [10, 30, 100, 200, 400, 1098]) console.log(`  L1〜L${n} の かいわ まだ: ${upto(n).length} 文・${sum(upto(n))} 文字`);
const first = missing.slice(0, 1)[0];
console.log(`つぎに つくる もの: L${first?.lessonNo} ${first?.kind}`);
