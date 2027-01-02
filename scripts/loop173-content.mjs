// ループ 173: QA で 見つけた ないようの なおし（2かい うごかしても おなじ）
// node scripts/loop173-content.mjs [--dry]
// ロールプレイは scripts/roleplay/world-NN.ts を なおして から `npm run roleplay:merge -- <world>` で JSON に うつす。
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ロールプレイ: [world, lesson, from, to]  ts の L(lesson, … ) の なかで ぜんぶ おきかえる */
export const RP_OPS = [
  // 7. 1・2年で まだ ならって いない ことば（swam・either・November・December・squirrel）→ ならった ことば
  [9, 256, `["I swam a lot.", "いっぱい およいだよ。"`, `["I went swimming.", "およぎに いったよ。"`],
  [9, 260, `["I swam with my brother.", "おにいちゃんと およいだよ。"`, `["I went swimming with my brother.", "おにいちゃんと およぎに いったよ。"`],
  [9, 268, `["I swam in the sea. It was fun!", "うみで およぎました。たのしかった！"`, `["I went swimming. It was fun!", "およぎに いきました。たのしかった！"`], // ループ 174
  [3, 83, `["I don't like onions, either.", "おなじ。たまねぎ、すきじゃない。"`, `["I don't like onions!", "たまねぎ、すきじゃない！"`],
  [3, 86, `["I don't like spiders, either!", "おなじ！ クモ、すきじゃない！"`, `["No, I don't like spiders!", "ううん、クモ、すきじゃない！"`],
  [7, 210, `["My birthday is November 3rd.", "たんじょうびは 11がつ みっか。", "A fall birthday! Nice!", "あきの たんじょうび！ いいね！"]`,
    `["My birthday is July 3rd.", "たんじょうびは 7がつ みっか。", "A summer birthday! Nice!", "なつの たんじょうび！ いいね！"]`],
  [7, 186, `["I like December. I like snow!", "12がつが すき。ゆきが すき！"`, `["I like January. I like snow!", "1がつが すき。ゆきが すき！"`],
  [4, 106, `["A squirrel!", "リス！", "Oh! Hello, Squirrel!", "あっ！ こんにちは、リスさん！"]`,
    `["A bird!", "とり！", "Oh! Hello, Bird!", "あっ！ こんにちは、ことりさん！"]`], // ループ 174: き に すむ のは とり
  // 9. L189: 「キコに なんて いう？」に「うたを うたおう！」は キコへの ことば では ない
  [7, 189, `["Let's sing a song!", "うたを うたおう！", "Happy birthday to you!", "ハッピーバースデー トゥー ユー！"]`,
    `["This is for you. Happy birthday!", "これ、どうぞ。おたんじょうび おめでとう！", "Yes! Look, she's smiling!", "うん！ みて、にこにこ してる！"]`],
  // 4. L475: リコが ハルの おもいで（きょねん・ママ）を じぶんの ことの ように いう
  [16, 475, `"Last year! My mom helped me.", "きょねん！ ママが てつだって くれたの。"`,
    `"When I was six! My family helped me.", "6さいの とき！ かぞくが てつだって くれたの。"`],
];

const B = (n, i, items) => [n, `teacher.segments.${i}.slide.items`, null, items];
const sayEn = (n, i, from, to) => ["say", "subtitleEn"].map((k) => [n, `teacher.segments.${i}.${k}`, from, to]);
const ja = (n, i, from, to) => [n, `teacher.segments.${i}.subtitleJa`, from, to];
const title = (n, i, t) => [n, `teacher.segments.${i}.slide.title`, null, t];
const tip = (n, from, to) => [n, "phonics.tipJa", from, to];

/** [lesson, path, from, to]  from が null なら まるごと かえる */
export const OPS = [
  // 1. L166 こたえ: ループ 172 で クイズの 黒板から けした「Sleepy...」が のこって いた・先生は Seven! だけ（声 あり）
  ...sayEn(166, 19, "Seven! ", "Seven! I wake up at seven. "),
  ja(166, 19, "こたえは 7じ！ ", "こたえは 7じ！ I wake up at seven. "),
  B(166, 19, ["I wake up at seven."]),
  // 2. こたえの 黒板が ごほうびの 文・べつの 文 → こたえ（声 なし）
  B(1129, 19, ["all ears"]),
  B(1186, 20, ["I hope to visit many countries someday."]),
  B(1184, 20, ["Could you say that again, please?"]),
  B(1097, 18, ["The ground began to shake, and the mountain opened one sleepy eye."]),
  B(1160, 18, ["Ask people why, and change our plan."]), // ループ 174: こたえ B の 文
  B(1065, 19, ["short, clear, and true"]),
  B(325, 19, ["said", "like red"]),
  B(285, 18, ["The sun is strong."]),
  B(300, 19, ["Let's start today!"]),
  B(317, 19, ["oldest"]),
  B(535, 18, ["The blue whale is the heaviest animal."]),
  B(540, 17, ["A blue whale is heavier than an elephant."]),
  // 3. 先生が こたえの 文を いわない → いう（声 あり）
  ...sayEn(1181, 20, "It's B! It has a reason.", "It's B! I love music, because it makes me happy. It has a reason."),
  ja(1181, 20, "こたえは B！ りゆうが", "こたえは B！ おんがくが 大すき、たのしい 気もちに なるから。りゆうが"),
  B(1181, 20, ["I love music, because it makes me happy."]),
  ...sayEn(1183, 20, "It's B! An opinion", "It's B! I think so, because bikes keep the air fresh. An opinion"),
  ja(1183, 20, "こたえは B！ いけんと", "こたえは B！「そう 思います。じてんしゃは 空気を きれいに たもつから。」 いけんと"),
  B(1183, 20, ["I think so, because bikes keep the air fresh."]),
  ...sayEn(1080, 19, "It's A! Honest answers", "It's A! I'm not sure. Scientists are still finding out. Honest answers"),
  ja(1080, 19, "こたえは A！ しょうじきな", "こたえは A！ わからないな。科学者たちも まだ 調べて いる ところ。しょうじきな"),
  B(1080, 19, ["I'm not sure. Scientists are still finding out."]),
  ...sayEn(1029, 19, "It's B! We listen", "It's B! It's OK. Maybe next time! We listen"),
  ja(1029, 19, "こたえは B！ ケンの", "こたえは B！ いいよ。また こんどね！ ケンの"),
  B(1029, 19, ["It's OK. Maybe next time!"]),
  ...sayEn(999, 18, "It's A! Revise your homework.", "It's A! Look again and make it better. Revise your homework."),
  ja(999, 18, "こたえは A！ しゅくだいを", "こたえは A！ もう いちど 見て、よく する。しゅくだいを"),
  B(999, 18, ["look again and make it better"]),
  // 4. おはなしの くいちがい: L999 ビリモが コインも わたすのに つぎで キコが コインを たのむ・L475 キコの こたえの しつもんが ない（声 あり）
  ...sayEn(999, 5, "Birimo hands over bills and coins.", "Birimo hands over some bills."),
  ja(999, 5, "ビリモが おさつと コインを わたして くれるよ。", "ビリモが おさつを わたして くれるよ。"),
  ...sayEn(475, 7, "Next, Kiko. Kiko says, I was shy", "Next, Riko asks Kiko, When did you first meet Birimo? Kiko says, At the start of our trip! I was shy"),
  ja(475, 7, "つぎは キコちゃん。「はずかしくて", "つぎは キコちゃん。リコちゃん「はじめて ビリモに あったのは いつ？」 キコちゃん「たびの はじめ！ はずかしくて"),
  // 5. クイズの 黒板が ひながた・べつの セリフ → 先生が いう A・B
  B(248, 18, ["I always forget it.", "I sometimes forget it."]),
  B(122, 19, ["Jambo", "Ciao"]),
  B(535, 17, ["The blue whale.", "The rabbit."]),
  B(540, 16, ["A blue whale is heavier.", "An elephant is heavier."]),
  // 6. 字幕: こたえと もう 1つの ことばが つながって よめる → 「」で わける
  ja(160, 19, "こたえは Two, please. Here you are. は", "こたえは「Two, please.」！「Here you are.」は"),
  ja(76, 17, "こたえは What color do you like? I like blue. は", "こたえは「What color do you like?」！「I like blue.」は"),
  ja(127, 19, "こたえは Yes, let's! You're it! は", "こたえは「Yes, let's!」！「You're it!」は"),
  ja(128, 19, "こたえは Your turn. I win! は", "こたえは「Your turn.」！「I win!」は"),
  ja(145, 19, "こたえは Yes, I do. Here you are. Here you are は", "こたえは「Yes, I do. Here you are.」！ Here you are は"),
  ja(164, 19, "こたえは Where is the nurse's office? Here it is! は", "こたえは「Where is the nurse's office?」！「Here it is!」は"),
  ja(165, 19, "こたえは Welcome to our school! Follow me. は", "こたえは「Welcome to our school!」！「Follow me.」は"),
  ja(169, 19, "こたえは I go to bed. I go home. は", "こたえは「I go to bed.」！「I go home.」は"),
  ja(1192, 19, "B、パンケーキを うりたいから。", "B、パンケーキを うる ため。"),
  ja(990, 19, "しって、そなえて、たすけあう。", "しって、そなえて、たすけあおう。"),
  ja(349, 19, "きいて いるよ。 みんな", "きいて いるよ。みんな"),
  tip(331, "are・was・were はam・is", "are・was・were は am・is"),
  // 10. L891: クイズ「prediction は fact？」の fact を せつめい・L1164 ポイントの タイトル（声 あり: L891）
  ...sayEn(891, 2, "A guess about the future. Tomorrow,", "A guess about the future. It's not a fact. Tomorrow,"),
  ja(891, 2, "みらいに ついての よそう。", "みらいに ついての よそう。じじつ（fact） では ないよ。"),
  title(1164, 8, "Point"),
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
  for (const [n, path, from, to] of OPS) {
    const file = load(W(Math.ceil(n / 30)));
    const lesson = file.json.lessons.find((l) => l.lessonNo === n);
    if (!lesson) throw new Error(`L${n} not found`);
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
