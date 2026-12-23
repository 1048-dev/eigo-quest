// ループ 194: QA で 見つけた ないようの なおし（2かい うごかしても おなじ）
// node scripts/loop194-content.mjs [--dry]
// つくりかた: node .tmp/build194.mjs（.tmp/qa194a・qa194b・qa194c の 案から）
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ロールプレイ: [world, lesson, from, to]（B: L1061 ひかる さお） */
export const RP_OPS = [
  [36,1061,"\"ひかる ルアーを つかう ところ。\", \"A glowing","\"ひかる さおを つかう ところ。\", \"A glowing"],
  [36,1061,"\"ひかる ルアー！ そう","\"ひかる さお！ そう"],
  [36,1061,"\"ひかる ルアーを つかう ところ。ちいさな","\"ひかる さおを つかう ところ。ちいさな"],
];

/** レッスン いがいの JSON: [file, from（1か所だけ）, to] */
export const FILE_OPS = [];

/** レッスン まるごと: [lesson, from, to] */
export const DEEP_OPS = [];

/** 会話（conversation.lines）に 1ぎょう いれる: [lesson, index, line] */
export const LINE_INSERTS = [];

/** ループ 193 の 差分は きれい ＋「あなたの ばん」の 黒板が 先生の れいと ちがう のこり 65（黒板だけ） */
export const OPS_LEFTOVER = [
  [680,"teacher.segments.17.slide.items",null,["It's made of wood."]],
  [691,"teacher.segments.17.slide.items",null,["This train runs under the sea!"]],
  [726,"teacher.segments.17.slide.items",null,["It might be rain!"]],
  [761,"teacher.segments.17.slide.items",null,["We decided to make a cake."]],
  [763,"teacher.segments.17.slide.items",null,["Luckily, a kind dog helped them."]],
  [764,"teacher.segments.17.slide.items",null,["I tried to catch the ball, but it was too fast."]],
  [765,"teacher.segments.17.slide.items",null,["In the end, everyone was happy."]],
  [771,"teacher.segments.16.slide.items",null,["We need a hat and a wand!"]],
  [772,"teacher.segments.16.slide.items",null,["It's fun to dance!"]],
  [774,"teacher.segments.16.slide.items",null,["In the end, they danced together!"]],
  [775,"teacher.segments.16.slide.items",null,["My favorite part was the song!"]],
  [776,"teacher.segments.16.slide.items",null,["Next time, we should speak louder!"]],
  [779,"teacher.segments.16.slide.items",null,["I enjoy drawing!"]],
  [780,"teacher.segments.16.slide.items",null,["Thank you for watching my dance!"]],
  [794,"teacher.segments.17.slide.items",null,["We've been here for three minutes!"]],
  [799,"teacher.segments.17.slide.items",null,["You should drink warm milk before bed!"]],
  [800,"teacher.segments.17.slide.items",null,["I think you should eat breakfast because you need energy!"]],
  [808,"teacher.segments.17.slide.items",null,["Dear friend, you should go to bed early."]],
  [833,"teacher.segments.17.slide.items",null,["My friend Sora taught me a new song!"]],
  [837,"teacher.segments.17.slide.items",null,["What's a popular song in your country?"]],
  [838,"teacher.segments.17.slide.items",null,["In my town, there is a big park!"]],
  [843,"teacher.segments.17.slide.items",null,["I think birds are cool.","For example, they can fly over the sea."]],
  [845,"teacher.segments.17.slide.items",null,["I think singing is fun.","One reason is that it makes me happy.","For example, I sing with my family."]],
  [857,"teacher.segments.17.slide.items",null,["So you mean we should take umbrellas?"]],
  [882,"teacher.segments.18.slide.items",null,["My idea is a robot that waters the flowers."]],
  [885,"teacher.segments.18.slide.items",null,["This is an invention that helps children wake up."]],
  [888,"teacher.segments.18.slide.items",null,["Think before you click."]],
  [892,"teacher.segments.17.slide.items",null,["Students might swim every day.","That might be fun, but I'd be very tired!"]],
  [895,"teacher.segments.16.slide.items",null,["There will be a pool on every roof.","One reason is that summer is hot!"]],
  [896,"teacher.segments.17.slide.items",null,["We say wanna with friends, but we write want to."]],
  [898,"teacher.segments.16.slide.items",null,["My invention is an umbrella that floats.","It will help people carry bags!"]],
  [899,"teacher.segments.17.slide.items",null,["This is a tree that makes energy.","One good point is that it gives shade!"]],
  [903,"teacher.segments.17.slide.items",null,["There were no cars, so people walked."]],
  [919,"teacher.segments.17.slide.items",null,["If there were no cars, we would ride horses!"]],
  [921,"teacher.segments.17.slide.items",null,["Some people changed the world with music."]],
  [930,"teacher.segments.17.slide.items",null,["History is the story of my family, too!"]],
  [931,"teacher.segments.17.slide.items",null,["It hardly ever snows here."]],
  [940,"teacher.segments.17.slide.items",null,["This animal has a long neck so that it can eat leaves from tall trees."]],
  [947,"teacher.segments.17.slide.items",null,["The number of books in my room increased."]],
  [971,"teacher.segments.18.slide.items",null,["An emergency kit has water, crackers, and a whistle!"]],
  [972,"teacher.segments.18.slide.items",null,["Make sure the batteries work!"]],
  [982,"teacher.segments.17.slide.items",null,["Let's check on Grandpa, too."]],
  [996,"teacher.segments.16.slide.items",null,["Could I have some apple juice, please?"]],
  [1002,"teacher.segments.16.slide.items",null,["Would you mind helping me?","Would you mind opening the door?"]],
  [1007,"teacher.segments.16.slide.items",null,["I'm afraid the light is broken."]],
  [1016,"teacher.segments.17.slide.items",null,["I'm writing to ask about the hotel pool."]],
  [1021,"teacher.segments.17.slide.items",null,["I think a circle is a great idea because everyone can see each other."]],
  [1023,"teacher.segments.17.slide.items",null,["I think we should have a longer lunch break because we need time to rest."]],
  [1024,"teacher.segments.17.slide.items",null,["Most students want to have a longer lunch break."]],
  [1026,"teacher.segments.17.slide.items",null,["It's not fair if only one person can use the swing."]],
  [1032,"teacher.segments.17.slide.items",null,["We are responsible for walking the dog."]],
  [1062,"teacher.segments.17.slide.items",null,["The main point is that friends help each other."]],
  [1068,"teacher.segments.17.slide.items",null,["As you can see in this picture, the beach is sunny."]],
  [1069,"teacher.segments.17.slide.items",null,["In conclusion, summer is full of fun!"]],
  [1073,"teacher.segments.18.slide.items",null,["I have a question about the octopus."]],
  [1083,"teacher.segments.15.slide.items",null,["Long ago, people told stories to explain the stars."]],
  [1086,"teacher.segments.17.slide.items",null,["The story takes place in a little village by the sea."]],
  [1096,"teacher.segments.17.slide.items",null,["My hero is a boy who can talk to animals."]],
  [1099,"teacher.segments.16.slide.items",null,["In the end, my cat found her way home."]],
  [1142,"teacher.segments.17.slide.items",null,["What can your family make with leftovers?","We can make soup!"]],
  [1164,"teacher.segments.17.slide.items",null,["That's a great point. However, we need more time."]],
  [1166,"teacher.segments.17.slide.items",null,["I agree with article B, because feeling safe is important."]],
  [1169,"teacher.segments.16.slide.items",null,["What did you learn here?","I learned that listening is the first step."]],
  [1176,"teacher.segments.17.slide.items",null,["This is the picture I drew.","This is the letter I wrote."]],
  [1197,"teacher.segments.17.slide.items",null,["Once upon a time, a child started learning English."]],
];

/** ランダム 25 レッスン ＋ L659・L1061 */
export const OPS_RANDOM = [
  [846,"teacher.segments.17.slide.items",null,["I agree with you. Drawing is fun because I can use lots of colors."]],
  [903,"teacher.segments.17.slide.items",null,["There were no cars, so people walked."]],
  [1148,"teacher.segments.16.slide.items",null,["Candy is yummy. However, it's not good for your teeth."]],
  [1168,"teacher.segments.16.slide.items",null,["We will take only what we can eat."]],
  [659,"conversation.lines.0.en","Remember the brave cat book?","Remember the brave cat book? What's it about?"],
  [659,"conversation.lines.0.ja","ゆうかんな ねこの ほん、おぼえてる？","ゆうかんな ねこの ほん、おぼえてる？ なんの おはなし だった？"],
  [659,"conversation.lines.1.en","Yes! What's it about? It's about","Yes! It's about"],
  [659,"conversation.lines.1.ja","うん！なんの おはなし？ゆうかんな","うん！ゆうかんな"],
  [659,"teacher.segments.6.say","Remember the brave cat book? Kiko says, Yes! What's it about? It's about","Remember the brave cat book? What's it about? Kiko says, Yes! It's about"],
  [659,"teacher.segments.6.subtitleEn","Remember the brave cat book? Kiko says, Yes! What's it about? It's about","Remember the brave cat book? What's it about? Kiko says, Yes! It's about"],
  [659,"teacher.segments.6.subtitleJa","おぼえてる？」 キコちゃん「うん！ なんの おはなし？ ゆうかんな","おぼえてる？ なんの おはなし だった？」 キコちゃん「うん！ ゆうかんな"],
  [659,"teacher.segments.6.slide.items",null,["This is the New Books Corner. Remember the brave cat book? What's it about?","Yes! It's about a brave cat. She sails across the sea."]],
  [1061,"conversation.lines.8.en","Mr. Oswin's book from the Research Center.","Mr. Oswin's book from the Coral Library."],
  [1061,"conversation.lines.8.ja","研究センターから きた、オズウィンさんの 本だよ。","サンゴ としょかんに ある、オズウィンさんの 本だよ。"],
  [253,"teacher.segments.0.subtitleJa","りょこうポスターを つくろう。りょこうポスターを つくろう！","りょこうポスターを つくろう！"],
];

/** あたらしい みかた: 先生の ぶんぽうの せつめいが ただしいか（L392・L830・L414・L698・L712・L369） */
export const OPS_SUB = [
  [392,"teacher.segments.8.say","Questions use any.","Most questions use any."],
  [392,"teacher.segments.8.say","しつもん と ない は any","しつもん と ない は たいてい any"],
  [392,"teacher.segments.8.subtitleEn","Questions use any.","Most questions use any."],
  [392,"teacher.segments.8.subtitleJa","ポイント。しつもんは any。","ポイント。しつもんは たいてい any。"],
  [392,"teacher.segments.8.subtitleJa","しつもん と ない は any","しつもん と ない は たいてい any"],
  [392,"school.testPoints.0","しつもんと「ない」ときは any","しつもんと「ない」ときは たいてい any"],
  [830,"teacher.segments.8.say","Made of tells what it's made from.","Made of tells the material."],
  [830,"teacher.segments.8.subtitleEn","Made of tells what it's made from.","Made of tells the material."],
  [414,"teacher.segments.8.say","Rice is one thing, so we say gives","We don't count rice, so we say gives"],
  [414,"teacher.segments.8.subtitleEn","Rice is one thing, so we say gives","We don't count rice, so we say gives"],
  [414,"teacher.segments.8.subtitleJa","rice は ひとつ だから gives","rice は かぞえない ことば だから gives"],
  [414,"teacher.segments.19.say","One thing, so gives.","We don't count rice, so gives."],
  [414,"teacher.segments.19.subtitleEn","One thing, so gives.","We don't count rice, so gives."],
  [414,"teacher.segments.19.subtitleJa","ひとつ だから gives。","かぞえない ことば だから gives。"],
  [698,"teacher.segments.9.say","Short vowel? Double the letter","Does the vowel turn short? Double the letter"],
  [698,"teacher.segments.9.subtitleEn","Short vowel? Double the letter","Does the vowel turn short? Double the letter"],
  [698,"teacher.segments.9.subtitleJa","まんなかの おとが みじかい ときは","まんなかの おとが みじかく なる ときは"],
  [712,"phonics.tipJa","p・b・m いがいで はじまる ことばには、im- では なく in- が つくよ。","p・b・m で はじまる ことばには im-、ほかの おおくの ことばには in- が つくよ。"],
  [369,"school.testPoints.1","ce・ge・ss・zz で おわる ことばの -es を「イズ」と よめる","ce・ge で おわる ことばの -s と ss・zz の -es を「イズ」と よめる"],
];

/** [lesson, path, from, to]  from が null なら まるごと かえる */
export const OPS = [...OPS_LEFTOVER, ...OPS_RANDOM, ...OPS_SUB];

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
    JSON.parse(r.s);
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
