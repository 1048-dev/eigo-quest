/**
 * run20 A: ワールド1（L1〜30・小1）の ロールプレイ台本（お手本）。
 * 小1 は 3〜4 ターン・とても みじかく。相手の セリフの あとに 子どもが こたえ、相手は その こたえに 反応する。
 * 日本語は ひらがな・カタカナ だけ（L1〜400）。
 */
import { L, T, type LessonRolePlay } from "./helpers";

export const WORLD_01: LessonRolePlay[] = [
  L(1, "haru", [
    T("Hello! I'm Haru. What's your name?", "こんにちは！ ぼくは ハル。きみの なまえは？", [
      ["Hello! I'm 〇〇.", "こんにちは！ 〇〇です。", "What a nice name!", "すてきな なまえだね！"],
      ["Hi! I'm 〇〇.", "やあ！ 〇〇です。", "Cool name!", "かっこいい なまえ！"],
    ]),
    T("Nice to meet you!", "はじめまして！", [
      ["Nice to meet you, too!", "こちらこそ、はじめまして！", "Hooray! Let's be friends!", "やったあ！ ともだちに なろう！"],
      ["Nice to meet you, Haru!", "はじめまして、ハル！", "Yay! Let's be friends!", "わーい！ ともだちに なろう！"],
    ]),
    T("Look! A little bird! Say hello!", "みて！ ちいさな とり！ こんにちはって いってみて！", [
      ["Hello, bird!", "こんにちは、とりさん！", "Tweet tweet! The bird says hello!", "ピヨピヨ！ とりさんも「こんにちは」だって！"],
      ["Hi, bird!", "やあ、とりさん！", "Tweet! The bird says hi, too!", "ピヨ！ とりさんも「やあ」だって！"],
    ]),
  ], ["You're a great friend. Bye for now!", "きみは すてきな ともだち。またね！"]),

  L(2, "kiko", [
    T("It's time to go home. Goodbye!", "もう かえる じかん。さようなら！", [
      ["Goodbye!", "さようなら！", "Oh, wait!", "あ、まって！"],
      ["See you, Kiko!", "またね、キコ！", "Oh, wait!", "あ、まって！"],
    ]),
    T("Let's play tomorrow, OK?", "あした あそぼうね、いい？", [
      ["Yes! See you tomorrow!", "うん！ また あしたね！", "Yay!", "やった！"],
      ["OK! See you!", "いいよ！ またね！", "Great!", "よかった！"],
    ]),
    T("Look! My bus! Bye-bye!", "みて！ バスが きた！ バイバイ！", [
      ["Bye-bye, Kiko!", "バイバイ、キコ！", "Bye! Be careful!", "バイバイ！ きを つけてね！"],
      ["Goodbye! See you!", "さようなら！ またね！", "See you!", "またね！"],
    ]),
  ], ["Have fun at home!", "おうちで たのしくね！"]),

  L(3, "riko", [
    T("Good morning! How are you?", "おはよう！ げんき？", [
      ["I'm fine, thanks.", "げんきだよ、ありがとう。", "Good to hear!", "よかった！"],
      ["I'm great!", "すごく げんき！", "Wow, super!", "わあ、すごいね！"],
    ]),
    T("Now you ask me!", "こんどは わたしに きいてみて！", [
      ["How are you?", "げんき？", "I'm great, thanks!", "すごく げんきだよ、ありがとう！"],
      ["How are you, Riko?", "リコは げんき？", "I'm good, thanks!", "げんきだよ、ありがとう！"],
    ]),
    T("Let's go to class! Are you ready?", "きょうしつに いこう！ じゅんび できた？", [
      ["Yes! I'm ready!", "うん！ できたよ！", "Great! Let's go!", "よし！ いこう！"],
      ["Yes! Let's go!", "うん！ いこう！", "Yay! Let's go together!", "わーい！ いっしょに いこう！"],
    ]),
  ], ["Let's have fun today!", "きょうも たのしもうね！"]),

  L(4, "birimo", [
    T("I'm hungry! How are you?", "おなか すいた！ きみは どう？", [
      ["I'm hungry, too!", "おなじ！ おなか すいた！", "It's almost lunchtime!", "もうすぐ おひるごはんだね！"],
      ["I'm happy!", "うれしいよ！", "Yay! That's good!", "やった！ よかったね！"],
      ["I'm sleepy.", "ねむいよ。", "Oh! Big yawn!", "あらら！ おおきな あくび！"],
    ]),
    T("Look! It's lunchtime! How are you now?", "みて！ おひるごはんの じかん！ いまは どんな きもち？", [
      ["I'm happy!", "うれしい！", "Me too!", "ぼくも！"],
      ["I'm hungry!", "おなか すいた！", "Let's eat!", "たべよう！"],
    ]),
    T("Yum! I love lunch!", "おいしい！ おひるごはん だいすき！", [
      ["Me too!", "おなじ！", "Yay! Lunch friends!", "やった！ おひるごはん なかま！"],
      ["I'm sleepy now.", "こんどは ねむく なった。", "Ha ha! Time for a nap!", "あはは！ おひるねの じかんだね！"],
    ]),
  ], ["Let's eat together again!", "また いっしょに たべようね！"]),

  L(5, "birimo", [
    T("Hello! I'm Birimo! What's your name?", "こんにちは！ ぼくは ビリモ！ きみの なまえは？", [
      ["Hello! I'm 〇〇.", "こんにちは！ 〇〇です。", "Welcome to my party!", "ぼくの パーティーへ ようこそ！"],
      ["Hi! I'm 〇〇.", "やあ！ 〇〇です。", "Welcome! Come in!", "ようこそ！ どうぞ！"],
    ]),
    T("How are you today?", "きょうは げんき？", [
      ["I'm fine, thanks.", "げんきだよ、ありがとう。", "Good! Have some cake!", "よかった！ ケーキを どうぞ！"],
      ["I'm happy!", "うれしい！", "Me too! Party time!", "ぼくも！ パーティーだ！"],
      ["I'm sleepy.", "ねむい。", "Oh! Have some juice!", "あっ！ ジュースを どうぞ！"],
    ]),
    T("The party is over. See you!", "パーティーは おしまい。またね！", [
      ["See you, Birimo!", "またね、ビリモ！", "See you! Come again!", "またね！ また きてね！"],
      ["Goodbye!", "さようなら！", "Bye-bye! Come again!", "バイバイ！ また きてね！"],
    ]),
  ], ["Thank you for coming!", "きてくれて ありがとう！"]),

  L(6, "kiko", [
    T("Look at my apple picture. What color is it?", "わたしの りんごの え、みて。なにいろ？", [
      ["It's red!", "あかだよ！", "Yes! A red apple!", "そう！ あかい りんご！"],
      ["Red!", "あか！", "That's right! Red!", "そのとおり！ あか！"],
    ]),
    T("Now look at the sky. What color is it?", "こんどは そらを みて。なにいろ？", [
      ["It's blue!", "あおだよ！", "Yes! A big blue sky!", "そう！ おおきな あおい そら！"],
      ["Blue!", "あお！", "Right! Blue, blue sky!", "そうだね！ あおい あおい そら！"],
    ]),
    T("Your turn! Ask me about this banana.", "きみの ばん！ この バナナの いろを きいてみて。", [
      ["What color is it?", "なにいろ？", "It's yellow!", "きいろだよ！"],
      ["What color is the banana?", "バナナは なにいろ？", "Yellow! Yummy!", "きいろ！ おいしそう！"],
    ]),
  ], ["What a colorful picture! Thank you!", "カラフルな え！ ありがとう！"]),

  L(7, "kiko", [
    T("I like orange. What color do you like?", "わたしは オレンジが すき。きみは なにいろが すき？", [
      ["I like pink.", "ピンクが すき。", "Pink is so pretty!", "ピンク、とっても かわいいね！"],
      ["I like purple.", "むらさきが すき。", "Purple is cool!", "むらさき、かっこいい！"],
      ["I like 〇〇.", "〇〇が すき。", "Oh, nice color!", "いい いろだね！"],
    ]),
    T("Look at the balloons! I like pink balloons!", "ふうせんを みて！ わたしは ピンクの ふうせんが すき！", [
      ["Me too!", "おなじ！", "Pink balloons are the best!", "ピンクの ふうせん さいこう！"],
      ["I like white balloons.", "しろい ふうせんが すき。", "White is nice, too!", "しろも いいね！"],
      ["I like 〇〇 balloons.", "〇〇の ふうせんが すき。", "Good choice!", "いいね！"],
    ]),
    T("Let's get two balloons! Here you are.", "ふうせんを 2つ もらおう！ はい、どうぞ。", [
      ["Thank you!", "ありがとう！", "You're welcome!", "どういたしまして！"],
      ["Thank you, Kiko!", "ありがとう、キコ！", "You're welcome! Let's play!", "どういたしまして！ あそぼう！"],
    ]),
  ], ["Balloons are fun!", "ふうせんって たのしいね！"]),

  L(8, "kiko", [
    T("Look at your hand. How many fingers?", "てを みて。ゆびは なんぼん？", [
      ["Five.", "5ほん。", "Yes! Five fingers!", "そう！ ゆびは 5ほん！"],
      ["Five fingers!", "ゆびは 5ほん！", "That's right! Five!", "そのとおり！ 5ほん！"],
      ["One, two, three, four, five!", "1、2、3、4、5！", "Great counting! Five!", "じょうずに かぞえたね！ 5ほん！"],
    ]),
    T("How many eyes do you have?", "めは いくつ ある？", [
      ["Two.", "2つ。", "Yes! Two eyes!", "そう！ めは 2つ！"],
      ["Two eyes!", "めは 2つ！", "Right! One, two!", "そうだね！ 1、2！"],
    ]),
    T("And how many noses?", "じゃあ、はなは いくつ？", [
      ["One!", "1つ！", "Yes! Just one nose! Ha ha!", "そう！ はなは 1つだけ！ あはは！"],
      ["One nose!", "はなは 1つ！", "Right! One cute nose!", "そうだね！ かわいい はなが 1つ！"],
    ]),
  ], ["You're good at counting!", "かぞえるのが じょうずだね！"]),

  L(9, "haru", [
    T("Let's count to ten! One, two, three... Your turn!", "10まで かぞえよう！ 1、2、3… きみの ばん！", [
      ["Four, five, six.", "4、5、6。", "Yes! Keep going!", "そう！ つづけて！"],
      ["OK! Four, five, six.", "いいよ！ 4、5、6。", "Nice! Keep going!", "いいね！ つづけて！"],
    ]),
    T("Seven comes next. Can you count to ten?", "つぎは 7。10まで かぞえられる？", [
      ["Yes! Seven, eight, nine, ten!", "うん！ 7、8、9、10！", "Wow! You did it!", "わあ！ できたね！"],
      ["Sure! Seven, eight, nine, ten!", "まかせて！ 7、8、9、10！", "Ten! Hooray!", "10！ やったあ！"],
    ]),
    T("Now let's play hide-and-seek! I'll hide. Count to ten!", "こんどは かくれんぼ しよう！ ぼくが かくれるね。10まで かぞえて！", [
      ["One, two, three, four, five, six, seven, eight, nine, ten!", "1、2、3、4、5、6、7、8、9、10！", "Ten! Can you find me?", "10！ みつけられるかな？"],
      ["OK! Let's count! One, two, three...", "いいよ！ かぞえよう！ 1、2、3…", "I'm hiding! Keep counting!", "かくれてるよ！ つづけて かぞえてね！"],
    ]),
  ], ["You found me! That was fun!", "みつかっちゃった！ たのしかったね！"]),

  L(10, "birimo", [
    T("Welcome to my balloon shop! What color?", "ふうせんやさんへ ようこそ！ なにいろに する？", [
      ["Red, please.", "あかを ください。", "OK! A red balloon!", "はい！ あかい ふうせん！"],
      ["Blue, please.", "あおを ください。", "OK! A blue balloon!", "はい！ あおい ふうせん！"],
      ["Yellow, please.", "きいろを ください。", "OK! A yellow balloon!", "はい！ きいろい ふうせん！"],
    ]),
    T("How many?", "いくつ？", [
      ["Two, please.", "2つ ください。", "Two balloons! One, two!", "ふうせん 2つ！ 1、2！"],
      ["One, please.", "1つ ください。", "One balloon! OK!", "ふうせん 1つ！ わかった！"],
      ["Three, please.", "3つ ください。", "Three balloons! Wow!", "ふうせん 3つ！ わあ！"],
    ]),
    T("Here you are.", "はい、どうぞ。", [
      ["Thank you!", "ありがとう！", "You're welcome! Come again!", "どういたしまして！ また きてね！"],
      ["Thank you, Birimo!", "ありがとう、ビリモ！", "You're welcome!", "どういたしまして！"],
    ]),
  ], ["Have fun with your balloons!", "ふうせんで たのしんでね！"]),

  L(11, "kiko", [
    T("Let's warm up! Touch your head!", "じゅんび たいそう しよう！ あたまを さわって！", [
      ["Head!", "あたま！", "Yes, your head!", "そう、あたま！"],
      ["OK! Head!", "はい！ あたま！", "Great!", "いいね！"],
    ]),
    T("Your turn! Tell me what to touch.", "きみの ばん！ どこを さわるか いってね。", [
      ["Touch your nose!", "はなを さわって！", "OK! My nose!", "はい！ はな！"],
      ["Touch your shoulders!", "かたを さわって！", "OK! My shoulders!", "はい！ かた！"],
      ["Touch your toes!", "つまさきを さわって！", "OK! My toes! Ouch!", "はい！ つまさき！ いたた！"],
    ]),
    T("That was fun! One more time?", "たのしかった！ もう いっかい？", [
      ["One more time!", "もう いっかい！", "OK! Head, shoulders, knees and toes!", "いいよ！ あたま、かた、ひざ、つまさき！"],
      ["Yes! Touch your knees!", "うん！ ひざを さわって！", "Knees! Got it!", "ひざ！ わかった！"],
    ]),
  ], ["Good warm-up! Let's play!", "いい じゅんび たいそう！ あそぼう！"]),

  L(12, "riko", [
    T("Let's draw a face! You draw now. What's this?", "かおを かこう！ こんどは きみが かいて。これ なあに？", [
      ["This is the nose.", "これは はな。", "Oh! A funny nose!", "わあ！ おもしろい はな！"],
      ["This is the mouth.", "これは くち。", "A big smile!", "にっこり くち！"],
      ["Eyes!", "め！", "OK! Two big eyes!", "うん！ おおきな めが 2つ！"],
    ]),
    T("Now point to your face. What's this?", "こんどは じぶんの かおを ゆびさして。これ なあに？", [
      ["This is my nose.", "これは じぶんの はな。", "Yes! Your nose!", "そう！ きみの はな！"],
      ["This is my mouth.", "これは じぶんの くち。", "Yes! Your mouth! Say ahh!", "そう！ くち！ あーん！"],
      ["This is my 〇〇.", "これは じぶんの 〇〇。", "Oh, I see!", "なるほど！"],
    ]),
    T("Look at my picture. Big eyes! Do you like it?", "わたしの え、みて。おおきな め！ すき？", [
      ["Yes! Funny face!", "うん！ おもしろい かお！", "Ha ha! Thank you!", "あはは！ ありがとう！"],
      ["Yes! Big eyes!", "うん！ おおきな め！", "Thank you! Big, big eyes!", "ありがとう！ おおきな おおきな め！"],
    ]),
  ], ["Let's draw more faces!", "もっと かおを かこうね！"]),

  L(13, "haru", [
    T("What's in my bag? Guess! What's this?", "ぼくの かばんに なにが あるかな？ あててね！ これ なあに？", [
      ["It's a pencil.", "えんぴつ だよ。", "Yes! It's a pencil!", "あたり！ えんぴつ！"],
      ["It's a book.", "ほん だよ。", "Oh, it's a pencil! Look!", "あっ、えんぴつ だよ！ ほら！"],
    ]),
    T("Guess again! What's this?", "もう いちど あててね！ これ なあに？", [
      ["It's a book.", "ほん だよ。", "Yes! It's my book!", "あたり！ ぼくの ほん！"],
      ["It's a ruler.", "じょうぎ だよ。", "Oh, it's a book! Look!", "あっ、ほん だよ！ ほら！"],
      ["It's a 〇〇.", "〇〇 だよ。", "Good guess! It's a book!", "いい よそう！ ほん だったよ！"],
    ]),
    T("Your turn! Ask me.", "きみの ばん！ ぼくに きいて。", [
      ["What's this?", "これ なあに？", "It's a banana! I'm hungry!", "バナナだ！ おなか すいた！"],
      ["What's this, Haru?", "ハル、これ なあに？", "Hmm... It's a pen!", "うーん… ペンだ！"],
    ]),
  ], ["My bag is full of fun things!", "ぼくの かばんは たのしい もので いっぱい！"]),

  L(14, "riko", [
    T("Oops! I dropped your pencil! I'm sorry!", "あっ！ きみの えんぴつを おとしちゃった！ ごめんね！", [
      ["That's OK.", "いいよ。", "Thank you! You're kind.", "ありがとう！ やさしいね。"],
      ["That's OK, Riko.", "いいよ、リコ。", "Phew! Thank you!", "ほっ！ ありがとう！"],
    ]),
    T("Ouch! You stepped on my foot!", "いたっ！ わたしの あしを ふんだよ！", [
      ["I'm sorry!", "ごめんね！", "That's OK!", "いいよ！"],
      ["Oops! I'm sorry.", "あっ！ ごめんね。", "That's OK. Don't worry!", "いいよ。きに しないで！"],
    ]),
    T("Let's clean up together. OK?", "いっしょに かたづけよう。いい？", [
      ["OK!", "いいよ！", "Thank you! You're a good friend.", "ありがとう！ いい ともだちだね。"],
      ["OK! Let's clean up!", "うん！ かたづけよう！", "Yay! Teamwork!", "やった！ いっしょに やろう！"],
    ]),
  ], ["All clean! Yay!", "きれいに なった！ やったね！"]),

  L(15, "kiko", [
    T("Let's play 'Emma says'! Who goes first?", "「エマせんせいが いいました」ゲームを しよう！ だれから？", [
      ["My turn!", "じぶんの ばん！", "OK! You go first!", "いいよ！ きみから どうぞ！"],
      ["You first, Kiko!", "キコから どうぞ！", "Thank you! But you go first!", "ありがとう！ でも きみから どうぞ！"],
    ]),
    T("Your turn! Tell me what to do!", "きみの ばん！ なにを するか いってね！", [
      ["Emma says, touch your head!", "エマせんせいが いいました、あたまを さわって！", "Head! Easy!", "あたま！ かんたん！"],
      ["Emma says, open your book!", "エマせんせいが いいました、ほんを ひらいて！", "My book is open!", "ほんを ひらいたよ！"],
    ]),
    T("One more! Try to trick me!", "もう ひとつ！ ひっかけて みて！", [
      ["Open your mouth!", "くちを あけて！", "Ahh! Oops! You didn't say 'Emma says'!", "あーん！ あっ！「エマせんせいが いいました」って いってない！"],
      ["Touch your toes!", "つまさきを さわって！", "Toes! Oh no! You tricked me!", "つまさき！ あっ！ ひっかかった！"],
    ]),
  ], ["You're good at this game! Let's play again!", "この ゲーム じょうずだね！ また あそぼう！"]),

  L(16, "kiko", [
    T("I like dogs. Woof woof! What animal do you like?", "わたしは いぬが すき。ワンワン！ きみは どんな どうぶつが すき？", [
      ["I like cats.", "ねこが すき。", "Meow! Cats are cute!", "ニャー！ ねこ かわいいね！"],
      ["I like dogs.", "いぬが すき。", "You too? Yay! Woof!", "きみも？ やった！ ワン！"],
      ["I like 〇〇.", "〇〇が すき。", "Oh, nice!", "いいね！"],
    ]),
    T("Look! A baby rabbit! What do you think?", "みて！ うさぎの あかちゃん！ どう おもう？", [
      ["It's cute!", "かわいい！", "Yes! So cute!", "うん！ とっても かわいい！"],
      ["It's small!", "ちいさい！", "Yes! Tiny and soft!", "うん！ ちいさくて ふわふわ！"],
    ]),
    T("Do you like rabbits?", "うさぎは すき？", [
      ["Yes! I like rabbits!", "うん！ うさぎ すき！", "Me too! Hop, hop!", "わたしも！ ぴょん ぴょん！"],
      ["I like cats.", "ねこが すき。", "Cats are nice, too!", "ねこも いいね！"],
    ]),
  ], ["Animals are so fun!", "どうぶつって たのしいね！"]),

  L(17, "haru", [
    T("Let's go to the zoo! Look! A long, long nose! What's this?", "どうぶつえんに いこう！ みて！ ながーい はな！ これ なあに？", [
      ["It's an elephant!", "ぞう だよ！", "Yes! An elephant!", "そう！ ぞう！"],
      ["An elephant!", "ぞう！", "That's right! An elephant!", "そのとおり！ ぞう！"],
    ]),
    T("Is it big or small?", "おおきい？ ちいさい？", [
      ["It's big!", "おおきい！", "Yes! So big!", "うん！ とっても おおきい！"],
      ["It's very big!", "とっても おおきい！", "Big, big, big!", "おおきい おおきい！"],
    ]),
    T("Listen! Roar! What's this?", "きいて！ ガオー！ これ なあに？", [
      ["It's a lion!", "ライオン だよ！", "Yes! A lion! It's big, too!", "そう！ ライオン！ これも おおきいね！"],
      ["A lion!", "ライオン！", "Right! The king of animals!", "そうだね！ どうぶつの おうさま！"],
    ]),
  ], ["The zoo is so fun!", "どうぶつえんって たのしいね！"]),

  L(18, "kiko", [
    T("I have fruit! Do you like apples?", "くだものが あるよ！ りんごは すき？", [
      ["Yes, I do.", "うん、すき。", "Here's a red apple!", "あかい りんごを どうぞ！"],
      ["No, I don't.", "ううん、すきじゃない。", "That's OK!", "だいじょうぶ！"],
    ]),
    T("Do you like bananas?", "バナナは すき？", [
      ["Yes, I do!", "うん、すき！", "Me too! Bananas are sweet!", "わたしも！ バナナは あまいね！"],
      ["No, I don't. I like grapes.", "ううん、すきじゃない。ぶどうが すき。", "Grapes are yummy!", "ぶどう おいしいね！"],
    ]),
    T("What other fruit do you like?", "ほかに どんな くだものが すき？", [
      ["I like strawberries.", "いちごが すき。", "Yummy! Strawberries are red!", "おいしいよね！ いちごは あかい！"],
      ["I like oranges.", "オレンジが すき。", "Oranges are sweet and juicy!", "オレンジは あまくて ジューシー！"],
      ["I like 〇〇.", "〇〇が すき。", "Good choice!", "いいね！"],
    ]),
  ], ["Let's eat fruit together!", "いっしょに くだものを たべよう！"]),

  L(19, "haru", [
    T("Good morning! It's breakfast time. Bread or rice?", "おはよう！ あさごはんの じかん。パンと ごはん、どっち？", [
      ["Bread, please.", "パンを ください。", "OK! Here's your bread.", "はい！ パンを どうぞ。"],
      ["Rice, please.", "ごはんを ください。", "OK! Here's your rice.", "はい！ ごはんを どうぞ。"],
    ]),
    T("Milk or juice?", "ミルクと ジュース、どっち？", [
      ["Milk, please.", "ミルクを ください。", "OK! Here's some milk.", "はい、ミルク。"],
      ["Juice, please.", "ジュースを ください。", "OK! Orange juice!", "はい、オレンジジュース！"],
    ]),
    T("And an egg! Here you are.", "それと たまご！ はい、どうぞ。", [
      ["Thank you.", "ありがとう。", "You're welcome! Let's eat!", "どういたしまして！ たべよう！"],
      ["Thank you, Haru!", "ありがとう、ハル！", "You're welcome! Yum!", "どういたしまして！ おいしそう！"],
    ]),
  ], ["Breakfast is yummy!", "あさごはん おいしいね！"]),

  L(20, "birimo", [
    T("It's a sunny day! What should we do?", "いい てんき！ なに しようか？", [
      ["Let's have a picnic!", "ピクニックを しよう！", "Great idea! Let's go!", "いい かんがえ！ いこう！"],
      ["Let's go to the park!", "こうえんに いこう！", "Yes! Let's have a picnic there!", "うん！ そこで ピクニック しよう！"],
    ]),
    T("I have sandwiches and apples. Do you like apples?", "サンドイッチと りんごが あるよ。りんごは すき？", [
      ["Yes, I do. I like apples.", "うん、すき。りんごが すき。", "Great! Have an apple!", "よかった！ りんごを どうぞ！"],
      ["No, I don't. I like sandwiches.", "ううん、すきじゃない。サンドイッチが すき。", "OK! Have a sandwich!", "わかった！ サンドイッチを どうぞ！"],
    ]),
    T("Now you ask me!", "こんどは ぼくに きいてみて！", [
      ["Do you like sandwiches?", "サンドイッチは すき？", "Yes, I do! Yummy!", "うん、すき！ おいしい！"],
      ["Do you like apples?", "りんごは すき？", "Yes, I do! Crunch, crunch!", "うん、すき！ シャリシャリ！"],
      ["Do you like 〇〇?", "〇〇は すき？", "Hmm... Yes, I do!", "うーん… すきだよ！"],
    ]),
    T("Here, this is for you.", "はい、これ どうぞ。", [
      ["Thank you!", "ありがとう！", "You're welcome!", "どういたしまして！"],
      ["Thank you, Birimo!", "ありがとう、ビリモ！", "You're welcome! Look, a bird!", "どういたしまして！ みて、とり！"],
    ]),
  ], ["Picnics are the best!", "ピクニック さいこう！"]),

  L(21, "haru", [
    T("Good morning! Look outside. How's the weather today?", "おはよう！ そとを みて。きょうの てんきは どう？", [
      ["It's sunny.", "はれ だよ。", "Yay! Let's play outside!", "やった！ そとで あそぼう！"],
      ["It's rainy.", "あめ だよ。", "Oh no! Take an umbrella!", "あらら！ かさを もってね！"],
      ["It's cloudy.", "くもり だよ。", "Hmm, a gray sky!", "うーん、はいいろの そら！"],
    ]),
    T("What weather do you like?", "どんな てんきが すき？", [
      ["I like sunny days.", "はれの ひが すき。", "Me too! Sunny days are fun!", "ぼくも！ はれの ひは たのしい！"],
      ["I like snowy days.", "ゆきの ひが すき。", "Snow is fun! Let's make a snowman!", "ゆき たのしいよね！ ゆきだるまを つくろう！"],
      ["I like rainy days.", "あめの ひが すき。", "Splash, splash! Fun!", "ピチャ ピチャ！ たのしい！"],
    ]),
    T("Oh, look! The wind is blowing! How's the weather now?", "あ、みて！ かぜが ふいてる！ いまは どんな てんき？", [
      ["It's windy!", "かぜが つよい！", "Whoosh! Hold your hat!", "ビューン！ ぼうしを おさえて！"],
      ["It's windy and cold!", "かぜが つよくて さむい！", "Ooh, cold! Let's go inside!", "うう、さむい！ なかに はいろう！"],
    ]),
  ], ["Let's look at the sky again tomorrow!", "あしたも そらを みようね！"]),

  L(22, "riko", [
    T("Ooh, it's cold outside! Help me get ready!", "うう、そとは さむい！ じゅんびを てつだって！", [
      ["Put on your coat.", "コートを きて。", "OK! My coat is on!", "うん！ コート きたよ！"],
      ["Put on your hat.", "ぼうしを かぶって。", "OK! My hat is on!", "うん！ ぼうし かぶったよ！"],
    ]),
    T("What else? My feet are cold!", "ほかには？ あしが つめたい！", [
      ["Put on your socks.", "くつしたを はいて。", "Good idea! Warm socks!", "いい かんがえ！ あったかい くつした！"],
      ["Put on your shoes.", "くつを はいて。", "OK! Shoes on!", "うん！ くつ はいた！"],
    ]),
    T("I'm ready! Let's go outside!", "じゅんび できた！ そとへ いこう！", [
      ["Ooh! It's cold!", "うう！ さむい！", "Yes! But the snow is pretty!", "うん！ でも ゆきが きれい！"],
      ["OK! Let's go!", "うん！ いこう！", "Yay! Snow time!", "やった！ ゆきあそびだ！"],
    ]),
  ], ["Snow is so fun! Let's make a snowman!", "ゆき たのしい！ ゆきだるまを つくろう！"]),

  L(23, "kiko", [
    T("Look! This is my family. This is my dad. Show me your family!", "みて！ わたしの かぞく。これは パパ。きみの かぞくも みせて！", [
      ["This is my mom.", "これは うちの ママ。", "Hello! She looks nice!", "こんにちは！ やさしそう！"],
      ["This is my dad.", "これは うちの パパ。", "Hello! He looks kind!", "こんにちは！ やさしそう！"],
      ["This is my 〇〇.", "これは うちの 〇〇。", "Oh, nice!", "いいね！"],
    ]),
    T("Now ask me about this photo!", "こんどは この しゃしんの こと、きいてみて！", [
      ["Who's this?", "これ だれ？", "This is my grandma! I love her!", "わたしの おばあちゃん！ だいすき！"],
      ["Who's this, Kiko?", "キコ、これ だれ？", "This is my brother! He's funny!", "わたしの おにいちゃん！ おもしろいの！"],
    ]),
    T("Do you have a brother or a sister?", "きみには きょうだいが いる？", [
      ["Yes, I do.", "うん、いるよ。", "Nice! Brothers and sisters are fun!", "いいね！ きょうだいって たのしいね！"],
      ["No, I don't.", "ううん、いない。", "I see! Let's play together!", "そっか！ いっしょに あそぼう！"],
    ]),
  ], ["Families are wonderful!", "かぞくって すてきだね！"]),

  L(24, "kiko", [
    T("Hi! I have a ball. Let's play!", "やあ！ ボールが あるよ。あそぼう！", [
      ["OK!", "いいよ！", "Yay!", "やった！"],
      ["OK! Let's play catch.", "いいよ！ キャッチボール しよう。", "Good idea!", "いいね！"],
    ]),
    T("Ready? Catch!", "いくよ？ キャッチ！", [
      ["Got it!", "とった！", "Nice catch!", "ナイスキャッチ！"],
      ["Got it! Your turn.", "とった！ きみの ばん。", "OK! Throw it!", "よし！ なげて！"],
    ]),
    T("That was fun! What do you want to play next?", "たのしかった！ つぎは なにを して あそぶ？", [
      ["Let's play tag.", "おにごっこ しよう。", "OK! You're it!", "いいよ！ きみが おに！"],
      ["Let's play with blocks.", "つみきで あそぼう。", "OK! Let's build a big tower!", "いいよ！ おおきな タワーを つくろう！"],
    ]),
  ], ["You're fun to play with!", "きみと あそぶと たのしい！"]),

  L(25, "haru", [
    T("Good morning! How's the weather?", "おはよう！ てんきは どう？", [
      ["It's sunny!", "はれ だよ！", "Great! Let's go to the park!", "いいね！ こうえんに いこう！"],
      ["It's sunny and hot!", "はれてて あつい！", "Put on your hat!", "ぼうしを かぶってね！"],
    ]),
    T("Look, this is my dad. Dad, this is my friend!", "みて、ぼくの パパだよ。パパ、ぼくの ともだち！", [
      ["Nice to meet you.", "はじめまして。", "My dad says nice to meet you, too!", "パパも「はじめまして」だって！"],
      ["Hello! Nice to meet you.", "こんにちは！ はじめまして。", "Dad says hi!", "パパも こんにちはって！"],
    ]),
    T("Let's play in the park! What do you want to play?", "こうえんで あそぼう！ なにを して あそぶ？", [
      ["Let's play tag!", "おにごっこ しよう！", "OK! I'm it!", "いいよ！ ぼくが おに！"],
      ["Let's play catch!", "キャッチボール しよう！", "OK! Here's the ball!", "いいよ！ ボール いくよ！"],
    ]),
  ], ["What a fun day at the park!", "こうえん、たのしかったね！"]),

  L(26, "kiko", [
    T("Let's make a card! Look, a star! What shape do you like?", "カードを つくろう！ みて、ほし！ どんな かたちが すき？", [
      ["A heart.", "ハート。", "Hearts are pretty!", "ハート かわいい！"],
      ["I like stars.", "ほしが すき。", "Me too! Twinkle, twinkle!", "わたしも！ キラキラ！"],
      ["A circle.", "まる。", "Circles are fun!", "まるも たのしいね！"],
    ]),
    T("Let's draw it on the card. What's this?", "カードに かこう。これ なあに？", [
      ["It's a heart!", "ハート だよ！", "Wow! A big red heart!", "わあ！ おおきな あかい ハート！"],
      ["It's a star!", "ほし だよ！", "Wow! A shiny star!", "わあ！ ピカピカの ほし！"],
      ["It's a circle!", "まる だよ！", "Wow! A big circle!", "わあ！ おおきな まる！"],
    ]),
    T("The card is ready! Who is it for?", "カードが できた！ だれに あげる？", [
      ["This is for you.", "これ、きみに あげる。", "For me? Thank you!", "わたしに？ ありがとう！"],
      ["This is for you, Kiko!", "キコに あげる！", "Wow! Thank you so much!", "わあ！ ほんとうに ありがとう！"],
    ]),
    T("I made a card for you, too! Here you are.", "わたしも きみに カードを つくったよ！ はい、どうぞ。", [
      ["Thank you!", "ありがとう！", "You're welcome!", "どういたしまして！"],
      ["Thank you! It's a heart!", "ありがとう！ ハートだ！", "Yes! A heart for my friend!", "うん！ ともだちに ハート！"],
    ]),
  ], ["Cards make friends happy!", "カードで ともだちが にこにこ！"]),

  L(27, "birimo", [
    T("I can run fast. What can you do?", "ぼくは はやく はしれるよ。きみは なにが できる？", [
      ["I can jump.", "ジャンプ できるよ。", "Wow! Jump, jump!", "わあ！ ぴょん ぴょん！"],
      ["I can swim.", "およげるよ。", "Cool! Splash!", "すごい！ ザブーン！"],
      ["I can 〇〇.", "〇〇が できるよ。", "Wow! Cool!", "わあ！ すごい！"],
    ]),
    T("Can you dance?", "ダンス できる？", [
      ["Yes, I can.", "うん、できる。", "Let's dance together!", "いっしょに おどろう！"],
      ["No, I can't.", "ううん、できない。", "That's OK! I can teach you!", "だいじょうぶ！ おしえて あげる！"],
    ]),
    T("Now you ask me!", "こんどは ぼくに きいてみて！", [
      ["Can you fly?", "とべる？", "Yes, I can! Look! I'm flying!", "うん、とべる！ みて！ とんでるよ！"],
      ["Can you swim?", "およげる？", "No, I can't! But I can fly!", "ううん、およげない！ でも とべるよ！"],
    ]),
  ], ["Let's have fun on sports day!", "うんどうかい、たのしもうね！"]),

  L(28, "kiko", [
    T("Hi! It's my birthday today! Welcome to my party!", "やあ！ きょうは わたしの たんじょうび！ パーティーへ ようこそ！", [
      ["Happy birthday!", "おたんじょうび おめでとう！", "Thank you!", "ありがとう！"],
      ["Happy birthday, Kiko!", "キコ、おたんじょうび おめでとう！", "Thank you so much!", "ほんとうに ありがとう！"],
    ]),
    T("Look at the candles on my cake! Ask me something!", "ケーキの ろうそくを みて！ なにか きいてみて！", [
      ["How old are you?", "なんさい？", "I'm seven!", "7さいだよ！"],
      ["How old are you, Kiko?", "キコは なんさい？", "I'm seven! Seven candles!", "7さい！ ろうそくが 7ほん！"],
    ]),
    T("Oh! What's in your hand?", "あれ？ てに もってるの なあに？", [
      ["This is for you!", "これ、きみに プレゼント！", "A present! Wow! Thank you!", "プレゼント！ わあ！ ありがとう！"],
      ["Happy birthday! This is for you.", "おたんじょうび おめでとう！ これ どうぞ。", "Wow! Thank you so much!", "わあ！ ほんとうに ありがとう！"],
    ]),
  ], ["Let's eat cake together!", "いっしょに ケーキを たべよう！"]),

  L(29, "kiko", [
    T("Snack time! I have cookies and candy. Cookies or candy?", "おやつの じかん！ クッキーと あめが あるよ。どっちが いい？", [
      ["A cookie, please.", "クッキーを ください。", "OK! One cookie for you.", "はい！ クッキー ひとつ。"],
      ["Candy, please.", "あめを ください。", "OK! Candy for you.", "はい！ あめね。"],
    ]),
    T("Here you are.", "はい、どうぞ。", [
      ["Thank you.", "ありがとう。", "You're welcome!", "どういたしまして！"],
      ["Thank you, Kiko!", "ありがとう、キコ！", "You're welcome! Enjoy!", "どういたしまして！ めしあがれ！"],
    ]),
    T("Can I have one, too?", "わたしも ひとつ もらって いい？", [
      ["Sure! Here you are.", "いいよ！ はい、どうぞ。", "Wow, it looks yummy!", "わあ、おいしそう！"],
      ["Yes! Here you are.", "うん！ はい、どうぞ。", "Oh, yummy!", "わあ、おいしそう！"],
    ]),
    T("Thank you very much!", "どうも ありがとう！", [
      ["You're welcome.", "どういたしまして。", "Let's eat! Yum!", "たべよう！ おいしい！"],
      ["You're welcome, Kiko!", "どういたしまして、キコ！", "You're a good friend!", "きみは いい ともだち！"],
    ]),
  ], ["Snack time is the best!", "おやつの じかん さいこう！"]),

  L(30, "haru", [
    T("Hello! I'm Haru. What's your name?", "こんにちは！ ぼくは ハル。きみの なまえは？", [
      ["Hello! I'm 〇〇.", "こんにちは！ 〇〇です。", "Great to see you!", "あえて うれしい！"],
      ["Hi! I'm 〇〇.", "やあ！ 〇〇です。", "Hello! Great to see you again!", "こんにちは！ また あえて うれしい！"],
    ]),
    T("I like blue. What do you like?", "ぼくは あおが すき。きみは なにが すき？", [
      ["I like red.", "あかが すき。", "Red is cool!", "あか、かっこいい！"],
      ["I like cats.", "ねこが すき。", "Cats are cute!", "ねこ かわいいね！"],
      ["I like 〇〇.", "〇〇が すき。", "Oh, nice!", "いいね！"],
    ]),
    T("I can run fast. What can you do?", "ぼくは はやく はしれるよ。きみは なにが できる？", [
      ["I can jump.", "ジャンプ できるよ。", "Wow! Super jump!", "わあ！ スーパー ジャンプ！"],
      ["I can swim.", "およげるよ。", "Cool! Like a fish!", "すごい！ さかな みたい！"],
      ["I can 〇〇.", "〇〇が できるよ。", "Wow! Amazing!", "わあ！ すごい！"],
    ]),
    T("You know so many words now! How are you?", "もう たくさん ことばを しってるね！ げんき？", [
      ["I'm great!", "すごく げんき！", "Me too! I'm so happy!", "ぼくも！ とっても うれしい！"],
      ["I'm happy!", "うれしい！", "Hooray! Me too!", "やったあ！ ぼくも！"],
    ]),
  ], ["You're a star! Let's keep learning together!", "きみは スター！ これからも いっしょに がんばろう！"]),
];
