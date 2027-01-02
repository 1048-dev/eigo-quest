/**
 * run20 A: ワールド4（L91〜120・小1・なぞなぞやま）の ロールプレイ台本。
 * 小1 は 3〜4 ターン・みじかく。相手の セリフの あとに 子どもが こたえ、相手は その こたえに 反応する。
 * 日本語は ひらがな・カタカナ だけ（L1〜400）。
 */
import { L, T, type LessonRolePlay } from "./helpers";

export const WORLD_04: LessonRolePlay[] = [
  L(91, "kiko", [
    T("Look at the stone gate! What letter is this?", "いしの もんを みて！ これは なんの もじ？", [
      ["It's M.", "M だよ。", "Yes! M is for mountain!", "そう！ M は mountain の M！"],
      ["It's M! M is for moon!", "M だよ！ M は moon の M！", "Yes! Good thinking!", "そう！ よく しってるね！"],
    ]),
    T("Now you ask me! Point to a letter.", "こんどは きみが きいて！ もじを ゆびさしてね。", [
      ["What letter is this?", "これは なんの もじ？", "It's K! K is for kite!", "K だよ！ K は kite の K！"],
      ["What letter is this, Kiko?", "キコ、これは なんの もじ？", "Hmm... It's D! D is for dog!", "うーん… D だ！ D は dog の D！"],
    ]),
    T("Let's sing the ABC song! Ready?", "ABC の うたを うたおう！ いい？", [
      ["Ready! Let's sing!", "いいよ！ うたおう！", "A, B, C, D, E, F, G!", "A、B、C、D、E、F、G！"],
      ["Yes! A, B, C!", "うん！ A、B、C！", "D, E, F, G! Nice singing!", "D、E、F、G！ じょうず！"],
    ]),
    T("Look! The gate is open! Let's go in!", "みて！ もんが あいたよ！ はいろう！", [
      ["Let's go!", "いこう！", "Here we go!", "しゅっぱつ！"],
      ["Yay! Let's go in!", "やった！ はいろう！", "Hooray! Come on!", "わーい！ いこう！"],
    ]),
  ], ["You know your letters! Let's climb!", "もじ、よく しってるね！ のぼろう！"]),

  L(92, "riko", [
    T("I have letter cards! N, Q and Z. What do you want?", "もじカードが あるよ！ N と Q と Z。なにが ほしい？", [
      ["N, please.", "N を ください。", "OK! N is for nest!", "はい！ N は nest の N！"],
      ["Q, please.", "Q を ください。", "OK! Q is for queen!", "はい！ Q は queen の Q！"],
      ["Z, please.", "Z を ください。", "OK! Z is for zebra!", "はい！ Z は zebra の Z！"],
    ]),
    T("Here you are.", "はい、どうぞ。", [
      ["Thank you.", "ありがとう。", "You're welcome!", "どういたしまして！"],
      ["Thank you, Riko!", "ありがとう、リコ！", "You're welcome! Nice card!", "どういたしまして！ いい カードだね！"],
    ]),
    T("Can I have a card, too? I want M!", "わたしにも カード くれる？ M が ほしい！", [
      ["Here you are.", "はい、どうぞ。", "Thanks! M is for mouse!", "ありがとう！ M は mouse の M！"],
      ["Sure! Here's M.", "いいよ！ M を どうぞ。", "Thank you! I love M!", "ありがとう！ M、だいすき！"],
    ]),
    T("Do you want one more card?", "もう 1まい ほしい？", [
      ["Yes! S, please.", "うん！ S を ください。", "Here you are! S is for sun!", "はい、どうぞ！ S は sun の S！"],
      ["No, thank you.", "ううん、だいじょうぶ。", "OK! Let's line them up!", "わかった！ ならべよう！"],
    ]),
  ], ["Our cards look great!", "カード、すてきだね！"]),

  L(93, "haru", [
    T("Look at the signs! What do you see?", "かんばんを みて！ なにが みえる？", [
      ["I see a T.", "T が みえる。", "Me too! T is for taxi!", "ぼくも！ T は taxi の T！"],
      ["I see a B.", "B が みえる。", "Yes! B is for bus!", "そう！ B は bus の B！"],
      ["I see a 〇〇.", "〇〇 が みえる。", "Oh, I see it, too!", "あ、ぼくにも みえた！"],
    ]),
    T("Where is the S? Can you find it?", "S は どこ？ みつけられる？", [
      ["Here! It's on the shop sign.", "ここ！ おみせの かんばんに あるよ。", "Yes! S is for shop!", "そう！ S は shop の S！"],
      ["Yes! I see an S!", "うん！ S が みえる！", "Wow, good eyes!", "わあ、よく みつけたね！"],
    ]),
    T("Look! A big red sign! S, T, O, P. What does it say?", "みて！ おおきな あかい かんばん！ S、T、O、P。なんて かいてある？", [
      ["It says stop!", "ストップって かいてある！", "Yes! Stop! Let's wait.", "そう！ とまれ！ まとう。"],
      ["Stop!", "ストップ！", "Right! We stop here.", "そのとおり！ ここで とまるよ。"],
    ]),
    T("OK, let's go! What else do you see?", "よし、いこう！ ほかに なにが みえる？", [
      ["I see a station.", "えきが みえる。", "The cable car station! Let's go!", "ロープウェイの えきだ！ いこう！"],
      ["I see a shop.", "おみせが みえる。", "A candy shop! Yum!", "おかしやさんだ！ おいしそう！"],
    ]),
  ], ["You can read the signs! Cool!", "かんばんが よめるね！ すごい！"]),

  L(94, "riko", [
    T("Let's make letters with our bodies! What letter first?", "からだで もじを つくろう！ さいしょは なんの もじ？", [
      ["Let's make a T.", "T を つくろう。", "OK! Arms out! T!", "いいよ！ うでを よこに！ T！"],
      ["Let's make an X.", "X を つくろう。", "OK! Arms up, legs out! X!", "いいよ！ うでを うえ、あしを ひらいて！ X！"],
      ["Let's make a 〇〇.", "〇〇 を つくろう。", "OK! Let's try!", "いいよ！ やってみよう！"],
    ]),
    T("Look at me! Is this a Y?", "わたしを みて！ これは Y？", [
      ["Yes! It's a Y!", "うん！ Y だね！", "Arms up! Y!", "うでを うえに！ Y！"],
      ["Yes, it is!", "うん、そうだよ！", "Yay! Y is easy!", "やった！ Y は かんたん！"],
    ]),
    T("Now let's make H and I. How many letters?", "こんどは H と I を つくろう。もじは いくつ？", [
      ["Two!", "2つ！", "Yes! H, I. Hi!", "そう！ H、I で Hi！"],
      ["Two letters! Hi!", "2つ！ Hi！", "Ha ha! Hi to you, too!", "あはは！ ハーイ！"],
    ]),
    T("That was fun! What letter now?", "たのしかった！ つぎは なんの もじ？", [
      ["Let's make an O!", "O を つくろう！", "Round arms! O!", "うでを まるく！ O！"],
      ["Let's make a C!", "C を つくろう！", "Bend to the side! C!", "よこに まげて！ C！"],
    ]),
  ], ["Our bodies can make letters!", "からだで もじが つくれるね！"]),

  L(95, "kiko", [
    T("Let's make a word! I have C and A. What do you want?", "ことばを つくろう！ C と A が あるよ。どれが ほしい？", [
      ["C, please.", "C を ください。", "Here you are! C!", "はい、どうぞ！ C！"],
      ["A, please.", "A を ください。", "Here you are! A!", "はい、どうぞ！ A！"],
    ]),
    T("Now I want a card. T, please!", "こんどは わたしが ほしいな。T を ください！", [
      ["Here you are.", "はい、どうぞ。", "Thank you! Now we have C, A, T. Cat!", "ありがとう！ これで C、A、T が そろった。cat！"],
      ["OK! Here's T.", "いいよ！ T を どうぞ。", "Thanks! Look! Cat!", "ありがとう！ みて！ cat！"],
    ]),
    T("Meow! Here you are. A K card!", "ニャー！ はい、どうぞ。K の カード！", [
      ["Thank you.", "ありがとう。", "You're welcome! K is for kite!", "どういたしまして！ K は kite の K！"],
      ["Thank you, Kiko!", "ありがとう、キコ！", "You're welcome!", "どういたしまして！"],
    ]),
    T("Let's swap again! What do you want?", "また こうかんしよう！ どれが ほしい？", [
      ["O, please.", "O を ください。", "Here you are! O is for owl!", "はい、どうぞ！ O は owl の O！"],
      ["No, thank you.", "ううん、だいじょうぶ。", "OK! Our word is cat!", "わかった！ ことばは cat だね！"],
    ]),
  ], ["Swapping cards is fun!", "カードこうかん、たのしいね！"]),

  L(96, "birimo", [
    T("Look at this sticker! What shape is it?", "この シールを みて！ どんな かたち？", [
      ["It's a heart.", "ハートだよ。", "Yes! A pink heart!", "そう！ ピンクの ハート！"],
      ["A heart!", "ハート！", "That's right!", "そのとおり！"],
    ]),
    T("And this one? It has three sides!", "これは？ まっすぐな せんが 3ぼん あるよ！", [
      ["It's a triangle.", "さんかくだよ。", "Yes! One, two, three sides!", "そう！ 1、2、3 ぼん！"],
      ["A triangle!", "さんかく！", "Right!", "あたり！"],
    ]),
    T("What do you want?", "どれが ほしい？", [
      ["A star, please.", "ほしを ください。", "OK! A shiny star!", "はい！ ぴかぴかの ほし！"],
      ["A circle, please.", "まるを ください。", "OK! A big circle!", "はい！ おおきな まる！"],
      ["A 〇〇, please.", "〇〇 を ください。", "OK!", "はい！"],
    ]),
    T("Here you are.", "はい、どうぞ。", [
      ["Thank you!", "ありがとう！", "You're welcome!", "どういたしまして！"],
      ["Thank you, Birimo!", "ありがとう、ビリモ！", "You're welcome! Have fun!", "どういたしまして！ たのしんでね！"],
    ]),
  ], ["Stickers for everyone!", "みんなに シールを どうぞ！"]),

  L(97, "birimo", [
    T("Welcome! I have hearts, stars and squares. What do you want?", "いらっしゃい！ ハートと ほしと しかくが あるよ。なにが ほしい？", [
      ["Two red hearts, please.", "あかい ハートを 2つ ください。", "OK! Two red hearts!", "はい！ あかい ハート 2つ！"],
      ["Blue squares, please.", "あおい しかくを ください。", "OK! Blue squares!", "はい！ あおい しかく！"],
      ["One star, please.", "ほしを 1つ ください。", "OK! One star!", "はい！ ほし 1つ！"],
    ]),
    T("Look at my box. How many stars?", "ぼくの はこを みて。ほしは いくつ？", [
      ["Five stars!", "ほしが 5つ！", "Yes! Five stars!", "そう！ ほしが 5つ！"],
      ["One, two, three, four, five! Five!", "1、2、3、4、5！ 5つ！", "Great counting! Five!", "じょうずに かぞえたね！ 5つ！"],
    ]),
    T("Now you ask me about the hearts!", "こんどは ハートの ことを きいてみて！", [
      ["How many hearts?", "ハートは いくつ？", "Let's count! Seven hearts!", "かぞえよう！ ハートは 7つ！"],
      ["How many hearts do you have?", "ハートは いくつ ある？", "I have seven hearts!", "ハートは 7つ あるよ！"],
    ]),
    T("Here you are. Your stickers!", "はい、どうぞ。きみの シールだよ！", [
      ["Thank you!", "ありがとう！", "You're welcome! Come again!", "どういたしまして！ また きてね！"],
      ["Thanks, Birimo!", "ありがとう、ビリモ！", "You're welcome!", "どういたしまして！"],
    ]),
  ], ["Have fun with your stickers!", "シールで たのしんでね！"]),

  L(98, "riko", [
    T("I have paper and glue! What do you want to make?", "かみと のりが あるよ！ なにを つくりたい？", [
      ["Let's make a card.", "カードを つくろう。", "Good idea! A card!", "いいね！ カード！"],
      ["Let's make a card for Ms. Emma!", "エマせんせいに カードを つくろう！", "Yes! She'll love it!", "うん！ きっと よろこぶよ！"],
    ]),
    T("First, fold the paper. Scissors, please!", "まず かみを おって。はさみを ちょうだい！", [
      ["Here you are.", "はい、どうぞ。", "Thanks! Snip, snip!", "ありがとう！ チョキ チョキ！"],
      ["OK! Here are the scissors.", "いいよ！ はさみ、どうぞ。", "Thank you! I'm cutting a star.", "ありがとう！ ほしを きるね。"],
    ]),
    T("Now you need glue. Ask me!", "こんどは のりが いるね。わたしに いってみて！", [
      ["Glue, please.", "のりを かして。", "Here you are!", "はい、どうぞ！"],
      ["Can I have the glue, please?", "のりを かしてくれる？", "Sure! Here you are!", "いいよ！ はい！"],
    ]),
    T("Look! It's a flag card. Do you like it?", "みて！ はたの カードだよ。すき？", [
      ["Yes! I like it!", "うん！ すき！", "Yay! Thank you!", "やった！ ありがとう！"],
      ["Yes! It's so pretty!", "うん！ とっても きれい！", "Thank you! You helped!", "ありがとう！ てつだって くれたからだよ！"],
    ]),
  ], ["Let's make more cards!", "もっと カードを つくろうね！"]),

  L(99, "kiko", [
    T("I made a card. This is for you!", "カードを つくったよ。これ、どうぞ！", [
      ["Thank you. I like it!", "ありがとう。きにいったよ！", "Yay! It's a sled card!", "やった！ そりの カードだよ！"],
      ["Thank you, Kiko!", "ありがとう、キコ！", "You're welcome!", "どういたしまして！"],
    ]),
    T("Can I have a card, too?", "わたしにも カード くれる？", [
      ["This is for you.", "これ、どうぞ。", "Wow! I like it!", "わあ！ きにいった！"],
      ["This is for you, Kiko!", "キコ、これ どうぞ！", "For me? Wow!", "わたしに？ わあ！"],
    ]),
    T("Thank you so much!", "ほんとうに ありがとう！", [
      ["You're welcome.", "どういたしまして。", "You're so nice!", "やさしいね！"],
      ["You're welcome, Kiko!", "どういたしまして、キコ！", "You're a good friend!", "いい ともだちだね！"],
    ]),
    T("Let's slide down the hill on the sled! Ready?", "そりで さかを すべろう！ いい？", [
      ["Ready! Let's go!", "いいよ！ いこう！", "Whee! So fast!", "わーい！ はやい！"],
      ["Yes! Let's slide!", "うん！ すべろう！", "Whee! Hold on!", "わーい！ つかまってね！"],
    ]),
  ], ["What a fun snowy day!", "たのしい ゆきの ひだね！"]),

  L(100, "birimo", [
    T("Let's make a thank-you card! What shape do you want?", "ありがとうカードを つくろう！ どんな かたちが いい？", [
      ["A heart, please.", "ハートを ください。", "Here you are! A red heart!", "はい、どうぞ！ あかい ハート！"],
      ["A star, please.", "ほしを ください。", "Here you are! A gold star!", "はい、どうぞ！ きんいろの ほし！"],
    ]),
    T("Glue it on. Who is the card for?", "のりで はって。だれへの カード？", [
      ["It's for Ms. Emma.", "エマせんせいへ。", "Great idea! She's so nice!", "いいね！ エマせんせい、やさしいもんね！"],
      ["It's for the school nurse.", "ほけんの せんせいへ。", "Nice! The nurse helps us a lot!", "いいね！ いつも たすけて くれるね！"],
    ]),
    T("Look! Here she comes. Give her the card!", "みて！ せんせいが きたよ。カードを わたして！", [
      ["This is for you. It's a thank-you card.", "これ、どうぞ。ありがとうカードです。", "Look! She's smiling!", "みて！ にこにこ してる！"],
      ["This is for you!", "これ、どうぞ！", "She says thank you!", "「ありがとう」だって！"],
    ]),
    T("Now I have a card for you! Guess! What is it?", "ぼくも きみに カードが あるよ！ あててね！ なにかな？", [
      ["It's a flower card!", "おはなの カード！", "Yes! A flower card for you!", "あたり！ きみに おはなの カード！"],
      ["It's a heart card!", "ハートの カード！", "Almost! It's a flower card!", "おしい！ おはなの カードだよ！"],
    ]),
  ], ["Thank-you cards make people happy!", "ありがとうカードで みんな にこにこ！"]),

  L(101, "haru", [
    T("Touch the box. It's hard. Guess!", "はこを さわって。かたいよ。あててね！", [
      ["It's a rock!", "いし！", "No! It's moving! Ha ha!", "ちがう！ うごいてるよ！ あはは！"],
      ["It's a brick!", "レンガ！", "No! It's moving!", "ちがう！ うごいてるよ！"],
      ["I don't know.", "わからない。", "That's OK! Here's a hint.", "だいじょうぶ！ ヒントだよ。"],
    ]),
    T("It has legs. It walks like this! Guess again!", "あしが あるよ。こんなふうに あるくよ！ もう いちど あててね！", [
      ["It's a crab!", "かに！", "Yes! It's a crab!", "あたり！ かにだよ！"],
      ["It's a spider!", "クモ！", "Good guess! It's a crab! Look!", "おしい！ かにだよ！ ほら！"],
      ["I don't know.", "わからない。", "It's a crab! Look!", "かにだよ！ ほら！"],
    ]),
    T("Now touch this! What's this? It's soft and small.", "こんどは これを さわって！ これ なあに？ やわらかくて ちいさいよ。", [
      ["It's a mouse!", "ねずみ！", "Yes! A little toy mouse!", "あたり！ ちいさな ねずみの おもちゃ！"],
      ["It's a ball!", "ボール！", "Good guess! It's a toy mouse! Squeak!", "おしい！ ねずみの おもちゃ！ チュー！"],
    ]),
  ], ["Mystery boxes are fun!", "なぞの はこって たのしいね！"]),

  L(102, "riko", [
    T("Quiz time! I have something. Guess!", "クイズの じかん！ あるものを もってるよ。あててね！", [
      ["Hint, please.", "ヒントを ください。", "OK!", "いいよ！"],
      ["Can I have a hint, please?", "ヒント くれる？", "Sure!", "いいよ！"],
    ]),
    T("It's red. It's round. It's sweet. Guess!", "あかい。まるい。あまい。あててね！", [
      ["It's an apple!", "りんご！", "That's right! An apple!", "あたり！ りんご！"],
      ["It's a tomato!", "トマト！", "Good try! It's an apple!", "おしい！ りんごだよ！"],
      ["It's a 〇〇!", "〇〇！", "Good guess! It's an apple!", "いい よそう！ りんごだよ！"],
    ]),
    T("Your turn! Give me a quiz!", "きみの ばん！ クイズを だして！", [
      ["What's this? It's yellow. It's long.", "これ なあに？ きいろくて ながいよ。", "I know! It's a banana!", "わかった！ バナナだ！"],
      ["What's this? It's round. It's orange.", "これ なあに？ まるくて オレンジいろ。", "I know! It's an orange!", "わかった！ オレンジだ！"],
    ]),
  ], ["You're good at quizzes!", "クイズが じょうずだね！"]),

  L(103, "kiko", [
    T("Look! Something green! Guess! Ask me.", "みて！ みどりの なにか！ あててね！ きいてみて。", [
      ["Is it a frog?", "カエル かな？", "Yes, it is! That's right!", "そうだよ！ あたり！"],
      ["Is it a fish?", "さかな かな？", "No, it isn't. It's a frog! It can jump!", "ううん、ちがう。カエルだよ！ ジャンプ できるよ！"],
      ["Is it a 〇〇?", "〇〇 かな？", "No, it isn't. It's a frog! Ribbit!", "ううん、ちがう。カエルだよ！ ケロケロ！"],
    ]),
    T("Your turn! Think of an animal. Is it small?", "きみの ばん！ どうぶつを かんがえて。それは ちいさい？", [
      ["Yes, it is.", "うん、ちいさいよ。", "Small! Hmm...", "ちいさいのか！ うーん…"],
      ["No, it isn't.", "ううん、ちいさくない。", "Big! Hmm...", "おおきいのか！ うーん…"],
    ]),
    T("Is it a dog?", "それは いぬ？", [
      ["Yes, it is!", "うん、そうだよ！", "Yay! I got it!", "やった！ あたった！"],
      ["No, it isn't. It's a 〇〇.", "ううん、ちがう。〇〇 だよ。", "Oh! Good one!", "わあ！ いい もんだい！"],
    ]),
  ], ["That was a fun guessing game!", "あてっこ ゲーム、たのしかったね！"]),

  L(104, "riko", [
    T("Look at the shadow on the tent! What's this?", "テントの かげを みて！ これ なあに？", [
      ["It's a train!", "でんしゃ！", "Good try! It's big. It's on the road.", "おしい！ おおきくて、みちを はしるよ。"],
      ["It's a bus!", "バス！", "Good try! But it's not a bus.", "おしい！ でも バスじゃ ないよ。"],
    ]),
    T("Hmm, it's hard! I can give you a hint!", "うーん、むずかしいね！ ヒントを あげられるよ！", [
      ["One more hint, please.", "もう ひとつ ヒントを ください。", "OK! It has big wheels!", "いいよ！ おおきな タイヤが あるよ！"],
      ["Hint, please!", "ヒントを ください！", "OK! It carries big boxes!", "いいよ！ おおきな はこを はこぶよ！"],
    ]),
    T("Listen! Beep, beep! What is it?", "きいて！ ブッブー！ なんだろう？", [
      ["I know! It's a truck!", "わかった！ トラックだ！", "That's right! A big truck!", "あたり！ おおきな トラック！"],
      ["It's a car!", "くるま！", "Good try! It's a truck!", "おしい！ トラックだよ！"],
    ]),
    T("Now a new shadow! It has long ears. Hop, hop!", "あたらしい かげ！ ながい みみ。ぴょん ぴょん！", [
      ["I know! It's a rabbit!", "わかった！ うさぎだ！", "Yes! A bunny shadow!", "そう！ うさぎの かげ！"],
      ["One more hint, please.", "もう ひとつ ヒントを ください。", "It eats carrots! It's a rabbit!", "にんじんを たべるよ！ うさぎだよ！"],
    ]),
  ], ["Shadow quizzes are fun!", "かげクイズって たのしいね！"]),

  L(105, "haru", [
    T("Welcome to the Quiz Show! Question one. Guess!", "クイズたいかいへ ようこそ！ だい1もん。あててね！", [
      ["Hint, please.", "ヒントを ください。", "It's red. It's small. It's in the sea.", "あかくて ちいさい。うみに いるよ。"],
      ["Can I have a hint?", "ヒント くれる？", "Sure! It's red. It's small. It's in the sea.", "いいよ！ あかくて ちいさい。うみに いるよ。"],
    ]),
    T("Push the button and ask!", "ボタンを おして きいてね！", [
      ["Is it a crab?", "かに かな？", "That's right! One point!", "あたり！ 1てん！"],
      ["Is it a fish?", "さかな かな？", "Good try! It's a crab!", "おしい！ かにだよ！"],
    ]),
    T("Question two! It's yellow. It's long. It's yummy!", "だい2もん！ きいろくて ながくて おいしい！", [
      ["Is it a banana?", "バナナ かな？", "Yes! Another point!", "あたり！ また 1てん！"],
      ["Hint, please.", "ヒントを ください。", "Monkeys love it! It's a banana!", "おさるさんが だいすき！ バナナだよ！"],
    ]),
    T("You did great! Take a bow!", "よく できたね！ おじぎして！", [
      ["Thank you!", "ありがとう！", "Clap, clap, clap!", "パチ パチ パチ！"],
      ["Thank you, everyone!", "みんな、ありがとう！", "Hooray for you!", "ばんざい！"],
    ]),
  ], ["What a great quiz show!", "すてきな クイズたいかいだったね！"]),

  L(106, "riko", [
    T("Let's read a picture book! Rustle, rustle... Who are you?", "えほんを よもう！ ガサガサ… あなたは だれ？", [
      ["I'm a rabbit.", "うさぎだよ。", "Hello, Rabbit! Hop, hop!", "こんにちは、うさぎさん！ ぴょん ぴょん！"],
      ["I'm a bear.", "くまだよ。", "Hello, Bear! Roar!", "こんにちは、くまさん！ ガオー！"],
      ["I'm a 〇〇.", "〇〇 だよ。", "Hello! Nice to meet you!", "こんにちは！ はじめまして！"],
    ]),
    T("Now you ask me!", "こんどは わたしに きいてみて！", [
      ["Who are you?", "あなたは だれ？", "I'm a bird. Tweet, tweet!", "とりだよ。ピー ピー！"],
      ["Hello! Who are you?", "こんにちは！ だれ？", "I'm an owl. Hoo, hoo!", "フクロウだよ。ホー ホー！"],
    ]),
    T("Turn the page. Look! A big tree. Who lives here?", "ページを めくって。みて！ おおきな き。だれが すんでる？", [
      ["A bird!", "とり！", "Oh! Hello, Bird!", "あっ！ こんにちは、ことりさん！"],
      ["A monkey!", "おさる！", "Oh! Hello, Monkey!", "あっ！ こんにちは、おさるさん！"],
    ]),
  ], ["I love picture books!", "えほんって だいすき！"]),

  L(107, "kiko", [
    T("Look at your mask! Meow? Are you a cat?", "きみの おめん、みて！ ニャー？ きみは ねこ？", [
      ["Yes, I am.", "うん、そうだよ。", "Hi, kitty! Meow!", "やあ、ねこちゃん！ ニャー！"],
      ["No, I'm not. I'm a dog.", "ううん、ちがう。いぬだよ。", "Oh! Woof, woof!", "あっ！ ワン ワン！"],
      ["No, I'm not. I'm a 〇〇.", "ううん、ちがう。〇〇 だよ。", "Oh! Cool mask!", "わあ！ かっこいい おめん！"],
    ]),
    T("Now guess my mask! Squeak, squeak!", "こんどは わたしの おめんを あてて！ チュー チュー！", [
      ["Are you a mouse?", "ねずみ？", "Yes, I am! Squeak!", "そうだよ！ チュー！"],
      ["Are you a cat?", "ねこ？", "No, I'm not. I'm a mouse!", "ううん、ちがう。ねずみだよ！"],
    ]),
    T("Here's a new mask! Are you a seal now?", "あたらしい おめんだよ！ こんどは あざらし？", [
      ["Yes, I am! Arf, arf!", "うん、そうだよ！ アウ アウ！", "Ha ha! Clap, clap, little seal!", "あはは！ パチ パチ、ちいさな あざらしさん！"],
      ["No, I'm not. I'm a dog.", "ううん、ちがう。いぬだよ。", "Ha ha! Silly me!", "あはは！ まちがえちゃった！"],
    ]),
  ], ["Masks are so fun!", "おめんって たのしいね！"]),

  L(108, "kiko", [
    T("Behind the curtain... Quack, quack! Guess who!", "カーテンの うしろ… ガー ガー！ だれでしょう？", [
      ["Are you a duck?", "あひる？", "Yes, I am! Flap, flap!", "そうだよ！ パタ パタ！"],
      ["Are you a pig?", "ぶた？", "No, I'm not! I'm a duck! Quack!", "ううん、ちがう！ あひるだよ！ ガー！"],
    ]),
    T("Your turn! Make an animal sound!", "きみの ばん！ どうぶつの なきごえを して！", [
      ["Oink, oink!", "ブー ブー！", "Are you a pig?", "ぶた かな？"],
      ["Moo, moo!", "モー モー！", "Are you a cow?", "うし かな？"],
      ["Woof, woof!", "ワン ワン！", "Are you a dog?", "いぬ かな？"],
    ]),
    T("Am I right?", "あたってる？", [
      ["Yes! You got it!", "うん！ あたり！", "Hooray!", "ばんざい！"],
      ["Yes! I'm a 〇〇!", "うん！ 〇〇 だよ！", "Yay! I'm good at this!", "やった！ あてるの じょうずでしょ！"],
    ]),
  ], ["That was a funny game!", "おもしろい ゲームだったね！"]),

  L(109, "haru", [
    T("Let's act out the story! I'm an owl. Hoo, hoo! Who are you?", "おはなしごっこを しよう！ ぼくは ふくろう。ホー ホー！ きみは だれ？", [
      ["I'm a mouse.", "ねずみだよ。", "Hello, little mouse!", "こんにちは、ちいさな ねずみさん！"],
      ["I'm a little mouse. Squeak!", "ちいさな ねずみだよ。チュー！", "Hello! Don't be scared!", "こんにちは！ こわがらないで！"],
    ]),
    T("The forest is dark. Are you scared?", "もりは くらいね。こわい？", [
      ["Yes, I am.", "うん、こわい。", "Don't worry! I can help!", "だいじょうぶ！ ぼくが たすけるよ！"],
      ["No, I'm not!", "ううん、こわくない！", "Wow! You're brave!", "わあ！ ゆうきが あるね！"],
    ]),
    T("I want to go with you! What do you say?", "ぼくも いっしょに いきたいな！ なんて いう？", [
      ["Come with me!", "いっしょに おいで！", "OK! Let's go together!", "いいよ！ いっしょに いこう！"],
      ["Come with me, Owl!", "ふくろうさん、いっしょに おいで！", "Hoo, hoo! Let's go together!", "ホー ホー！ いっしょに いこう！"],
    ]),
    T("Oh! Now I'm a big bear! Roar! Who are you?", "おっと！ こんどは ぼく、おおきな くま！ ガオー！ きみは だれ？", [
      ["I'm a mouse. Come with me!", "ねずみだよ。いっしょに おいで！", "OK! Let's go together!", "いいよ！ いっしょに いこう！"],
      ["I'm a little mouse!", "ちいさな ねずみだよ！", "Don't be scared! I'm a nice bear!", "こわがらないで！ やさしい くまだよ！"],
    ]),
  ], ["The end! What a fun story!", "おしまい！ たのしい おはなしだったね！"]),

  L(110, "riko", [
    T("Welcome to our play! Who are you?", "げきへ ようこそ！ あなたは だれ？", [
      ["Hello! I'm a frog. Ribbit!", "こんにちは！ かえるだよ。ケロケロ！", "Hello, Frog!", "こんにちは、かえるさん！"],
      ["Hello! I'm a rabbit.", "こんにちは！ うさぎだよ。", "Hello, Rabbit!", "こんにちは、うさぎさん！"],
      ["Hello! I'm a 〇〇.", "こんにちは！ 〇〇 だよ。", "Hello! Nice mask!", "こんにちは！ すてきな おめん！"],
    ]),
    T("Now ask me! Look at my big mask!", "こんどは わたしに きいて！ おおきな おめんを みて！", [
      ["Are you a bear?", "くま？", "No, I'm not. I'm a lion! Roar!", "ううん、ちがう。ライオンだよ！ ガオー！"],
      ["Are you a lion?", "ライオン？", "Yes, I am! Roar!", "そうだよ！ ガオー！"],
    ]),
    T("Are you a bear?", "あなたは くま？", [
      ["No, I'm not.", "ううん、ちがうよ。", "Ha ha! Silly me!", "あはは！ まちがえちゃった！"],
      ["Yes, I am! Roar!", "うん、そうだよ！ ガオー！", "Eek! A bear!", "きゃー！ くまだ！"],
    ]),
    T("The end! Let's take a bow!", "おしまい！ おじぎしよう！", [
      ["Thank you!", "ありがとう！", "Clap, clap! Great play!", "パチ パチ！ すてきな げき！"],
      ["Let's bow! Thank you!", "おじぎしよう！ ありがとう！", "Clap, clap! Hooray!", "パチ パチ！ ばんざい！"],
    ]),
  ], ["What a wonderful play!", "すばらしい げきだったね！"]),

  L(111, "kiko", [
    T("Look at the snake! Is it long or short?", "へびを みて！ ながい？ みじかい？", [
      ["It's long.", "ながい。", "Yes! It's very long!", "そう！ とっても ながいね！"],
      ["It's very long!", "とっても ながい！", "Yes! Long, long, long!", "そう！ ながーい！"],
    ]),
    T("Look at the pig's tail! Long or short?", "ぶたの しっぽを みて！ ながい？ みじかい？", [
      ["It's short.", "みじかい。", "Yes! A short, curly tail!", "そう！ みじかくて くるくる！"],
      ["Short! It's cute!", "みじかい！ かわいい！", "Yes! Short and cute!", "そう！ みじかくて かわいい！"],
    ]),
    T("And the giraffe's neck?", "じゃあ、キリンの くびは？", [
      ["It's long!", "ながい！", "Yes! So long!", "そう！ すごく ながい！"],
      ["It's very, very long!", "とっても とっても ながい！", "Ha ha! Yes!", "あはは！ そうだね！"],
    ]),
    T("Look at my tiny pencil! Long or short?", "わたしの ちいさな えんぴつを みて！ ながい？ みじかい？", [
      ["It's short.", "みじかい。", "Yes! It's a tiny pencil!", "そう！ ちいさな えんぴつ！"],
      ["It's long.", "ながい。", "Hmm, look again! It's short!", "うーん、よく みて！ みじかいよ！"],
    ]),
  ], ["The zoo is so fun!", "どうぶつえんって たのしいね！"]),

  L(112, "birimo", [
    T("Look at the elephant! What do you think?", "ぞうを みて！ どう おもう？", [
      ["It's big.", "おおきい。", "Yes! It's so big!", "そう！ すごく おおきい！"],
      ["It's big and gray.", "おおきくて はいいろ。", "Yes! Big and gray!", "そう！ おおきくて はいいろ！"],
    ]),
    T("Now look at this mouse! Is it big?", "こんどは この ねずみを みて！ おおきい？", [
      ["No! It's small.", "ううん！ ちいさい。", "Right! Very, very small!", "そのとおり！ とっても ちいさい！"],
      ["It's small!", "ちいさい！", "Right! Tiny!", "そのとおり！ ちっちゃい！"],
    ]),
    T("Look at me! Am I big or small?", "ぼくを みて！ おおきい？ ちいさい？", [
      ["You're small!", "ちいさい！", "Yes! Small but strong!", "そう！ ちいさいけど つよいよ！"],
      ["You're small and cute!", "ちいさくて かわいい！", "Thank you! Ha ha!", "ありがとう！ あはは！"],
    ]),
    T("Now tell me about the sloth!", "こんどは なまけものの ことを おしえて！", [
      ["It's small and slow.", "ちいさくて ゆっくり。", "Yes! Slow, slow, slow!", "そう！ ゆっくり ゆっくり！"],
      ["It's small and brown.", "ちいさくて ちゃいろ。", "Yes! A small brown sloth!", "そう！ ちいさな ちゃいろの なまけもの！"],
    ]),
  ], ["You're a great zoo guide!", "すてきな どうぶつえんガイドだね！"]),

  L(113, "haru", [
    T("Look at the video! A cheetah! Is it fast or slow?", "ビデオを みて！ チーター！ はやい？ ゆっくり？", [
      ["It's fast.", "はやい。", "Yes! Zoom!", "そう！ ビューン！"],
      ["It's super fast!", "すごく はやい！", "Yes! Zoom, zoom!", "そう！ ビューン ビューン！"],
    ]),
    T("Now the turtle! Fast or slow?", "こんどは かめ！ はやい？ ゆっくり？", [
      ["It's slow.", "ゆっくり。", "Yes! Go, turtle, go!", "そう！ がんばれ、かめさん！"],
      ["It's very slow!", "とっても ゆっくり！", "Ha ha! Slow and steady!", "あはは！ ゆっくり こつこつ！"],
    ]),
    T("Look at the elephant! It can lift a log!", "ぞうを みて！ まるたを もちあげられるよ！", [
      ["It's strong!", "つよい！", "Yes! So strong!", "そう！ すごく つよい！"],
      ["Wow! It's strong!", "わあ！ つよい！", "Yes! Very strong!", "そう！ とっても つよい！"],
    ]),
    T("Now me! Zoom! Am I fast?", "こんどは ぼく！ ビューン！ ぼく、はやい？", [
      ["Yes! You're fast!", "うん！ はやい！", "Yay! Thank you!", "やった！ ありがとう！"],
      ["No! You're slow!", "ううん！ ゆっくり！", "Oh no! Ha ha!", "えー！ あはは！"],
    ]),
  ], ["Animals are amazing!", "どうぶつって すごいね！"]),

  L(114, "riko", [
    T("Riddle time! It's long and green. It can't walk. What animal is it?", "なぞなぞ だよ！ ながくて みどり。あるけない。なんの どうぶつ？", [
      ["It's a snake!", "へび！", "That's right! Hiss!", "あたり！ シュー！"],
      ["It's a lizard!", "トカゲ！", "Good try! It's a snake!", "おしい！ へびだよ！"],
    ]),
    T("Your turn! Give me a riddle!", "きみの ばん！ なぞなぞを だして！", [
      ["It's big. It's gray. It's strong.", "おおきい。はいいろ。ちからもち。", "I know! It's an elephant!", "わかった！ ぞうだ！"],
      ["It's small. It's white. It can hop.", "ちいさい。しろい。ぴょんと とぶ。", "I know! It's a rabbit!", "わかった！ うさぎだ！"],
    ]),
    T("One more from me! It's small. It's brown. It can fly. Hoo, hoo!", "もう ひとつ だすね！ ちいさくて ちゃいろ。とべるよ。ホー ホー！", [
      ["It's an owl!", "ふくろう！", "That's right!", "あたり！"],
      ["It's a bird!", "とり！", "Almost! It's an owl!", "おしい！ ふくろうだよ！"],
    ]),
    T("Wow! One more from you?", "すごい！ もう ひとつ だしてくれる？", [
      ["OK! It's pink. It's round. It says oink!", "いいよ！ ピンクで まるい。ブーって なくよ！", "I know! It's a pig!", "わかった！ ぶただ！"],
      ["OK! It's yellow. It has a long neck.", "いいよ！ きいろくて くびが ながい。", "I know! It's a giraffe!", "わかった！ キリンだ！"],
    ]),
  ], ["Riddles are so much fun!", "なぞなぞって たのしいね！"]),

  L(115, "kiko", [
    T("Welcome to the zoo! You're the guide. What's this?", "どうぶつえんへ ようこそ！ きみが ガイドだよ。これ なあに？", [
      ["This is a swan. It's white.", "これは はくちょう。しろいよ。", "Wow! So pretty!", "わあ！ きれい！"],
      ["This is a swan. It can swim.", "これは はくちょう。およげるよ。", "Look! It's swimming!", "みて！ およいでる！"],
    ]),
    T("And this one? It hangs in the tree. It's slow!", "これは？ きに ぶらさがってるよ。ゆっくりだね！", [
      ["This is a sloth.", "これは なまけもの。", "Hello, sloth! So slow!", "こんにちは、なまけもの！ ゆっくりだね！"],
      ["It's a sloth. It's slow and cute.", "なまけものだよ。ゆっくりで かわいい。", "Yes! So cute!", "うん！ かわいい！"],
    ]),
    T("What's this? It's black and white.", "これ なあに？ くろと しろだよ。", [
      ["It's a skunk!", "スカンク！", "Oh no! Don't touch!", "わあ！ さわらないで！"],
      ["It's a panda!", "パンダ！", "No, no! It's a skunk! Don't touch!", "ちがう ちがう！ スカンクだよ！ さわらないで！"],
    ]),
    T("Look! This is a monkey! What can it do?", "みて！ おさるさんだよ！ なにが できる？", [
      ["It can climb.", "のぼれるよ。", "Yes! Up, up, up!", "そう！ うえへ うえへ！"],
      ["It can jump.", "ジャンプ できるよ。", "Yes! Jump, jump!", "そう！ ぴょん ぴょん！"],
      ["It can 〇〇.", "〇〇 できるよ。", "Oh, really? Cool!", "へえ、そうなの？ すごい！"],
    ]),
  ], ["Thank you for the tour!", "あんない ありがとう！"]),

  L(116, "haru", [
    T("Let's make a poster about you! What's your name?", "きみの ポスターを つくろう！ なまえは？", [
      ["I'm 〇〇.", "〇〇 です。", "Let's write it big!", "おおきく かこう！"],
      ["My name is 〇〇.", "なまえは 〇〇 です。", "OK! Let's write it big!", "よし！ おおきく かこう！"],
    ]),
    T("What do you like?", "なにが すき？", [
      ["I like stars.", "ほしが すき。", "Let's draw stars!", "ほしを かこう！"],
      ["I like hot dogs.", "ホットドッグが すき。", "Yum! Draw a hot dog!", "おいしそう！ ホットドッグを かこう！"],
      ["I like 〇〇.", "〇〇 が すき。", "Nice! Draw it on the poster!", "いいね！ ポスターに かこう！"],
    ]),
    T("What can you do?", "なにが できる？", [
      ["I can swim.", "およげるよ。", "Cool! Draw some water!", "かっこいい！ みずを かこう！"],
      ["I can run fast.", "はやく はしれるよ。", "Wow! Zoom!", "わあ！ ビューン！"],
      ["I can 〇〇.", "〇〇 できるよ。", "Great! Put it on the poster!", "すごい！ ポスターに かこう！"],
    ]),
    T("Look at my poster! Do you like it?", "ぼくの ポスター みて！ すき？", [
      ["Yes! I like it!", "うん！ すき！", "Yay! Thank you!", "やった！ ありがとう！"],
      ["Yes! It's beautiful!", "うん！ きれい！", "Thanks! Look at the sunset!", "ありがとう！ ゆうひを みて！"],
    ]),
  ], ["Let's hang up our posters!", "ポスターを かざろう！"]),

  L(117, "haru", [
    T("This is my treasure. It's a backpack. It's blue. Your turn!", "これが ぼくの たからもの。リュックだよ。あおいんだ。きみの ばん！", [
      ["This is my treasure. It's a shell.", "これが たからもの。かいがらだよ。", "Wow! It's pretty!", "わあ！ きれい！"],
      ["This is my treasure. It's a rock.", "これが たからもの。いしだよ。", "A cool rock!", "かっこいい いし！"],
      ["This is my treasure. It's a 〇〇.", "これが たからもの。〇〇 だよ。", "Wow! Nice treasure!", "わあ！ すてきな たからもの！"],
    ]),
    T("Look! Here's Kiko's treasure. What's this?", "みて！ キコの たからもの。これ なあに？", [
      ["It's a rock!", "いし！", "Yes! A heart rock!", "そう！ ハートの いし！"],
      ["It's a heart!", "ハート！", "Yes! It's a heart rock!", "そう！ ハートの いしだよ！"],
    ]),
    T("Can I see your treasure again?", "きみの たからもの、もう いちど みせて くれる？", [
      ["Sure! Here you are.", "いいよ！ はい、どうぞ。", "Thank you! Nice!", "ありがとう！ すてき！"],
      ["Yes! Be careful.", "うん！ きを つけてね。", "OK! I'll be careful.", "うん！ きを つけるね。"],
    ]),
  ], ["Treasures are special!", "たからものって とくべつだね！"]),

  L(118, "riko", [
    T("I'm nervous! Help me!", "どきどきする！ たすけて！", [
      ["You can do it!", "きみなら できる！", "Thank you! I feel better!", "ありがとう！ げんきが でた！"],
      ["You can do it, Riko!", "リコなら できる！", "Thanks! You're so kind!", "ありがとう！ やさしいね！"],
    ]),
    T("Now you practice! Speak loudly. Say your name!", "こんどは きみの れんしゅう！ おおきな こえで。なまえを いって！", [
      ["Hello! I'm 〇〇!", "こんにちは！ 〇〇 です！", "Nice and loud!", "おおきな こえ！ いいね！"],
      ["I'm 〇〇!", "〇〇 です！", "Great voice!", "いい こえ！"],
    ]),
    T("One more time! What do you like?", "もう いっかい！ なにが すき？", [
      ["I like stars.", "ほしが すき。", "Louder! Great!", "もっと おおきく！ いいね！"],
      ["I like frogs.", "カエルが すき。", "Ribbit! Nice and loud!", "ケロケロ！ おおきな こえ！"],
      ["I like 〇〇.", "〇〇 が すき。", "Good! Look at me when you speak!", "いいね！ わたしを みて いってね！"],
    ]),
    T("Wow, so loud! Ready for the show?", "わあ、おおきな こえ！ はっぴょう、いける？", [
      ["Yes! I'm ready!", "うん！ いけるよ！", "Me too! Let's go!", "わたしも！ いこう！"],
      ["I'm nervous!", "どきどきする！", "You can do it! I'm here!", "きみなら できる！ わたしが いるよ！"],
    ]),
  ], ["We can do it together!", "いっしょなら できるね！"]),

  L(119, "haru", [
    T("I'm Haru. I like animals. Any questions?", "ぼくは ハル。どうぶつが すき。しつもんは ありますか？", [
      ["Do you like frogs?", "かえるは すき？", "Yes, I do! Frogs are cute!", "うん、すき！ かえる かわいい！"],
      ["Do you like snakes?", "へびは すき？", "No, I don't. They're scary!", "ううん、すきじゃない。こわいもん！"],
      ["Do you like 〇〇?", "〇〇 は すき？", "Good question! Hmm... yes, I do!", "いい しつもん！ うーん… すきだよ！"],
    ]),
    T("Thank you! Any more questions?", "ありがとう！ ほかに しつもんは？", [
      ["What color do you like?", "なにいろが すき？", "I like green! Frogs are green!", "みどりが すき！ かえるは みどりだもん！"],
      ["What animal do you like?", "どんな どうぶつが すき？", "I like pandas!", "パンダが すき！"],
    ]),
    T("My turn to ask! What color do you like?", "こんどは ぼくが きくね！ なにいろが すき？", [
      ["I like green.", "みどりが すき。", "Me too!", "ぼくも！"],
      ["I like blue.", "あおが すき。", "Blue is cool!", "あお、かっこいい！"],
      ["I like 〇〇.", "〇〇 が すき。", "Nice color!", "いい いろだね！"],
    ]),
    T("Do you like frogs, too?", "きみも かえるは すき？", [
      ["Yes, I do!", "うん、すき！", "Yay! Frog friends!", "やった！ かえる なかま！"],
      ["No, I don't.", "ううん、すきじゃない。", "That's OK! Frogs are funny!", "いいよ！ かえるって おもしろいよ！"],
    ]),
  ], ["Great questions! Thank you!", "いい しつもん ありがとう！"]),

  L(120, "kiko", [
    T("Welcome to the show on the mountaintop! What's your name?", "やまの てっぺんの はっぴょうかいへ ようこそ！ なまえは？", [
      ["Hello. I'm 〇〇.", "こんにちは。〇〇 です。", "Hello! Welcome!", "こんにちは！ ようこそ！"],
      ["Hi! I'm 〇〇.", "やあ！ 〇〇 です。", "Hi! Nice to see you!", "やあ！ あえて うれしい！"],
    ]),
    T("What do you like?", "なにが すき？", [
      ["I like stars.", "ほしが すき。", "Me too! Stars are pretty!", "わたしも！ ほし、きれいだよね！"],
      ["I like frogs.", "かえるが すき。", "Ribbit! Frogs are fun!", "ケロケロ！ かえる たのしいね！"],
      ["I like 〇〇.", "〇〇 が すき。", "Oh, nice!", "いいね！"],
    ]),
    T("What can you do?", "なにが できる？", [
      ["I can swim.", "およげるよ。", "Wow! Me too!", "わあ！ わたしも！"],
      ["I can sing.", "うたえるよ。", "Cool! Sing for us later!", "すごい！ あとで うたってね！"],
      ["I can 〇〇.", "〇〇 できるよ。", "Wow, great!", "わあ、すごい！"],
    ]),
    T("Riddle time! It's long and green. What's this?", "なぞなぞ だよ！ ながくて みどり。これ なあに？", [
      ["It's a snake!", "へび！", "That's right! Hiss!", "あたり！ シュー！"],
      ["A snake!", "へび！", "Yes! You're a riddle star!", "そう！ なぞなぞの スターだね！"],
      ["It's a frog!", "かえる！", "Good try! It's a snake!", "おしい！ へびだよ！"],
    ]),
  ], ["What a great show! You're a star!", "すてきな はっぴょう！ きみは スターだね！"]),
];
