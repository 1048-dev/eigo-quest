// ループ 227: QA（ランダム 50 レッスン）で 見つけた なおし
//  - 黒板と 先生の 文が ちがい、声が おなじ 文を 2 回 読む／ちがう 人が いった ように きこえる（L385・L624・L628・L637・L679・L815・L822・L857・L859・L862・L1023・L1044・L1050・L1083・L1102・L1127）
//  - クイズで こたえが ばれる（L127・L1127）・L499 ロールプレイの キコ（月 → どせい）
//  - マイクの めあてが「Repeat after me. …」に なる 黒板の わく（L269・L273・L467・L585・L638・声 なし）
// node scripts/loop227-content.mjs [--dry]   （2かい うごかしても おなじ）
// あてた あとは npm run tts:generate -- --reserve 20000 → loop24-voice-audit → .tmp/miss211.ts
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ロールプレイ: [world, lesson, from, to] */
export const RP_OPS = [
  [17,499,"T(\"I want to go to the moon. Ask me why!\", \"わたしは つきに いきたいな。どうしてか きいて！\", [","T(\"I want to go to Saturn. Ask me why!\", \"わたしは どせいに いきたいな。どうしてか きいて！\", ["],
  [17,499,"[\"Why?\", \"どうして？\", \"Because it's close! I can come home for dinner!\", \"ちかい から！ ばんごはんに かえって こられるもん！\"],","[\"Why?\", \"どうして？\", \"Because the rings are pretty! I love them!\", \"わが きれい だから！ だいすきなの！\"],"],
  [17,499,"[\"Why the moon?\", \"どうして つきなの？\", \"It's close! I can come home for dinner!\", \"ちかいの！ ばんごはんに かえって こられるもん！\"],","[\"Why Saturn?\", \"どうして どせいなの？\", \"The rings are so pretty! I want to see them!\", \"わが とても きれいなの！ みて みたいな！\"],"],
];

/** レッスン いがいの ファイル: [file, from（1か所だけ）, to] */
export const FILE_OPS = [

];

/** [lesson, path, from, to] */
export const OPS = [
  [269,"teacher.segments.14.slide.items.0",null,"I'm good at drawing."],
  [273,"teacher.segments.14.slide.items.0",null,"What do whales eat?"],
  [467,"teacher.segments.14.slide.items.0",null,"First, he opened the box."],
  [585,"teacher.segments.14.slide.items.0",null,"We're going to cook together."],
  [638,"teacher.segments.14.slide.items.0",null,"The hero is Kai."],
  [127,"teacher.segments.18.slide.items.1",null,"You're it!"],
  [385,"teacher.segments.6.slide.items.0","I'm a harbor kid again! ",""],
  [1127,"teacher.segments.17.say","Are you breaking the ice, or on cloud nine? Think!","Which idiom fits? A, break the ice. B, on cloud nine. Think!"],
  [1127,"teacher.segments.17.subtitleEn","Are you breaking the ice, or on cloud nine? Think!","Which idiom fits? A, break the ice. B, on cloud nine. Think!"],
  [1127,"teacher.segments.17.subtitleJa","これは break the ice？ それとも on cloud nine？","どの かんようくが あう？ A、break the ice。B、on cloud nine。"],
  [1127,"teacher.segments.18.say","Breaking the ice!","It's A, break the ice!"],
  [1127,"teacher.segments.18.subtitleEn","Breaking the ice!","It's A, break the ice!"],
  [1127,"teacher.segments.18.subtitleJa","break the ice！ あたらしい","こたえは A、break the ice！ あたらしい"],
  [1083,"teacher.segments.13.slide.items",null,["Why does the moon change shape?"]],
  [1083,"teacher.segments.14.slide.items",null,["It doesn't really change. We see different amounts of the bright half."]],
  [1050,"teacher.segments.16.say",null,"Look! The map is glowing blue! Our next adventure is under the sea!"],
  [1050,"teacher.segments.16.subtitleEn",null,"Look! The map is glowing blue! Our next adventure is under the sea!"],
  [1050,"teacher.segments.16.subtitleJa","ひかってる！」","ひかってる！ ― つぎの ぼうけんは うみの なかだ！」"],
  [1050,"teacher.segments.16.pauseMs",null,3500],
  [1102,"teacher.segments.6.say","Riko tells a story. A cat lived in a lighthouse.","Riko tells a story. Once, there was a cat who lived in a lighthouse."],
  [1102,"teacher.segments.6.subtitleEn","Riko tells a story. A cat lived in a lighthouse.","Riko tells a story. Once, there was a cat who lived in a lighthouse."],
  [1102,"teacher.segments.6.subtitleJa","とうだいに ネコが すんで いました。","むかし、とうだいに すむ ネコが いました。"],
  [1102,"teacher.segments.7.say",null,"Birimo shouts, The cat ate a sandwich and went to bed! Ha ha! Haru guesses, No way, Birimo! I think she climbed the stairs and fixed the light, because she's the hero. Good guess!"],
  [1102,"teacher.segments.7.subtitleEn",null,"Birimo shouts, The cat ate a sandwich and went to bed! Ha ha! Haru guesses, No way, Birimo! I think she climbed the stairs and fixed the light, because she's the hero. Good guess!"],
  [1102,"teacher.segments.7.subtitleJa","「ネコは サンドイッチを たべちゃった！」","「ネコは サンドイッチを たべて ねちゃった！」"],
  [1102,"teacher.segments.7.subtitleJa","「ネコは かいだんを のぼって あかりを なおしたんだ。」","「まさか、ビリモ！ ネコは かいだんを のぼって あかりを なおしたと おもう。ヒーローだからね。」"],
  [628,"teacher.segments.7.say","Riko says, I miss them, but I'm having a great time.","Riko says, I miss them, but I'm having a great time. And I'm telling them about the pie mystery."],
  [628,"teacher.segments.7.subtitleEn","Riko says, I miss them, but I'm having a great time.","Riko says, I miss them, but I'm having a great time. And I'm telling them about the pie mystery."],
  [628,"teacher.segments.7.subtitleJa","とても たのしいって。」","とても たのしいって。パイの なぞときの ことも かいてるよ。」"],
  [628,"teacher.segments.8.say",null,"Birimo says, Pip says yes! Check it out. He's flying over the clouds! Here's the point. Miss means you want to see someone. I miss you, but I'm having a great time."],
  [628,"teacher.segments.8.subtitleEn",null,"Birimo says, Pip says yes! Check it out. He's flying over the clouds! Here's the point. Miss means you want to see someone. I miss you, but I'm having a great time."],
  [628,"teacher.segments.8.subtitleJa","ビリモ「ピップが いいよって！」","ビリモ「ピップが いいよって！ みて。くもの うえを とんでいくよ！」"],
  [628,"teacher.segments.8.subtitleJa","あいたいけど、ここで たのしく してるよ。","「あいたいけど、とても たのしく すごしているよ。」"],
  [1050,"teacher.segments.6.say","I ask, What did you learn","I say, Welcome to the Stage 4 Grand Finale! What did you learn"],
  [1050,"teacher.segments.6.subtitleEn","I ask, What did you learn","I say, Welcome to the Stage 4 Grand Finale! What did you learn"],
  [1050,"teacher.segments.6.subtitleJa","わたしが きくよ。「","わたし「ステージ4 グランドフィナーレへ ようこそ！ "],
  [1050,"teacher.segments.7.say","speaking up is important, too. Birimo is playing Olive. Every","speaking up is important, too. For example, our letter got four new benches! Birimo says, I'm playing Olive! Every"],
  [1050,"teacher.segments.7.subtitleEn","speaking up is important, too. Birimo is playing Olive. Every","speaking up is important, too. For example, our letter got four new benches! Birimo says, I'm playing Olive! Every"],
  [1050,"teacher.segments.7.subtitleJa","大切だよ。」 ビリモは オリーブの やく。「どの","大切だよ。たとえば、わたしたちの てがみで あたらしい ベンチが 4つ ふえたんだもん！」 ビリモ「ぼく、オリーブの やく！ どの"],
  [1050,"teacher.segments.8.say","Kiko reads our message. Children's","Kiko says, So both are important. Our message is, Children's"],
  [1050,"teacher.segments.8.subtitleEn","Kiko reads our message. Children's","Kiko says, So both are important. Our message is, Children's"],
  [1050,"teacher.segments.8.subtitleJa","キコちゃんが わたしたちの メッセージを よむよ。「こどもの こえは せかいを かえられる。」","キコちゃん「だから どっちも 大切だね。わたしたちの メッセージは『こどもの こえは せかいを かえられる』。」"],
  [859,"teacher.segments.6.say",null,"Kiko reads a card. Here's a card for you, Haru. What is the most important thing in a meeting? Haru says, That's a good question. Let me think. Birimo shouts, I know! Snacks are the most important!"],
  [859,"teacher.segments.6.subtitleEn",null,"Kiko reads a card. Here's a card for you, Haru. What is the most important thing in a meeting? Haru says, That's a good question. Let me think. Birimo shouts, I know! Snacks are the most important!"],
  [859,"teacher.segments.6.subtitleJa","「ハル、かいぎで","「ハルに カードだよ。かいぎで"],
  [859,"teacher.segments.6.subtitleJa","「おやつ！」","「しってる！ おやつが いちばん だいじ！」"],
  [859,"teacher.segments.7.say","Then I ask Birimo, Why do boats","Then I say, Next card. Birimo, why do boats"],
  [859,"teacher.segments.7.subtitleEn","Then I ask Birimo, Why do boats","Then I say, Next card. Birimo, why do boats"],
  [859,"teacher.segments.7.subtitleJa","つぎに わたしが ビリモに「ふねには どうして 灯台が","それから わたし「つぎの カード。ビリモ、ふねには どうして とうだいが"],
  [624,"teacher.segments.6.say","asked where I live","asked for my address"],
  [624,"teacher.segments.6.subtitleEn","asked where I live","asked for my address"],
  [624,"teacher.segments.6.subtitleJa","ぼくが どこに すんでいるか きいてきたよ","おうちの ばしょを きいてきたよ"],
  [624,"teacher.segments.8.say","So Birimo comes to me. I say,","So Birimo comes to me and says, OK. Ms. Emma, can I talk to you? This message feels strange. I say,"],
  [624,"teacher.segments.8.subtitleEn","So Birimo comes to me. I say,","So Birimo comes to me and says, OK. Ms. Emma, can I talk to you? This message feels strange. I say,"],
  [624,"teacher.segments.8.subtitleJa","それで ビリモは わたしの ところへ。","それで ビリモが わたしの ところへ きて「わかった。エマせんせい、はなしても いい？ この メッセージ、なんだか へんなんだ。」"],
  [637,"teacher.segments.7.slide.items",null,["Is she strong?","No, she's small. But she's smart and funny.","He's a little selfish. He never shares."]],
  [1044,"teacher.segments.7.slide.items.0","I'm playing Leo! ",""],
  [1044,"teacher.segments.8.say","I ask, Do you know","I say, Great explaining! Do you know"],
  [1044,"teacher.segments.8.subtitleEn","I ask, Do you know","I say, Great explaining! Do you know"],
  [1044,"teacher.segments.8.subtitleJa","わたしが きくよ。「みんなが","わたし「せつめい じょうずね！ みんなが"],
  [815,"teacher.segments.6.slide.items",null,["Let's make a culture comparison chart. Japan and Finland!","In Japan, we eat soba on New Year's Eve.","In Finland, people watch fireworks."]],
  [822,"teacher.segments.6.slide.items.1","I'm playing Mateo! ",""],
  [857,"teacher.segments.6.slide.items.0",null,"Thick fog comes after lunch tomorrow."],
  [862,"teacher.segments.6.say","I like blue.","I like blue, because it's calm like the sea."],
  [862,"teacher.segments.6.subtitleEn","I like blue.","I like blue, because it's calm like the sea."],
  [862,"teacher.segments.6.subtitleJa","ぼくは あおが すき。」","ぼくは あおが すき。うみみたいに おちつくから。」"],
  [1023,"teacher.segments.6.say","Haru says, For example","Haru says, Sure. For example"],
  [1023,"teacher.segments.6.subtitleEn","Haru says, For example","Haru says, Sure. For example"],
  [1023,"teacher.segments.6.subtitleJa","ハルくん「たとえば","ハルくん「うん。たとえば"],
  [1127,"teacher.segments.6.say","Are you sure? I don't","Are you sure? It's longer, and I don't"],
  [1127,"teacher.segments.6.subtitleEn","Are you sure? I don't","Are you sure? It's longer, and I don't"],
  [1127,"teacher.segments.6.subtitleJa","ほんとうに？ 日の出","ほんとうに？ ながいし、日の出"],
  [1127,"teacher.segments.7.say","You can see a sea of clouds!","You can see a sea of clouds from up there!"],
  [1127,"teacher.segments.7.subtitleEn","You can see a sea of clouds!","You can see a sea of clouds from up there!"],
  [1127,"teacher.segments.7.subtitleJa","雲の 海が 見えるんだって","あそこから 雲の 海が 見えるんだって"],
  [679,"teacher.segments.7.say","I say, Great detective work!","I say, Great detective work! Check the labels at home, too."],
  [679,"teacher.segments.7.subtitleEn","I say, Great detective work!","I say, Great detective work! Check the labels at home, too."],
  [679,"teacher.segments.7.subtitleJa","わたし「めいたんていね！」","わたし「めいたんていね！ いえでも ラベルを しらべて みてね。」"],
  [1083,"teacher.segments.6.say","a piece of its light. It got thinner","a piece of its light. Birimo says, I'm playing the moon! Here, little deer, take a piece of my light! The moon got thinner"],
  [1083,"teacher.segments.6.subtitleEn","a piece of its light. It got thinner","a piece of its light. Birimo says, I'm playing the moon! Here, little deer, take a piece of my light! The moon got thinner"],
  [1083,"teacher.segments.6.subtitleJa","あげたんだ。月は どんどん","あげたんだ。ビリモ「ぼく、月の やく！ はい、子ジカさん、ぼくの ひかりを ひとかけら どうぞ！」 月は どんどん"],
  [1083,"teacher.segments.8.slide.items",null,["shiver","sparkle"]],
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
