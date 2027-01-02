// ループ 341: 2 しゅうめ ランダム QA（22 レッスン）の なおし（声 0・字幕 ＋ ロールプレイ 日本語）
//  - 字幕を レッスンの ことばに（L146／L262／L304／L332／L364／L418／L456／L578／L638／L659／L668／L992／L1020／L1066／L1089）・L1020 s1 よむ 英語の 日本語・はなす 人の なまえ（L146／L1066）
//  - ロールプレイ 日本語を レッスンの ことばに（L304／L418／L638／L659／L668／L992／L1020／L1089）
// node scripts/loop341-content.mjs [--dry]   （2かい うごかしても おなじ）
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ロールプレイ: [world, lesson, from, to] */
export const RP_OPS = [
  // L304: This is me at ～. = 「～の ときの わたし」 in the whole lesson; role-play dropped の とき (whole block)
  [11, 304, "これは おんがくかいの わたし。", "これは おんがくかいの ときの わたし。"],
  [11, 304, "\"これは うんどうかいの わたし。\"", "\"これは うんどうかいの ときの わたし。\""],
  [11, 304, "\"これは どうぶつえんの わたし。", "\"これは どうぶつえんに いった ときの わたし。"],
  [11, 304, "\"これは こうえんの わたし。", "\"これは こうえんに いった ときの わたし。"],
  // L418: strawberries and cream = いちごクリーム (s6, s12, CONV)
  [14, 418, "わたしの レシピは いちごと クリーム。", "わたしの レシピは いちごクリーム。"],
  [22, 638, "\"わるものは まほうの いしが ほしかったの。\"", "\"わるものは まほうの いしを ほしがって いたの。\""],
  [22, 659, "\"さいごは どう なった？\"", "\"おわりは どう なった？\""],
  [22, 659, "\"さいごに、エンバーと ルルは", "\"おわりに、エンバーと ルルは"],
  [22, 659, "\"さいごに、エンバーが ルルを", "\"おわりに、エンバーが ルルを"],
  [23, 668, "\"さいしょ、たまごは そこに しずんだよ。\"", "\"さいしょ、たまごは そこまで しずんだよ。\""],
  [23, 668, "\"しおを いれたら、うかんだよ。\"", "\"しおを いれたら、ういたよ。\""],
  [34, 992, "\"2こ おねがいします。\",", "\"2つ おねがいします。\","],
  [34, 992, "\"2こ おねがいします。ちょっと", "\"2つ おねがいします。ちょっと"],
  [34, 992, "\"2こですね。", "\"2つですね。"],
  [34, 992, "\"3こ おねがいします！", "\"3つ おねがいします！"],
  [34, 1020, "\"たびは いちばん いい まなびかた だよ！\"", "\"たびは いちばんの まなびかた だよ！\""],
  [34, 1020, "\"たびは いちばん いい まなびかた だと おもう！\"", "\"たびは いちばんの まなびかた だと おもう！\""],
  [34, 1020, "\"たびは いちばん いい まなびかた！ いっしょに", "\"たびは いちばんの まなびかた！ いっしょに"],
  [37, 1089, "\"ここに おとの ことばを たそう。バシャン！は どう？\"", "\"ここに おとの ことばを いれよう。バシャン！は どう？\""],
  [37, 1089, "\"ここに おとの ことばを たそう。ガシャン！は どう？\"", "\"ここに おとの ことばを いれよう。ガシャン！は どう？\""],
  [37, 1089, "\"わたしたちの あしの したで ゆかが きしんで いる おと だよ。\"", "\"あしもとの ゆかが ギシギシ いって いるんだよ。\""],
  [37, 1089, "ないよ！ わたしたちの あしの したで ゆかが きしんで いる おと だよ。\"", "ないよ！ あしもとの ゆかが ギシギシ いって いるんだよ。\""],
];

/** レッスン いがいの ファイル: [file, from（1か所だけ）, to] */
export const FILE_OPS = [];

/** [lesson, path, from, to] */const S = (n) => `teacher.segments.${n}.subtitleJa`;
const J = S;
const C = (n) => `conversation.lines.${n}.ja`;

export const OPS = [
  // L146 s7/s8: character lines with no speaker names (the say names Birimo/Haru, Kiko, せんせい)
  [146, S(7), "「おはよう…てんきは どう？」「はれ！ カーテンを あけて！」", "ビリモ「おはよう…てんきは どう？」 ハルくん「はれ！ カーテンを あけて！」 "],
  [146, S(8), "「おはよう！ あさごはんの じかん。トーストと ジュースが すき。」「すてきな あさの ビデオね！」", "キコちゃん「おはよう！ あさごはんの じかん。トーストと ジュースが すき。」 せんせい「すてきな あさの ビデオね！」"],
  // L146 s9/s21: today's sentences worded unlike s15/s17 + school
  [146, S(9), "「おはよう。あさごはんの じかんだよ。」「7じだよ。おきて！」「てんきは どう？ ― はれだよ。」", "「おはよう。あさごはんの じかん。」「7じだよ。おきて！」「てんきは どう？ ― はれ。」"],
  [146, S(21), "「おはよう。あさごはんの じかんだよ。」「7じだよ。おきて！」「てんきは どう？ ― はれだよ。」", "「おはよう。あさごはんの じかん。」「7じだよ。おきて！」「てんきは どう？ ― はれ。」"],
  // L146 s19: quiz options not glossed; voice then reads BOTH board lines, subtitle had only half of one
  [146, S(19), "てんきを いうのは どっち？ さいごに「カーテンを あけて！」", "てんきを いうのは どっち？「はれ？」 それとも「7じ？」 「はれ！ カーテンを あけて！」「7じだよ。おきて！」"],
  // L262 s8/s20: I ate shaved ice. = かきごおりを たべたよ。 (s1/s14/s19)
  [262, S(8), "たとえば「かきごおりを たべた。」", "たとえば「かきごおりを たべたよ。」"],
  [262, S(20), "きょうの ぶん「かきごおりを たべた。」", "きょうの ぶん「かきごおりを たべたよ。」"],
  // L304 s20: I danced with my friends. = ともだちと おどったよ。 (s1/s15)
  [304, S(20), "きょうの ぶん「ともだちと おどった。」", "きょうの ぶん「ともだちと おどったよ。」"],
  // L332 s8: board sentences glossed unlike s14-s16 (They are my classmates. = かれらは …, not ふたりは)
  [332, S(8), "たとえば「かれは わたしの ともだち。」「かのじょは とても やさしい。」「ふたりは クラスメート。」", "たとえば「かれは わたしの ともだちです。」「かのじょは とても やさしいです。」「かれらは わたしの クラスメートです。」"],
  // L364 s8/s20: today's sentences worded unlike s14/s15 + school
  [364, S(8), "たとえば「かのじょは まいにち たびの ことを かくよ。」「ハルも ノートが ほしいって。」", "たとえば「かのじょは まいにち たびの ことを かきます。」「ハルも ノートを ほしがって います。」"],
  [364, S(20), "きょうの ぶん「リコちゃんは ノートを もってる。」「まいにち たびの ことを かいてるよ。」", "きょうの ぶん「リコは ノートを もって います。」「かのじょは まいにち たびの ことを かきます。」"],
  // L418 s20: one board sentence split over two 「」, worded unlike s15/s16 + school
  [418, S(20), "きょうの 文「いちごを あらって。」「はんぶんに きって。」「クリームと いっしょに おさらに のせて。」", "きょうの 文「いちごを あらいます。はんぶんに きります。」「クリームと いっしょに おさらに のせます。」"],
  // L456 s1/s20: one board sentence split over two 「」, worded unlike s14/s15 + school
  [456, S(1), "たとえば「あたたかい ミルクを のんだよ。」「あたたかかったよ。」", "たとえば「あたたかい ミルクを のみました。ぽかぽか でした。」"],
  [456, S(20), "きょうの 文「キャンプファイヤーの そばで うたを うたったよ。」「あたたかい ミルクを のんだよ。」「ぽかぽか だった。」", "きょうの 文「わたしたちは キャンプファイヤーの そばで うたを うたいました。」「あたたかい ミルクを のみました。ぽかぽか でした。」"],
  // L456 s6: Haru's line worded unlike CONV/school (ホットミルク／あったかくて vs あたたかい ミルク／ぽかぽか)
  [456, S(6), "「ぼくは ホットミルクを のんだ。あったかくて あまかった。」", "「ぼくは あたたかい ミルクを のんだ。ぽかぽかで あまかった。」"],
  // L578 s20: today's sentences worded unlike s1/s14/s16 + school
  [578, S(20), "きょうの 文「たべものに ありがとうと いうよ。」「おいしい たべもの、ありがとう！」", "きょうの 文「たべものに ありがとうを いいます。」「おいしい たべものを ありがとう！」"],
  // L638 wrap: today's sentences worded unlike school/s14-s16 (ほしがった / キツネ / board item split)
  [638, S(20), "きょうの 文「わるものは まほうの いしを ほしがった。」「ヒーローは カイ。」「キツネの ラスティが カイを たすけた。」「グリムきょうが それを ぬすもうと した。」", "きょうの 文「わるものは まほうの いしを ほしがって いたんだ。」「ヒーローは カイ。きつねの ラスティが たすけたよ。」「グリムきょうは それを ぬすもうと したんだ。」"],
  // L659 goal/wrap: さいごに vs おわりに (same subtitle says おわりに …), baby dragon / thank-you wording
  [659, S(1), "たとえば「なんの おはなし？ ― あかちゃん ドラゴンの おはなし。」「さいごに、ともだちに なったよ。」", "たとえば「なんの おはなし？ ― ドラゴンの あかちゃんの おはなしだよ。」「おわりに、ふたりは ともだちに なったよ。」"],
  [659, S(20), "きょうの 文「いろいろ ありがとう、クイルはかせ。」「なんの おはなし？ ― あかちゃん ドラゴンの おはなし。」「さいごに、ともだちに なったよ。」", "きょうの 文「クイルはかせ、いろいろ ありがとう ございました。」「なんの おはなし？ ― ドラゴンの あかちゃんの おはなしだよ。」「おわりに、ふたりは ともだちに なったよ。」"],
  // L668: けっかに びっくり / そこまで しずんだ / ういたよ (school, conv, s15, s16, RP)
  [668, S(1), "「けっかは びっくりする ものだった。たまごが ういたんだ！」", "「けっかに びっくり！ たまごが ういたんだ！」"],
  [668, S(1), "きょうの 文「さいしょ、たまごは そこに しずんだ。」「しおを いれたら、ういた。」", "きょうの 文「さいしょ、たまごは そこまで しずんだ。」「しおを いれたら、ういたよ。」"],
  [668, S(8), "たとえば「けっかは びっくりする ものだった。」「たまごが ういた！」", "たとえば「けっかに びっくり！ たまごが ういたんだ！」"],
  [668, S(14), "「けっかは びっくりする ものだった。たまごが ういたんだ！」", "「けっかに びっくり！ たまごが ういたんだ！」"],
  [668, S(19), "「さいしょ、たまごは そこに しずんだ。」", "「さいしょ、たまごは そこまで しずんだ。」"],
  [668, S(20), "きょうの 文「さいしょ、たまごは そこに しずんだ。」「しおを いれたら、ういた。」", "きょうの 文「さいしょ、たまごは そこまで しずんだ。」「しおを いれたら、ういたよ。」"],
  // L992 wrap: odd spacing inside today's sentence
  [992, S(20), "「チェックイン を おねがい します。」", "「チェックインを おねがいします。」"],
  // L1020: today's sentence worded unlike school/s8/s13; appended Welcome line had no Japanese
  [1020, S(1), "「たびは いちばんの まなびかた！」 ワールド34 たびの トークショーの はじまり！", "「たびは いちばんの まなびかただね！」 ワールド34 たびの トークショーの はじまり！ ハルくん「ワールド34 たびの トークショーへ ようこそ！」"],
  [1020, S(19), "さいごに「たびは いちばんの まなびかた！」「6つめの スタンプだよ！」「ちえの ぎじどうだ！ エマ先生と いっしょに 行こう！」", "さいごに「たびは いちばんの まなびかただね！」「おめでとう！ 6つめの スタンプだよ！」「ちえの ぎじどうだ！ エマ先生と いっしょに いこう！」"],
  // L1066: one board sentence split over two 「」; core sentence worded 3 ways; Kiko's board line without speaker
  [1066, S(1), "「みなさん、おはようございます。」「ひかる 魚を 見た ことが ありますか？」「きょうは しんかいに ついて 話したいと 思います。」", "「みなさん、おはよう ございます。ひかる 魚を 見た ことが ありますか？」「きょうは 深海に ついて 話したいと 思います。」"],
  [1066, S(7), "きょうは 深海に ついて おはなし したいと おもいます。", "きょうは 深海に ついて 話したいと 思います。"],
  [1066, S(8), "しつもんで きく 人が きょうみを もつから。あいさつ、しつもん、そして テーマ！ 「ヴェイル博士が こくばんに かいたよ。」", "しつもんで きく 人が きょうみを もつから。あいさつ、しつもん、そして テーマ！ キコちゃん「しつもんを すると きく 人が きょうみを もつから。ヴェイル博士が ボードに 書いて いたよ。」"],
  [1066, S(15), "「きょうは 深海に ついて おはなし したいと おもいます。」", "「きょうは 深海に ついて 話したいと 思います。」"],
  [1066, S(16), "― まさか！ もっと おしえて！", "― うそ！ もっと おしえて！"],
  [1066, S(17), "「きょうは わたしの すきな どうぶつに ついて おはなし したいと おもいます。」 きょうの 文「きょうは しんかいに ついて 話したいと 思います。」", "「きょうは わたしの すきな どうぶつに ついて 話したいと 思います。」 きょうの 文「きょうは 深海に ついて 話したいと 思います。」"],
  [1066, S(19), "「みなさん、おはようございます。」「ひかる 魚を 見た ことが ありますか？」", "「みなさん、おはよう ございます。ひかる 魚を 見た ことが ありますか？」"],
  [1066, S(20), "「きょうは しんかいに ついて 話したいと おもいます。」", "「きょうは 深海に ついて 話したいと 思います。」"],
  [1066, S(20), "― まさか！ もっと おしえて！", "― うそ！ もっと おしえて！"],
  // L1089 goal/wrap: today's sentences worded unlike school/s6/s15/s16
  [1089, S(1), "「あの 音は なに？ ― 足もとで ゆかが ギシギシ いって いる 音だよ。」「ここに 音の ことばを 入れよう。 ― Splash（バシャーン）は どう？」", "「あの 音は なに？ ― あしもとの ゆかが ギシギシ いって いるんだよ。」「ここに 音の ことばを 入れよう。― Splash は どう？」"],
  [1089, S(20), "「あの 音は なに？ ― 足もとで ゆかが ギシギシ いって いる 音だよ。」「ここに 音の ことばを 入れよう。 ― Splash（バシャーン）は どう？」", "「あの 音は なに？ ― あしもとの ゆかが ギシギシ いって いるんだよ。」「ここに 音の ことばを 入れよう。― Splash は どう？」"],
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
