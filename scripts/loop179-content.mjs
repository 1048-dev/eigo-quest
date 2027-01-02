// ループ 179: QA で 見つけた ないようの なおし（2かい うごかしても おなじ）
// node scripts/loop179-content.mjs [--dry]
// ロールプレイは scripts/roleplay/world-NN.ts を なおして から `npx tsx scripts/roleplay-merge.ts <world>` で JSON に うつす。
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ロールプレイ: [world, lesson, from, to]  ts の L(lesson, … ) の なかで ぜんぶ おきかえる */
export const RP_OPS = [
  // 4. L391「とても こんでるね！ どう しようか？」→「かごを もとう！」は こたえに なって いない
  [14, 391, `["Let's take a basket!", "かごを もとう！", "OK! Here's a basket for you.", "うん！ はい、きみの かご。"]`,
    `["Let's walk slowly!", "ゆっくり あるこう！", "OK! Slowly, slowly. Excuse me!", "うん！ ゆっくり、ゆっくり。すみません！"]`],
  // 5. L349「Me too」が さかさま（ハルも いっしょに ひっぱった）
  [12, 349, `"Yes! We pulled very hard.", "うん！ すごく つよく ひっぱった。", "Me too! My hands hurt!", "ぼくも！ てが いたかった！"`,
    `"Yes! We pulled very hard.", "うん！ すごく つよく ひっぱった。", "Yeah! My hands hurt!", "うん！ てが いたかった！"`],
  // 7. L711「どのくらい かかるの？」→「わからないな。」（つぎの ターンで ちずを 見る）
  [24, 711, `"Good question! I'm not sure.", "いい しつもん！ わからないな。"`,
    `"Good question! Let's look at the map together.", "いい しつもん！ いっしょに ちずを みよう。"`],
  // 8. L815「It's long and tasty!」→ そば（noodles）は They
  [28, 815, `["We eat soba on New Year's Eve. It's long and tasty!", "おおみそかに そばを たべるの。ながくて おいしいよ！"`,
    `["We eat soba on New Year's Eve. The noodles are long and tasty!", "おおみそかに そばを たべるの。ながくて おいしいよ！"`],
];

/** レッスン まるごと: [lesson, from, to] */
export const DEEP_OPS = [];

/** 会話（conversation.lines）に 1ぎょう いれる: [lesson, index, line] */
export const LINE_INSERTS = [];

/** こたえの セグメント まるごと（say ＝ subtitleEn） */
const A = (n, i, en, ja, items) => [
  [n, `teacher.segments.${i}.say`, null, en],
  [n, `teacher.segments.${i}.subtitleEn`, null, en],
  [n, `teacher.segments.${i}.subtitleJa`, null, ja],
  ...(items ? [[n, `teacher.segments.${i}.slide.items`, null, items]] : []),
];
const B = (n, i, items) => [n, `teacher.segments.${i}.slide.items`, null, items];
const S = (n, i, key, value) => [n, `teacher.segments.${i}.${key}`, null, value];

/** [lesson, path, from, to]  from が null なら まるごと かえる */
export const OPS = [
  // 2. 5年の こたえ: 先生が こたえの 文を いわない（声 あり）
  ...A(908, 20, "It's A! Nineteen ninety to nineteen ninety-nine. Ten whole years. Remember the s! Did you get it?",
    "こたえは A！「1990ねんから 1999ねん まで。」 まるごと 10ねんかん。s を わすれずに！ あたったかな？",
    ["the 1990s", "Nineteen ninety to nineteen ninety-nine."]),
  ...A(922, 19, "It's A! Free means it costs nothing. Zero yen, so any child could learn about the sky. Wonderful!",
    "こたえは A！ free は「おかねが いらない」と いう いみ。0えん だから、どんな こどもでも そらの ことを まなべたんだね。すばらしい！",
    ["Free means it costs nothing."]),
  ...A(1000, 18, "It's A! Visit means go to see a place. Vis means see. We came to visit Brightwater! Hooray!",
    "こたえは A！ visit は「ばしょを 見に いく」。vis は「見る」。わたしたちは ブライトウォーターを おとずれに きたんだね！ やったー！",
    ["Visit means go to see a place."]),
  ...A(998, 18, "It's B! Invisible means you can't see it. Poof! Gone! Great word detective work!",
    "こたえは B！ invisible は「見えない」。ポン！ きえた！ ことばの たんてい、すごいね！",
    ["Invisible means you can't see it."]),
  ...A(855, 19, "It's A! A spectator watches a game. Spect means look. Great thinking!",
    "こたえは A！ spectator は しあいを 見る ひと。spect は「見る」。よく かんがえたね！",
    ["A spectator watches a game."]),
  ...A(880, 19, "It's A! Transport means carry things across. Trans means across. Auto means self. Did you get it?",
    "こたえは A！ transport は「むこうへ はこぶ」。trans は「むこうへ」。auto は「じぶんで」。わかったかな？",
    ["Transport means carry things across.", "trans-", "auto-"]),
  ...A(931, 19, "It's B! No, almost never. Hardly ever means almost never. Only two or three times a year. Fantastic!",
    "こたえは B！「ううん、ほとんど ふらない。」 hardly ever は「ほとんど ～ない」。1ねんに たった 2、3かい。すばらしい！ きょうの 文「ここでは、あめが ほとんど ふらないんだ。」",
    ["It hardly ever rains here.", "No, almost never."]),
  ...A(966, 19, "It's B! Under a strong table. Get under the table and protect your head. That's the safe way!",
    "こたえは B！「じょうぶな つくえの した。」 つくえの したに 入って あたまを まもろう。それが あんぜんな やりかただね！",
    ["Under a strong table.", "Get under the table and protect your head."]),
  ...A(991, 19, "It's B! Flight two oh five. The zero is oh. Can you read it like a pilot?",
    "こたえは B！ flight two oh five。0 は oh。パイロット みたいに よめたかな？",
    ["Flight 205", "Flight two oh five."]),
  B(930, 19, ["the 21st century", "the two thousands"]),
  // 3. 6年の こたえ: 黒板に こたえは あるのに 先生が いわない（声 あり）
  ...A(1004, 18, "It's A! Could you recommend a good restaurant? Opening a restaurant is a very big job! Excellent!",
    "こたえは A！「いい レストランを おすすめ して もらえますか？」 レストランを ひらくのは とっても 大きな しごとだね！ さいこう！", null),
  ...A(1012, 19, "It's A! Could we have the check, please? The check comes at the end of the meal. Super job!",
    "こたえは A！「おかんじょうを おねがい できますか？」 おかんじょうは しょくじの さいごに たのむよ。よく できました！", null),
  ...A(1042, 19, "It's A! I suggest that we bring our own bottles. It shares an idea for everyone. B just tells us a number. Great job!",
    "こたえは A！「じぶんの ボトルを もって くる ことを ていあん します。」 みんなへの アイデアを つたえて いるね。B は かずを つたえて いるだけ。おみごと！", null),
  ...A(1061, 19, "It's A! In short, anglerfish use light to catch food. Short, clear, and only the big idea. You're a summary star!",
    "こたえは A！「つまり、チョウチンアンコウは 光を つかって えさを つかまえる。」 みじかくて、わかりやすくて、大切な ことだけ。あなたは まとめの スターだね！", null),
  ...A(1069, 19, "It's B! In conclusion, the deep sea is full of surprises. Main point again, plus a message. Beautiful!",
    "こたえは B！「まとめると、深海は おどろきで いっぱいです。」 大切な ことを もう いちど、それに メッセージ。すてき！", null),
  ...A(1097, 18, "It's B! The ground began to shake, and the mountain opened one sleepy eye. It starts with a surprise. Fantastic!",
    "こたえは B！「地面が ゆれはじめ、山が ねむそうな 目を ひとつ あけた。」 びっくりから はじまるね。すばらしい！", null),
  ...A(1113, 20, "It's B! I'm a little annoyed, not angry. A small feeling needs a small word. Great thinking!",
    "こたえは B！「ちょっと イライラ してる だけ。おこっては ないよ。」 小さな 気持ちには、小さな ことば。よく かんがえたね！", null),
  ...A(1116, 20, "It's B! That must be hard. I'm sorry to hear that. You have a big heart!",
    "こたえは B！「それは たいへんだね。つらかったね。」 あなたは こころが ひろいね！", null),
  ...A(1184, 20, "It's A! Could you say that again, please? Asking again is not a mistake. Excellent!",
    "こたえは A！「もう いちど いって いただけますか？」 もう いちど きくのは まちがいじゃ ないよ。すばらしい！", null),
  ...A(1123, 18, "It's A! I'm so sorry. A soft, falling voice. Save Good for you for good news. Excellent!",
    "こたえは A！ I'm so sorry。やさしく さがる 声でね。Good for you は うれしい 話の ときに とって おこう。すばらしい！", null),
  // 6. クイズの はなす ひとが 会話と ちがう（声 あり）
  [349, "teacher.segments.18.say", "Kiko asks, How was sports day?", "Riko asks, How was sports day?"],
  [349, "teacher.segments.18.subtitleEn", "Kiko asks, How was sports day?", "Riko asks, How was sports day?"],
  [349, "teacher.segments.18.subtitleJa", "キコちゃん「うんどうかいは", "リコちゃん「うんどうかいは"],
  [233, "teacher.segments.18.say", "Haru asks, Why?", "Kiko asks, Why?"],
  [233, "teacher.segments.18.subtitleEn", "Haru asks, Why?", "Kiko asks, Why?"],
  [233, "teacher.segments.18.subtitleJa", "ハルくん「どうして？」", "キコちゃん「どうして？」"],
  // 8. L815 Your turn の 黒板が 先生の れいぶんと ちがう（repeat は いった 文）
  B(815, 17, ["In my family, we eat soba!"]),
  // 9. 字幕に おなじ 日本語が 2かい（ひょうじ だけ）
  [307, "teacher.segments.11.subtitleJa", "くるっと まわって！ くるっと まわって。", "くるっと まわって！"],
  [233, "teacher.segments.12.subtitleJa", "めを とじて。めを とじて、おねがい。", "めを とじて、おねがい。"],
  [281, "teacher.segments.8.subtitleJa", "ぜんいん じゃ ないけど、おおくの ひと。みんな", "みんな"],
  [281, "teacher.segments.18.subtitleJa", "せかいの たべものの はかせだね！ せかいの", "せかいの"],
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
