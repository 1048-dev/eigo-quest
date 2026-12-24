// ループ 208: QA で 見つけた ないようの なおし（2かい うごかしても おなじ）
// node scripts/loop208-content.mjs [--dry]
// つくりかた: node .tmp/build208.mjs（.tmp/qa208a・qa208b・qa208c の 案から）
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DRY = process.argv.includes("--dry");
const W = (n) => `content/curriculum/worlds/world-${String(n).padStart(2, "0")}.json`;
const RP = (n) => `scripts/roleplay/world-${String(n).padStart(2, "0")}.ts`;

/** ロールプレイ: [world, lesson, from, to] */
export const RP_OPS = [];

/** レッスン いがいの JSON: [file, from（1か所だけ）, to] */
export const FILE_OPS = [];

/** レッスン まるごと: [lesson, from, to] */
export const DEEP_OPS = [];

/** 会話（conversation.lines）に 1ぎょう いれる: [lesson, index, line] */
export const LINE_INSERTS = [];

/** ループ 207 の のこり: こたえの だんで「Great ears!」「Great memory!」「Sharp eyes!」「よく きけたね」と きめつけない（1〜3年 ＋ L857／L902／L926／L929／L728・58 だん）・L1005 黒板 */
export const OPS_LEFTOVER = [
  [8,"teacher.segments.19.say","よく きいて いたね、すごい！","よく きけたかな？"],
  [8,"teacher.segments.19.subtitleJa","よく きいて いたね！","よく きけたかな？"],
  [30,"teacher.segments.16.say","さすが、ワールド1 マスター！","あたったら、ワールド1 マスター！"],
  [30,"teacher.segments.16.subtitleJa","さすが！","あたったら マスター！"],
  [34,"teacher.segments.17.say","よく わかったね！","わかったかな？"],
  [34,"teacher.segments.17.subtitleJa","よく わかったね！","わかったかな？"],
  [43,"teacher.segments.17.say","よく みつけたね。Good eyes!","Did you find it? みつけられたかな？"],
  [43,"teacher.segments.17.subtitleEn","Good eyes!","Did you find it?"],
  [43,"teacher.segments.17.subtitleJa","よく みつけたね！","みつけられたかな？"],
  [55,"teacher.segments.17.say","You did it!","Did you get it?"],
  [55,"teacher.segments.17.subtitleEn","You did it!","Did you get it?"],
  [55,"teacher.segments.17.subtitleJa","できたね！","あたったかな？"],
  [60,"teacher.segments.17.say","さすが、ワールド2 マスター！","あたったら、ワールド2 マスター！"],
  [60,"teacher.segments.17.subtitleJa","さすが！","あたったら マスター！"],
  [82,"teacher.segments.19.say","おすし だね。リコちゃんの ことば、ちゃんと きけたね。You're a super listener!","おすし だね。Did you hear it? リコちゃんの ことば、きけたかな？"],
  [82,"teacher.segments.19.subtitleEn","You're a super listener!","Did you hear it?"],
  [82,"teacher.segments.19.subtitleJa","よく きいて いたね！","リコちゃんの ことば、きけたかな？"],
  [86,"teacher.segments.19.say","Wonderful ears!","Did you hear it?"],
  [86,"teacher.segments.19.subtitleEn","Wonderful ears!","Did you hear it?"],
  [86,"teacher.segments.19.subtitleJa","よく きけたね！","よく きけたかな？"],
  [108,"teacher.segments.19.say","Great ears!","Did you hear it?"],
  [108,"teacher.segments.19.subtitleEn","Great ears!","Did you hear it?"],
  [108,"teacher.segments.19.subtitleJa","みみが いいね！","よく きけたかな？"],
  [119,"teacher.segments.18.say","Good listening!","Did you hear it?"],
  [119,"teacher.segments.18.subtitleEn","Good listening!","Did you hear it?"],
  [119,"teacher.segments.18.subtitleJa","よく きいてたね！","よく きけたかな？"],
  [148,"teacher.segments.20.subtitleJa","さすが！","すごいね！"],
  [161,"teacher.segments.19.say","よく わかったね。You're amazing!","わかったかな？"],
  [161,"teacher.segments.19.subtitleEn","It's the gym! Yes! You're amazing!","It's the gym! Yes!"],
  [161,"teacher.segments.19.subtitleJa","よく わかったね。すごい！","わかったかな？"],
  [166,"teacher.segments.19.say","Good listening!","Did you hear it?"],
  [166,"teacher.segments.19.subtitleEn","Good listening!","Did you hear it?"],
  [166,"teacher.segments.19.subtitleJa","よく きいてたね！","よく きけたかな？"],
  [170,"teacher.segments.19.say","You did it!","Did you get it?"],
  [170,"teacher.segments.19.subtitleEn","You did it!","Did you get it?"],
  [170,"teacher.segments.19.subtitleJa","やったね！","あたったかな？"],
  [172,"teacher.segments.19.say","Wonderful listening!","Did you hear it?"],
  [172,"teacher.segments.19.subtitleEn","Wonderful listening!","Did you hear it?"],
  [172,"teacher.segments.19.subtitleJa","よく きけたね！","よく きけたかな？"],
  [176,"teacher.segments.19.say","Super listening!","Did you hear it?"],
  [176,"teacher.segments.19.subtitleEn","Super listening!","Did you hear it?"],
  [176,"teacher.segments.19.subtitleJa","よく きけたね！","よく きけたかな？"],
  [191,"teacher.segments.19.say","Great listening!","Did you hear it?"],
  [191,"teacher.segments.19.subtitleEn","Great listening!","Did you hear it?"],
  [191,"teacher.segments.19.subtitleJa","よく きけたね！","よく きけたかな？"],
  [207,"teacher.segments.19.say","Great memory!","Did you remember?"],
  [207,"teacher.segments.19.say","よく おぼえてたね！","おぼえて いたかな？"],
  [207,"teacher.segments.19.subtitleEn","Great memory!","Did you remember?"],
  [207,"teacher.segments.19.subtitleJa","よく おぼえてたね！","おぼえて いたかな？"],
  [213,"teacher.segments.19.say","Good ears!","Did you hear it?"],
  [213,"teacher.segments.19.subtitleEn","Good ears!","Did you hear it?"],
  [213,"teacher.segments.19.subtitleJa","いい みみ！","よく きけたかな？"],
  [244,"teacher.segments.19.say","Great listening!","Did you hear it?"],
  [244,"teacher.segments.19.subtitleEn","Great listening!","Did you hear it?"],
  [244,"teacher.segments.19.subtitleJa","よく きけたね！","よく きけたかな？"],
  [250,"teacher.segments.19.say","Great ears!","Did you hear it?"],
  [250,"teacher.segments.19.subtitleEn","Great ears!","Did you hear it?"],
  [250,"teacher.segments.19.subtitleJa","よく きけたね！","よく きけたかな？"],
  [252,"teacher.segments.19.say","why で わけを きけたね。","why で わけを きけるね。"],
  [252,"teacher.segments.19.subtitleJa","why で わけを きけたね。","why で わけを きけるね。"],
  [260,"teacher.segments.19.say","Great listener!","Be a great listener!"],
  [260,"teacher.segments.19.subtitleEn","Great listener!","Be a great listener!"],
  [260,"teacher.segments.19.subtitleJa","すてきな ききて！","すてきな ききてに なろう！"],
  [282,"teacher.segments.19.say","Great listening!","Did you hear it?"],
  [282,"teacher.segments.19.subtitleEn","Great listening!","Did you hear it?"],
  [282,"teacher.segments.19.subtitleJa","よく きいてたね！","よく きけたかな？"],
  [287,"teacher.segments.19.say","You know your flavors! あじの はかせ！","Flavors are fun! あじの はかせに なろう！"],
  [287,"teacher.segments.19.subtitleEn","You know your flavors!","Flavors are fun!"],
  [287,"teacher.segments.19.subtitleJa","あじが よく わかってるね！ あじの はかせ！","あじって おもしろいね！ あじの はかせに なろう！"],
  [299,"teacher.segments.19.say","Wonderful ears!","Did you hear it?"],
  [299,"teacher.segments.19.subtitleEn","Wonderful ears!","Did you hear it?"],
  [299,"teacher.segments.19.subtitleJa","すばらしい みみ！","よく きけたかな？"],
  [302,"teacher.segments.19.say","Fantastic ears!","Did you hear it?"],
  [302,"teacher.segments.19.subtitleEn","Fantastic ears!","Did you hear it?"],
  [302,"teacher.segments.19.subtitleJa","すばらしい みみだね！","よく きけたかな？"],
  [304,"teacher.segments.19.say","Great listening!","Did you hear it?"],
  [304,"teacher.segments.19.subtitleEn","Great listening!","Did you hear it?"],
  [304,"teacher.segments.19.subtitleJa","よく きけたね！","よく きけたかな？"],
  [306,"teacher.segments.19.say","Sharp eyes!","Did you see it?"],
  [306,"teacher.segments.19.subtitleEn","Sharp eyes!","Did you see it?"],
  [306,"teacher.segments.19.subtitleJa","よく みてるね！","よく みえたかな？"],
  [324,"teacher.segments.19.say","You know your sight words! ばっちり！","Do you know your sight words? あたったら ばっちり！"],
  [324,"teacher.segments.19.subtitleEn","You know your sight words!","Do you know your sight words?"],
  [324,"teacher.segments.19.subtitleJa","サイトワード、よく わかってるね！ ばっちり！","サイトワード、わかったかな？ あたったら ばっちり！"],
  [326,"teacher.segments.19.say","You're a speech pro! さすが！","You can be a speech pro! スピーチの プロに なれるね！"],
  [326,"teacher.segments.19.subtitleEn","You're a speech pro!","You can be a speech pro!"],
  [326,"teacher.segments.19.subtitleJa","スピーチの プロだね！ さすが！","スピーチの プロに なれるね！"],
  [329,"teacher.segments.19.say","Super ears! いい みみ！","Did you hear it? よく きけたかな？"],
  [329,"teacher.segments.19.subtitleEn","Super ears!","Did you hear it?"],
  [329,"teacher.segments.19.subtitleJa","すごい みみ！ いい みみ！","よく きけたかな？"],
  [341,"teacher.segments.19.say","Great listening! よく できたね！","Did you hear it? よく きけたかな？"],
  [341,"teacher.segments.19.subtitleEn","Great listening!","Did you hear it?"],
  [341,"teacher.segments.19.subtitleJa","よく きけたね！ よく できたね！","よく きけたかな？"],
  [350,"teacher.segments.19.say","Superstar answer! さすが！","Superstar answer! まねして みてね！"],
  [350,"teacher.segments.19.subtitleJa","スーパースターの こたえ！ さすが！","スーパースターの こたえ！ まねして みてね！"],
  [379,"teacher.segments.19.say","You caught the right answer!","Did you catch the right answer?"],
  [379,"teacher.segments.19.subtitleEn","You caught the right answer!","Did you catch the right answer?"],
  [379,"teacher.segments.19.subtitleJa","ただしい こたえを つかまえたね！","ただしい こたえを つかまえたかな？"],
  [387,"teacher.segments.17.say","Super listening!","Did you hear it?"],
  [387,"teacher.segments.17.subtitleEn","Super listening!","Did you hear it?"],
  [387,"teacher.segments.17.subtitleJa","よく きけたね！","よく きけたかな？"],
  [403,"teacher.segments.19.say","Fantastic ears!","Did you hear it?"],
  [403,"teacher.segments.19.subtitleEn","Fantastic ears!","Did you hear it?"],
  [403,"teacher.segments.19.subtitleJa","すばらしい みみ！","よく きけたかな？"],
  [409,"teacher.segments.19.say","Great listening!","Did you hear it?"],
  [409,"teacher.segments.19.subtitleEn","Great listening!","Did you hear it?"],
  [409,"teacher.segments.19.subtitleJa","よく きけたね！","よく きけたかな？"],
  [413,"teacher.segments.19.say","Your ears are amazing!","Did you hear it?"],
  [413,"teacher.segments.19.subtitleEn","Your ears are amazing!","Did you hear it?"],
  [413,"teacher.segments.19.subtitleJa","みんなの みみ、すごい！","よく きけたかな？"],
  [427,"teacher.segments.19.say","Great eyes!","Did you see it?"],
  [427,"teacher.segments.19.subtitleEn","Great eyes!","Did you see it?"],
  [427,"teacher.segments.19.subtitleJa","よく みてたね！","よく みえたかな？"],
  [453,"teacher.segments.19.say","Super sharp eyes!","Did you see it?"],
  [453,"teacher.segments.19.subtitleEn","Super sharp eyes!","Did you see it?"],
  [453,"teacher.segments.19.subtitleJa","するどい め だね！","よく みえたかな？"],
  [472,"teacher.segments.18.say","Super listening!","Did you hear it?"],
  [472,"teacher.segments.18.subtitleEn","Super listening!","Did you hear it?"],
  [472,"teacher.segments.18.subtitleJa","よく きけたね！","よく きけたかな？"],
  [483,"teacher.segments.18.say","Great memory!","Did you remember?"],
  [483,"teacher.segments.18.subtitleEn","Great memory!","Did you remember?"],
  [483,"teacher.segments.18.subtitleJa","よく おぼえてたね！","おぼえて いたかな？"],
  [497,"teacher.segments.19.say","Great spelling!","Did you get it?"],
  [497,"teacher.segments.19.subtitleEn","Great spelling!","Did you get it?"],
  [497,"teacher.segments.19.subtitleJa","よく わかったね！","わかったかな？"],
  [498,"teacher.segments.19.say","Super eyes!","Did you see it?"],
  [498,"teacher.segments.19.subtitleEn","Super eyes!","Did you see it?"],
  [498,"teacher.segments.19.subtitleJa","すごい め！","よく みえたかな？"],
  [519,"teacher.segments.18.say","Great listening!","Did you hear it?"],
  [519,"teacher.segments.18.subtitleEn","Great listening!","Did you hear it?"],
  [519,"teacher.segments.18.subtitleJa","よく きいてたね！","よく きけたかな？"],
  [533,"teacher.segments.18.say","Sharp eyes, detective!","Did you see it, detective?"],
  [533,"teacher.segments.18.subtitleEn","Sharp eyes, detective!","Did you see it, detective?"],
  [533,"teacher.segments.18.subtitleJa","するどい め だね、たんていさん！","よく みえたかな、たんていさん？"],
  [571,"teacher.segments.19.say","Great ears!","Did you hear it?"],
  [571,"teacher.segments.19.subtitleEn","Great ears!","Did you hear it?"],
  [571,"teacher.segments.19.subtitleJa","いい みみ だね！","よく きけたかな？"],
  [584,"teacher.segments.19.say","Great listening!","Did you hear it?"],
  [584,"teacher.segments.19.subtitleEn","Great listening!","Did you hear it?"],
  [584,"teacher.segments.19.subtitleJa","よく きいてたね！","よく きけたかな？"],
  [591,"teacher.segments.19.say","Super listening!","Did you hear it?"],
  [591,"teacher.segments.19.subtitleEn","Super listening!","Did you hear it?"],
  [591,"teacher.segments.19.subtitleJa","よく きけたね！","よく きけたかな？"],
  [596,"teacher.segments.19.say","Great memory!","Did you remember?"],
  [596,"teacher.segments.19.subtitleEn","Great memory!","Did you remember?"],
  [596,"teacher.segments.19.subtitleJa","よく おぼえてた！","おぼえて いたかな？"],
  [631,"teacher.segments.19.subtitleJa","じょうずに きけたね！","いい しつもんだね！"],
  [728,"teacher.segments.19.say","You're so brave!","Nothing to be scared of!"],
  [728,"teacher.segments.19.subtitleEn","You're so brave!","Nothing to be scared of!"],
  [728,"teacher.segments.19.subtitleJa","とても ゆうきが あるね！","こわく ないね！"],
  [857,"teacher.segments.19.say","Super listening!","Did you hear it?"],
  [857,"teacher.segments.19.subtitleEn","Super listening!","Did you hear it?"],
  [857,"teacher.segments.19.subtitleJa","よく きけたね！","よく きけたかな？"],
  [902,"teacher.segments.19.say","Great listening!","Did you hear it?"],
  [902,"teacher.segments.19.subtitleEn","Great listening!","Did you hear it?"],
  [902,"teacher.segments.19.subtitleJa","よく きけたね！","よく きけたかな？"],
  [926,"teacher.segments.19.say","Smart reading!","Did you get it?"],
  [926,"teacher.segments.19.subtitleEn","Smart reading!","Did you get it?"],
  [926,"teacher.segments.19.subtitleJa","よく よめたね！","よめたかな？"],
  [929,"teacher.segments.19.say","Great memory!","Did you remember?"],
  [929,"teacher.segments.19.subtitleEn","Great memory!","Did you remember?"],
  [929,"teacher.segments.19.subtitleJa","よく おぼえて いたね！","おぼえて いたかな？"],
  [1005,"teacher.segments.7.slide.items",null,["Would you mind waiting a moment?","Not at all.","Here you are, a yellow one. Please bring it back before you check out."]],
];

/** ランダム 25 レッスン（L1131／L1140／L836／L747／L743 黒板と 声・L9／L19／L218 字幕の 名前・L38 字幕） */
export const OPS_RANDOM = [
  [1131,"teacher.segments.6.slide.items",null,["I look up to my aunt because she's so patient.","She never got annoyed when I fell off my bike."]],
  [1131,"teacher.segments.7.slide.items",null,["I look up to my grandpa. He's really creative. He made a bird feeder out of an old teapot!","I look up to Puff!"]],
  [1140,"teacher.segments.6.slide.items",null,["Who wants to share what they learned? ― I do! I learned to say sorry.","I learned to listen first."]],
  [836,"teacher.segments.6.slide.items",null,["I'm writing to Leo. How should I start?","Try this. Dear friend, thank you for sharing your culture with me.","I enjoyed learning about your school."]],
  [836,"teacher.segments.7.slide.items",null,["Don't forget the ending. Please write back soon.","Dear Mateo, thank you for the piñata game. Let's play again!"]],
  [747,"teacher.segments.7.slide.items",null,["Look at the clock next to the door. The clock has no hands.","The cat is drinking tea, and the cup is upside down!"]],
  [747,"teacher.segments.8.slide.items",null,["In the top right corner, there's a fish in the tree!","In the bottom left corner, the girl has two left shoes!"]],
  [743,"teacher.segments.7.slide.items",null,["Are you sure?","Yes. We were at the waterfall together at three o'clock.","Then it can't be Pip, either."]],
  [9,"teacher.segments.6.subtitleJa","「かくれんぼ しよう！」「いいよ！","リコちゃん「かくれんぼ しよう！」 ハルくん「いいよ！"],
  [19,"teacher.segments.5.subtitleJa",null,"せんせい「おはよう！ パン？ ごはん？」 ハルくん「パンを ください。」 せんせい「はい、どうぞ。」 ハルくん「ありがとう！ ミルクを ください。」 せんせい「はい、どうぞ。」"],
  [218,"teacher.segments.6.subtitleJa","ちょっと たりない。「アイスクリームは いくら？」「300えんです。」","ちょっと たりない。ビリモ「アイスクリームは いくら？」 リコちゃん「300えんです。」"],
  [38,"teacher.segments.15.subtitleEn","What do you want? vanilla, melon. please","What do you want? Vanilla? Melon? ～, please."],
];

/** あたらしい みかた: ひとりで できない きょうしつの さしず（となりの 人・partner・ペア → せんせい／ビリモ／おうちの 人／エアー・24 だん） */
export const OPS_SUB = [
  [354,"teacher.segments.11.say","となりの ひとに きいてね。","おうちの ひとか、ビリモに きいてね。"],
  [354,"teacher.segments.11.subtitleJa","となりの ひとに きいてね。","おうちの ひとか、ビリモに きいてね。"],
  [85,"teacher.segments.11.say","あるいて、ともだちの ところへ いこう。","おうちの ひとや ビリモに きいても いいよ。"],
  [85,"teacher.segments.11.subtitleJa","Ask a friend.（ともだちに きいて）。","Ask a friend.（ともだちに きいて）。おうちの ひとや ビリモでも いいよ。"],
  [445,"teacher.segments.11.say","Then, read it to your friend. Hold","Then, read it to your friend, or to me! Hold"],
  [445,"teacher.segments.11.subtitleEn","Then, read it to your friend. Hold","Then, read it to your friend, or to me! Hold"],
  [445,"teacher.segments.11.subtitleJa","それから ともだちに よんで あげて。","それから ともだちか、せんせいに よんで あげて。"],
  [506,"teacher.segments.11.say","Now, ask a friend. Turn and hold out your hand.","Now, ask a friend, or ask me! Hold out your hand."],
  [506,"teacher.segments.11.subtitleEn","Now, ask a friend. Turn and hold out your hand.","Now, ask a friend, or ask me! Hold out your hand."],
  [506,"teacher.segments.11.subtitleJa","つぎは ともだちに きいて。となりを むいて てを さしだして。","つぎは ともだちか、せんせいに きいて。てを さしだして。"],
  [657,"teacher.segments.12.say","Now tell your ending to a partner.","Now tell your ending to a partner, or to me!"],
  [657,"teacher.segments.12.subtitleEn","Now tell your ending to a partner.","Now tell your ending to a partner, or to me!"],
  [657,"teacher.segments.12.subtitleJa","こんどは ペアの ひとに おわりかたを","こんどは ペアの ひとか、せんせいに おわりかたを"],
  [650,"teacher.segments.12.say","Now show the map to a partner. Ta-da!","Now show the map to a partner, or to me! Ta-da!"],
  [650,"teacher.segments.12.subtitleEn","Now show the map to a partner. Ta-da!","Now show the map to a partner, or to me! Ta-da!"],
  [650,"teacher.segments.12.subtitleJa","さあ、ペアの 人に ちずを みせて。","さあ、ペアの 人か、せんせいに ちずを みせて。"],
  [665,"teacher.segments.12.say","Now, show your notebook to a friend. Ta-da!","Now, show your notebook to a friend, or to me! Ta-da!"],
  [665,"teacher.segments.12.subtitleEn","Now, show your notebook to a friend. Ta-da!","Now, show your notebook to a friend, or to me! Ta-da!"],
  [665,"teacher.segments.12.subtitleJa","つぎは ともだちに ノートを みせて。","つぎは ともだちか、せんせいに ノートを みせて。"],
  [263,"teacher.segments.0.say","Grab a partner! ペアで えにっきの","Practice with me! せんせいと いっしょに えにっきの"],
  [263,"teacher.segments.0.subtitleEn","Grab a partner!","Practice with me!"],
  [263,"teacher.segments.0.subtitleJa","ペアを くんでね！ ペアで えにっきの","せんせいと いっしょに れんしゅう しよう！ えにっきの"],
  [102,"teacher.segments.13.say","となりの ひとに こそこそ。","ちいさな こえで こそこそ。"],
  [95,"teacher.segments.11.say","となりの ひとと、カードを とりかえっこ。","となりの ひとと、カードを とりかえっこ。ひとりなら エアーで いいよ。"],
  [95,"teacher.segments.11.subtitleJa","となりの ひとと とりかえっこ。","となりの ひとと とりかえっこ。ひとりなら エアーで いいよ。"],
  [88,"teacher.segments.12.say","となりの ほうを むいて にっこり。","ともだちか、せんせいの ほうを むいて にっこり。"],
  [88,"teacher.segments.12.subtitleJa","（ともだちの ほうを むいて）","（ともだちか、せんせいの ほうを むいて）"],
  [195,"teacher.segments.12.say","となりを むいて、にっこり！","ひとりなら せんせいを むいて、にっこり！"],
  [195,"teacher.segments.12.subtitleJa","チーズ！ となりを むいて、にっこり！","チーズ！ ひとりなら せんせいを むいて、にっこり！"],
  [334,"teacher.segments.11.say","Say hi! となりを むいて。","Say hi! ひとりなら せんせいに あいさつ してね。"],
  [334,"teacher.segments.11.subtitleJa","あいさつ！ となりを むいて。","あいさつ！ ひとりなら せんせいに あいさつ してね。"],
  [851,"teacher.segments.11.say","Now turn to a friend and open your hand.","Now turn to a friend and open your hand. No friend nearby? Turn to me!"],
  [851,"teacher.segments.11.subtitleEn","Now turn to a friend and open your hand.","Now turn to a friend and open your hand. No friend nearby? Turn to me!"],
  [851,"teacher.segments.11.subtitleJa","てのひらを むけて。","てのひらを むけて。ちかくに いなければ、せんせいの ほうを むいてね！"],
  [969,"teacher.segments.12.say","Now give a thumbs-up to your partner. Good","Now give a thumbs-up to your partner, or to me! Good"],
  [969,"teacher.segments.12.subtitleEn","Now give a thumbs-up to your partner. Good","Now give a thumbs-up to your partner, or to me! Good"],
  [969,"teacher.segments.12.subtitleJa","こんどは となりの ひとに いいねの ポーズ。","こんどは となりの ひとか、せんせいに いいねの ポーズ。"],
  [307,"teacher.segments.12.say","となりの ひとと ハイタッチ！","ひとりなら がめんの せんせいと ハイタッチ！"],
  [307,"teacher.segments.12.subtitleJa","となりの ひとと ハイタッチ！","ひとりなら がめんの せんせいと ハイタッチ！"],
  [310,"teacher.segments.12.say","となりの ひとと あくしゅ。","ひとりなら エアーで あくしゅ しても いいよ。"],
  [310,"teacher.segments.12.subtitleJa","となりの ひとと あくしゅ。","ひとりなら エアーで あくしゅ しても いいよ。"],
  [1043,"teacher.segments.12.say","Now shake hands with your partner!","Now shake hands with your partner, or with me!"],
  [1043,"teacher.segments.12.subtitleEn","Now shake hands with your partner!","Now shake hands with your partner, or with me!"],
  [1043,"teacher.segments.12.subtitleJa","こんどは あいてと あくしゅ！","こんどは あいてか、せんせいと あくしゅ！"],
  [1165,"teacher.segments.12.say","Shake hands with the delegate next to you! Now","Shake hands with the delegate next to you! Alone? Shake hands in the air! Now"],
  [1165,"teacher.segments.12.subtitleEn","Shake hands with the delegate next to you! Now","Shake hands with the delegate next to you! Alone? Shake hands in the air! Now"],
  [1165,"teacher.segments.12.subtitleJa","となりの 代表の 人と あくしゅ！","となりの 代表の 人と あくしゅ！ ひとりなら エアーで あくしゅ！"],
  [200,"teacher.segments.11.say","となりに たって、ダンスを みせて！","ひとりなら ぬいぐるみの となりでも いいよ。ダンスを みせて！"],
  [200,"teacher.segments.11.subtitleJa","エイト！ となりに たって、ダンスを みせて！","エイト！ ひとりなら ぬいぐるみの となりでも いいよ。ダンスを みせて！"],
  [743,"teacher.segments.11.say","Now stand next to your friend.","Now stand next to your friend. No friend nearby? Stand next to a toy!"],
  [743,"teacher.segments.11.subtitleEn","Now stand next to your friend.","Now stand next to your friend. No friend nearby? Stand next to a toy!"],
  [743,"teacher.segments.11.subtitleJa","こんどは ともだちの となりに たって。","こんどは ともだちの となりに たって。ちかくに いなければ、おもちゃの となりでも いいよ！"],
  [1028,"teacher.segments.12.say","Slowly, together.","Slowly, together. Alone? Pretend a friend is with you!"],
  [1028,"teacher.segments.12.subtitleEn","Slowly, together.","Slowly, together. Alone? Pretend a friend is with you!"],
  [1028,"teacher.segments.12.subtitleJa","ゆっくり、いっしょに。","ゆっくり、いっしょに。ひとりなら、友だちが いる つもりで。"],
  [981,"teacher.segments.11.say","Carry a heavy box with a partner. Now","Carry a heavy box with a partner. Alone? Pretend I'm helping! Now"],
  [981,"teacher.segments.11.subtitleEn","Carry a heavy box with a partner. Now","Carry a heavy box with a partner. Alone? Pretend I'm helping! Now"],
  [981,"teacher.segments.11.subtitleJa","おもい はこを ともだちと いっしょに はこんで。","おもい はこを ともだちと いっしょに はこんで。ひとりなら、せんせいと いっしょの つもりで。"],
  [1024,"teacher.segments.12.say","Now change seats with a friend!","Now change seats with a friend! Alone? Just move to a new spot!"],
  [1024,"teacher.segments.12.subtitleEn","Now change seats with a friend!","Now change seats with a friend! Alone? Just move to a new spot!"],
  [1024,"teacher.segments.12.subtitleJa","こんどは 友だちと せきを かわって！","こんどは 友だちと せきを かわって！ ひとりなら、べつの ばしょに うごいてね。"],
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
