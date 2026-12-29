// ループ 231: QA（ランダム 50 レッスン ＋ ループ 230 の のこり 13）で 見つけた なおし（黒板だけ）
//  - 黒板に キャラの 文 ぜんぶ・先生は みじかく いう → 声が つぎの 人の あとに もう いちど 読む（ループ 227〜230 と おなじ 形）
//  - 「Your turn」の マイクが 黒板の れいぶんを まつ・わくの きれはしを 読む → 黒板を わくに
//  レッスン: L184・L205・L254・L326・L359・L414・L444・L483・L490・L492・L511・L594・L597・L606・L646・L658・L675・L682・L718・L826・L848・L873・L891・L907・L997・L1006・L1015・L1046・L1067・L1093・L1150・L1167
// node scripts/loop231-content.mjs [--dry]   （2かい うごかしても おなじ）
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
  [490,"teacher.segments.6.slide.items",null,["Three, two, one, action!","This is the Starfall Weather Show.","Tomorrow, it will be cloudy in the morning.","In the afternoon, it will be sunny. It won't rain."]],
  [490,"teacher.segments.7.slide.items",null,["At night, it will be clear.","That's all for today's weather. Have a nice day!","Bravo! That was a wonderful show."]],
  [492,"teacher.segments.6.slide.items",null,["Look at that red planet! Is that Mars?","Yes. Mars is red. And this big one is Jupiter.","Jupiter is very big!"]],
  [492,"teacher.segments.7.slide.items",null,["My favorite is Saturn. It has beautiful rings.","My sister loves Saturn, too. She'll love this model!","Let's take a picture. It'll be a nice present."]],
  [594,"teacher.segments.6.slide.items",null,["I think the island is more exciting than the market. There's music everywhere!","Echo Valley was the quietest place. I could read there."]],
  [594,"teacher.segments.7.slide.items",null,["The workshop was as fun as the observatory.","The bananas were bigger than my hand!"]],
  [597,"teacher.segments.6.slide.items",null,["Hello. I'm Kiko. I like music. Last year, I couldn't swim. Next year, I'm going to learn the drums.","Wonderful! The present, the past, and the future!"]],
  [597,"teacher.segments.7.slide.items",null,["Hello. I'm Birimo. I like bananas. Last year, I liked bananas. Next year, I'm going to like bananas!","Ha ha, all bananas!"]],
  [205,"teacher.segments.7.slide.items",null,["Thank you for your time!","She is a vet. She works at an animal hospital.","Great! Let's show it to everyone!"]],
  [184,"teacher.segments.7.slide.items",null,["What color do you like?","I like gray. Baby penguins are gray!"]],
  [254,"teacher.segments.6.slide.items",null,["This country is famous for maple syrup.","Canada! It's a beautiful country."]],
  [326,"teacher.segments.6.slide.items",null,["First, your best memory.","My best memory is the school trip. We walked a lot."]],
  [414,"teacher.segments.7.slide.items",null,["Rice gives you energy. And fish makes you strong!","You can have a little cake. Don't eat too many sweets.","One piece of cake, please! Just one!"]],
  [483,"teacher.segments.6.slide.items",null,["Look at these star keychains!","Are you going to buy one?","Yes. I'm going to visit my grandma next month.","I'm going to give her this keychain."]],
  [359,"teacher.segments.7.slide.items",null,["Bread!"]],
  [444,"teacher.segments.17.slide.items",null,["The stars are ～.","The moon is ～."]],
  [511,"teacher.segments.16.slide.items",null,["～ is bigger than ～."]],
  [483,"teacher.segments.16.slide.items",null,["This is for ～."]],
  [848,"teacher.segments.17.slide.items",null,["Which is better, ～ or ～?","Hmm, it's hard to decide."]],
  [873,"teacher.segments.17.slide.items",null,["It goes to the ～."]],
  [907,"teacher.segments.17.slide.items",null,["The ～ was invented by me!"]],
  [1006,"teacher.segments.16.slide.items",null,["It's ～ and ～, with ～."]],
  [1015,"teacher.segments.16.slide.items",null,["First, we ～.","Then, we ～."]],
  [1167,"teacher.segments.16.slide.items",null,["Some people think ～. However, I believe ～."]],
  [1093,"teacher.segments.17.slide.items",null,["If I found ～, I would ～."]],
  [891,"teacher.segments.17.slide.items",null,["People will probably ～."]],
  [997,"teacher.segments.16.slide.items",null,["Sightseeing.","For ～ days.","At ～."]],
  [718,"teacher.segments.6.slide.items.0","Yes, it is! ",""],
  [718,"teacher.segments.6.slide.items.1"," Have you ever been abroad?",""],
  [826,"teacher.segments.7.slide.items.0","Yes, loud and clear! ",""],
  [646,"teacher.segments.7.slide.items.1"," She was all alone!",""],
  [682,"teacher.segments.7.slide.items.0","I turned my seed upside down. ",""],
  [1006,"teacher.segments.6.slide.items.0","I'm playing the Baggage Service staff! ",""],
  [1006,"teacher.segments.6.slide.items.1",null,"My suitcase didn't arrive. I was on Flight 1120."],
  [1015,"teacher.segments.7.slide.items.1"," The fish and chips were great!",""],
  [1067,"teacher.segments.6.slide.items.0",null,"Help! My facts are all mixed up!"],
  [1167,"teacher.segments.6.slide.items.0","Nice! But why","Why"],
  [675,"teacher.segments.6.slide.items.0","Question one. ",""],
  [1167,"teacher.segments.18.slide.items.0",null,"sensor lights"],
  [1093,"teacher.segments.9.slide.items.1",null,"She lifted the lid and saw … a pair of eyes"],
  [1150,"teacher.segments.7.slide.items.1","That sounds... interesting! ",""],
  [1046,"teacher.segments.8.slide.items.1"," to read and rest.","!"],
  [658,"teacher.segments.6.slide.items.0",null,"Title: The Magic Stone."],
  [658,"teacher.segments.7.slide.items.3",null,"Five stars, of course!"],
  [606,"teacher.segments.7.slide.items.1",null,"Now we can see you!"],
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
