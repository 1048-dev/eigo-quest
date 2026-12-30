// ループ 242: ぜんぶの「Your turn」の マイクの めあてを しらべた（434 か所）→ 子どもが じぶんの こたえを いう ばんなのに、
// めあてが 先生の れいぶん（とくべつな ことば いり）で、先生の 言う とおりに じぶんの ことを 言うと「もういちど」だった 136 か所に
// ownAnswer: true を つける（マイクは きまった めあて なし・say／黒板／字幕は かえない → 声は かわらない）
// node scripts/loop242-content.mjs [--dry]   （2かい うごかしても おなじ）
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const CHILD_TURN = /\byour turn\b|あなたの\s*ばん/i;

/** [lesson, teacher.segments の 番号] */
export const OWN_ANSWER = [
  [52,15], [105,16], [121,17], [182,17], [404,17], [421,17], [425,17], [473,17], [493,17], [494,17],
  [500,18], [512,16], [526,17], [546,17], [547,17], [548,17], [598,17], [661,17], [677,17], [679,17],
  [681,17], [682,17], [691,17], [712,17], [721,17], [733,17], [734,17], [735,17], [740,17], [741,16],
  [744,17], [749,17], [753,17], [758,17], [759,17], [762,17], [763,17], [764,17], [765,17], [766,17],
  [768,17], [769,17], [771,16], [778,16], [781,17], [786,17], [790,17], [792,17], [796,17], [799,17],
  [800,17], [812,17], [815,17], [816,17], [819,17], [831,17], [834,17], [840,17], [843,17], [861,16],
  [875,17], [876,17], [877,17], [883,17], [884,18], [886,18], [895,16], [897,16], [902,17], [904,18],
  [909,17], [922,17], [923,17], [935,17], [944,17], [961,18], [964,17], [967,17], [974,18], [989,17],
  [993,17], [995,16], [999,16], [1002,16], [1012,17], [1018,17], [1021,17], [1025,17], [1026,17], [1027,17],
  [1033,17], [1038,17], [1053,17], [1057,16], [1061,17], [1062,17], [1064,17], [1070,17], [1077,18], [1079,17],
  [1082,15], [1084,15], [1085,16], [1087,17], [1088,17], [1089,17], [1090,16], [1091,17], [1097,16], [1099,16],
  [1103,17], [1109,17], [1112,18], [1113,18], [1118,18], [1123,16], [1124,17], [1133,17], [1139,16], [1143,17],
  [1155,16], [1156,16], [1157,16], [1162,17], [1173,17], [1174,17], [1175,17], [1176,17], [1184,18], [1187,18],
  [1188,18], [1189,18], [1193,17], [1196,18], [1197,17], [1198,17],
];

function main() {
  let changed = 0;
  const files = new Map();
  const load = (f) => {
    if (!files.has(f)) { const raw = readFileSync(f, "utf8"); files.set(f, { crlf: raw.includes("\r\n"), json: JSON.parse(raw), changed: false }); }
    return files.get(f);
  };
  for (const [n, i] of OWN_ANSWER) {
    const file = load(W(Math.ceil(n / 30)));
    const lesson = file.json.lessons.find((l) => l.lessonNo === n);
    const seg = lesson?.teacher?.segments?.[i];
    if (!seg) throw new Error(`L${n} seg ${i}: not found`);
    if (seg.kind !== "repeat" || !CHILD_TURN.test(`${seg.say} ${seg.subtitleEn ?? ""}`)) throw new Error(`L${n} seg ${i}: Your turn では ない: ${seg.say}`);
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
