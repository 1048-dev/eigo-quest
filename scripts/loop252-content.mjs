// ループ 252: QA（フォニックスの「Your turn!」927 区切りの スキャン）の なおし（声 0）
//  - 先生が「Your turn! Gasp. Stumble. Glance.」と いうのに、マイクの こたえ（黒板の はじめ 3 つ）が ちがう ことば・おはなしの 文・1 ことば だけ
//    → 先生が いった とおりに いうと「もういちど」だった 19 か所。黒板の ならびを かえる／先生が いう ことばを 黒板に たす（ことばは ぜんぶ say に ある → 声は かわらない）
// node scripts/loop252-content.mjs [--dry]   （2かい うごかしても おなじ）
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ロールプレイ: [world, lesson, from, to] */
export const RP_OPS = [];

/** レッスン いがいの ファイル: [file, from（1か所だけ）, to] */
export const FILE_OPS = [];

/** [lesson, path, from, to] */
export const OPS = [
  // ランダム 14（.tmp/qa252a/notes.md）: L700 s17「Make your own bingo question… Ask me!」→ じぶんの しつもん（ownAnswer・マイクの きまった こたえ なし）
  [700, "teacher.segments.17.ownAnswer", null, true],
  // L471 s16: 声と マイクは 黒板の「How about you?」で おわるのに 字幕に ない
  [471, "teacher.segments.16.subtitleJa", "It was great! I played… I went to…", "It was great! I played… I went to… How about you?"],
  // 0.50->1.00 asked=Fern, girl, turn, birthday.
  [255, "teacher.segments.10.slide.items", null, ["girl","birthday"]],
  // 1.00->1.00 asked=Teacher, baker, swimmer, taller, played.
  [315, "teacher.segments.10.slide.items", null, ["teacher","baker","swimmer","taller","played","-ed"]],
  // 0.50->0.67 asked=Was the thief tall? Who took the crown?
  [742, "teacher.segments.10.slide.items", null, ["Was the thief tall","Who took the crown","What color was it","↘"]],
  // 0.50->0.69 asked=Do you know who took it? How did you know?
  [744, "teacher.segments.10.slide.items", null, ["Do you know who took it","How did you know","When did it happen","↘"]],
  // 0.50->1.00 asked=Confused. Confusing. Exciting. I'm so happy!
  [760, "teacher.segments.10.slide.items", null, ["confused","confusing","exciting","I'm so happy!","I'm so","↗ / ↘"]],
  // 0.49->0.87 asked=Thanks for waiting. I totally agree with you.
  [865, "teacher.segments.10.slide.items", null, ["Thanks for waiting","I totally agree with you","totally"]],
  // 0.50->1.00 asked=Lemme see. Gimme five!
  [893, "teacher.segments.10.slide.items", null, ["Lemme see","Gimme five"]],
  // 0.45->1.00 asked=Discovery. Instruction. Novelist. Report.
  [926, "teacher.segments.10.slide.items", null, ["discovery","instruction","novelist","report","the 19th century"]],
  // 0.37->1.00 asked=Exploration. Reconstruct. Librarian. Import.
  [929, "teacher.segments.10.slide.items", null, ["exploration","reconstruct","librarian","import","the 1960s"]],
  // 0.26->1.00 asked=Eruption. Safety. Waterproof. Project.
  [986, "teacher.segments.10.slide.items", null, ["eruption","safety","waterproof","project","We need water, food, and a flashlight","/↗ ↗ ↘/"]],
  // 0.55->0.75 asked=Four hundred times. Three point eight kilometers. One hundred kilometers per hour.
  [1074, "teacher.segments.10.slide.items", null, ["three point eight kilometers","one hundred kilometers per hour","3.8 km","100 km/h"]],
  // 1.00->1.00 asked=Gasp. Stumble. Glance.
  [1082, "teacher.segments.9.slide.items", null, ["gasp","stumble","glance"]],
  // 1.00->1.00 asked=Shiver. Sparkle. Wander.
  [1083, "teacher.segments.9.slide.items", null, ["shiver","sparkle","wander"]],
  // 1.00->1.00 asked=Whisper. Gasp. Sparkle.
  [1085, "teacher.segments.10.slide.items", null, ["whisper","gasp","sparkle"]],
  // 1.00->1.00 asked=Calm DOWN. COUNT on. Relieved.
  [1120, "teacher.segments.10.slide.items", null, ["calm DOWN","COUNT on","relieved","/rɪˈliːvd/"]],
  // 1.00->1.00 asked=Cheerful. Supportive. Adventurous.
  [1133, "teacher.segments.10.slide.items", null, ["cheerful","supportive","adventurous","-ous","/əs/"]],
  // 1.00->1.00 asked=Playful. Attentive. Humorous.
  [1134, "teacher.segments.10.slide.items", null, ["playful","attentive","humorous","-ous","/əs/"]],
  // 0.29->1.00 asked=Confused. Work out. Courageous.
  [1139, "teacher.segments.10.slide.items", null, ["confused","work out","courageous","under the weather"]],
  // 0.29->1.00 asked=Annoyed. Turn to. Congratulations! Helpful.
  [1140, "teacher.segments.10.slide.items", null, ["annoyed","turn to","congratulations","helpful","on cloud nine"]],
];

function main() {
  let changed = 0;
  const raws = new Map();
  const readRaw = (f) => {
    if (!raws.has(f)) {
      const s = readFileSync(f, "utf8");
      raws.set(f, { s: s.replace(/\r\n/g, "\n"), crlf: s.includes("\r\n"), changed: false });
    }
    return raws.get(f);
  };
  for (const [w, n, from, to] of RP_OPS) {
    const r = readRaw(RP(w));
    const start = r.s.indexOf(`L(${n},`);
    if (start < 0) throw new Error(`L${n} が ${RP(w)} に ない`);
    let end = r.s.indexOf("\n  L(", start + 1);
    if (end < 0) end = r.s.length;
    const body = r.s.slice(start, end);
    if (!body.includes(from)) {
      if (body.includes(to)) continue;
      throw new Error(`L${n}: "${from.slice(0, 60)}" が ない`);
    }
    r.s = r.s.slice(0, start) + body.split(from).join(to) + r.s.slice(end);
    r.changed = true;
    changed++;
    console.log(`${RP(w)} L${n}`);
  }
  for (const [f, from, to] of FILE_OPS) {
    const r = readRaw(f);
    const n = r.s.split(from).length - 1;
    if (n === 0) {
      if (r.s.includes(to)) continue;
      throw new Error(`${f}: "${from.slice(0, 60)}" が ない`);
    }
    if (n > 1) throw new Error(`${f}: "${from.slice(0, 60)}" が ${n} か所`);
    r.s = r.s.replace(from, to);
    if (f.endsWith(".json")) JSON.parse(r.s);
    r.changed = true;
    changed++;
    console.log(f);
  }
  if (!DRY) for (const [f, r] of raws) if (r.changed) writeFileSync(f, r.crlf ? r.s.replace(/\n/g, "\r\n") : r.s);

  const files = new Map();
  function load(f) {
    if (!files.has(f)) {
      const raw = readFileSync(f, "utf8");
      files.set(f, { crlf: raw.includes("\r\n"), json: JSON.parse(raw), changed: false });
    }
    return files.get(f);
  }
  const lessonOf = (n) => {
    const file = load(W(Math.ceil(n / 30)));
    const lesson = file.json.lessons.find((l) => l.lessonNo === n);
    if (!lesson) throw new Error(`L${n} not found`);
    return { file, lesson };
  };
  for (const [n, path, from, to] of OPS) {
    const { file, lesson } = lessonOf(n);
    const keys = path.split(".");
    let parent = lesson;
    for (const k of keys.slice(0, -1)) parent = parent?.[k];
    const last = keys.at(-1);
    const cur = parent?.[last];
    // ループ 244: ownAnswer は まだ ない キー（あたらしく つける）
    if (cur === undefined && !(last === "ownAnswer" && to === true && parent && typeof parent.say === "string")) throw new Error(`L${n} ${path}: not found`);
    if (from === null) {
      if (JSON.stringify(cur) === JSON.stringify(to)) continue;
      parent[last] = to;
    } else {
      if (typeof cur !== "string") throw new Error(`L${n} ${path}: not a string`);
      if (!cur.includes(from) || (to.includes(from) && cur.includes(to))) {
        if (cur.includes(to)) continue;
        throw new Error(`L${n} ${path}: "${from}" が ない: ${cur}`);
      }
      parent[last] = cur.replace(from, to);
    }
    file.changed = true;
    changed++;
    console.log(`L${n} ${path}`);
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
