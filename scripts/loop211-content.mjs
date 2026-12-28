// ループ 211: QA で 見つけた ないようの なおし（2かい うごかしても おなじ）
// node scripts/loop211-content.mjs [--dry]
// つくりかた: node .tmp/build211.mjs（.tmp/qa211a・qa211b・qa211c の 案から）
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

/** ループ 210 の のこり: s0 の Good morning → Hello（おはなしに あさの 場面が ない もの）・L1155 s6・L981 s6 */
export const OPS_LEFT = [
  [93,"teacher.segments.0.say","Good morning","Hello"],
  [93,"teacher.segments.0.subtitleEn","Good morning","Hello"],
  [93,"teacher.segments.0.subtitleJa","おはよう","こんにちは"],
  [112,"teacher.segments.0.say","Good morning","Hello"],
  [112,"teacher.segments.0.subtitleEn","Good morning","Hello"],
  [112,"teacher.segments.0.say","おはよう","こんにちは"],
  [112,"teacher.segments.0.subtitleJa","おはよう","こんにちは"],
  [118,"teacher.segments.0.say","Good morning","Hi"],
  [118,"teacher.segments.0.subtitleEn","Good morning","Hi"],
  [118,"teacher.segments.0.subtitleJa","おはよう","やあ"],
  [153,"teacher.segments.0.say","Good morning","Hello"],
  [153,"teacher.segments.0.subtitleEn","Good morning","Hello"],
  [153,"teacher.segments.0.subtitleJa","おはよう","こんにちは"],
  [176,"teacher.segments.0.say","Good morning","Hello"],
  [176,"teacher.segments.0.subtitleEn","Good morning","Hello"],
  [176,"teacher.segments.0.subtitleJa","おはよう","こんにちは"],
  [183,"teacher.segments.0.say","Good morning","Hello"],
  [183,"teacher.segments.0.subtitleEn","Good morning","Hello"],
  [183,"teacher.segments.0.subtitleJa","おはよう","こんにちは"],
  [191,"teacher.segments.0.say","Good morning","Hello"],
  [191,"teacher.segments.0.subtitleEn","Good morning","Hello"],
  [191,"teacher.segments.0.subtitleJa","おはよう","こんにちは"],
  [213,"teacher.segments.0.say","Good morning","Hello"],
  [213,"teacher.segments.0.subtitleEn","Good morning","Hello"],
  [213,"teacher.segments.0.subtitleJa","おはよう","こんにちは"],
];

/** ランダム 25 レッスン（こたえの だん 16・黒板 17・L455／L1063 s0） */
export const OPS_RANDOM = [
  [69,"teacher.segments.19.say","Excellent!","Did you get it?"],
  [69,"teacher.segments.19.subtitleEn","Excellent!","Did you get it?"],
  [69,"teacher.segments.19.subtitleJa","すばらしい！","あたったかな？"],
  [71,"teacher.segments.18.say","Great job!","Did you get it?"],
  [71,"teacher.segments.18.subtitleEn","Great job!","Did you get it?"],
  [71,"teacher.segments.18.subtitleJa","よく できたね。","あたったかな？"],
  [224,"teacher.segments.19.say","Super answer!","Did you get it?"],
  [224,"teacher.segments.19.subtitleEn","Super answer!","Did you get it?"],
  [224,"teacher.segments.19.subtitleJa","すごい こたえ！","あたったかな？"],
  [1125,"teacher.segments.17.slide.items",null,["Find a solution.","Calm down."]],
];

/** あたらしい みかた: きまった 声が 子どもの こえを きいた／すがたを 見たと いう（フォニックス 14・tpr 8・wrap 2・1年の 字幕 5・こたえ 2） */
export const OPS_HEARD = [
  [10,"teacher.segments.4.say","じょうずに なってきたね！","さいごまで いえたかな？"],
  [20,"teacher.segments.7.say","ぜんぶ よめたね！","ぜんぶ よめたかな？"],
  [55,"teacher.segments.7.say","ほら、もう えいごの ぶんが よめたね。","ほら、もう えいごの ぶんに なったよ。"],
  [91,"teacher.segments.8.say","じょうずに うたえたね。","たのしく うたえたかな？"],
  [91,"teacher.segments.8.subtitleJa","じょうずに うたえたね。","たのしく うたえたかな？"],
  [80,"teacher.segments.10.say","You look great!","I bet you look great!"],
  [80,"teacher.segments.10.subtitleEn","You look great!","I bet you look great!"],
  [80,"teacher.segments.10.subtitleJa","まわって！ すてき！","まわって！ きっと すてき！"],
  [132,"teacher.segments.13.say","じょうずに ねてるね。","ぐっすり ねてね。"],
  [132,"teacher.segments.13.subtitleJa","じょうずに ねてるね！","ぐっすり ねてね！"],
  [108,"teacher.segments.13.say","Great job freezing!","Can you freeze like a statue?"],
  [108,"teacher.segments.13.subtitleEn","Great job freezing!","Can you freeze like a statue?"],
  [108,"teacher.segments.13.subtitleJa","ぴたっと できたね！","ぴたっと とまれるかな？"],
  [133,"teacher.segments.13.say","すごい、ぜんぶ できたね！","ぜんぶ できたかな？"],
  [133,"teacher.segments.13.subtitleJa","すごい、ぜんぶ できたね！","ぜんぶ できたかな？"],
];

/** クレジットが たりなくて 声が つくれなかった だん（ElevenLabs「のこり 28」）。クレジットが もどったら OPS に いれて node scripts/loop211-content.mjs → tts:generate */
export const OPS_LATER = [
  [1155,"teacher.segments.6.say","have gardens. Beep! Thank you.","have gardens. Birimo says, Beep! I say, Thank you."],
  [1155,"teacher.segments.6.subtitleEn","have gardens. Beep! Thank you.","have gardens. Birimo says, Beep! I say, Thank you."],
  [1155,"teacher.segments.6.subtitleJa","考えます。」 ピピッ！「ありがとう。","考えます。」 ビリモ「ピピッ！」 わたし「ありがとう。"],
  [981,"teacher.segments.6.say","Grandma Tomo smiles. Thank you!","Birimo plays Grandma Tomo. She smiles. Thank you!"],
  [981,"teacher.segments.6.subtitleEn","Grandma Tomo smiles. Thank you!","Birimo plays Grandma Tomo. She smiles. Thank you!"],
  [981,"teacher.segments.6.subtitleJa","トモおばあちゃんが にっこり。","ビリモが トモおばあちゃんの やく。にっこり。"],
  [225,"teacher.segments.0.say","Good morning","Hello"],
  [225,"teacher.segments.0.subtitleEn","Good morning","Hello"],
  [225,"teacher.segments.0.subtitleJa","おはよう","こんにちは"],
  [231,"teacher.segments.0.say","Good morning","Hello"],
  [231,"teacher.segments.0.subtitleEn","Good morning","Hello"],
  [231,"teacher.segments.0.subtitleJa","おはよう","こんにちは"],
  [261,"teacher.segments.0.say","Good morning","Hello"],
  [261,"teacher.segments.0.subtitleEn","Good morning","Hello"],
  [261,"teacher.segments.0.subtitleJa","おはよう","こんにちは"],
  [276,"teacher.segments.0.say","Good morning","Hello"],
  [276,"teacher.segments.0.subtitleEn","Good morning","Hello"],
  [276,"teacher.segments.0.subtitleJa","おはよう","こんにちは"],
  [283,"teacher.segments.0.say","Good morning","Hi"],
  [283,"teacher.segments.0.subtitleEn","Good morning","Hi"],
  [283,"teacher.segments.0.subtitleJa","おはよう","こんにちは"],
  [291,"teacher.segments.0.say","Good morning","Hello"],
  [291,"teacher.segments.0.subtitleEn","Good morning","Hello"],
  [291,"teacher.segments.0.subtitleJa","おはよう","こんにちは"],
  [303,"teacher.segments.0.say","Good morning","Hello"],
  [303,"teacher.segments.0.subtitleEn","Good morning","Hello"],
  [303,"teacher.segments.0.subtitleJa","おはよう","こんにちは"],
  [311,"teacher.segments.0.say","Good morning","Hello"],
  [311,"teacher.segments.0.subtitleEn","Good morning","Hello"],
  [311,"teacher.segments.0.subtitleJa","おはよう","こんにちは"],
  [331,"teacher.segments.0.say","Good morning","Hello"],
  [331,"teacher.segments.0.subtitleEn","Good morning","Hello"],
  [331,"teacher.segments.0.subtitleJa","おはよう","こんにちは"],
  [355,"teacher.segments.0.say","Good morning","Hello"],
  [355,"teacher.segments.0.subtitleEn","Good morning","Hello"],
  [355,"teacher.segments.0.subtitleJa","おはよう","こんにちは"],
  [367,"teacher.segments.0.say","Good morning","Hello"],
  [367,"teacher.segments.0.subtitleEn","Good morning","Hello"],
  [367,"teacher.segments.0.subtitleJa","おはよう","こんにちは"],
  [382,"teacher.segments.0.say","Good morning","Hello"],
  [382,"teacher.segments.0.subtitleEn","Good morning","Hello"],
  [382,"teacher.segments.0.subtitleJa","おはよう","こんにちは"],
  [392,"teacher.segments.0.say","Good morning","Hello"],
  [392,"teacher.segments.0.subtitleEn","Good morning","Hello"],
  [392,"teacher.segments.0.subtitleJa","おはよう","こんにちは"],
  [402,"teacher.segments.0.say","Good morning","Hello"],
  [402,"teacher.segments.0.subtitleEn","Good morning","Hello"],
  [402,"teacher.segments.0.subtitleJa","おはよう","こんにちは"],
  [423,"teacher.segments.0.say","Good morning","Hello"],
  [423,"teacher.segments.0.subtitleEn","Good morning","Hello"],
  [423,"teacher.segments.0.subtitleJa","おはよう","こんにちは"],
  [426,"teacher.segments.0.say","Good morning","Hello"],
  [426,"teacher.segments.0.subtitleEn","Good morning","Hello"],
  [426,"teacher.segments.0.subtitleJa","おはよう","こんにちは"],
  [433,"teacher.segments.0.say","Good morning","Hello"],
  [433,"teacher.segments.0.subtitleEn","Good morning","Hello"],
  [433,"teacher.segments.0.subtitleJa","おはよう","こんにちは"],
  [435,"teacher.segments.0.say","Good morning","Hello"],
  [435,"teacher.segments.0.subtitleEn","Good morning","Hello"],
  [435,"teacher.segments.0.subtitleJa","おはよう","こんにちは"],
  [464,"teacher.segments.0.say","Good morning","Hello"],
  [464,"teacher.segments.0.subtitleEn","Good morning","Hello"],
  [464,"teacher.segments.0.subtitleJa","おはよう","こんにちは"],
  [475,"teacher.segments.0.say","Good morning","Hello"],
  [475,"teacher.segments.0.subtitleEn","Good morning","Hello"],
  [475,"teacher.segments.0.subtitleJa","おはよう","こんにちは"],
  [507,"teacher.segments.0.say","Good morning","Hello"],
  [507,"teacher.segments.0.subtitleEn","Good morning","Hello"],
  [507,"teacher.segments.0.subtitleJa","おはよう","こんにちは"],
  [512,"teacher.segments.0.say","Good morning","Hello"],
  [512,"teacher.segments.0.subtitleEn","Good morning","Hello"],
  [512,"teacher.segments.0.subtitleJa","おはよう","こんにちは"],
  [518,"teacher.segments.0.say","Good morning","Hello"],
  [518,"teacher.segments.0.subtitleEn","Good morning","Hello"],
  [518,"teacher.segments.0.subtitleJa","おはよう","こんにちは"],
  [521,"teacher.segments.0.say","Good morning","Hi"],
  [521,"teacher.segments.0.subtitleEn","Good morning","Hi"],
  [521,"teacher.segments.0.subtitleJa","おはよう","やあ"],
  [532,"teacher.segments.0.say","Good morning","Hello"],
  [532,"teacher.segments.0.subtitleEn","Good morning","Hello"],
  [532,"teacher.segments.0.subtitleJa","おはよう","こんにちは"],
  [537,"teacher.segments.0.say","Good morning","Hi"],
  [537,"teacher.segments.0.subtitleEn","Good morning","Hi"],
  [537,"teacher.segments.0.subtitleJa","おはよう","やあ"],
  [539,"teacher.segments.0.say","Good morning","Hello"],
  [539,"teacher.segments.0.subtitleEn","Good morning","Hello"],
  [539,"teacher.segments.0.subtitleJa","おはよう","こんにちは"],
  [543,"teacher.segments.0.say","Good morning","Hello"],
  [543,"teacher.segments.0.subtitleEn","Good morning","Hello"],
  [543,"teacher.segments.0.subtitleJa","おはよう","こんにちは"],
  [555,"teacher.segments.0.say","Good morning","Hello"],
  [555,"teacher.segments.0.subtitleEn","Good morning","Hello"],
  [555,"teacher.segments.0.subtitleJa","おはよう","こんにちは"],
  [562,"teacher.segments.0.say","Good morning","Hello"],
  [562,"teacher.segments.0.subtitleEn","Good morning","Hello"],
  [562,"teacher.segments.0.subtitleJa","おはよう","こんにちは"],
  [628,"teacher.segments.0.say","Good morning","Hello"],
  [628,"teacher.segments.0.subtitleEn","Good morning","Hello"],
  [628,"teacher.segments.0.subtitleJa","おはよう","こんにちは"],
  [632,"teacher.segments.0.say","Good morning","Hello"],
  [632,"teacher.segments.0.subtitleEn","Good morning","Hello"],
  [632,"teacher.segments.0.subtitleJa","おはよう","こんにちは"],
  [641,"teacher.segments.0.say","Good morning","Hello"],
  [641,"teacher.segments.0.subtitleEn","Good morning","Hello"],
  [641,"teacher.segments.0.subtitleJa","おはよう","こんにちは"],
  [654,"teacher.segments.0.say","Good morning","Hello"],
  [654,"teacher.segments.0.subtitleEn","Good morning","Hello"],
  [654,"teacher.segments.0.subtitleJa","おはよう","こんにちは"],
  [662,"teacher.segments.0.say","Good morning","Hello"],
  [662,"teacher.segments.0.subtitleEn","Good morning","Hello"],
  [662,"teacher.segments.0.subtitleJa","おはよう","こんにちは"],
  [671,"teacher.segments.0.say","Good morning","Hello"],
  [671,"teacher.segments.0.subtitleEn","Good morning","Hello"],
  [671,"teacher.segments.0.subtitleJa","おはよう","こんにちは"],
  [677,"teacher.segments.0.say","Good morning","Hello"],
  [677,"teacher.segments.0.subtitleEn","Good morning","Hello"],
  [677,"teacher.segments.0.subtitleJa","おはよう","こんにちは"],
  [681,"teacher.segments.0.say","Good morning","Hello"],
  [681,"teacher.segments.0.subtitleEn","Good morning","Hello"],
  [681,"teacher.segments.0.subtitleJa","おはよう","こんにちは"],
  [687,"teacher.segments.0.say","Good morning","Hello"],
  [687,"teacher.segments.0.subtitleEn","Good morning","Hello"],
  [687,"teacher.segments.0.subtitleJa","おはよう","こんにちは"],
  [693,"teacher.segments.0.say","Good morning","Hello"],
  [693,"teacher.segments.0.subtitleEn","Good morning","Hello"],
  [693,"teacher.segments.0.subtitleJa","おはよう","こんにちは"],
  [695,"teacher.segments.0.say","Good morning","Hello"],
  [695,"teacher.segments.0.subtitleEn","Good morning","Hello"],
  [695,"teacher.segments.0.subtitleJa","おはよう","こんにちは"],
  [703,"teacher.segments.0.say","Good morning","Hello"],
  [703,"teacher.segments.0.subtitleEn","Good morning","Hello"],
  [703,"teacher.segments.0.subtitleJa","おはよう","こんにちは"],
  [258,"teacher.segments.19.say","You're a star!","Did you get it?"],
  [258,"teacher.segments.19.subtitleEn","You're a star!","Did you get it?"],
  [258,"teacher.segments.19.subtitleJa","スターだね！","あたったかな？"],
  [263,"teacher.segments.19.say","Fantastic!","Did you get it?"],
  [263,"teacher.segments.19.subtitleEn","Fantastic!","Did you get it?"],
  [263,"teacher.segments.19.subtitleJa","すばらしい！","あたったかな？"],
  [437,"teacher.segments.19.say","Yummy answer!","Did you get it?"],
  [437,"teacher.segments.19.subtitleEn","Yummy answer!","Did you get it?"],
  [437,"teacher.segments.19.subtitleJa","おいしい こたえ！","あたったかな？"],
  [443,"teacher.segments.19.say","Awesome!","Did you get it?"],
  [443,"teacher.segments.19.subtitleEn","Awesome!","Did you get it?"],
  [443,"teacher.segments.19.subtitleJa","さいこう！","あたったかな？"],
  [454,"teacher.segments.19.say","Awesome!","Did you get it?"],
  [454,"teacher.segments.19.subtitleEn","Awesome!","Did you get it?"],
  [454,"teacher.segments.19.subtitleJa","すごい！","あたったかな？"],
  [455,"teacher.segments.19.say","You're a diary star!","Did you get it?"],
  [455,"teacher.segments.19.subtitleEn","You're a diary star!","Did you get it?"],
  [455,"teacher.segments.19.subtitleJa","にっきの スター だね！","あたったかな？"],
  [504,"teacher.segments.19.say","Fantastic!","Did you get it?"],
  [504,"teacher.segments.19.subtitleEn","Fantastic!","Did you get it?"],
  [504,"teacher.segments.19.subtitleJa","すばらしい！","あたったかな？"],
  [744,"teacher.segments.19.say","Fantastic!","Did you get it?"],
  [744,"teacher.segments.19.subtitleEn","Fantastic!","Did you get it?"],
  [744,"teacher.segments.19.subtitleJa","すばらしい！","あたったかな？"],
  [846,"teacher.segments.19.say","Well done!","Did you get it?"],
  [846,"teacher.segments.19.subtitleEn","Well done!","Did you get it?"],
  [846,"teacher.segments.19.subtitleJa","よく できました！","あたったかな？"],
  [1007,"teacher.segments.18.say","Perfect!","Did you get it?"],
  [1007,"teacher.segments.18.subtitleEn","Perfect!","Did you get it?"],
  [1007,"teacher.segments.18.subtitleJa","かんぺき！","あたったかな？"],
  [1029,"teacher.segments.19.say","Nice job!","Did you get it?"],
  [1029,"teacher.segments.19.subtitleEn","Nice job!","Did you get it?"],
  [1029,"teacher.segments.19.subtitleJa","すてき！","あたったかな？"],
  [1063,"teacher.segments.19.say","Super!","Did you get it?"],
  [1063,"teacher.segments.19.subtitleEn","Super!","Did you get it?"],
  [1063,"teacher.segments.19.subtitleJa","すごい！","あたったかな？"],
  [1125,"teacher.segments.18.say","Great job!","Did you get it?"],
  [1125,"teacher.segments.18.subtitleEn","Great job!","Did you get it?"],
  [1125,"teacher.segments.18.subtitleJa","すばらしい！","あたったかな？"],
  [454,"teacher.segments.7.slide.items",null,["Look, it's just a little lizard. It hurried into a hole.","Phew! I hugged Riko because I was scared.","Bye, little lizard!"]],
  [455,"teacher.segments.6.slide.items",null,["Who wants to go first?","Me! We walked to the ruins. We found a door.","Was it dark inside?","Yes, it was. But we weren't scared."]],
  [666,"teacher.segments.6.slide.items",null,["Will it float or sink? What do you predict?","I predict the apple will float. It's light."]],
  [708,"teacher.segments.6.slide.items",null,["Excuse me. Is this seat taken?","No, it isn't! Sorry, that's my bag. Please sit down."]],
  [708,"teacher.segments.7.slide.items",null,["Can I put my bag up there, too?","Sure. Big bags go on the overhead rack. Here, let me help."]],
  [708,"teacher.segments.8.slide.items",null,["Excuse me, please take this seat.","Excuse me. Is this seat taken?"]],
  [744,"teacher.segments.6.slide.items",null,["I know the answer! The thief was the crow!","Cora the crow? How did you know?","The wet footprints had three toes."]],
  [744,"teacher.segments.7.slide.items",null,["And the crow loves shiny things! Look, the crown is in Cora's nest.","I'm sorry. I only wanted to watch it shine."]],
  [846,"teacher.segments.8.slide.items",null,["I agree with ～. / Do you agree with me? ― Yes, I do. / Me too!","When you agree, say why, too!"]],
  [1009,"teacher.segments.7.slide.items",null,["Excuse me, Mr. Lee. I lost my passport. What should I do?","Don't worry. Where did you last use it?","At the Baggage Service desk! Could you call the airport for us, please?"]],
  [1029,"teacher.segments.7.slide.items",null,["Hi, Ken! Do you want to join us?","Sure! Thank you for asking.","And if you want quiet time tomorrow, that's OK. Maybe next time!"]],
  [1063,"teacher.segments.6.slide.items",null,["Is it snowing under the sea?","Can you tell us about the article in three sentences?"]],
  [1125,"teacher.segments.7.slide.items",null,["What should you do first?","Eat a pancake!","No, Birimo! Take three deep breaths and calm down."]],
  [1125,"teacher.segments.8.slide.items",null,["We had a fight and made up. ― That's great!","Look, the yellow stripe comes back to the rainbow!"]],
  [455,"teacher.segments.0.say"," Did you bring your diary?",""],
  [455,"teacher.segments.0.subtitleEn"," Did you bring your diary?",""],
  [455,"teacher.segments.0.subtitleJa"," にっき、もってきた？",""],
  [1063,"teacher.segments.0.say","Look out the window.","Look out the library window."],
  [1063,"teacher.segments.0.subtitleEn","Look out the window.","Look out the library window."],
  [1063,"teacher.segments.0.subtitleJa","だよ。まどの そとを 見て。","だよ。としょかんの まどの そとを 見て。"],
  [373,"teacher.segments.10.say","studies. Great job!","studies. Did you say them all?"],
  [373,"teacher.segments.10.subtitleEn","studies. Great job!","studies. Did you say them all?"],
  [373,"teacher.segments.10.subtitleJa","じょうずに いえたね！","ぜんぶ いえたかな？"],
  [374,"teacher.segments.10.say","Carries. Perfect!","Carries. Did you buzz?"],
  [374,"teacher.segments.10.subtitleEn","Carries. Perfect!","Carries. Did you buzz?"],
  [374,"teacher.segments.10.subtitleJa","かんぺき！","ブーンと ふるえたかな？"],
  [378,"teacher.segments.10.say","Click, click, you've got it!","Click, click, did you get it?"],
  [378,"teacher.segments.10.subtitleEn","Click, click, you've got it!","Click, click, did you get it?"],
  [378,"teacher.segments.10.subtitleJa","カチッ、カチッ、ばっちり！","カチッ、カチッ、できたかな？"],
  [389,"teacher.segments.10.say","page. Great job!","page. Did you say them all?"],
  [389,"teacher.segments.10.subtitleEn","page. Great job!","page. Did you say them all?"],
  [389,"teacher.segments.10.subtitleJa","じょうずに いえたね！","ぜんぶ いえたかな？"],
  [405,"teacher.segments.10.say","Smooth reading!","Did you read them smoothly?"],
  [405,"teacher.segments.10.subtitleEn","Smooth reading!","Did you read them smoothly?"],
  [405,"teacher.segments.10.subtitleJa","すらすら よめたね！","すらすら よめたかな？"],
  [433,"teacher.segments.10.say","Wonderful reading!","Did you read them all?"],
  [433,"teacher.segments.10.subtitleEn","Wonderful reading!","Did you read them all?"],
  [433,"teacher.segments.10.subtitleJa","じょうずに よめたね！","ぜんぶ よめたかな？"],
  [457,"teacher.segments.10.say","Nice ears!","Can you hear the difference?"],
  [457,"teacher.segments.10.subtitleEn","Nice ears!","Can you hear the difference?"],
  [457,"teacher.segments.10.subtitleJa","いい みみ だね！","ちがいが きこえるかな？"],
  [460,"teacher.segments.10.say","ends with d. Perfect!","ends with d. Did you hear the difference?"],
  [460,"teacher.segments.10.subtitleEn","ends with d. Perfect!","ends with d. Did you hear the difference?"],
  [460,"teacher.segments.10.subtitleJa","かんぺき！","ちがいが きこえたかな？"],
  [465,"teacher.segments.10.say","Great sounds!","Did you say them all?"],
  [465,"teacher.segments.10.subtitleEn","Great sounds!","Did you say them all?"],
  [465,"teacher.segments.10.subtitleJa","いい おと！","ぜんぶ いえたかな？"],
  [470,"teacher.segments.10.say","knew. Perfect!","knew. Did you get them all?"],
  [470,"teacher.segments.10.subtitleEn","knew. Perfect!","knew. Did you get them all?"],
  [470,"teacher.segments.10.subtitleJa","かんぺき！","ぜんぶ いえたかな？"],
  [516,"teacher.segments.10.say","Great clapping!","Did you clap on the strong part?"],
  [516,"teacher.segments.10.subtitleEn","Great clapping!","Did you clap on the strong part?"],
  [516,"teacher.segments.10.subtitleJa","じょうずに たたけたね！","つよい ところで たたけたかな？"],
  [520,"teacher.segments.10.say","Perfect rhythm!","Can you feel the rhythm?"],
  [520,"teacher.segments.10.subtitleEn","Perfect rhythm!","Can you feel the rhythm?"],
  [520,"teacher.segments.10.subtitleJa","リズム ばっちり！","リズム、かんじたかな？"],
  [575,"teacher.segments.10.say","Great reading!","Did you read them all?"],
  [575,"teacher.segments.10.subtitleEn","Great reading!","Did you read them all?"],
  [575,"teacher.segments.10.subtitleJa","よく よめたね！","ぜんぶ よめたかな？"],
  [965,"teacher.segments.10.say","Abrupt. Perfect!","Abrupt. Did you say them all?"],
  [965,"teacher.segments.10.subtitleEn","Abrupt. Perfect!","Abrupt. Did you say them all?"],
  [965,"teacher.segments.10.subtitleJa","かんぺき！","ぜんぶ いえたかな？"],
  [449,"teacher.segments.8.say","You've got it!","Got it?"],
  [449,"teacher.segments.8.subtitleEn","You've got it!","Got it?"],
  [449,"teacher.segments.8.subtitleJa","わかったね！","わかったかな？"],
  [606,"teacher.segments.12.say","Now I can see you.","Now your friend can see you."],
  [606,"teacher.segments.12.subtitleEn","Now I can see you.","Now your friend can see you."],
  [606,"teacher.segments.12.subtitleJa","これで みえる。","これで ともだちから みえるね。"],
  [587,"teacher.segments.12.say","You look great!","I bet you look great!"],
  [587,"teacher.segments.12.subtitleEn","You look great!","I bet you look great!"],
  [587,"teacher.segments.12.subtitleJa","まわって。すてき！","まわって。きっと すてき！"],
  [574,"teacher.segments.13.say","You're great dancers!","Dancing is fun!"],
  [574,"teacher.segments.13.subtitleEn","You're great dancers!","Dancing is fun!"],
  [574,"teacher.segments.13.subtitleJa","ダンスが じょうずだね！","ダンスって たのしいね！"],
  [694,"teacher.segments.12.say","Good waiting!","Wait quietly!"],
  [694,"teacher.segments.12.subtitleEn","Good waiting!","Wait quietly!"],
  [694,"teacher.segments.12.subtitleJa","じょうずに まてたね！","しずかに まってね！"],
  [606,"teacher.segments.20.say","Loud and clear, everyone!","Great job, everyone!"],
  [606,"teacher.segments.20.subtitleEn","Loud and clear, everyone!","Great job, everyone!"],
  [606,"teacher.segments.20.subtitleJa","はっきり きこえたよ、みんな！","よく がんばったね、みんな！"],
  [767,"teacher.segments.20.say","Loud and clear! You can say","Great job! You can say"],
  [767,"teacher.segments.20.subtitleEn","Loud and clear! You can say","Great job! You can say"],
  [767,"teacher.segments.20.subtitleJa","はっきり きこえたよ！","よく がんばったね！"],
  [527,"teacher.segments.19.say","You were so careful today. Great crossing!","Be careful when you cross the street!"],
  [527,"teacher.segments.19.subtitleEn","You were so careful today. Great crossing!","Be careful when you cross the street!"],
  [527,"teacher.segments.19.subtitleJa","きょうの みんなは とても きを つけていたね。じょうずに わたれたよ！","みちを わたる ときは きを つけてね！"],
];

/** [lesson, path, from, to]  from が null なら まるごと かえる */
export const OPS = [...OPS_LEFT, ...OPS_RANDOM, ...OPS_HEARD];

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
