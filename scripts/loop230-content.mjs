// ループ 230: QA（ランダム 50 レッスン ＋ ループ 229 の スキャンの のこり）で 見つけた なおし
//  - 黒板に キャラの 文 ぜんぶ・先生は みじかく いう → 声が つぎの 人の あとに もう いちど 読む（ループ 227〜229 と おなじ 形）
//  - 「Your turn」の マイクが 黒板の れいぶんを まつ → じぶんの 文が「もういちど」に なる（黒板を わくに）
//  - しつもんと こたえの くりかえし（L891・L898・L1034・L1046・L1172）・L997 は ビリモが きく・L394 は 先生が いう
//  レッスン: L91・L92・L117・L119・L381・L394・L421・L425・L458・L459・L485・L517・L522・L562・L567・L598・L748・L811・L817・L844・L891・L898・L938・L945・L969・L997・L1032・L1034・L1046・L1096・L1137・L1150・L1172・L1192
// node scripts/loop230-content.mjs [--dry]   （2かい うごかしても おなじ）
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
  [119,"teacher.segments.16.slide.items",null,["What color do you like?","I like ～."]],
  [117,"teacher.segments.16.slide.items",null,["This is my treasure."]],
  [91,"teacher.segments.6.slide.items",null,["What letter is this?","It's A. And this is B!"]],
  [394,"teacher.segments.7.say","I ask for a cup of tea.","I say, Can I have a cup of tea?"],
  [394,"teacher.segments.7.subtitleEn","I ask for a cup of tea.","I say, Can I have a cup of tea?"],
  [394,"teacher.segments.7.subtitleJa","わたしは おちゃを 1ぱい たのむよ。","わたし「おちゃを 1ぱい もらえる？」"],
  [517,"teacher.segments.7.slide.items",null,["Who chose the snake? Only one person?","That was me! Snakes are interesting.","You're the most surprising teacher, Ms. Emma!"]],
  [522,"teacher.segments.7.slide.items",null,["I'm not as fast as a horse, but I can fly!","A turtle is not as fast as a rabbit. But it never gives up.","Then I won't give up, like the turtle!"]],
  [567,"teacher.segments.7.slide.items",null,["There are springs in the recycling corner.","Let's rebuild it together. And let's add our dream ideas!","Is one day enough?"]],
  [92,"teacher.segments.6.slide.items",null,["What do you want, Kiko?","Q, please! Q is for queen.","Here you are."]],
  [92,"teacher.segments.7.slide.items",null,["Z, please.","Here you are."]],
  [458,"teacher.segments.6.slide.items",null,["I have many words, but I can't talk. You open me, but I'm not a door. What am I?","Hmm. A box?","Hmm. I don't know the answer."]],
  [458,"teacher.segments.7.slide.items",null,["I know! It's a book!","Look, the door is opening! Birimo knew the answer!","How did you know?","I read a lot of books!"]],
  [421,"teacher.segments.6.slide.items",null,["Here we are! Look at all the grass!","The wind is blowing so hard! The grass is moving like the sea."]],
  [421,"teacher.segments.7.slide.items",null,["My hat is flying away!","I've got it! Here you go, Haru.","Thanks, Kiko! You're so fast!"]],
  [485,"teacher.segments.6.slide.items",null,["Who wants to start?","First, we're going to eat dinner.","Then, we're going to put on our jackets and go to the roof."]],
  [485,"teacher.segments.7.slide.items",null,["After that, we're going to watch the stars and drink hot cocoa.","Finally, we're going to go to bed. What time?","At ten o'clock!"]],
  [425,"teacher.segments.6.slide.items",null,["Hello! What are you doing now?","I'm sitting on a hill. Look at the view!","We're watching the clouds. That one looks like a horse!"]],
  [598,"teacher.segments.6.slide.items",null,["Hello everyone welcome to our show!","Speak slowly. Look at the audience.","Hello, everyone. Welcome to our show."]],
  [381,"teacher.segments.6.slide.items",null,["Really? Me too! I have a ship badge.","I live near the big bridge.","Oh, I see."]],
  [381,"teacher.segments.7.slide.items",null,["But I don't like rainy days. The sea is gray.","Me neither. I like sunny days!"]],
  [459,"teacher.segments.6.slide.items",null,["Where did you go last weekend?","I went to the beach with my family. I swam in the sea.","Sounds fun! Was it hot?"]],
  [459,"teacher.segments.7.slide.items",null,["Yes, it was sunny and hot. I drank a lot of water.","I went to the aquarium. I saw a big shark!","I stayed home and read a book. It was nice, too!"]],
  [562,"teacher.segments.6.slide.items",null,["Riko, what's yours?","My machine can clean my room. It has two long arms.","It can also fold my clothes!"]],
  [562,"teacher.segments.7.slide.items",null,["My machine can cook. It can make soup and curry.","My machine has a big paintbrush.","My machine can fly around every country in one day!"]],
  [1172,"teacher.segments.6.slide.items.0","Look! The pool is showing a green forest. ",""],
  [1172,"teacher.segments.7.slide.items.0","You were both so small. ",""],
  [1172,"teacher.segments.7.slide.items.1","Four magic words: Look! Stop! Come here! Go! We pointed and ran everywhere.","Four magic words. Look! Stop! Come here! Go!"],
  [1172,"teacher.segments.7.slide.items.2","Wait, why is that fluffy thing yawning? Oh no... that's me!","Oh no, that's me!"],
  [1172,"teacher.segments.15.slide.items.0","What did Ms. Emma teach us? ― ",""],
  [1172,"teacher.segments.16.say","What did you say?","What did you say? Say yours!"],
  [1172,"teacher.segments.16.subtitleEn","What did you say?","What did you say? Say yours!"],
  [1172,"teacher.segments.16.subtitleJa","あなたは なんて いった？","あなたは なんて いった？ おしえてね！"],
  [1172,"teacher.segments.16.slide.items",null,["Haru said, Hello!"]],
  [1192,"teacher.segments.6.slide.items.1"," I'm playing a pancake reporter!",""],
  [1192,"teacher.segments.7.slide.items",null,["Breaking news! Ms. Emma, do you flip your pancakes once or twice?"]],
  [1192,"teacher.segments.8.slide.items",null,["Thank you for always believing in us."]],
  [1192,"teacher.segments.9.slide.items.0"," This card is for you.",""],
  [748,"teacher.segments.6.slide.items.0","Here's my beginning. ",""],
  [748,"teacher.segments.6.slide.items.2"," There was a tiny key on the floor.",""],
  [1034,"teacher.segments.6.slide.items.0","Look at Willowford. ",""],
  [1034,"teacher.segments.7.slide.items.0",null,"Why don't we join the park clean-up?"],
  [1034,"teacher.segments.7.slide.items.1","The notice says children must come with an adult.","The notice says so."],
  [1034,"teacher.segments.15.slide.items.0"," ― That's easy, and it makes people smile.",""],
  [1150,"teacher.segments.6.slide.items.0","I've got the farmer poster. ",""],
  [1150,"teacher.segments.6.slide.items.1","And from the shop's point of view, it's hard","It's hard"],
  [997,"teacher.segments.6.say","We're traveling together. What's the purpose","We're traveling together. Birimo asks, What's the purpose"],
  [997,"teacher.segments.6.subtitleEn","We're traveling together. What's the purpose","We're traveling together. Birimo asks, What's the purpose"],
  [997,"teacher.segments.6.subtitleJa","います。」「たびの もくてきは","います。」 ビリモ「たびの もくてきは"],
  [997,"teacher.segments.6.slide.items.1","Thank you. ",""],
  [1032,"teacher.segments.6.slide.items.0","I'm playing Amara! This is Biscuit, and this is Pepper. ",""],
  [1046,"teacher.segments.7.slide.items.1","I'm playing Priya! ",""],
  [1137,"teacher.segments.6.slide.items.1","Oh, Kiko. ",""],
  [945,"teacher.segments.6.slide.items.0","Here are the three palm trees. ",""],
  [945,"teacher.segments.6.slide.items.2","It looks like","Like"],
  [891,"teacher.segments.7.slide.items.1","What will life be like in 2050? ― I think we'll travel to the moon.","What will life be like? ― I think we'll travel to the moon!"],
  [891,"teacher.segments.16.slide.items.0","Why do you think so? ― ",""],
  [898,"teacher.segments.15.slide.items.0"," ― We can use cheap parts.",""],
  [1046,"teacher.segments.16.slide.items.0"," ― Maybe the best answer is somewhere in the middle.",""],
  [1137,"teacher.segments.17.slide.items",null,["My ～."]],
  [811,"teacher.segments.17.slide.items",null,["This ～ connects ～."]],
  [945,"teacher.segments.17.slide.items",null,["Turn ～ at the ～. You'll see the ～."]],
  [938,"teacher.segments.17.slide.items",null,["To ～."]],
  [817,"teacher.segments.17.slide.items",null,["A ～ is used for ～."]],
  [898,"teacher.segments.16.slide.items",null,["My invention is ～ that ～.","It will help ～."]],
  [1096,"teacher.segments.17.slide.items",null,["My hero is a ～ who can ～."]],
  [844,"teacher.segments.7.slide.items.1","Yes! ",""],
  [969,"teacher.segments.8.slide.items.1","OK! ",""],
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
