// ループ 188: QA で 見つけた ないようの なおし（2かい うごかしても おなじ）
// node scripts/loop188-content.mjs [--dry]
// つくりかた: node .tmp/build188.mjs（.tmp/qa188a・qa188b・qa188c の 案から）
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ロールプレイ: [world, lesson, from, to] */
export const RP_OPS = [
  [27,797,"\"Let's pretend I'm Toto. Good morning! Time for morning exercises! Oh, you look tired. How do you feel?\"","\"Good morning! Time for morning exercises with Toto! Oh, you look tired. How do you feel?\""],
  [27,797,"\"ぼくが トトって ことに しよう。おはよう！ あさの たいそうの じかん だよ！","\"おはよう！ トトと あさの たいそうの じかん だよ！"],
  [27,797,"\"Last night, I played games until midnight. Was that OK?\", \"きのうの よる、まよなかまで ゲームを して いたんだ。","\"Last night, I read my comic book until midnight. Was that OK?\", \"きのうの よる、まよなかまで まんがを よんで いたんだ。"],
  [13,367,"T(\"Tell me about your grandma! What does she like to do?\", \"きみの おばあちゃんの ことを おしえて！","T(\"Tell me about a grandma you know! What does she like to do?\", \"しって いる おばあちゃんの ことを おしえて！"],
  [13,367,"T(\"And your grandpa? What does he like?\"","T(\"And a grandpa you know? What does he like?\""],
  [13,367,"\"Oh no! That seagull wants my sandwich! What do I do?\", \"たいへん！ あの カモメが わたしの サンドイッチを","\"Oh no! That seagull wants Birimo's sandwich! What do we do?\", \"たいへん！ あの カモメが ビリモの サンドイッチを"],
  [13,367,"\"OK! Go away, seagull!\", \"わかった！ あっちへ","\"Yes! Birimo holds it up! Go away, seagull!\", \"うん！ ビリモが もちあげたよ！ あっちへ"],
  [13,367,"\"Phew! My sandwich is safe!","\"Phew! Birimo's sandwich is safe!"],
];

/** レッスン まるごと: [lesson, from, to] */
export const DEEP_OPS = [];

/** 会話（conversation.lines）に 1ぎょう いれる: [lesson, index, line] */
export const LINE_INSERTS = [];

/** ループ 187 の 差分と のこり（L797・L367・L294・L702・L65・L70・L1110） */
export const OPS_LEFTOVER = [
  [797,"conversation.aiTask.starterEn","Let's pretend I'm Toto. Good morning! Time for morning exercises! ","Good morning! Time for morning exercises with Toto! "],
  [797,"conversation.aiTask.goalJa","ハルが トトの やくを するよ。トトが あさごはんを","ハルが あさごはんを"],
  [702,"teacher.segments.10.subtitleEn","Tap your tongue behind your top teeth. Nt, nt. Haven't.","Tap your tongue behind your top teeth. Haven't."],
  [702,"teacher.segments.10.subtitleJa","つけて。ント、ント。haven't。","つけて。haven't。"],
  [294,"teacher.segments.9.subtitleJa","おとの まぜまぜ！ aw と au は「オー」。ew は「ウー」。aw と au は「オー」、ew は「ウー」。","おとの まぜまぜ！ aw と au は「オー」、ew は「ウー」。"],
  [65,"teacher.segments.9.subtitleEn","Now all together!","Now all together! ship, fish, shop, dish, shell!"],
  [70,"teacher.segments.9.subtitleEn","All together now!","All together now! chip, much, chick, lunch, chop!"],
  [1110,"teacher.segments.6.subtitleJa","ようこそ！」ハルくんは","ようこそ！」 ハルくんは"],
];

/** ランダム 25 レッスン: 黒板と 先生の ことば・クイズ（L1038・L448 ほか） */
export const OPS_RANDOM = [
  [1038,"teacher.segments.18.say","Amara wants a garden.","Riko wants a garden."],
  [1038,"teacher.segments.18.subtitleEn","Amara wants a garden.","Riko wants a garden."],
  [1038,"teacher.segments.18.subtitleJa","アマラは 花だんが いい。","リコちゃんは 花だんが いい。"],
  [448,"teacher.segments.18.slide.items",null,["in my picture","In my picture"]],
  [590,"teacher.segments.7.slide.items",null,["There will be a lantern walk at night.","And there will be a banana pancake stand.","If it rains, we will move inside the hall."]],
  [612,"teacher.segments.6.slide.items",null,["Sorry, she's out right now.","Could you tell her to call me back?","No problem. I'll tell her."]],
  [612,"teacher.segments.7.slide.items",null,["And could you tell her the paint is ready?","Got it! I'll write it down."]],
  [709,"teacher.segments.0.slide.items",null,["Lunch on the Train"]],
  [709,"teacher.segments.6.slide.items",null,["Welcome to the dining car! Are you ready to order?","I'll have the cloud curry and the mountain noodles, please.","I'll have the sandwich set, please."]],
  [709,"teacher.segments.15.slide.items",null,["Would you like something to drink?"]],
  [760,"teacher.segments.6.slide.items",null,["My turn! Look at my face.","Your eyes are big. Are you surprised?","No, I'm confused! I'm scratching my head."]],
  [760,"teacher.segments.7.slide.items",null,["Hmm... you look bored.","That's right! Your turn, Riko."]],
  [808,"teacher.segments.7.slide.items",null,["Dear friend, you should try a morning walk.","It's good for your body and your mind.","And eat a big breakfast!","Your friend, Kiko. Done!"]],
  [841,"teacher.segments.7.slide.items",null,["This light shines when people share ideas.","Then why is the light so weak?","Nobody shares ideas now."]],
  [868,"teacher.segments.7.slide.items",null,["I think we should eat cake every day. First, it's sweet. Second, it's… sweet!","I partly agree. But we need a different second reason."]],
  [1014,"teacher.segments.6.slide.items",null,["Kiko, would you like to ask?","Excuse me. One adult and four children, please. Is there a family discount?","Yes, there is!"]],
  [1014,"teacher.segments.7.slide.items",null,["Where can we see the dinosaur?","It's in the Science Center, on the second floor.","Does Birimo need a ticket, too?","Birimo counts as a child."]],
  [1038,"teacher.segments.6.slide.items",null,["It should be a playground!","A flower garden is better. Bees need flowers!","I see your point, but children need a place to run."]],
  [1133,"teacher.segments.6.slide.items",null,["Oh my, ask me anything, dears!","What was your childhood like?","I grew up on a farm, with sheep and an old pony."]],
  [1133,"teacher.segments.7.slide.items",null,["Did you have a dream back then?","I wanted to be an animal doctor. But once, I failed a big exam.","I was very disappointed. But my teacher was so supportive."]],
  [1170,"teacher.segments.8.slide.items",null,["A beam of light goes up through the clouds, to one bright star.","Orbit says that star shows where every journey began."]],
  [1176,"teacher.segments.7.slide.items",null,["Why did you choose it?","Because I rewrote the ending three times, and it finally felt right.","A pancake recipe card, with syrup stains. It's a classic!"]],
  [868,"teacher.segments.14.slide.items",null,["I think we should read every day."]],
  [868,"teacher.segments.15.slide.items",null,["First, it's fun. Second, we learn new words."]],
  [868,"teacher.segments.16.slide.items",null,["So, let's read together!"]],
  [1014,"teacher.segments.13.slide.items",null,["One adult and four children, please."]],
  [1014,"teacher.segments.14.slide.items",null,["Is there a family discount?"]],
  [1014,"teacher.segments.15.slide.items",null,["Where can we see the dinosaur?","It's in the Science Center."]],
  [612,"teacher.segments.6.subtitleEn","Birimo answers. Sorry","Birimo answers, Sorry"],
];

/** あたらしい みかた: 数の つじつま（L369 ねこの かず） */
export const OPS_NUM = [
  [369,"school.expressions.1.en","five cats","twelve cats"],
  [369,"school.expressions.1.ja","5ひき","12ひき"],
  [369,"teacher.segments.8.slide.items.1","five cats","twelve cats"],
  [369,"teacher.segments.15.say","five cats","twelve cats"],
  [369,"teacher.segments.15.subtitleEn","five cats","twelve cats"],
  [369,"teacher.segments.15.subtitleJa","5ひき","12ひき"],
  [369,"teacher.segments.15.slide.items.0","five cats","twelve cats"],
];

/** [lesson, path, from, to]  from が null なら まるごと かえる */
export const OPS = [...OPS_LEFTOVER, ...OPS_RANDOM, ...OPS_NUM];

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
  for (const [n, from, to] of DEEP_OPS) {
    if (to.includes(from)) throw new Error(`L${n}: to に from が ある`);
    const { file, lesson } = lessonOf(n);
    let hits = 0;
    const walk = (o) => {
      for (const k of Object.keys(o)) {
        const v = o[k];
        if (typeof v === "string" && v.includes(from)) { o[k] = v.split(from).join(to); hits++; }
        else if (v && typeof v === "object") walk(v);
      }
    };
    walk(lesson);
    if (!hits) {
      if (JSON.stringify(lesson).includes(to)) continue;
      throw new Error(`L${n}: "${from}" が ない`);
    }
    file.changed = true;
    changed += hits;
    console.log(`L${n} ${from} ×${hits}`);
  }
  for (const [n, index, line] of LINE_INSERTS) {
    const { file, lesson } = lessonOf(n);
    const lines = lesson.conversation?.lines;
    if (!lines) throw new Error(`L${n}: conversation.lines が ない`);
    if (lines.some((l) => l.en === line.en)) continue;
    lines.splice(index, 0, { ...line });
    file.changed = true;
    changed++;
    console.log(`L${n} conversation.lines +${index}`);
  }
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
