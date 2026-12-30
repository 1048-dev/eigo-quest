// ループ 243: 子どもが じぶんの こたえを いう ばんなのに マイクの めあてが 先生の れいぶん だった 6 か所に ownAnswer: true
// （マイクは きまった めあて なし・say／黒板／字幕は かえない → 声は かわらない）
//  - L4 s17（1年）「あなたは いま どんな きもち？ … I'm の あとに」→ めあて「happy. sleepy. hungry.」で「I'm happy.」が again 0.33
//  - L600 s17 ホストの ばん（Welcome everyone, and invite them.）→「Would you like to dance with us?」が again 0.14
//  - L971 s18・L1116 s18・L1131 s17・L1163 s17（じぶんの キット・ともだちへの ことば・ロールモデル・ていあん）→ again 0.43〜0.58／ぎりぎり
// node scripts/loop243-content.mjs [--dry]   （2かい うごかしても おなじ）
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;

/** [lesson, teacher.segments の 番号, say の はじめ（まちがい よけ）] */
export const OWN_ANSWER = [
  [4, 17, "あなたは いま どんな きもち"],
  [600, 17, "Your turn! You're the host."],
  [971, 18, "Your turn! Pack your own kit."],
  [1116, 18, "Your turn! Imagine a friend looks sad."],
  [1131, 17, "Your turn! Think of your role model."],
  [1163, 17, "Now your own proposal!"],
];

function main() {
  let changed = 0;
  const files = new Map();
  const load = (f) => {
    if (!files.has(f)) { const raw = readFileSync(f, "utf8"); files.set(f, { crlf: raw.includes("\r\n"), json: JSON.parse(raw), changed: false }); }
    return files.get(f);
  };
  for (const [n, i, head] of OWN_ANSWER) {
    const file = load(W(Math.ceil(n / 30)));
    const seg = file.json.lessons.find((l) => l.lessonNo === n)?.teacher?.segments?.[i];
    if (!seg) throw new Error(`L${n} seg ${i}: not found`);
    if (seg.kind !== "repeat" || !seg.say.startsWith(head)) throw new Error(`L${n} seg ${i}: ちがう セグメント: ${seg.say}`);
    if (seg.ownAnswer === true) continue;
    seg.ownAnswer = true;
    file.changed = true;
    changed++;
  }
  if (!DRY) for (const [f, file] of files) {
    if (!file.changed) continue;
    let s = JSON.stringify(file.json, null, 2) + "\n";
    if (file.crlf) s = s.replace(/\n/g, "\r\n");
    writeFileSync(f, s);
  }
  console.log(`${DRY ? "dry: " : ""}${changed} かえた`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) main();
