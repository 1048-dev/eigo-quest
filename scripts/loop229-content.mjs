// ループ 229: QA（ランダム 50 レッスン）で 見つけた なおし
//  - 黒板に キャラの 文 ぜんぶ・先生は みじかく いう → 声が つぎの 人の あとに もう いちど 読む（ループ 227 と おなじ 形）
//  - 「Your turn」の マイクが 黒板の 文を まつ → じぶんの 文が「もういちど」に なる（黒板を わくに）
//  - L1183 の ハルの 2 つめの わけ・L1076 の −2°C・しつもんと こたえの くりかえし（L701・L1036・L916・L1076）
//  レッスン: L168・L175・L193・L199・L303・L457・L484・L528・L531・L534・L535・L566・L580・L599・L600・L664・L687・L701・L798・L803・L885・L906・L916・L958・L969・L990・L1036・L1052・L1076・L1093・L1183
// node scripts/loop229-content.mjs [--dry]   （2かい うごかしても おなじ）
// あてた あとは npm run tts:generate -- --reserve 20000 → loop24-voice-audit → .tmp/miss211.ts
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
  [193,"teacher.segments.6.slide.items",null,["I have math and art on Wednesday.","Me too! Do you have music on Thursday?","Yes, I do."]],
  [199,"teacher.segments.6.slide.items",null,["Ms. Emma is good at cooking.","Kiko is good at drawing.","Thank you. Haru is good at soccer."]],
  [303,"teacher.segments.6.slide.items",null,["What did you do on the school trip?","We visited Kyoto. We saw a big temple.","I painted a picture of the temple."]],
  [528,"teacher.segments.7.slide.items",null,["Really? I don't think so. The postcard is more useful.","Both are good ideas. How about one keychain and one postcard?","I think so, too!"]],
  [531,"teacher.segments.6.slide.items",null,["Look at this little frog. Can it jump far?","Hmm... no? It's so small.","It's small, but a frog can jump farther than you think!"]],
  [531,"teacher.segments.7.slide.items",null,["Which can swim faster, a penguin or a duck?","A penguin can!","And a kangaroo can jump higher than a car!","Wow, animals have superpowers!"]],
  [580,"teacher.segments.6.slide.items",null,["In some countries, people float lanterns at the festival.","In winter, there will be lights all over the town. And snow bears!"]],
  [175,"teacher.segments.17.slide.items",null,["Once upon a time... I'm a ～."]],
  [168,"teacher.segments.17.slide.items",null,["I go to school at ～."]],
  [535,"teacher.segments.6.slide.items",null,["First question. What is the tallest animal?","Beep! It's the giraffe!","Correct! Next question. What is the biggest planet?","Beep! It's Jupiter!"]],
  [535,"teacher.segments.7.slide.items",null,["Last question. What is the fastest land animal?","Beep! It's the cheetah!","Unbelievable! You're all champions!"]],
  [599,"teacher.segments.7.slide.items",null,["Hey! Look! What's this?","It's a new map! There's a tall tower on it.","Is it our next adventure?"]],
  [600,"teacher.segments.6.slide.items",null,["Thank you for coming to our festival! First, the drums!","Next, we're going to sing a song.","Would you like to dance with us? Join the circle!"]],
  [534,"teacher.segments.6.slide.items",null,["My bag is heavier than Riko's bag. It has five books in it!","That's true! My bag is lighter. But my bag is more colorful.","My pencil is longer than my eraser."]],
  [534,"teacher.segments.7.slide.items",null,["My cookie is bigger than Kiko's cookie!","That's because you always choose the biggest one, Birimo."]],
  [566,"teacher.segments.6.slide.items",null,["Here's a hint card. Squeeze it. Turn it. Pull it.","Squeeze, turn, pull! Hmm, nothing.","What should we do next?"]],
  [566,"teacher.segments.7.slide.items",null,["Read the hint again. Look! Squeeze the sides first.","Squeeze the sides. Turn the top. Pull... It's open!","A blueprint of a big machine!"]],
  [457,"teacher.segments.7.slide.items",null,["What did you write about?","I wrote about the ruins and the big painting.","Let's put our letters in the mailbox!"]],
  [484,"teacher.segments.6.slide.items",null,["Look at this poster! Kiko, are you going to join us?","Yes, I am! I'm going to bring my sketchbook."]],
  [484,"teacher.segments.7.slide.items",null,["No, I'm not. I'm going to sleep early.","OK. Maybe next time!","Hot cocoa? OK, I'm going to join you!"]],
  [664,"teacher.segments.7.slide.items.0",null,"How long is it?"],
  [687,"teacher.segments.18.slide.items",null,["I ～ every day!"]],
  [701,"teacher.segments.7.slide.items.0",null,"Where do you want to go?"],
  [701,"teacher.segments.15.slide.items",null,["Where do you want to go?"]],
  [701,"teacher.segments.16.slide.items",null,["I want to go to the Rainbow Line."]],
  [701,"teacher.segments.17.slide.items",null,["I want to go to the ～."]],
  [798,"teacher.segments.6.slide.items.1",null,"I want to learn every health word."],
  [798,"teacher.segments.17.slide.items",null,["Why don't we ～?"]],
  [803,"teacher.segments.6.slide.items.1",null,"My best friend Mimi moved away. I miss her."],
  [885,"teacher.segments.7.slide.items.0",null,"Let me show you how it works."],
  [885,"teacher.segments.8.slide.items",null,["Now I'm playing Nova! What happens in the rain?","The bag is waterproof."]],
  [885,"teacher.segments.18.slide.items",null,["This is an invention that helps ～."]],
  [906,"teacher.segments.7.slide.items.1",null,"It was built in 1600."],
  [916,"teacher.segments.14.slide.items",null,["First, the bridge was built in 1900."]],
  [916,"teacher.segments.15.slide.items",null,["Then, the station opened in 1920."]],
  [958,"teacher.segments.7.slide.items.0",null,"It increased from 100 to 900."],
  [969,"teacher.segments.17.slide.items",null,["My teacher said to ～."]],
  [990,"teacher.segments.6.slide.items",null,["Welcome to the Safety Festival!","We need water, food, and a flashlight!"]],
  [1036,"teacher.segments.15.slide.items",null,["How about putting flower pots by the ticket gate?"]],
  [1036,"teacher.segments.16.slide.items",null,["That's a good idea, but who will water them?"]],
  [1036,"teacher.segments.17.slide.items",null,["I suggest that we ～."]],
  [1052,"teacher.segments.8.slide.items.0",null,"Blink, blink! That means hello!"],
  [1076,"teacher.segments.7.slide.items.0",null,"Which one is right?"],
  [1076,"teacher.segments.16.say",null,"What does source C say? It says scientists are still finding out."],
  [1076,"teacher.segments.16.subtitleEn",null,"What does source C say? It says scientists are still finding out."],
  [1076,"teacher.segments.16.subtitleJa",null,"「しりょう C は なんて いってる？ ― かがくしゃたちは まだ しらべて いる ところ だって。」"],
  [1076,"teacher.segments.16.pauseMs",null,4000],
  [1076,"teacher.segments.10.slide.items.2",null,"−2 degrees"],
  [1076,"teacher.segments.10.say","Your turn! Ecologist. Minus two degrees.","Your turn! Ecologist. Every night... they swim up to find food. Minus two degrees."],
  [1076,"teacher.segments.10.subtitleEn","Your turn! Ecologist. Minus two degrees.","Your turn! Ecologist. Every night... they swim up to find food. Minus two degrees."],
  [1076,"teacher.segments.10.subtitleJa","あなたの ばん！ ecologist。マイナス 2 ど。","あなたの ばん！ ecologist。Every night… they swim up to find food。マイナス 2 ど。"],
  [1093,"teacher.segments.6.slide.items.0",null,"What would you do if you found a magic key?"],
  [1093,"teacher.segments.7.slide.items",null,["Haru, what would you do if you had an invisible cape?","OK, OK. I would help people quietly.","Like a secret hero!"]],
  [1093,"teacher.segments.10.slide.items",null,["sat …","Under the cup sat … a frog","came …","Out of the egg came … a baby star"]], /* ループ 241 */
  [1183,"teacher.segments.6.slide.items.0",null,"Do you think more people will ride bikes in the future?"],
  [1183,"teacher.segments.7.say","because riding in the rain is hard. Kiko says","because riding in the rain is hard, and some towns are full of hills. Kiko says"],
  [1183,"teacher.segments.7.subtitleEn","because riding in the rain is hard. Kiko says","because riding in the rain is hard, and some towns are full of hills. Kiko says"],
  [1183,"teacher.segments.7.subtitleJa","雨の 日に のるのは たいへん だから。」","雨の 日に のるのは たいへんだし、さかばかりの まちも あるから。」"],
  [1183,"teacher.segments.7.slide.items.1",null,"That's a good point."],
  [1183,"teacher.segments.18.slide.items",null,["I think so, because ～.","I don't think so, because ～."]],
  [1183,"teacher.segments.18.say",null,"Your turn! Pick one. I think so, because... Or, I don't think so, because... Then add your reason."],
  [1183,"teacher.segments.18.subtitleEn",null,"Your turn! Pick one. I think so, because... Or, I don't think so, because... Then add your reason."],
  [1183,"teacher.segments.18.subtitleJa",null,"あなたの ばん！ どちらか えらんで。I think so, because… か I don't think so, because…。それから あなたの りゆうを いってね。"],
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
    if (cur === undefined) throw new Error(`L${n} ${path}: not found`);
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
