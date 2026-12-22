/**
 * run20 A: ワールド2（L31〜60・小1）の ロールプレイ台本。
 * 小1 なので 3〜4 ターン・みじかく。相手の セリフの あとに 子どもが こたえ、相手は その こたえに 反応する。
 * 日本語は ひらがな・カタカナ だけ（L1〜400）。
 */
import { L, T, type LessonRolePlay } from "./helpers";

export const WORLD_02: LessonRolePlay[] = [
  L(31, "kiko", [
    T("Hi! I like books. What do you like?", "やあ！ わたしは ほんが すき。きみは なにが すき？", [
      ["I like soccer.", "サッカーが すき。", "Soccer is fun!", "サッカー、たのしいよね！"],
      ["I like music.", "おんがくが すき。", "Music is fun! La la la!", "おんがく、たのしい！ ラララ！"],
      ["I like 〇〇.", "〇〇が すき。", "Oh, nice!", "へえ、いいね！"],
    ]),
    T("Now you ask me!", "こんどは わたしに きいてみて！", [
      ["What do you like?", "なにが すき？", "I like books! And games, too!", "ほんが すき！ ゲームも！"],
      ["What do you like, Kiko?", "キコは なにが すき？", "Books! Look at my book!", "ほん！ わたしの ほん、みて！"],
    ]),
    T("Do you like games?", "ゲームは すき？", [
      ["Yes! I like games.", "うん！ ゲームが すき。", "Me too! Let's play!", "わたしも！ あそぼう！"],
      ["No. I like books.", "ううん。ほんが すき。", "Me too! Books are the best! But let's try a game, too!", "わたしも！ ほん さいこう！ でも ゲームも して みよう！"],
    ]),
    T("Let's play a game! Ready?", "ゲームを しよう！ じゅんび いい？", [
      ["Yes! Let's play!", "うん！ あそぼう！", "Yay! You go first!", "やった！ きみから どうぞ！"],
      ["OK! I'm ready!", "いいよ！ じゅんび できた！", "Great! Here we go!", "よし！ いくよ！"],
    ]),
  ], ["You're a fun new friend!", "きみは たのしい あたらしい ともだち！"]),

  L(32, "haru", [
    T("Hi! I'm Haru. I'm new here. What's your name?", "やあ！ ぼくは ハル。きょうから この クラスなんだ。きみの なまえは？", [
      ["Hi! I'm 〇〇.", "やあ！ 〇〇です。", "Cool name!", "かっこいい なまえ！"],
      ["Hello! I'm 〇〇.", "こんにちは！ 〇〇です。", "What a nice name!", "すてきな なまえだね！"],
    ]),
    T("Nice to meet you!", "はじめまして！", [
      ["Nice to meet you, too.", "こちらこそ、よろしくね。", "Yay! Thanks!", "やった！ ありがとう！"],
      ["Nice to meet you, Haru!", "はじめまして、ハル！", "Yay! I'm so happy!", "わーい！ とっても うれしい！"],
    ]),
    T("I'm a little shy. I want a friend!", "ぼく ちょっと はずかしがりなんだ。ともだちが ほしいな！", [
      ["Let's be friends!", "ともだちに なろう！", "Really? Hooray!", "ほんとう？ やったあ！"],
      ["Let's be friends, Haru!", "ハル、ともだちに なろう！", "Yay! Thank you!", "わーい！ ありがとう！"],
      ["Let's play together!", "いっしょに あそぼう！", "OK! Thank you!", "うん！ ありがとう！"],
    ]),
    T("Friends smile together. Can you smile?", "ともだちは いっしょに にっこり。にっこり できる？", [
      ["Yes! Look!", "うん！ みて！", "Ha ha! Big smile!", "あはは！ おおきな えがお！"],
      ["Sure! Like this!", "いいよ！ こんな かんじ！", "Ha ha! Nice smile!", "あはは！ いい えがお！"],
    ]),
  ], ["I'm so happy! We're friends now!", "とっても うれしい！ もう ともだちだね！"]),

  L(33, "riko", [
    T("I like drawing! Look at my picture!", "わたし、えを かくのが すき！ わたしの え、みて！", [
      ["That's nice!", "すてきだね！", "Thank you! It's a cat.", "ありがとう！ ねこだよ。"],
      ["Wow! That's nice!", "わあ！ すてきだね！", "Thanks! I like cats.", "ありがとう！ ねこが すきなの。"],
    ]),
    T("What do you like?", "きみは なにが すき？", [
      ["I like singing.", "うたうのが すき。", "Oh, sing for me!", "わあ、うたって みせて！"],
      ["I like dancing.", "おどるのが すき。", "Dancing is fun!", "ダンス、たのしいよね！"],
      ["I like 〇〇.", "〇〇が すき。", "Oh, cool!", "へえ、いいね！"],
    ]),
    T("I like reading, too. Your turn!", "わたしは よむのも すき。きみの ばん！", [
      ["I like swimming.", "およぐのが すき。", "Splash! That's nice!", "バシャッ！ いいね！"],
      ["I like reading, too!", "おなじ！ よむのが すき！", "Let's read together!", "いっしょに よもう！"],
    ]),
    T("Let's draw together! Here you are.", "いっしょに かこう！ はい、どうぞ。", [
      ["Thank you!", "ありがとう！", "You're welcome! Let's draw a flower!", "どういたしまして！ はなを かこう！"],
      ["Thanks! Let's draw a cat!", "ありがとう！ ねこを かこう！", "Yes! Let's draw a big cat!", "うん！ おおきな ねこを かこう！"],
    ]),
  ], ["Free time is so fun!", "やすみじかん、たのしいね！"]),

  L(34, "haru", [
    T("Look at this animal book! What animal do you like?", "この どうぶつの ほん みて！ どんな どうぶつが すき？", [
      ["I like pandas.", "パンダが すき。", "Pandas are so cute!", "パンダ、すごく かわいいね！"],
      ["I like dolphins.", "イルカが すき。", "Dolphins can jump high!", "イルカは たかく ジャンプ できるね！"],
      ["I like 〇〇.", "〇〇が すき。", "Cool animal!", "いい どうぶつだね！"],
    ]),
    T("Now you ask me!", "こんどは ぼくに きいてみて！", [
      ["What animal do you like?", "どの どうぶつが すき？", "I like penguins! Look!", "ペンギンが すき！ みて！"],
      ["What animal do you like, Haru?", "ハルは どの どうぶつが すき？", "Penguins! They're cute!", "ペンギン！ かわいいよ！"],
    ]),
    T("Look, a koala! I like koalas, too!", "みて、コアラ！ コアラも すき！", [
      ["Me too! They're cute!", "おなじ！ かわいいよね！", "Koala friends!", "コアラ なかま！"],
      ["They look sleepy!", "ねむそう！", "Ha ha! Big yawn!", "あはは！ おおきな あくび！"],
    ]),
  ], ["Animals are the best!", "どうぶつって さいこう！"]),

  L(35, "haru", [
    T("It's show and tell! You're first. Ready?", "はっぴょうかいだよ！ きみが いちばん。じゅんび いい？", [
      ["Yes! I'm ready.", "うん！ じゅんび できた。", "Go, go!", "がんばれ！"],
      ["OK! Here I go!", "いいよ！ いくよ！", "Yay! Go!", "わーい！ どうぞ！"],
    ]),
    T("Say hello to everyone!", "みんなに あいさつ して！", [
      ["Hello! I'm 〇〇.", "こんにちは！ 〇〇です。", "Hello! Great start!", "こんにちは！ いい スタート！"],
      ["Hi, everyone! I'm 〇〇.", "みんな、やあ！ 〇〇です。", "Hi! Nice and loud!", "やあ！ おおきな こえ！"],
    ]),
    T("What do you like?", "なにが すき？", [
      ["I like drawing.", "えを かくのが すき。", "Wow! Me too!", "わあ！ ぼくも！"],
      ["I like soccer.", "サッカーが すき。", "Cool! Kick!", "かっこいい！ キック！"],
      ["I like 〇〇.", "〇〇が すき。", "Oh, nice!", "へえ、いいね！"],
    ]),
    T("Show us your picture!", "きみの え、みせて！", [
      ["This is my picture.", "これ、かいた えだよ。", "Wow! I love it!", "わあ！ すごく いいね！"],
      ["Look! It's my dog.", "みて！ うちの いぬ。", "So cute!", "かわいい！"],
    ]),
  ], ["Great show and tell! Clap, clap!", "すてきな はっぴょう！ パチパチ！"]),

  L(36, "kiko", [
    T("Snack time! I want a cookie. What do you want?", "おやつの じかん！ わたしは クッキーが ほしい。きみは なにが ほしい？", [
      ["I want a cookie, too.", "おなじ！ クッキーが ほしい。", "OK! Two cookies!", "いいよ！ クッキー 2つ！"],
      ["I want candy.", "あめが ほしい。", "OK! Candy for you!", "いいよ！ あめね！"],
      ["I want a donut.", "ドーナツが ほしい。", "OK! A big donut!", "いいよ！ おおきな ドーナツ！"],
    ]),
    T("Here you are.", "はい、どうぞ。", [
      ["Thank you!", "ありがとう！", "You're welcome!", "どういたしまして！"],
      ["Thanks, Kiko!", "ありがとう、キコ！", "You're welcome! Enjoy!", "どういたしまして！ めしあがれ！"],
    ]),
    T("Try it! Is it good?", "たべてみて！ おいしい？", [
      ["Yes! Yummy!", "うん！ おいしい！", "Yay! I'm happy!", "やった！ うれしい！"],
      ["Yes! It's so sweet!", "うん！ とっても あまい！", "Sweet snacks are the best!", "あまい おやつ さいこう！"],
    ]),
    T("Look! Chocolate cake, too! What do you want?", "みて！ チョコレートケーキも ある！ なにが ほしい？", [
      ["I want some cake!", "ケーキが ほしい！", "Here you are! Yummy!", "はい、どうぞ！ おいしいよ！"],
      ["No, thanks. I'm full!", "ううん、だいじょうぶ。おなか いっぱい！", "Ha ha! OK!", "あはは！ わかった！"],
    ]),
  ], ["Snack time is yummy time!", "おやつの じかんは おいしい じかん！"]),

  L(37, "haru", [
    T("Lunchtime! What do you want?", "おひるごはんの じかん！ なにが ほしい？", [
      ["I want a rice ball, please.", "おにぎりを ください。", "OK! A big rice ball!", "いいよ！ おおきな おにぎり！"],
      ["I want a sandwich, please.", "サンドイッチを ください。", "OK! A yummy sandwich!", "いいよ！ おいしい サンドイッチ！"],
    ]),
    T("Here you are.", "はい、どうぞ。", [
      ["Thank you!", "ありがとう！", "You're welcome!", "どういたしまして！"],
      ["Thank you, Haru!", "ありがとう、ハル！", "You're welcome! Eat up!", "どういたしまして！ たくさん たべてね！"],
    ]),
    T("Do you want juice or tea?", "ジュースと おちゃ、どっちが いい？", [
      ["Juice, please.", "ジュースを ください。", "OK! Orange juice!", "いいよ！ オレンジジュース！"],
      ["Tea, please.", "おちゃを ください。", "OK! Here's your tea!", "いいよ！ おちゃ どうぞ！"],
    ]),
    T("Do you want a cookie, too?", "クッキーも ほしい？", [
      ["Yes, please! Thank you!", "うん、ください！ ありがとう！", "Here you are!", "はい、どうぞ！"],
      ["No, thank you. I'm full.", "ううん、だいじょうぶ。おなか いっぱい。", "OK! Me too!", "わかった！ ぼくも！"],
    ]),
  ], ["What a fun picnic!", "たのしい えんそくだね！"]),

  L(38, "riko", [
    T("Welcome to my ice cream shop! What do you want?", "わたしの アイスクリームやさんへ ようこそ！ なにに する？", [
      ["Strawberry, please.", "いちごを ください。", "Strawberry! Good choice!", "いちご！ いいね！"],
      ["Vanilla, please.", "バニラを ください。", "Vanilla! Yummy!", "バニラ！ おいしいよ！"],
      ["Melon, please.", "メロンを ください。", "Melon! Nice!", "メロン！ いいね！"],
    ]),
    T("One or two?", "1つ？ 2つ？", [
      ["Two, please.", "2つ ください。", "Two! Wow, so big!", "2つ！ わあ、おおきい！"],
      ["One, please.", "1つ ください。", "OK! One!", "はい！ 1つね！"],
    ]),
    T("A cup or a cone?", "カップ？ コーン？", [
      ["A cone, please.", "コーンで おねがい。", "OK! A crunchy cone!", "はい！ サクサクの コーン！"],
      ["A cup, please.", "カップで おねがい。", "OK! Here's a cup!", "はい！ カップね！"],
    ]),
    T("Here you are. Enjoy!", "はい、どうぞ。めしあがれ！", [
      ["Thank you!", "ありがとう！", "You're welcome! Come again!", "どういたしまして！ また きてね！"],
      ["Thank you! Yummy!", "ありがとう！ おいしい！", "Yay! I'm so happy!", "やった！ とっても うれしい！"],
    ]),
  ], ["Thanks for coming to my shop!", "わたしの おみせに きてくれて ありがとう！"]),

  L(39, "kiko", [
    T("Try this lemon! How is it?", "この レモン たべてみて！ どう？", [
      ["It's sour!", "すっぱい！", "Ha ha! What a funny face!", "あはは！ おもしろい かお！"],
      ["Ooh! It's very sour!", "うう！ とっても すっぱい！", "Ha ha! Drink some water!", "あはは！ おみず のんで！"],
    ]),
    T("Now try this strawberry. How is it?", "こんどは この いちご。どう？", [
      ["It's sweet.", "あまい。", "Yes! Sweet and red!", "うん！ あまくて あかい！"],
      ["It's sweet and yummy!", "あまくて おいしい！", "I want one, too!", "わたしも ほしい！"],
    ]),
    T("And these chips. Are they sweet?", "じゃあ この ポテトチップス。あまい？", [
      ["No. They're salty.", "ううん。しょっぱい。", "Right! Salty!", "そう！ しょっぱいね！"],
      ["They're salty and yummy!", "しょっぱくて おいしい！", "Yes! Salty and yummy!", "うん！ しょっぱくて おいしい！"],
    ]),
    T("Which one do you like?", "どれが すき？", [
      ["I like the strawberry. It's yummy!", "いちごが すき。おいしい！", "Me too! It's sweet!", "わたしも！ あまいもんね！"],
      ["I like the chips.", "ポテトチップスが すき。", "Crunch, crunch! Me too!", "パリパリ！ わたしも！"],
      ["I like the lemon!", "レモンが すき！", "Wow! You like sour things!", "わあ！ すっぱいのが すきなんだ！"],
    ]),
  ], ["Tasting is so fun!", "あじみって たのしいね！"]),

  L(40, "kiko", [
    T("Welcome to my snack shop! What do you want?", "わたしの おやつやさんへ ようこそ！ なにが ほしい？", [
      ["I want two cookies, please.", "クッキーを 2つ ください。", "Two cookies! OK!", "クッキー 2つ！ はい！"],
      ["I want a donut, please.", "ドーナツを ください。", "A donut! OK!", "ドーナツ！ はい！"],
      ["I want candy, please.", "あめを ください。", "Candy! OK!", "あめ！ はい！"],
    ]),
    T("Here you are.", "はい、どうぞ。", [
      ["Thank you!", "ありがとう！", "You're welcome!", "どういたしまして！"],
      ["Thank you, Kiko!", "ありがとう、キコ！", "You're welcome! It's yummy!", "どういたしまして！ おいしいよ！"],
    ]),
    T("Do you want juice, too?", "ジュースも ほしい？", [
      ["Yes, please!", "うん、ください！", "Here's your juice!", "はい、ジュース どうぞ！"],
      ["No, thank you.", "ううん、だいじょうぶ。", "OK!", "わかった！"],
    ]),
  ], ["Come back again soon!", "また きてね！"]),

  L(41, "haru", [
    T("Look! A butterfly! Can it fly?", "みて！ ちょうちょ！ とべる？", [
      ["Yes, it can.", "うん、とべる。", "Look! It's flying!", "みて！ とんでる！"],
      ["Yes! Look at its wings!", "うん！ はねを みて！", "Wow! Pretty wings!", "わあ！ きれいな はね！"],
    ]),
    T("Look, a bee! Ask me about it!", "みて、ハチ！ ハチの こと きいてみて！", [
      ["Can it fly?", "とべる？", "Yes, it can! Buzz, buzz!", "うん、とべるよ！ ブンブン！"],
      ["Can the bee fly?", "ハチは とべる？", "Yes! It can fly fast!", "うん！ はやく とべるよ！"],
    ]),
    T("Oh, an ant! Can it fly?", "あ、アリ！ とべる？", [
      ["No, it can't.", "ううん、とべない。", "Right! It can walk.", "そうだね！ あるくんだね。"],
      ["Hmm... I don't know.", "うーん… わからない。", "It can't fly. It walks!", "とべないよ。あるくんだ！"],
    ]),
    T("Look at the bird! Can it fly?", "とりを みて！ とべる？", [
      ["Yes, it can!", "うん、とべる！", "Wow! So high!", "わあ！ たかい！"],
      ["Yes! It can fly high!", "うん！ たかく とべる！", "Bye-bye, bird!", "バイバイ、とりさん！"],
    ]),
  ], ["I love the garden!", "おにわって だいすき！"]),

  L(42, "riko", [
    T("Look! A turtle! Can it swim?", "みて！ カメ！ およげる？", [
      ["Yes, it can.", "うん、およげる。", "Look! Swim, swim!", "みて！ スイスイ！"],
      ["Yes! Look!", "うん！ みて！", "Wow! It's fast in the water!", "わあ！ みずの なかでは はやい！"],
    ]),
    T("Look at the crab! Ask me something!", "カニを みて！ なにか きいてみて！", [
      ["Can it swim?", "およげる？", "Yes, it can! Look!", "うん、およげるよ！ みて！"],
      ["Can it fly?", "とべる？", "Ha ha! No, it can't!", "あはは！ とべないよ！"],
    ]),
    T("Look at the big shark! Can it fly?", "おおきな サメを みて！ とべる？", [
      ["No, it can't!", "ううん、とべない！", "Ha ha! Right!", "あはは！ そうだね！"],
      ["No! It can swim.", "ううん！ およげるよ。", "Right! So fast!", "そう！ すごく はやい！"],
    ]),
    T("And a frog! Can it swim?", "それと カエル！ およげる？", [
      ["Yes, it can.", "うん、およげる。", "Splash! Look!", "ピチャッ！ みて！"],
      ["Yes! It can jump, too!", "うん！ ジャンプも できる！", "Hop, hop! Ha ha!", "ぴょん ぴょん！ あはは！"],
    ]),
  ], ["The aquarium is so cool!", "すいぞくかんって すごいね！"]),

  L(43, "kiko", [
    T("Let's look for bugs! What do you see?", "むしを さがそう！ なにが みえる？", [
      ["I see a ladybug!", "テントウムシが みえる！", "Oh, it's so small!", "わあ、とっても ちいさい！"],
      ["I see an ant!", "アリが みえる！", "An ant! It's busy!", "アリ！ いそがしそう！"],
      ["I see a spider!", "クモが みえる！", "Eek! A spider!", "きゃっ！ クモ！"],
    ]),
    T("Ooh, I see a caterpillar!", "あっ、いもむしが みえる！", [
      ["Where?", "どこ？", "On the leaf! Look!", "はっぱの うえ！ みて！"],
      ["Where? I can't see it.", "どこ？ みえないよ。", "Here! Under the leaf!", "ここ！ はっぱの した！"],
    ]),
    T("Look up! What do you see?", "うえを みて！ なにが みえる？", [
      ["I see a butterfly!", "ちょうちょが みえる！", "Wow! So pretty!", "わあ！ きれい！"],
      ["I see a bird!", "とりが みえる！", "Tweet, tweet! Hello, bird!", "ピヨピヨ！ こんにちは、とりさん！"],
    ]),
  ], ["Bug hunting is fun!", "むしさがし、たのしいね！"]),

  L(44, "riko", [
    T("Look at the monkey! What can it do?", "サルを みて！ なにが できる？", [
      ["It can climb!", "のぼれる！", "Yes! Up, up, up!", "うん！ どんどん のぼる！"],
      ["It can jump!", "ジャンプ できる！", "Yes! Big jump!", "うん！ おおジャンプ！"],
    ]),
    T("Now look at the cheetah! What can it do?", "こんどは チーターを みて！ なにが できる？", [
      ["It can run fast!", "はやく はしれる！", "Yes! Zoom!", "うん！ ビューン！"],
      ["It can run.", "はしれる。", "Yes! So fast!", "うん！ とっても はやい！"],
    ]),
    T("Look at the snail. Can it run fast?", "カタツムリを みて。はやく はしれる？", [
      ["No, it can't. It's slow.", "ううん、はしれない。ゆっくりだよ。", "Ha ha! Slow and cute!", "あはは！ ゆっくりで かわいい！"],
      ["It can't run fast!", "はやく はしれない！", "Right! Slow, slow!", "そうだね！ ゆっくり ゆっくり！"],
    ]),
    T("And the kangaroo! Can it fly?", "それと カンガルー！ とべる？", [
      ["No! It can't fly.", "ううん！ とべない。", "Ha ha! Right!", "あはは！ そうだね！"],
      ["It can't fly. It can jump!", "とべない。ジャンプ できる！", "Yes! Boing, boing!", "うん！ ぴょーん ぴょーん！"],
    ]),
  ], ["Animals can do so many things!", "どうぶつって いろいろ できるね！"]),

  L(45, "haru", [
    T("Quiz time! It's an animal. Ask me!", "クイズの じかん！ どうぶつだよ。きいてみて！", [
      ["Can it fly?", "とべる？", "No, it can't!", "ううん、とべない！"],
      ["Is it big?", "おおきい？", "No. It's small.", "ううん。ちいさいよ。"],
    ]),
    T("Ask me one more!", "もう 1つ きいて！", [
      ["Can it swim?", "およげる？", "Yes, it can!", "うん、およげる！"],
      ["Can it jump?", "ジャンプ できる？", "No, it can't!", "ううん、できない！"],
    ]),
    T("It's green. It's slow. Guess!", "みどりいろ。ゆっくり。あててみて！", [
      ["It's a turtle!", "カメだ！", "That's right!", "せいかい！"],
      ["Is it a turtle?", "カメ？", "Yes! You got it!", "そう！ あたり！"],
    ]),
    T("Now I guess! Can your animal swim?", "こんどは ぼくが あてるよ！ きみの どうぶつは およげる？", [
      ["Yes, it can.", "うん、およげる。", "Hmm... a fish? A dolphin? So hard!", "うーん… さかな？ イルカ？ むずかしい！"],
      ["No, it can't.", "ううん、およげない。", "Hmm... a cat? A snail? So hard!", "うーん… ねこ？ カタツムリ？ むずかしい！"],
    ]),
  ], ["That was a fun quiz!", "たのしい クイズだったね！"]),

  L(46, "riko", [
    T("Hi! Wow! Is this your house?", "やあ！ わあ！ ここが きみの おうち？", [
      ["Yes! Come in!", "うん！ どうぞ はいって！", "Thank you!", "ありがとう！"],
      ["Yes! Come in, Riko!", "うん！ はいって、リコ！", "Thanks! Wow, a big house!", "ありがとう！ わあ、おおきい おうち！"],
    ]),
    T("What room is this?", "この へやは なに？", [
      ["This is the kitchen.", "ここは だいどころ。", "Wow! It smells good!", "わあ！ いい におい！"],
      ["This is the bathroom.", "ここは おふろ。", "It's so clean!", "とっても きれい！"],
    ]),
    T("Where is your room?", "きみの へやは どこ？", [
      ["Here! This is my room.", "ここ！ これが じぶんの へや。", "Cool! I like your room!", "かっこいい！ きみの へや すき！"],
      ["It's here! Come in!", "ここだよ！ はいって！", "Wow! So many toys!", "わあ！ おもちゃが いっぱい！"],
    ]),
  ], ["Thank you! I love your house!", "ありがとう！ きみの おうち、すてき！"]),

  L(47, "kiko", [
    T("Oh no! My cap! Help me!", "たいへん！ わたしの ぼうし！ たすけて！", [
      ["Where is your cap?", "ぼうしは どこ？", "Hmm... I don't know!", "うーん… わからない！"],
      ["OK! Let's look!", "いいよ！ さがそう！", "Thank you!", "ありがとう！"],
    ]),
    T("Look around! Where is it?", "まわりを みて！ どこに ある？", [
      ["It's on the bed!", "ベッドの うえだよ！", "There it is! Thanks!", "あった！ ありがとう！"],
      ["It's on the chair!", "いすの うえだよ！", "Oh, there it is! Thank you!", "あ、あった！ ありがとう！"],
      ["It's in the box!", "はこの なかだよ！", "Yes! Found it!", "うん！ みつけた！"],
    ]),
    T("Now where is my bag?", "こんどは わたしの かばんは どこ？", [
      ["It's on the table.", "テーブルの うえ。", "Oh, yes! Thanks!", "あ、ほんとだ！ ありがとう！"],
      ["It's in the box, too!", "それも はこの なか！", "Ha ha! Thank you!", "あはは！ ありがとう！"],
    ]),
    T("Thank you! Let's go to school!", "ありがとう！ がっこうに いこう！", [
      ["OK! Let's go!", "うん！ いこう！", "Hurry, hurry!", "いそいで、いそいで！"],
      ["Wait! Where is my cap?", "まって！ じぶんの ぼうしは どこ？", "Ha ha! It's on your head!", "あはは！ きみの あたまの うえ！"],
    ]),
  ], ["We're ready for school!", "がっこうへ いく じゅんび できた！"]),

  L(48, "birimo", [
    T("Where is my ball?", "ぼくの ボール どこ？", [
      ["It's under the table!", "テーブルの したに あるよ！", "Under the table? Let me look!", "テーブルの した？ みてみる！"],
      ["It's by the door!", "ドアの そばに あるよ！", "By the door? Let me look!", "ドアの そば？ みてみる！"],
      ["Is it on the sofa?", "ソファの うえ かな？", "Hmm, let me look!", "うーん、みてみる！"],
    ]),
    T("Oh! Look over there! Is that it?", "あっ！ あそこ みて！ あれ かな？", [
      ["Yes! Found it!", "うん！ みつけた！", "Yay! My ball!", "やった！ ぼくの ボール！"],
      ["Yes! It's by the window!", "うん！ まどの そばに ある！", "Yay! Thank you!", "やった！ ありがとう！"],
    ]),
    T("Now where is my hat?", "こんどは ぼくの ぼうし どこ？", [
      ["It's under the sofa.", "ソファの した。", "Oh! There it is!", "あっ！ あった！"],
      ["It's by the shelf.", "たなの そば。", "Oh! Yes, there it is!", "あっ！ ほんとだ、あった！"],
    ]),
    T("Can you get it?", "とって くれる？", [
      ["Sure! Here you are.", "いいよ！ はい、どうぞ。", "Thank you!", "ありがとう！"],
      ["OK! Found it!", "いいよ！ みつけた！", "Hooray! Thanks!", "やったあ！ ありがとう！"],
    ]),
  ], ["You're a great finder!", "きみは さがすのが じょうずだね！"]),

  L(49, "haru", [
    T("Oh no! What a mess!", "うわあ！ ちらかってる！", [
      ["Clean up, please!", "かたづけてね！", "OK, OK! Ha ha!", "はい、はい！ あはは！"],
      ["Let's clean up!", "かたづけよう！", "OK! Let's do it!", "うん！ やろう！"],
    ]),
    T("Where do the blocks go?", "つみきは どこに しまう？", [
      ["Put the blocks in the box.", "つみきを はこに いれて。", "OK! In they go!", "よし！ いれるよ！"],
      ["In the box!", "はこの なか！", "OK! In the box!", "わかった！ はこの なか！"],
    ]),
    T("And the crayons?", "クレヨンは？", [
      ["Put the crayons in the box.", "クレヨンを はこに いれて。", "OK! Done!", "よし！ できた！"],
      ["In the box, too!", "それも はこの なか！", "OK!", "わかった！"],
    ]),
    T("Is that everything?", "これで ぜんぶ？", [
      ["Yes! All done!", "うん！ おわり！", "Yay! So clean!", "やった！ ぴかぴか！"],
      ["No! Where is the doll?", "ううん！ にんぎょうは どこ？", "Here! Under the bed! Now all done!", "ここ！ ベッドの した！ これで おわり！"],
    ]),
  ], ["Our room is so clean!", "へやが ぴかぴかに なったね！"]),

  L(50, "riko", [
    T("Oh no! Ms. Emma can't find her key!", "たいへん！ エマせんせいが かぎを なくしちゃった！", [
      ["Where is the key?", "かぎは どこ？", "I don't know! Let's look!", "わからない！ さがそう！"],
      ["Is it under the bed?", "ベッドの した かな？", "Hmm, let's look!", "うーん、みてみよう！"],
    ]),
    T("Is it on the table?", "テーブルの うえ かな？", [
      ["No, it isn't.", "ううん、ない。", "Hmm... where is it?", "うーん… どこだろう？"],
      ["No. Is it under the bed?", "ないよ。ベッドの した かな？", "Let's look! Hmm, not here.", "みてみよう！ うーん、ここには ない。"],
    ]),
    T("Look at the box! Where is it?", "はこを みて！ どこに ある？", [
      ["It's in the box!", "はこの なかだ！", "Yes! Found it!", "うん！ みつけた！"],
      ["It's in the box! Found it!", "はこの なかだ！ みつけた！", "Yay! Hooray!", "やった！ ばんざい！"],
    ]),
  ], ["Ms. Emma is so happy!", "エマせんせい、とっても よろこんでるよ！"]),

  L(51, "kiko", [
    T("It's Saturday! Let's go to the park!", "どようびだ！ こうえんに いこう！", [
      ["Sounds good!", "いいね！", "Yay!", "やった！"],
      ["OK! Let's go!", "うん！ いこう！", "Let's go!", "いこう！"],
    ]),
    T("Hmm, wait. It's hot today. Any ideas?", "うーん、まって。きょうは あついね。どこか いい ところ ある？", [
      ["Let's go to the library.", "としょかんに いこう。", "Sounds good! It's cool there.", "いいね！ すずしいもんね。"],
      ["Let's go to the pool.", "プールに いこう。", "Sounds good! Splash!", "いいね！ バシャーン！"],
      ["Let's go to the store.", "おみせに いこう。", "Sounds good! Let's get ice cream!", "いいね！ アイスを かおう！"],
    ]),
    T("After that, let's go to the toy store. OK?", "その あと、おもちゃやさんに いこう。いい？", [
      ["Sounds good!", "いいね！", "Yay!", "やった！"],
      ["OK! Let's go!", "うん！ いこう！", "Let's go!", "いこう！"],
    ]),
  ], ["What a fun Saturday!", "たのしい どようびだね！"]),

  L(52, "haru", [
    T("Let's go to the zoo!", "どうぶつえんに いこう！", [
      ["Yay! How do we go?", "やった！ なにで いく？", "Good question! Hmm...", "いい しつもん！ うーん…"],
      ["Sounds good!", "いいね！", "Yay! Let's go!", "やった！ いこう！"],
    ]),
    T("It's far. By bike or by bus?", "とおいよ。じてんしゃ？ バス？", [
      ["By bus!", "バス！", "OK! Here comes the bus!", "よし！ バスが きたよ！"],
      ["By bike! Ha ha!", "じてんしゃ！ あはは！", "Too far! Let's take the bus!", "とおすぎるよ！ バスに しよう！"],
    ]),
    T("Oh no! The bus is full! Now what?", "あれ！ バスが まんいん！ どうしよう？", [
      ["By train!", "でんしゃ！", "Good idea! Choo choo!", "いい かんがえ！ ガタンゴトン！"],
      ["By taxi!", "タクシー！", "Wow! OK!", "わあ！ いいよ！"],
    ]),
  ], ["We're at the zoo! Hooray!", "どうぶつえんに ついた！ ばんざい！"]),

  L(53, "haru", [
    T("Look! The light is red!", "みて！ しんごうが あか！", [
      ["Stop!", "とまれ！", "OK! Let's wait.", "うん！ まとう。"],
      ["Stop! It's red.", "とまれ！ あかだよ。", "Right! Wait, wait.", "そうだね！ まって、まって。"],
    ]),
    T("Now it's green! What do we do?", "みどりに なった！ どうする？", [
      ["Look left and right.", "ひだりと みぎを みて。", "Left... right... no cars!", "ひだり… みぎ… くるま、こない！"],
      ["Go! It's green.", "すすめ！ みどりだよ。", "Wait! Look left and right first!", "まって！ さきに ひだりと みぎを みて！"],
    ]),
    T("No cars! Can we go now?", "くるまは ないね！ もう いい？", [
      ["Yes! Go!", "うん！ すすめ！", "Let's walk!", "あるこう！"],
      ["Yes! Let's walk.", "うん！ あるこう。", "OK! Hold my hand!", "うん！ てを つなごう！"],
    ]),
  ], ["We did it! Safe and sound!", "できた！ あんぜんに わたれたね！"]),

  L(54, "riko", [
    T("Look! A bakery! It smells so good!", "みて！ パンやさん！ すごく いい におい！", [
      ["Let's go to the bakery!", "パンやさんに いこう！", "Yes! Let's go!", "うん！ いこう！"],
      ["It smells good!", "いい におい！", "Let's go in!", "はいってみよう！"],
    ]),
    T("Wow, so much bread! What do you want?", "わあ、パンが いっぱい！ なにが ほしい？", [
      ["I want a melon bun.", "メロンパンが ほしい。", "Me too! It's sweet!", "わたしも！ あまいよね！"],
      ["I want a donut.", "ドーナツが ほしい。", "Ooh, yummy!", "わあ、おいしそう！"],
      ["I want 〇〇.", "〇〇が ほしい。", "OK!", "いいよ！"],
    ]),
    T("Let's put it in a bag. Here you are.", "ふくろに いれよう。はい、どうぞ。", [
      ["Thank you!", "ありがとう！", "You're welcome!", "どういたしまして！"],
      ["Thanks, Riko!", "ありがとう、リコ！", "You're welcome! Yum!", "どういたしまして！ おいしそう！"],
    ]),
    T("Now what?", "つぎは どうする？", [
      ["Let's go to the park.", "こうえんに いこう。", "Good idea! A bread picnic!", "いい かんがえ！ パンの ピクニック！"],
      ["Let's go to the flower shop.", "はなやさんに いこう。", "OK! Pretty flowers!", "いいよ！ きれいな はな！"],
    ]),
  ], ["I love our town!", "わたしたちの まち、だいすき！"]),

  L(55, "kiko", [
    T("No school today! What do you want to do?", "きょうは がっこう おやすみ！ なにを したい？", [
      ["Let's go to the zoo!", "どうぶつえんに いこう！", "Yay! The zoo!", "やった！ どうぶつえん！"],
      ["Let's go to the aquarium!", "すいぞくかんに いこう！", "Yay! The aquarium!", "やった！ すいぞくかん！"],
    ]),
    T("OK! But it's far!", "いいよ！ でも とおいよ！", [
      ["How do we go?", "なにで いく？", "By bus! Here's the bus!", "バス！ ほら、バスだよ！"],
      ["By bus!", "バスで！", "Good idea! Here comes the bus!", "いい かんがえ！ バスが きたよ！"],
    ]),
    T("Get on! Where do you want to sit?", "のって！ どこに すわりたい？", [
      ["Here!", "ここ！", "OK! I'm next to you!", "いいよ！ わたしは となり！"],
      ["By the window!", "まどの そば！", "Good! We can see the town!", "いいね！ まちが みえるね！"],
    ]),
    T("Look! We're almost there! Push the button!", "みて！ もうすぐ つくよ！ ボタンを おして！", [
      ["Stop, please!", "とまって ください！", "Ding! Let's get off!", "ピンポーン！ おりよう！"],
      ["OK! Stop, please!", "うん！ とまって ください！", "Ding, ding! We're here!", "ピンポン！ ついたね！"],
    ]),
  ], ["What a fun bus trip!", "たのしい バスの おでかけだね！"]),

  L(56, "riko", [
    T("I like spring. I like flowers. What season do you like?", "わたしは はるが すき。はなが すきなの。きみは どの きせつが すき？", [
      ["I like summer.", "なつが すき。", "Summer is fun!", "なつ、たのしいよね！"],
      ["I like winter.", "ふゆが すき。", "Winter is cool!", "ふゆ、いいね！"],
      ["I like 〇〇.", "〇〇が すき。", "Oh, nice!", "へえ、いいね！"],
    ]),
    T("Why?", "どうして？", [
      ["I can swim!", "およげるから！", "Swimming is so fun!", "すいえい、たのしいよね！"],
      ["I can make a snowman!", "ゆきだるまが つくれるから！", "Wow! A big snowman!", "わあ！ おおきな ゆきだるま！"],
      ["I can 〇〇!", "〇〇が できるから！", "Oh, I see! Cool!", "なるほど！ いいね！"],
    ]),
    T("What can you do in fall?", "あきは なにが できる？", [
      ["I can see red leaves.", "あかい はっぱが みられる。", "Yes! So pretty!", "うん！ きれいだね！"],
      ["I can eat sweet potatoes.", "やきいもが たべられる。", "Yum! Me too!", "おいしい！ わたしも！"],
    ]),
  ], ["Every season is fun!", "どの きせつも たのしいね！"]),

  L(57, "haru", [
    T("Listen! Boom, boom! It's the summer festival!", "きいて！ ドン、ドン！ なつまつりだ！", [
      ["Let's go to the festival!", "おまつりに いこう！", "Yes! Let's go!", "うん！ いこう！"],
      ["Yay! Let's go!", "やった！ いこう！", "Come on!", "はやく！"],
    ]),
    T("I'm hungry. What do you want?", "おなか すいた。なにが ほしい？", [
      ["I want watermelon!", "すいかが ほしい！", "Yum! Cold watermelon!", "おいしい！ つめたい すいか！"],
      ["I want a goldfish!", "きんぎょが ほしい！", "Ha ha! You can't eat it!", "あはは！ たべられないよ！"],
    ]),
    T("Look up! Boom!", "うえを みて！ ドーン！", [
      ["Look at the fireworks!", "はなびを みて！", "Wow! So big!", "わあ！ おおきい！"],
      ["How pretty!", "きれい！", "Yes! So pretty!", "うん！ とっても きれい！"],
    ]),
    T("Which color do you like?", "どの いろが すき？", [
      ["I like the red ones.", "あかいのが すき。", "Me too! Red is cool!", "ぼくも！ あか かっこいい！"],
      ["I like the pink ones! How pretty!", "ピンクのが すき！ きれい！", "Yes! Like flowers!", "うん！ はな みたい！"],
    ]),
  ], ["What a pretty summer night!", "きれいな なつの よるだね！"]),

  L(58, "kiko", [
    T("Hello! Wow, nice costume!", "こんにちは！ わあ、すてきな かそう！", [
      ["Trick or treat!", "おかし くれないと いたずら するぞ！", "Ha ha! OK, OK!", "あはは！ わかった、わかった！"],
      ["Trick or treat! Happy Halloween!", "トリック・オア・トリート！ ハッピーハロウィン！", "Happy Halloween to you, too!", "きみも ハッピーハロウィン！"],
    ]),
    T("Happy Halloween! Here's some candy.", "ハッピーハロウィン！ はい、おかしを どうぞ。", [
      ["Thank you!", "ありがとう！", "You're welcome!", "どういたしまして！"],
      ["Thank you! Happy Halloween!", "ありがとう！ ハッピーハロウィン！", "Happy Halloween!", "ハッピーハロウィン！"],
    ]),
    T("What are you?", "きみは なんの かそう？", [
      ["I'm a ghost! Boo!", "おばけだよ！ ばあ！", "Ahh! I'm scared!", "きゃー！ こわい！"],
      ["I'm a witch!", "まじょだよ！", "Me too! Two witches!", "わたしも！ まじょが ふたり！"],
      ["I'm a 〇〇!", "〇〇だよ！", "Cool costume!", "かっこいい かそう！"],
    ]),
  ], ["Have fun tonight!", "こんやは たのしんでね！"]),

  L(59, "kiko", [
    T("Hi! Happy New Year!", "やあ！ あけまして おめでとう！", [
      ["Happy New Year!", "あけまして おめでとう！", "Let's have fun this year!", "ことしも たのしもうね！"],
      ["Happy New Year, Kiko!", "キコ、あけまして おめでとう！", "Hooray! A new year!", "ばんざい！ あたらしい とし！"],
    ]),
    T("Look! It's snowing! What do you want to do?", "みて！ ゆきだ！ なにを したい？", [
      ["Let's make a snowman!", "ゆきだるまを つくろう！", "Yes! A big one!", "うん！ おおきいのを！"],
      ["Let's fly a kite!", "たこあげ しよう！", "OK! Up, up, up!", "いいよ！ たかく たかく！"],
    ]),
    T("I like winter. Your turn!", "わたしは ふゆが すき。きみの ばん！", [
      ["I like winter, too!", "おなじ！ ふゆが すき！", "Yay! Snow friends!", "やった！ ゆき なかま！"],
      ["I like summer.", "なつが すき。", "Ha ha! It's cold now!", "あはは！ いまは さむいよ！"],
      ["I like 〇〇.", "〇〇が すき。", "Oh, nice!", "へえ、いいね！"],
    ]),
    T("Let's eat rice cakes! Do you like rice cakes?", "おもちを たべよう！ おもちは すき？", [
      ["Yes! I like rice cakes!", "うん！ おもち すき！", "Me too! Yummy!", "わたしも！ おいしい！"],
      ["No, I don't.", "ううん、すきじゃない。", "That's OK! Have some candy!", "だいじょうぶ！ キャンディー どうぞ！"],
    ]),
  ], ["What a happy New Year!", "たのしい おしょうがつだね！"]),

  L(60, "birimo", [
    T("Welcome to my season party! What do you like?", "ぼくの きせつパーティーへ ようこそ！ なにが すき？", [
      ["I like summer.", "なつが すき。", "Me too! Hot and fun!", "ぼくも！ あつくて たのしい！"],
      ["I like winter.", "ふゆが すき。", "Cool! Snowball time!", "いいね！ ゆきがっせんだ！"],
      ["I like 〇〇.", "〇〇が すき。", "Oh, nice!", "へえ、いいね！"],
    ]),
    T("I'm hungry! What do you want?", "おなか すいた！ なにが ほしい？", [
      ["I want ice cream!", "アイスクリームが ほしい！", "Yum! Here you are!", "おいしい！ どうぞ！"],
      ["I want a cookie!", "クッキーが ほしい！", "OK! A big cookie!", "いいよ！ おおきな クッキー！"],
    ]),
    T("Oh no! Where is my cap?", "あれ！ ぼくの ぼうし どこ？", [
      ["It's under the table!", "テーブルの した！", "Oh! There it is! Thanks!", "あっ！ あった！ ありがとう！"],
      ["It's on your head!", "あたまの うえ だよ！", "Ha ha! Oops!", "あはは！ しまった！"],
    ]),
    T("Now let's go out! Any ideas?", "さあ、おでかけ しよう！ どこが いい？", [
      ["Let's go to the zoo!", "どうぶつえんに いこう！", "Yay! Let's go by bus!", "やった！ バスで いこう！"],
      ["Let's go to the park!", "こうえんに いこう！", "Yay! Let's play!", "やった！ あそぼう！"],
    ]),
  ], ["You're so good at English!", "きみは えいごが じょうずだね！"]),
];
