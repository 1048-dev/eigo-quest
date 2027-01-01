// ループ 269: QA の なおし（声 0・字幕 subtitleJa 262・recap 1・ownAnswer 1）
//  - ランダム 36（.tmp/qa269a〜d・ふつうの みなおし）: まちがいは ほぼ 0
//  - L5 s16: 「Kiko を あなたの なまえ、happy を いまの きもちに」なのに マイクの めあてが れいの 文だけ → ownAnswer
//  - L572 recap: 「sure ＝ ジャー」が すぐ 上の「Sure!」の よみかたに みえる → 「s ＋ ure ＝ ジャー」
//  - L5 s6・L705 s1・L732 s8／s20・L761 s1／s20・L961 s1／s21: 声の さいごに よむ 黒板の 文が 字幕に ない（ループ 267 の しぼりで おちた もの）
//  - ループ 267 の しぼりで おちた 354 区切りを みなおし（.tmp/qa269e〜h・.tmp/qa269/drop.mjs）→ 字幕 254（のこりは もう いみが ある／「～」の わく）
// node scripts/loop269-content.mjs [--dry]   （2かい うごかしても おなじ）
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
  [5,"teacher.segments.16.ownAnswer",null,true],
  [5,"teacher.segments.6.subtitleJa","おわかれが つながったね。","おわかれが つながったね。 キコちゃんなら「こんにちは。キコです。うれしいな。」 きょうの ぶん「げんき？ ― げんきだよ。」"],
  [572,"recap.highlightsJa.2","（sure ＝ ジャー）・nature（ture ＝ チャー）","（s ＋ ure ＝ ジャー）・nature（t ＋ ure ＝ チャー）"],
  [705,"teacher.segments.1.subtitleJa","てつだうよ。」と いおう。","てつだうよ。」と いおう。 きょうの 文「いっしょに えきいんさんに きこう。」"],
  [732,"teacher.segments.8.subtitleJa","てを たかく！「どうくつの どこかに ある はずだよ。」","てを たかく！「どうくつの どこかに ある はずだよ。」 きょうの 文「おうかんは きのう ここに あった。いまは ない。」"],
  [732,"teacher.segments.20.subtitleJa","おはなし してね！ バイバイ！","おはなし してね！ バイバイ！ きょうの 文「おうかんは どう なったの？ ― だれも しらない。」"],
  [761,"teacher.segments.1.subtitleJa","する？」と きいて みよう。","する？」と きいて みよう。 きょうの 文「げきは なんの はなしに する？ ― ゆうかんな おひめさまの はなしが いいな。」"],
  [761,"teacher.segments.20.subtitleJa","おはなし してね！ またね！","おはなし してね！ またね！ きょうの 文「げきは なんの はなしに する？ ― ゆうかんな おひめさまの はなしが いいな。」「『げきを かこう』と リコちゃんが いった。」"],
  [961,"teacher.segments.1.subtitleJa","けむりは なに？」","けむりは なに？」 きょうの 文「あの しろい けむりは なに？ ― てっぺんから でて いる ただの ゆげだよ。」"],
  [961,"teacher.segments.21.subtitleJa","おはなし してね！ またね！","おはなし してね！ またね！ きょうの 文「あの しろい けむりは なに？ ― てっぺんから でて いる ただの ゆげだよ。」「erupt（ふんかする）」"],
  [3,"teacher.segments.21.subtitleJa","してみてね。またね！","してみてね。またね！ きょうの ぶん「てを たたいて。」"],
  [5,"teacher.segments.14.subtitleJa","「げんき？」","「げんき？ ― げんきだよ。」"],
  [92,"teacher.segments.1.subtitleJa","たら「ありがとう」！","たら「ありがとう」！ きょうの ぶん「はい、どうぞ。 ― ありがとう。」"],
  [92,"teacher.segments.20.subtitleJa","てみてね。バイバイ！","てみてね。バイバイ！ きょうの ぶん「はい、どうぞ。 ― ありがとう。」"],
  [93,"teacher.segments.21.subtitleJa","してみてね。またね！","してみてね。またね！ きょうの ぶん「S は どこ？ ― ここ！」"],
  [94,"teacher.segments.20.subtitleJa","てみてね。バイバイ！","てみてね。バイバイ！ きょうの ぶん「もじは いくつ？ ― 2つ。」"],
  [97,"teacher.segments.1.subtitleJa","」にも こたえよう。","」にも こたえよう。 きょうの ぶん「ほしは いくつ？ ― 5つ。」"],
  [97,"teacher.segments.20.subtitleJa","してみてね。またね！","してみてね。またね！ きょうの ぶん「ほしは いくつ？ ― 5つ。」"],
  [103,"teacher.segments.7.subtitleJa","t's right!","t's right! たとえば「さかな？ ― ちがうよ。」"],
  [108,"teacher.segments.8.subtitleJa","ょうたいを いおう。","ょうたいを いおう。 たとえば「ぶた？ ― ちがうよ。」"],
  [109,"teacher.segments.8.subtitleJa","っしょに いこう」。","っしょに いこう」。 きょうの ぶん「だれ？ ― おおきな くまだよ。」"],
  [146,"teacher.segments.20.subtitleJa","じこく。すばらしい！","じこく。すばらしい！ きょうの ぶん「てんきは どう？ ― はれ。」"],
  [150,"teacher.segments.20.subtitleJa","ド5 チャンピオン！","ド5 チャンピオン！ きょうの ぶん「なんじ？ ― 10じだよ。」"],
  [161,"teacher.segments.20.subtitleJa","してみてね。またね！","してみてね。またね！ きょうの ぶん「ここは なんの へや？ ― おんがくしつだよ。」"],
  [233,"teacher.segments.8.subtitleJa","ike で いうよ。","ike で いうよ。 たとえば「わたしたちの まちに プールが ほしい。」"],
  [366,"teacher.segments.8.subtitleJa","。sh なら es！","。sh なら es！ たとえば「おかあさんは にちようびに くるまを あらいます。」"],
  [377,"teacher.segments.8.subtitleJa","ou?」と いおう。","ou?」と いおう。 きょうの ぶん「かれは どこで はたらいて いますか。 ― ゆうびんきょくで はたらいて います。」"],
  [379,"teacher.segments.8.subtitleJa","oes. かんたん！","oes. かんたん！ きょうの ぶん「だれが さかなを うりますか。 ― あの おんなの ひとです。」"],
  [512,"teacher.segments.8.subtitleJa","こたえる。かんたん！","こたえる。かんたん！ きょうの 文「この 木は あの 木より たかい。」「あっちの ほうが ひくい。」"],
  [514,"teacher.segments.1.subtitleJa","ht は「かるい」。","ht は「かるい」。 きょうの 文「ライオンと くま、どっちが おもい？ ― くまの ほうが おもい。」"],
  [632,"teacher.segments.8.subtitleJa","しゅるい」の いみ。","しゅるい」の いみ。 たとえば「ゆうかんな ねこの おはなしだよ。」「どんな しゅるいの ほん？ ― ぼうけんの おはなしだよ。」"],
  [632,"teacher.segments.19.subtitleJa","ほんの はかせだね！","ほんの はかせだね！ きょうの 文「どんな しゅるいの ほん？ ― ぼうけんの おはなしだよ。」"],
  [652,"teacher.segments.8.subtitleJa","える。ラスティだよ！","える。ラスティだよ！ きょうの 文「『あぶない』と いったのは だれ？ ― ラスティだよ。」"],
  [692,"teacher.segments.1.subtitleJa","。「いくらですか？」","。「いくらですか？」 きょうの 文「いくらですか？ ― 8 コインです。」"],
  [693,"teacher.segments.1.subtitleJa","ちで おねがいします。」","ちで おねがいします。」 きょうの 文「おうふくで おねがいします。 ― おうふくは いって もどって くる こと。」"],
  [697,"teacher.segments.1.subtitleJa","？」「どうだった？」","？」「どうだった？」 きょうの 文「いつ いったの？ ― この まえの ふゆに いったよ。」「どうだった？ ― すごく さむかったけど、たのしかった！」"],
  [697,"teacher.segments.20.subtitleJa"," してね！ またね！"," してね！ またね！ きょうの 文「いつ いったの？ ― この まえの ふゆに いったよ。」「どうだった？ ― すごく さむかったけど、たのしかった！」"],
  [698,"teacher.segments.1.subtitleJa","。」と こたえよう。","。」と こたえよう。 きょうの 文「これ なに？ ― くもパンだよ。」「かみなりチップスを たべた ことは ある？ ― ううん、いちども ない。」"],
  [698,"teacher.segments.20.subtitleJa","してね！ バイバイ！","してね！ バイバイ！ きょうの 文「かみなりチップスを たべた ことは ある？ ― ううん、いちども ない。」"],
  [699,"teacher.segments.1.subtitleJa","た ことが ある？」","た ことが ある？」 たとえば「この れっしゃには 1かい のった ことが あるよ。」"],
  [699,"teacher.segments.20.subtitleJa"," してね！ またね！"," してね！ またね！ きょうの 文「そこには 2かい いった ことが あるよ。」"],
  [703,"teacher.segments.1.subtitleJa","ひとに つたえよう。","ひとに つたえよう。 きょうの 文「どの れっしゃに のって いたの？ ― 11:20の レインボー・フォールズいきの れっしゃ。」"],
  [704,"teacher.segments.1.subtitleJa","とくべつな ところ。","とくべつな ところ。 きょうの 文「なかに なにが はいって いるの？ ― ノートと カメラ。」"],
  [709,"teacher.segments.1.subtitleJa","？」に こたえよう。","？」に こたえよう。 きょうの 文「なにか おのみものは いかがですか？ ― オレンジジュースを ください。」"],
  [709,"teacher.segments.19.subtitleJa","。おいしい こたえ！","。おいしい こたえ！ きょうの 文「なにか おのみものは いかがですか？ ― オレンジジュースを ください。」"],
  [710,"teacher.segments.1.subtitleJa","とは ありますか？」","とは ありますか？」 きょうの 文「うみへ いく ところです。 ― たのしそう！ よい たびを！」"],
  [710,"teacher.segments.16.subtitleJa","「たのしそう！ よい たびを！」","「うみへ いく ところです。 ― たのしそう！ よい たびを！」"],
  [710,"teacher.segments.19.subtitleJa","。よく きけたかな？","。よく きけたかな？ きょうの 文「うみへ いく ところです。 ― たのしそう！ よい たびを！」"],
  [712,"teacher.segments.1.subtitleJa","おやすみを いおう。","おやすみを いおう。 きょうの 文「どの ベッドが わたしの？ ― あなたは 2だんベッドの うえよ。」「また あしたの あさね。」"],
  [719,"teacher.segments.1.subtitleJa","s it take?","s it take? きょうの 文「おうちまで どのくらい かかる？ ― 1にち かかるよ。」"],
  [719,"teacher.segments.8.subtitleJa","どっちでも いいよ。","どっちでも いいよ。 きょうの 文「おうちまで どのくらい かかる？ ― 1にち かかるよ。」"],
  [721,"teacher.segments.20.subtitleJa"," してね！ またね！"," してね！ またね！ きょうの 文「ここは どこ？ ― なぞときの どうくつの なかだよ。」"],
  [722,"teacher.segments.1.subtitleJa","ある？」と きこう。","ある？」と きこう。 きょうの 文「まんなかには なにが ある？ ― おおきな いしの テーブルが あるよ。」"],
  [723,"teacher.segments.1.subtitleJa","ある？」と きこう。","ある？」と きこう。 きょうの 文「まんなかには なにが ある？ ― おおきな つきが あるよ。」"],
  [724,"teacher.segments.1.subtitleJa","きい？ ちいさい？」","きい？ ちいさい？」 きょうの 文「はこは おおきい？ ちいさい？ ― ちいさいよ。」"],
  [727,"teacher.segments.16.subtitleJa","「あたまが まるくて、ちいさな ぎざぎざが あるから。」","「どうして そう おもうの？ ― あたまが まるくて、ちいさな ぎざぎざが あるから。」"],
  [731,"teacher.segments.8.subtitleJa","「モグラさんのかも しれない。」","「だれの あしあと？ ― モグラさんのかも しれない。」"],
  [731,"teacher.segments.19.subtitleJa","だね、たんていさん！","だね、たんていさん！ きょうの 文「だれの あしあと？ ― モグラさんのかも しれない。」"],
  [733,"teacher.segments.1.subtitleJa","て いたの？」と きこう。","て いたの？」と きこう。 きょうの 文「その とき なにを して いたの？ ― たきの そばで ほんを よんで いたよ。」"],
  [733,"teacher.segments.8.subtitleJa","を よんで いた。」","を よんで いた。」 きょうの 文「その とき なにを して いたの？ ― たきの そばで ほんを よんで いたよ。」"],
  [734,"teacher.segments.8.subtitleJa"," さいごに いくの！"," さいごに いくの！ きょうの 文「だれが それを とったか しってる？」「コーラが どこに いるか しってる？ ― ごめん、わからない。」"],
  [734,"teacher.segments.20.subtitleJa","してね！ バイバイ！","してね！ バイバイ！ きょうの 文「コーラが どこに いるか しってる？ ― ごめん、わからない。」「みずうみの ちかくで くろい とりを みたよ。」"],
  [736,"teacher.segments.8.subtitleJa","だよ。」と いおう。","だよ。」と いおう。 きょうの 文「あしが 4本 あるけど、あるけない。」「なーんだ？ ― テーブル！」"],
  [736,"teacher.segments.20.subtitleJa","してね！ バイバイ！","してね！ バイバイ！ きょうの 文「なーんだ？ ― テーブル！」「もう 1つ なぞなぞだよ。」"],
  [737,"teacher.segments.8.subtitleJa","トを ちょうだい。」","トを ちょうだい。」 きょうの 文「わたしは なーんだ？ ― あしあと！」"],
  [737,"teacher.segments.20.subtitleJa"," してね！ またね！"," してね！ またね！ きょうの 文「とれば とるほど、うしろに たくさん のこる。」「わたしは なーんだ？ ― あしあと！」"],
  [740,"teacher.segments.8.subtitleJa"," I'm not.」"," I'm not.」 きょうの 文「わたしは まるい。かおは あるけど、めは ない。」「あなたは とけい？ ― そう、そのとおり！」"],
  [741,"teacher.segments.1.subtitleJa","ううん、ちがうよ。」","ううん、ちがうよ。」 たとえば「はこより ちいさいよ。」"],
  [742,"teacher.segments.1.subtitleJa","「うん、あったよ。」","「うん、あったよ。」 たとえば「ちいさかったよ。」"],
  [743,"teacher.segments.1.subtitleJa","う。「ほんとうに？」","う。「ほんとうに？」 きょうの 文「ほんとうに？ ― うん。わたしたちは いっしょに たきに いたよ。」"],
  [744,"teacher.segments.1.subtitleJa","して わかったの？」","して わかったの？」 きょうの 文「どうして わかったの？ ― カラスの はねは ランプの ひかりで あおく みえるんです。」"],
  [753,"teacher.segments.1.subtitleJa","やくを やりたい。」","やくを やりたい。」 きょうの 文「どの やくが やりたい？ ― おひめさまの やくが やりたい。」"],
  [755,"teacher.segments.1.subtitleJa","やく？」と きこう。","やく？」と きこう。 きょうの 文「ビリモが ドラゴンの やく。」「だれが きしの やく？ ― ハルだよ。」"],
  [758,"teacher.segments.1.subtitleJa","いれるのは どう？」","いれるのは どう？」 きょうの 文「うたを いれるのは どう？ ― それは いい かんがえ！」"],
  [758,"teacher.segments.8.subtitleJa","ng a song?","ng a song? きょうの 文「うたを いれるのは どう？ ― それは いい かんがえ！」"],
  [759,"teacher.segments.1.subtitleJa","もう。」と いおう。","もう。」と いおう。 きょうの 文「いま どんな きもち？ ― ほっと して いる。」"],
  [759,"teacher.segments.20.subtitleJa"," してね！ またね！"," してね！ またね！ きょうの 文「いま どんな きもち？ ― ほっと して いる。」「しんぱい だったけど、セリフを ぜんぶ おぼえて いたよ。」"],
  [760,"teacher.segments.1.subtitleJa","んらん してるの！」","んらん してるの！」 きょうの 文「たいくつ そうだね。 ― あたり！」"],
  [762,"teacher.segments.1.subtitleJa","たの？」と きこう。","たの？」と きこう。 きょうの 文「つぎに なにが おきたの？ ― ふしぎな おとが きこえたの。」"],
  [763,"teacher.segments.1.subtitleJa","たの？」と きこう。","たの？」と きこう。 きょうの 文「だれが たすけたの？ ― ちいさな ことりだよ。」"],
  [763,"teacher.segments.8.subtitleJa","さな ことりだよ。」","さな ことりだよ。」 きょうの 文「どうやって たすけたの？」"],
  [764,"teacher.segments.1.subtitleJa"," りゆうを きこう。"," りゆうを きこう。 きょうの 文「どうして ドラゴンは オルゴールを とったの？ ― さびしかったからだよ。」"],
  [766,"teacher.segments.19.subtitleJa","。すてきな えんぎ！","。すてきな えんぎ！ きょうの 文「ここで おひめさまは どんな きもち？ ― とても うれしいんだよ。」"],
  [767,"teacher.segments.1.subtitleJa","」と たしかめよう。","」と たしかめよう。 きょうの 文「うしろの ひとが きこえないよ。」「はなすのが はやすぎるよ。」「うしろまで きこえる？ ― うん、はっきり きこえるよ！」"],
  [767,"teacher.segments.20.subtitleJa"," してね！ またね！"," してね！ またね！ きょうの 文「うしろの ひとが きこえないよ。」「はなすのが はやすぎるよ。」「うしろまで きこえる？ ― うん、はっきり きこえるよ！」"],
  [768,"teacher.segments.1.subtitleJa","いじ？」と きこう。","いじ？」と きこう。 きょうの 文「どの ことばが だいじ？ ― YOUR が だいじだよ。」"],
  [770,"teacher.segments.1.subtitleJa","「その ばめんを もう いちど やろう。」","「その ばめんを もう いちど やろう。 ― さいしょから！」"],
  [770,"teacher.segments.20.subtitleJa","してね！ バイバイ！","してね！ バイバイ！ きょうの 文「その ばめんを もう いちど やろう。 ― さいしょから！」"],
  [771,"teacher.segments.1.subtitleJa","が いる？」と きこう。","が いる？」と きこう。 きょうの 文「ほかに なにが いる？ ― けんと オルゴールが いるよ。」"],
  [771,"teacher.segments.18.subtitleJa","たいの おてつだいさん！","たいの おてつだいさん！ きょうの 文「ほかに なにが いる？ ― けんと オルゴールが いるよ。」"],
  [772,"teacher.segments.1.subtitleJa","るくのは むずかしい。」","るくのは むずかしい。」 きょうの 文「この ドレスで あるくのは むずかしい。 ― ちいさな ほはばで あるいてね。」"],
  [772,"teacher.segments.19.subtitleJa","なし してね！ またね！","なし してね！ またね！ きょうの 文「この ドレスで あるくのは むずかしい。 ― ちいさな ほはばで あるいてね。」「みんな じゅんび できた？ ― うん、はじめから やろう！」"],
  [774,"teacher.segments.1.subtitleJa","なったの？」と きこう。","なったの？」と きこう。 きょうの 文「つぎに どう なったの？ ― あかりが きえたんだ！」"],
  [774,"teacher.segments.7.subtitleJa","ました。ハッピーエンド！","ました。ハッピーエンド！ きょうの 文「つぎに どう なったの？ ― あかりが きえたんだ！」"],
  [782,"teacher.segments.1.subtitleJa","かれたよ。」と いおう。","かれたよ。」と いおう。 きょうの 文「あたまが いたいの。 ― それは たいへんだね。」「つかれたよ。すこし やすみたい。」"],
  [782,"teacher.segments.20.subtitleJa","し してね！ バイバイ！","し してね！ バイバイ！ きょうの 文「あたまが いたいの。 ― それは たいへんだね。」「つかれたよ。すこし やすみたい。」"],
  [783,"teacher.segments.1.subtitleJa","じょうぶ？」と きこう。","じょうぶ？」と きこう。 きょうの 文「だいじょうぶ？ ― あんまり。」"],
  [787,"teacher.segments.1.subtitleJa"," ねるの？」と きこう。"," ねるの？」と きこう。 きょうの 文「なんじに ねるの？ ― 9じはん。」「なんじかん ねるの？ ― だいたい 10じかん。」"],
  [791,"teacher.segments.20.subtitleJa","なし してね！ またね！","なし してね！ またね！ きょうの 文「その まえは うみの そばに すんで いたの。」"],
  [797,"teacher.segments.20.subtitleJa","たべたかな？ バイバイ！","たべたかな？ バイバイ！ きょうの 文「おなかが すいて ねむいよ。 ― あさごはんは たべた？」「よふかし しない ほうが いいよ。」"],
  [807,"teacher.segments.1.subtitleJa","」「ほんとう？ うそ？」","」「ほんとう？ うそ？」 きょうの 文「ほんとう？ うそ？ ― ほんとう！」"],
  [809,"teacher.segments.1.subtitleJa","んだ ほうが いいよ。」","んだ ほうが いいよ。」 きょうの 文「どうしたの？ ― すこし つかれたよ。やすんだ ほうが いいよ。」"],
  [834,"teacher.segments.1.subtitleJa","「うん、やって みる。」","「うん、やって みる。」 きょうの 文「かみから かおを あげて。 ― うん、やって みる。」"],
  [836,"teacher.segments.1.subtitleJa","んじを ちょうだいね。」","んじを ちょうだいね。」 きょうの 文「また すぐ へんじを ちょうだいね。 ― あなたの ともだち、ハルより。」"],
  [841,"teacher.segments.1.subtitleJa","よわいの？」と きこう。","よわいの？」と きこう。 きょうの 文「どうして ひかりが こんなに よわいの？ ― いまは だれも かんがえを はなさないんだ。」"],
  [842,"teacher.segments.1.subtitleJa","おもうの？」と きこう。","おもうの？」と きこう。 きょうの 文「どうして そう おもうの？ ― ひとなつっこいから。」"],
  [844,"teacher.segments.1.subtitleJa","わが しやすい こと。」","わが しやすい こと。」 きょうの 文「どうして ねこが すきなの？ ― りゆうが 2つ あるの。」"],
  [846,"teacher.segments.1.subtitleJa","さんせい？」と きこう。","さんせい？」と きこう。 きょうの 文「わたしに さんせい？ ― うん、さんせい。」"],
  [848,"teacher.segments.1.subtitleJa","」「どっちも いいね。」","」「どっちも いいね。」 きょうの 文「ケーキと アイスクリーム、どっちが いい？ ― うーん、きめるのは むずかしいな。」「どっちも いいね。えらべないよ。」"],
  [848,"teacher.segments.20.subtitleJa","なし してね！ またね！","なし してね！ またね！ きょうの 文「ケーキと アイスクリーム、どっちが いい？ ― うーん、きめるのは むずかしいな。」「どっちも いいね。えらべないよ。」"],
  [851,"teacher.segments.1.subtitleJa","う、「ビリモは どう？」","う、「ビリモは どう？」 きょうの 文「かみの ちょうちんに ついて どう おもう？ ― きれいだと おもう。」"],
  [852,"teacher.segments.1.subtitleJa","は ゲイル、おねがい。」","は ゲイル、おねがい。」 きょうの 文「だれから はなしたい？ ― ぼく！」"],
  [854,"teacher.segments.1.subtitleJa"," えらんだよ。きまり！」"," えらんだよ。きまり！」 きょうの 文「きまり！ ― やったー！」"],
  [863,"teacher.segments.1.subtitleJa","しかめよう」と いおう。","しかめよう」と いおう。 きょうの 文「いっしょに たしかめよう。 ― いい かんがえ！」"],
  [863,"teacher.segments.20.subtitleJa","なし してね！ またね！","なし してね！ またね！ きょうの 文「みなとの メモで よんだんだ。」「いっしょに たしかめよう。 ― いい かんがえ！」"],
  [867,"teacher.segments.1.subtitleJa"," いみを たしかめよう。"," いみを たしかめよう。 きょうの 文「そう おもう。せきにんを もつ ことを まなべるから。」「たいへんって どういう いみ？ ― ペットは まいにち おせわが いるの。おやすみの 日も。」"],
  [867,"teacher.segments.18.subtitleJa"," やさしいね。かんぺき！"," やさしいね。かんぺき！ きょうの 文「たいへんって どういう いみ？ ― ペットは まいにち おせわが いるの。おやすみの 日も。」"],
  [872,"teacher.segments.1.subtitleJa"," するの？」と きこう。"," するの？」と きこう。 きょうの 文「なにを するの？ ― よるも みちを そうじするんだ。」"],
  [873,"teacher.segments.1.subtitleJa"," いくの？」と きこう。"," いくの？」と きこう。 きょうの 文「この バスは どこへ いくの？ ― サンタワーへ いくよ。」"],
  [875,"teacher.segments.20.subtitleJa","なし してね！ またね！","なし してね！ またね！ きょうの 文「わたしに ついて きて ください。さあ、つきました！」「なにか しつもんは ありますか？ ― はい！ ソーラーツリーは なにを するんですか？」"],
  [877,"teacher.segments.1.subtitleJa"," くれる？」と きこう。"," くれる？」と きこう。 きょうの 文「びょうきの とき、だれが たすけて くれる？ ― おいしゃさんと かんごしさんだよ。」"],
  [879,"teacher.segments.1.subtitleJa","ですか？」と あてよう。","ですか？」と あてよう。 きょうの 文「けいさつかんですか？ ― せいかい！」"],
  [881,"teacher.segments.1.subtitleJa"," いるの？」と きこう。"," いるの？」と きこう。 きょうの 文「なにが こまって いるの？ ― さかが きゅうで、ふくろが おもいんだ。」"],
  [882,"teacher.segments.1.subtitleJa","は ある？」と きこう。","は ある？」と きこう。 きょうの 文「なにか アイデアは ある？ ― ロボットの うでは どう？」"],
  [883,"teacher.segments.1.subtitleJa","うごくの？」と きこう。","うごくの？」と きこう。 きょうの 文「どう やって うごくの？ ― 小さな カメラと 4つの タイヤが あるんだ。」"],
  [884,"teacher.segments.1.subtitleJa","かったの？」と きこう。","かったの？」と きこう。 きょうの 文「なにが いけなかったの？ ― ネコに ついて いっちゃった！」"],
  [901,"teacher.segments.1.subtitleJa","は だれ？」と きこう。","は だれ？」と きこう。 きょうの 文「あなたは だれ？ ― わしは オールド・トック、かいろうの ばんにんじゃ。」"],
  [904,"teacher.segments.1.subtitleJa","が すき？」と きこう。","が すき？」と きこう。 きょうの 文「むかしの おもちゃと いまの おもちゃ、どっちが すき？ ― どっちも すき！」"],
  [906,"teacher.segments.1.subtitleJa","られたの？」と きこう。","られたの？」と きこう。 きょうの 文「いつ たてられたの？ ― 1600ねんに たてられたよ。」"],
  [906,"teacher.segments.20.subtitleJa","し してね！ バイバイ！","し してね！ バイバイ！ きょうの 文「いつ たてられたの？ ― 1600ねんに たてられたよ。」"],
  [908,"teacher.segments.1.subtitleJa","かったの？」と きこう。","かったの？」と きこう。 きょうの 文「中から なにが 見つかったの？ ― おさらと ふるい コンパスが 見つかったよ。」"],
  [908,"teacher.segments.21.subtitleJa","し してね！ バイバイ！","し してね！ バイバイ！ きょうの 文「中から なにが 見つかったの？ ― おさらと ふるい コンパスが 見つかったよ。」"],
  [909,"teacher.segments.1.subtitleJa","くったの？」と きこう。","くったの？」と きこう。 きょうの 文「だれが つくったの？ ― むかし ここに すんで いた 人たちが つくったんだよ。」"],
  [911,"teacher.segments.1.subtitleJa","まれたの？」と きこう。","まれたの？」と きこう。 きょうの 文「かのじょは どこで うまれたの？ ― やまの ちかくで うまれたよ。」"],
  [912,"teacher.segments.1.subtitleJa"," したの？」と きこう。"," したの？」と きこう。 きょうの 文「10さいの とき なにを したの？ ― ぼうえんきょうを つくったよ。」"],
  [914,"teacher.segments.1.subtitleJa"," したの？」と きこう。"," したの？」と きこう。 きょうの 文「さいしょの ぼうえんきょうが こわれたの。 ― かのじょは どうしたの？」"],
  [921,"teacher.segments.1.subtitleJa"," したの？」と きこう。"," したの？」と きこう。 きょうの 文「この ひとは だれ？ ― マリー・キュリーだよ。かがくしゃ だったんだ。」「なにを したの？ ― 1903ねんに はじめて ひこうきで とんだんだ。」"],
  [922,"teacher.segments.1.subtitleJa"," いるの？」と きこう。"," いるの？」と きこう。 きょうの 文「どうして かのじょを そんけいして いるの？ ― ゆうきが あって、がまんづよかったから。」"],
  [925,"teacher.segments.8.subtitleJa","と ギアは 1つだけ！」","と ギアは 1つだけ！」 きょうの 文「きいて くれて ありがとう。 ― すてきな はっぴょう だったよ！」"],
  [926,"teacher.segments.1.subtitleJa","んなんは なんだった？」","んなんは なんだった？」 きょうの 文「いちばん いいたい ことは なに？ ― かのじょは ゆめを ぜったいに あきらめなかった という こと。」"],
  [927,"teacher.segments.1.subtitleJa","めい したのは だれ？」","めい したのは だれ？」 きょうの 文「1903ねんです。 ― せいかい！」「でんわを はつめい したのは だれ？ ― アレクサンダー・グラハム・ベルです。1876ねんに。」"],
  [931,"teacher.segments.1.subtitleJa","～ない」と いう いみ。","～ない」と いう いみ。 きょうの 文「ここは どこ？ ― たいようの さばくに いるんだよ。」"],
  [933,"teacher.segments.1.subtitleJa","が わきでる ばしょ。」","が わきでる ばしょ。」 きょうの 文「その みずは どこから くるの？ ― じめんの 下から くるんだよ。」"],
  [935,"teacher.segments.1.subtitleJa","くて かわいて いる。」","くて かわいて いる。」 きょうの 文「ゴビさばくは どこに あるの？ ― アジアの、モンゴルと ちゅうごくに あるよ。」"],
  [935,"teacher.segments.16.subtitleJa","― アジアに あるよ。」","― アジアに あるよ。」 きょうの 文「ゴビさばくは どこに あるの？ ― アジアの、モンゴルと ちゅうごくに あるよ。」"],
  [937,"teacher.segments.1.subtitleJa","もって いる。」","もって いる。」 きょうの 文「フェネックギツネの あしが ふさふさなのは どうして？ ― あつい すなの 上を あるける ように。」"],
  [938,"teacher.segments.1.subtitleJa","と いう いみ。","と いう いみ。 きょうの 文「サボテンに とげが あるのは どうして？ ― 水が へりにくい ように、そして どうぶつが ちかよらない ように。」"],
  [940,"teacher.segments.1.subtitleJa","えて くれるよ。","えて くれるよ。 きょうの 文「なんの どうぶつ？ ― ラクダかな？」"],
  [941,"teacher.segments.1.subtitleJa","いう いみだよ。","いう いみだよ。 きょうの 文「北は どっち？ ― はりが 北を さして いるよ。」"],
  [942,"teacher.segments.8.subtitleJa","つたえるんだね。","つたえるんだね。 きょうの 文「川は どこ？ ― くにの ひがしの ほうに あるよ。」"],
  [944,"teacher.segments.1.subtitleJa","ル？」「そう！」","ル？」「そう！」 きょうの 文「ブラジル？ ― そう！ アマゾンの ねったいうりんが あるよ。」"],
  [946,"teacher.segments.1.subtitleJa","して いるよ。」","して いるよ。」 きょうの 文「いちばん 高い きおんは？ ― 46どだったよ。」"],
  [951,"teacher.segments.1.subtitleJa","？」と きこう。","？」と きこう。 きょうの 文「どうして 水は そんなに たいせつなの？ ― ここでは ほとんど 雨が ふらないから。」"],
  [954,"teacher.segments.1.subtitleJa","？」と きこう。","？」と きこう。 きょうの 文「シャワーは どれくらい 水を つかうの？ ― 1分に やく 12リットル。」"],
  [956,"teacher.segments.1.subtitleJa"," おもったの？」"," おもったの？」 きょうの 文「どうして リナは 水が あると おもったの？ ― みどりの しょくぶつと 鳥を 見たから。」"],
  [957,"teacher.segments.1.subtitleJa","きょく だよ！」","きょく だよ！」 きょうの 文「サハラさばく？ ― ちがうよ、なんきょく だよ。さむい さばくなんだ。」"],
  [973,"teacher.segments.1.subtitleJa","しょも いおう。","しょも いおう。 きょうの 文「どこで あう？ ― もんの ところの 大きな クスノキの そば。」"],
  [974,"teacher.segments.1.subtitleJa","い？ どうして？","い？ どうして？ きょうの 文「ぼうさいセットには ふくろと はこ、どっちが いい？ ― ふくろ。かるいから。」"],
  [977,"teacher.segments.8.subtitleJa","うに、おさない。","うに、おさない。 きょうの 文「どうして しゃべっちゃ いけないの？ ― 先生の 話を きかないと いけないから。」"],
  [983,"teacher.segments.19.subtitleJa","も やさしいね！","も やさしいね！ きょうの 文「えいごを はなせますか？ ― はい、すこし。」"],
  [989,"teacher.segments.8.subtitleJa"," ありがとう！」"," ありがとう！」 きょうの 文「しまで なにを まなんだ？ ― かざんが おんせんを つくる ことを まなんだよ。」"],
  [992,"teacher.segments.20.subtitleJa","てね！ またね！","てね！ またね！ きょうの 文「チェックイン を おねがい します。」「パスポートを 見せて いただけますか？ ― はい、どうぞ。」"],
  [995,"teacher.segments.7.subtitleJa","「よい たびを！」","「よい たびを！ あいに とんで いくね！」"],
  [1001,"teacher.segments.1.subtitleJa","で おく こと。","で おく こと。 きょうの 文「なんぱく されますか？ ― 4はくです。」"],
  [1002,"teacher.segments.1.subtitleJa","と いう いみ。","と いう いみ。 きょうの 文「カーテンを しめて いただけますか？ ― ぜんぜん いいですよ。」"],
  [1002,"teacher.segments.18.subtitleJa","よく できたね！","よく できたね！ きょうの 文「カーテンを しめて いただけますか？ ― ぜんぜん いいですよ。」"],
  [1003,"teacher.segments.1.subtitleJa","ばん ちかい」。","ばん ちかい」。 きょうの 文「そこへの 行きかたを おしえて いただけますか？ ― 歩いて 5分です。」"],
  [1005,"teacher.segments.1.subtitleJa","もらえますか？」","もらえますか？」 きょうの 文「すこし まって いただけますか？ ― ぜんぜん いいですよ。」"],
  [1006,"teacher.segments.1.subtitleJa"," あおいです。」"," あおいです。」 きょうの 文「どんな ものですか？ ― 大きくて あおくて、とってに きいろい リボンが ついて います。」"],
  [1008,"teacher.segments.1.subtitleJa","あたらしいのを！","あたらしいのを！ きょうの 文「時計台が 見える へやは いかがですか？ ― それは いいですね！」"],
  [1012,"teacher.segments.8.subtitleJa","ねがいします。」","ねがいします。」 きょうの 文「なにに なさいますか？ ― フィッシュ・アンド・チップスを おねがいします。」"],
  [1013,"teacher.segments.8.subtitleJa","きな やさしさ！","きな やさしさ！ きょうの 文「なんがいに 行きますか？」「ドアを おさえて いただけますか？ ― もちろん。おさきに どうぞ。」"],
  [1014,"teacher.segments.1.subtitleJa"," ありますか？」"," ありますか？」 きょうの 文「きょうりゅうは どこで 見られますか？ ― サイエンスセンターの 2かいです。」"],
  [1019,"teacher.segments.1.subtitleJa","ぞんじですか？」","ぞんじですか？」 きょうの 文「まどがわの せきに して いただけますか？ ― かしこまりました。」"],
  [1021,"teacher.segments.1.subtitleJa","！」と いおう。","！」と いおう。 きょうの 文「ちえの議事堂へ ようこそ！ ― しょうたい して くれて ありがとう！」"],
  [1024,"teacher.segments.1.subtitleJa","ゅう 十二人。」","ゅう 十二人。」 きょうの 文「ながい やすみじかんが ほしい 生徒は なん人？ ― 二十人ちゅう 十二人。」"],
  [1027,"teacher.segments.1.subtitleJa","したら どう？」","したら どう？」 きょうの 文「じゅんばんに したら どう？ ― それは いい 考えだね。」"],
  [1031,"teacher.segments.1.subtitleJa","ゆうも いおう！","ゆうも いおう！ きょうの 文「あなたに とって いちばん たいせつな けんりは どれ？ ― あんぜんで いる けんり。みんな あんしん したいから。」"],
  [1031,"teacher.segments.7.subtitleJa"," こと だよ。」"," こと だよ。」 きょうの 文「わたしは、あんぜんで いる けんり。みんな あんしん したいから。それに、わたしたちには やくわりも あるよ。」"],
  [1033,"teacher.segments.1.subtitleJa","？」と きこう。","？」と きこう。 きょうの 文「いえでは なんの 係？ ― わたしは せんたくものを たたむ 係です。」"],
  [1034,"teacher.segments.1.subtitleJa","？」と いおう。","？」と いおう。 きょうの 文「こうえんの そうじに さんか しない？ ― いいね。でも 大人と いっしょに いこう。」"],
  [1034,"teacher.segments.19.subtitleJa","く。すばらしい！","く。すばらしい！ きょうの 文「こうえんの そうじに さんか しない？ ― いいね。でも 大人と いっしょに いこう。」"],
  [1035,"teacher.segments.19.subtitleJa","を。すばらしい！","を。すばらしい！ きょうの 文「けんりと やくわりに ついて 話したいと おもいます。 ― どうぞ。きいて いるよ。」"],
  [1037,"teacher.segments.1.subtitleJa","るか きめよう。","るか きめよう。 きょうの 文「地図に なにを のせる？ ― 図書館と 公園を のせよう。」"],
  [1038,"teacher.segments.1.subtitleJa","かくを 出そう。","かくを 出そう。 きょうの 文「花だんに 小さな あそびばを つけたら どう？ ― それなら こうへいだね。」"],
  [1039,"teacher.segments.1.subtitleJa","た」と いおう。","た」と いおう。 きょうの 文「過半数が 地図の 案に とうひょう しました。 ― つまり、はんぶんより おおいと いう こと。」"],
  [1042,"teacher.segments.1.subtitleJa","あん します。」","あん します。」 きょうの 文「くりかえし つかえる ふくろを つかうのは どう？ ― いい 考えだね。ながく つかえるから。」"],
  [1043,"teacher.segments.1.subtitleJa","と おもうよ。」","と おもうよ。」 きょうの 文「しぜんって どういう いみ？ ― 森や 川や 海の ことだよ。」"],
  [1045,"teacher.segments.1.subtitleJa","「いいですよ！」","「いいですよ！」 きょうの 文「いすに 1まいずつ なふだを おいて もらえますか？ ― いいですよ。」"],
  [1045,"teacher.segments.8.subtitleJa"," たのもうね。」"," たのもうね。」 きょうの 文「いすの うえに たたないで もらえるかな？ ― あ、ごめん！ いい 考えだね。」"],
  [1046,"teacher.segments.1.subtitleJa","に さんせい？」","に さんせい？」 きょうの 文「どちらの 書き手も いい りゆうを あげて いる。 ― いちばん いい こたえは その あいだの どこかに あるのかも。」"],
  [1049,"teacher.segments.1.subtitleJa"," して いる。」"," して いる。」 きょうの 文「りょうほうの いけんを きく ことを まなんだ。 ― それに、だきょうあんを 見つける ことも まなんだね。」"],
  [1049,"teacher.segments.7.subtitleJa","を まなんだね！","を まなんだね！ きょうの 文「りょうほうの いけんを きく ことを まなんだ。 ― それに、だきょうあんを 見つける ことも まなんだね。」"],
  [1051,"teacher.segments.19.subtitleJa","てね！ またね！","てね！ またね！ きょうの 文「まるい まどから なにが 見える？ ― どんどん くらく なって いるよ！」「しんかいの みやこへ ようこそ！ ― わあ、ガラスの まちみたい！」"],
  [1052,"teacher.segments.1.subtitleJa","ゆうを いおう。","ゆうを いおう。 きょうの 文「どうして ひかるの？ ― えさを 見つける ため、かくれる ため、なかまと 話す ため。」"],
  [1053,"teacher.segments.7.subtitleJa"," いるんだね！」"," いるんだね！」 きょうの 文「わたしたちは 3,800 メートルに いるんだね。ずっと ふかいね！」"],
  [1054,"teacher.segments.1.subtitleJa","で こたえよう。","で こたえよう。 きょうの 文「どうして つぶれないの？ ― おおくは やわらかい からだで、くうきの ふくろが ないから。」"],
  [1055,"teacher.segments.1.subtitleJa","？」と きこう。","？」と きこう。 きょうの 文「ひとつ おどろきの じじつは、ダイオウイカの 目が おさらくらい 大きい こと。」「それ、どこで 見つけたの？ ― すいぞくかんの ホールの かんばんで よんだよ。」"],
  [1057,"teacher.segments.7.subtitleJa","が しりたい？」","が しりたい？」 きょうの 文「いいたい ことは わかるけど、ウェブサイトは だれでも つくれるよ。オズウィンさんの ポスターにも、だれが かいたか いつも たしかめようと かいて あるよ。」"],
  [1060,"teacher.segments.15.subtitleJa","「さいごに、","「そのあとは なにを するの？ ― さいごに、"],
  [1060,"teacher.segments.16.subtitleJa","「だいたい 3しゅうかん","「どのくらい かかる？ ― だいたい 3しゅうかん"],
  [1074,"teacher.segments.8.subtitleJa","で いくんだって！」","で いくんだって！」 きょうの 文「おおくの ハダカイワシは よる、食べに 上の ほうへ およいで きて、それから また 下へ もどって いく。」"],
  [1075,"teacher.segments.17.subtitleJa","じかんが あります。」","じかんが あります。 ― はい、わたし！」"],
  [1078,"teacher.segments.8.subtitleJa","本で 見つけたよ。」","本で 見つけたよ。」 きょうの 文「どう したら もっと よく なる？ ― よけいな ことばを けして、じじつを くわえよう。」"],
  [1081,"teacher.segments.1.subtitleJa","だれ？」と きこう。","だれ？」と きこう。 きょうの 文「きみは だれ？ ― ぼくは ニブ。この めいろの あんないがかりだよ。」"],
  [1083,"teacher.segments.1.subtitleJa","きいて、こたえよう。","きいて、こたえよう。 きょうの 文「どうして 月は かたちが かわるの？ ― ほんとうは かわらないんだ。」「明るい 半分が どれだけ 見えるかが ちがうんだよ。」"],
  [1084,"teacher.segments.1.subtitleJa","つうてんは なに？」","つうてんは なに？」 きょうの 文「これらの お話の きょうつうてんは なに？ ― どれも まほうの どうぐが 出て くる。」"],
  [1084,"teacher.segments.7.subtitleJa","ン、ぼうし、くつ！」","ン、ぼうし、くつ！」 きょうの 文「お話では、よく 3 かい おなじ ことが おこるね。 ― うん！」"],
  [1085,"teacher.segments.1.subtitleJa"," つかって いおう。"," つかって いおう。 たとえば「どの おしえが いちばん すき？ ― しらない 人にも やさしく。だれだって たすけが ひつような ときが あるから。」"],
  [1085,"teacher.segments.15.subtitleJa","「しらない 人にも やさしく。だれだって たすけが ひつような ときが あるから。」","「どの おしえが いちばん すき？ ― しらない 人にも やさしく。だれだって たすけが ひつような ときが あるから。」"],
  [1090,"teacher.segments.8.subtitleJa","と かいて あるよ。","と かいて あるよ。 きょうの 文「白い ページに ひかる ことばが うかんで くる。」"],
  [1091,"teacher.segments.1.subtitleJa","ere と いうよ！","ere と いうよ！ たとえば「もし きみが ドラゴンなら、どこへ とぶ？ ― いちばん 高い 山へ！」"],
  [1092,"teacher.segments.1.subtitleJa","せたら いいのに。」","せたら いいのに。」 たとえば「なにが できたら いいと 思う？ ― 鳥みたいに とべたら いいのに。」"],
  [1093,"teacher.segments.19.subtitleJa"," きけるね。すごい！"," きけるね。すごい！ きょうの 文「どうして そう するの？ ― ずっと 見て みたかったから。」"],
  [1097,"teacher.segments.8.subtitleJa","行は？ ハクション！","行は？ ハクション！ きょうの 文「どっちの はじまりが いい？ ― 2 つめ。もっと 読みたく なるから。」"],
  [1101,"teacher.segments.7.subtitleJa","させる ためだよ！」","させる ためだよ！」 きょうの 文「声を 小さく して。」"],
  [1102,"teacher.segments.8.subtitleJa","いる 人を 見てね。","いる 人を 見てね。 たとえば「だれが 山を のぼったと 思う？ ― クマ！」"],
  [1103,"teacher.segments.7.subtitleJa","い アイデアだね。」","い アイデアだね。」 きょうの 文「キラキラが おちる ところで、ヒューッ！ みたいな 音の ことばを いれても いいかも。」「やって みるね。」"],
  [1112,"teacher.segments.6.subtitleJa","こうに しあわせ！」","こうに しあわせ！」 きょうの 文「パンケーキ、どう？ ― もう 大よろこび！」"],
  [1116,"teacher.segments.21.subtitleJa"," してね！ またね！"," してね！ またね！ さいごに「それは つらかったね。」「どう したの？ ― フルートが ピーッて なっちゃうの。」「その こと、話して みる？ ― うん、話したい。」"],
  [1121,"teacher.segments.8.subtitleJa","いっしょに いよう。","いっしょに いよう。 きょうの 文「どっちへ いけば いい？ ― 右が いいと 思う。そのほうが あんぜんだから。」「きりが こく なって きた。 ― とまって、いっしょに いよう。」"],
  [1123,"teacher.segments.8.subtitleJa","くて、まなぶ ため。","くて、まなぶ ため。 きょうの 文「きみの 話を きけば よかった。」「ほかに どう できた？ ― さきに きく ことも できたのに。」"],
  [1128,"teacher.segments.1.subtitleJa","ために なります。」","ために なります。」 たとえば「だれが ぬるの？ ― わたしたちが ぬるのを 手つだいます！」"],
  [1129,"teacher.segments.1.subtitleJa","いいよ」と いおう。","いいよ」と いおう。 たとえば「ジュースは いかが？ ― ほんの ひとくち だけ。」「いいえ、けっこうです。 ― いいよ。」"],
  [1129,"teacher.segments.7.subtitleJa","「気に しないで！」","「気に しないで！」 きょうの 文「いいえ、けっこうです。 ― いいよ。」"],
  [1130,"teacher.segments.8.subtitleJa","どりが もどったよ！","どりが もどったよ！ きょうの 文「まどの そとを 見て！」"],
  [1136,"teacher.segments.8.subtitleJa","と きいて みよう。","と きいて みよう。 たとえば「feel blue って どういう いみ？ ― かなしい きもちって いみだよ。」"],
  [1137,"teacher.segments.1.subtitleJa","つたえたかったの。」","つたえたかったの。」 たとえば「だれに 手紙を かいて いるの？ ― ひっこした 友だち。」"],
  [1141,"teacher.segments.1.subtitleJa","すわって いるよ。」","すわって いるよ。」 きょうの 文「ティアゴは どの 大陸から きたの？ ― 南アメリカだよ。」"],
  [1143,"teacher.segments.1.subtitleJa","万人も いるんだ。」","万人も いるんだ。」 きょうの 文「なにが かわったの？ ― いまは 水が 家の ちかくに あるんだ。」"],
  [1144,"teacher.segments.1.subtitleJa","に するべきだよ。」","に するべきだよ。」 たとえば「どんな 本を かりる？ ― 星の 本。」"],
  [1145,"teacher.segments.1.subtitleJa"," して いるんだ。」"," して いるんだ。」 きょうの 文「青い ピンは なにを しめして いるの？ ― きれいな 水を しめして いるよ。」"],
  [1146,"teacher.segments.1.subtitleJa"," たいせつなんだ。」"," たいせつなんだ。」 きょうの 文「にんじんを そだてるのに どれくらい かかるの？ ― 3 か月くらい。」"],
  [1147,"teacher.segments.1.subtitleJa","てて しまうんだ。」","てて しまうんだ。」 きょうの 文「どうして お店は まだ 食べられる 食べものを すてるの？ ― ぴかぴかの りんごしか ほしがらない お客さんも いるから。」"],
  [1147,"teacher.segments.8.subtitleJa","もと トマトだよ。」","もと トマトだよ。」 きょうの 文「あ、なるほど。」"],
  [1148,"teacher.segments.1.subtitleJa","ことも あるんだ。」","ことも あるんだ。」 きょうの 文「はまべで なにを 見つけたの？ ― ペットボトルの ふたと ストローを 見つけたよ。」"],
  [1149,"teacher.segments.1.subtitleJa","いる みたいだね。」","いる みたいだね。」 きょうの 文「この けっかは どういう いみ？ ― もっと 水を せつやく できる と いう ことかも しれない。」"],
  [1150,"teacher.segments.1.subtitleJa","けあう べきだよ。」","けあう べきだよ。」 きょうの 文「のうかの 人の 立場は？ ― どの にんじんも たいせつ。」"],
  [1154,"teacher.segments.14.subtitleJa","夏休みは？」","夏休みは？ ― 家ぞくが 手つだえるかも。」"],
  [1157,"teacher.segments.1.subtitleJa","せつやく できる。」","せつやく できる。」 たとえば「もし みんなが じゅうでんきの プラグを ぬいたら どう なる？ ― もっと エネルギーを せつやく できる。」"],
  [1162,"teacher.segments.6.subtitleJa","わたしの 顔とか！」","わたしの 顔とか！」 きょうの 文「それは ふつうの ことだよ。」"],
  [1162,"teacher.segments.8.subtitleJa","ぶ！」と いえるよ。","ぶ！」と いえるよ。 きょうの 文「はじめる じゅんびは できた？ ― うん。」「ちょっと きんちょう してる けど、だいじょうぶ。」"],
  [1162,"teacher.segments.15.subtitleJa","きて くれて ありがとう。」","きて くれて ありがとう。 ― こちらこそ、うれしいです。」"],
  [1163,"teacher.segments.6.subtitleJa","たなに おけるよ。」","たなに おけるよ。」 きょうの 文「どう やって つかうの？ ― 食べきれなかったら、たなに おけるよ。」"],
  [1164,"teacher.segments.6.subtitleJa","んばんで するよ。」","んばんで するよ。」 きょうの 文「だれが たなの せわを するの？ ― 先生と いっしょに 生徒が じゅんばんで するよ。」"],
  [1168,"teacher.segments.1.subtitleJa","のぞんで います。」","のぞんで います。」 きょうの 文「どう やって はじめる？ ― Dear world で はじめよう。」"],
  [1168,"teacher.segments.6.subtitleJa","れでも わかるよ。」","れでも わかるよ。」 きょうの 文「気に いった！」"],
  [1169,"teacher.segments.1.subtitleJa"," 信じて います。」"," 信じて います。」 きょうの 文「ここで なにを まなんだ？ ― ちがう 考えが あると、けいかくが もっと よく なると まなんだよ。」"],
  [1170,"teacher.segments.1.subtitleJa","ところに できる。」","ところに できる。」 たとえば「みらいへの ねがいは なに？ ― どの 子も 学校に いけると いいな。」"],
  [1171,"teacher.segments.6.subtitleJa","かがやきつづけて！」","かがやきつづけて！」 きょうの 文「草は ぎんいろで、光が ホタルみたいに うかんで いる！」"],
  [1174,"teacher.segments.15.subtitleJa","ん すきだったよ。」","ん すきだったよ。」 きょうの 文「ひかる 魚が すごかった。」"],
  [1176,"teacher.segments.8.subtitleJa"," りゆうを いおう。"," りゆうを いおう。 たとえば「これは ワールド 37 で わたしが かいた お話です。」「どうして それを えらんだの？ ― がんばって かいたし、みんなが とても 気に いって くれたから。」"],
  [1181,"teacher.segments.17.subtitleJa","およぐのが すき。」","およぐのが すき。」 きょうの 文「しゅうまつは いつも プールに いくよ。」"],
  [1182,"teacher.segments.16.subtitleJa","「木の 下で 本を 読んで います。」","「女の子は なにを して いますか？ ― 木の 下で 本を 読んで います。」"],
  [1182,"teacher.segments.17.subtitleJa"," あげて います。」"," あげて います。」 きょうの 文「たこを あげて いる 子どもは なん人？ ― 2 人 います。」"],
  [1185,"teacher.segments.8.subtitleJa","トは おわりです。」","トは おわりです。」 きょうの 文「この 文章を こえに 出して 読んで ください。 ― はい。」"],
  [1186,"teacher.segments.17.subtitleJa","を しりたいから。」","を しりたいから。」 きょうの 文「どうして 外国に いきたいの？ ― ほかの 国の ぶんかを しりたいから。」"],
  [1187,"teacher.segments.17.subtitleJa","「たぶん せは たかく なるけど、おんがくは ずっと すきだと 思う。」","「どんな 人に なって いると 思う？ ― たぶん せは たかく なるけど、おんがくは ずっと すきだと 思う。」"],
  [1188,"teacher.segments.16.subtitleJa","「英語を つかって、ほかの 国の 本を 読みたい。」","「英語を どう つかいたい？ ― 英語を つかって、ほかの 国の 本を 読みたい。」"],
  [1191,"teacher.segments.8.subtitleJa","読んで くれて ありがとう。」","読んで くれて ありがとう。 ― どういたしまして。」「たのしかった！」"],
  [1194,"teacher.segments.15.subtitleJa","んこきゅう して。」","んこきゅう して。」 きょうの 文「すごく きんちょう する。 ― きんちょう しても だいじょうぶ。」"],
  [1196,"teacher.segments.8.subtitleJa","ふねで いったの！」","ふねで いったの！」 きょうの 文「わくわく する お話だね。」「それから どう なったの？ ― おしゃべりする 鳥で いっぱいの しまへ ふねで いったの！」"],
  [1197,"teacher.segments.8.subtitleJa","話は どう おわる？","話は どう おわる？ きょうの 文「それから どう なった？ ― みんなは ちずに そって、ワールドから ワールドへ すすみました。」"],
  [1197,"teacher.segments.15.subtitleJa","「みんなは ちずに そって、ワールドから ワールドへ すすみました。」","「それから どう なったの？ ― みんなは ちずに そって、ワールドから ワールドへ すすみました。」"],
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
