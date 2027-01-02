/**
 * run20 A: ワールド3（L61〜90・小1）の ロールプレイ台本。
 * 小1 なので 3〜4 ターン。相手の セリフの あとに 子どもが こたえ、相手は その こたえに 反応する。
 * 日本語は ひらがな・カタカナ だけ（L1〜400）。
 */
import { L, T, type LessonRolePlay } from "./helpers";

export const WORLD_03: LessonRolePlay[] = [
  L(61, "haru", [
    T("Ni hao! That's hello in Chinese. What's your name?", "ニーハオ！ ちゅうごくごの こんにちは だよ。きみの なまえは？", [
      ["Ni hao! I'm 〇〇.", "ニーハオ！ 〇〇です。", "Ni hao! Wow, you can say it!", "ニーハオ！ わあ、いえたね！"],
      ["Hello! I'm 〇〇.", "こんにちは！ 〇〇です。", "Hello! What a nice name!", "こんにちは！ すてきな なまえ！"],
    ]),
    T("Now in English! Nice to meet you!", "こんどは えいごで！ はじめまして！", [
      ["Nice to meet you, too!", "こちらこそ、はじめまして！", "Yay! We're friends!", "やった！ ぼくたち ともだち！"],
      ["Nice to meet you, Haru!", "はじめまして、ハル！", "Ha ha! Let's be friends!", "あはは！ ともだちに なろう！"],
    ]),
    T("Bonjour! That's hello in French. Can you say it?", "ボンジュール！ フランスごの こんにちは だよ。いえる？", [
      ["Yes! Bonjour!", "うん！ ボンジュール！", "Wow! Great French!", "わあ！ フランスご じょうず！"],
      ["OK! Bonjour, Haru!", "いいよ！ ボンジュール、ハル！", "Bonjour! You sound great!", "ボンジュール！ じょうずだね！"],
    ]),
  ], ["Hello, world! That was fun!", "せかいの みんな、こんにちは！ たのしかった！"]),

  L(62, "haru", [
    T("Let's play the name game! Catch the ball! What's your name?", "なまえゲームを しよう！ ボールを とって！ きみの なまえは？", [
      ["I'm 〇〇.", "〇〇です。", "Nice name! Throw it back!", "いい なまえ！ なげかえして！"],
      ["My name is 〇〇.", "なまえは 〇〇 です。", "Cool name! Throw it back!", "かっこいい なまえ！ なげかえして！"],
    ]),
    T("Thanks! I'm Haru. Nice to meet you!", "ありがとう！ ぼくは ハル。はじめまして！", [
      ["Nice to meet you, too.", "こちらこそ、はじめまして。", "Great! Here comes the ball again!", "よし！ また ボール いくよ！"],
      ["Nice to meet you, Haru!", "はじめまして、ハル！", "Yay! Here comes the ball!", "わーい！ ボール いくよ！"],
    ]),
    T("Ready? Catch!", "いくよ？ キャッチ！", [
      ["Got it!", "とった！", "Nice catch!", "ナイスキャッチ！"],
      ["Got it! Your turn!", "とった！ きみの ばん！", "OK! Throw it!", "よし！ なげて！"],
    ]),
  ], ["Now we know our names! Yay!", "これで なまえを おぼえたね！ やった！"]),

  L(63, "haru", [
    T("Look! This is my name card. Here you are.", "みて！ これ ぼくの なまえカード。はい、どうぞ。", [
      ["Thank you.", "ありがとう。", "You're welcome! It's blue!", "どういたしまして！ あおいろ だよ！"],
      ["Thank you! Nice card!", "ありがとう！ すてきな カード！", "Thanks! I like blue!", "ありがとう！ あおが すきなんだ！"],
    ]),
    T("Can I see your card, too?", "きみの カードも みて いい？", [
      ["Sure! Here you are.", "いいよ！ はい、どうぞ。", "Thank you! What a cool card!", "ありがとう！ かっこいい カード！"],
      ["Yes! Here you are.", "うん！ はい、どうぞ。", "Thank you! I love the colors!", "ありがとう！ いろが すてき！"],
    ]),
    T("Let's make one more card! What color?", "もう 1まい つくろう！ なにいろ？", [
      ["Red, please!", "あか、おねがい！", "OK! A red card!", "いいよ！ あかい カード！"],
      ["Pink, please!", "ピンク、おねがい！", "OK! A pink card!", "いいよ！ ピンクの カード！"],
      ["Green, please!", "みどり、おねがい！", "OK! A green card!", "いいよ！ みどりの カード！"],
    ]),
    T("All done! Here you are.", "できた！ はい、どうぞ。", [
      ["Thank you, Haru!", "ありがとう、ハル！", "You're welcome!", "どういたしまして！"],
      ["Thank you! It's so cool!", "ありがとう！ すごく かっこいい！", "Yay! I'm glad you like it!", "よかった！ きに いって くれて うれしい！"],
    ]),
  ], ["Name cards are fun!", "なまえカードって たのしいね！"]),

  L(64, "birimo", [
    T("I'm back from my trip! In many countries, people shake hands. Let's try!", "りょこうから かえって きたよ！ おおくの くにでは あくしゅを するんだ。やってみよう！", [
      ["Let's shake hands.", "あくしゅ しよう。", "Shake, shake! Ha ha!", "ぎゅっ ぎゅっ！ あはは！"],
      ["OK! Here's my hand.", "いいよ！ はい、て。", "Shake, shake! Your hand is warm!", "ぎゅっ ぎゅっ！ きみの て、あったかい！"],
    ]),
    T("Nice to meet you!", "はじめまして！", [
      ["Nice to meet you, too!", "こちらこそ、はじめまして！", "Great! Just like that!", "そう！ そんな かんじ！"],
      ["Nice to meet you, Birimo!", "はじめまして、ビリモ！", "Perfect! Just like that!", "かんぺき！ そんな かんじ！"],
    ]),
    T("In India, people say namaste. Hands together, like this! Can you do it?", "インドでは ナマステって いうよ。てを あわせて、こう！ できる？", [
      ["Yes! Namaste!", "うん！ ナマステ！", "Namaste! Wonderful!", "ナマステ！ すてき！"],
      ["OK! Namaste, Birimo!", "いいよ！ ナマステ、ビリモ！", "Namaste! You did it!", "ナマステ！ できたね！"],
    ]),
    T("And in Japan, people bow. Let's bow!", "それから にほんでは おじぎを するね。おじぎ しよう！", [
      ["Nice to meet you.", "はじめまして。", "Ha ha! Nice to meet you, too!", "あはは！ こちらこそ はじめまして！"],
      ["OK! Let's bow.", "うん！ おじぎ しよう。", "So polite! Nice!", "とても ていねい！ いいね！"],
    ]),
  ], ["Hellos are fun all over the world!", "せかいの あいさつって たのしいね！"]),

  L(65, "haru", [
    T("We're online! Hello, world! I'm Haru. What's your name?", "オンラインだよ！ せかいの みんな、こんにちは！ ぼくは ハル。きみの なまえは？", [
      ["Hello! I'm 〇〇.", "こんにちは！ 〇〇です。", "Hi! Welcome to the party!", "やあ！ パーティーへ ようこそ！"],
      ["Hi! I'm 〇〇. Nice to meet you.", "やあ！ 〇〇です。はじめまして。", "Nice to meet you, too! Welcome!", "こちらこそ はじめまして！ ようこそ！"],
    ]),
    T("Look! A new friend is on the screen! Ask their name!", "みて！ がめんに あたらしい ともだち！ なまえを きいてみて！", [
      ["What's your name?", "なまえは なに？", "Her name is Mia! She's waving!", "なまえは ミア だって！ てを ふってるよ！"],
      ["Hello! What's your name?", "こんにちは！ なまえは なに？", "His name is Leo! He says hi!", "なまえは レオ だって！ やあ、だって！"],
    ]),
    T("Now say hello to our new friend!", "あたらしい ともだちに あいさつ しよう！", [
      ["Nice to meet you.", "はじめまして。", "Our friend is smiling!", "ともだち、にこにこ してるよ！"],
      ["Hola! Nice to meet you!", "オラ！ はじめまして！", "Wow! Our friend is so happy!", "わあ！ ともだち、とっても うれしそう！"],
    ]),
    T("The party is over. See you!", "パーティーは おしまい。またね！", [
      ["See you!", "またね！", "Bye-bye!", "バイバイ！"],
      ["Bye! See you, Haru!", "バイバイ！ またね、ハル！", "Bye! See you soon!", "バイバイ！ また すぐにね！"],
    ]),
  ], ["What a fun online party!", "たのしい オンライン パーティー だったね！"]),

  L(66, "kiko", [
    T("Good morning! How are you today?", "おはよう！ きょうは げんき？", [
      ["I'm great!", "すごく げんき！", "Super! Thumbs up!", "すごい！ いいね！"],
      ["I'm good.", "げんきだよ。", "Good to hear!", "よかった！"],
      ["I'm OK.", "まあまあ。", "Just OK? Let's have a fun day!", "まあまあ？ たのしい いちにちに しよう！"],
    ]),
    T("Now you ask me!", "こんどは わたしに きいてみて！", [
      ["How are you?", "げんき？", "I'm great, thanks!", "すごく げんき、ありがとう！"],
      ["How are you today, Kiko?", "キコ、きょうは げんき？", "I'm good! I ate a big breakfast!", "げんき！ あさごはんを たくさん たべたの！"],
    ]),
    T("Let's go to class! Ready?", "きょうしつに いこう！ じゅんび いい？", [
      ["Yes! Let's go!", "うん！ いこう！", "Yay!", "やった！"],
      ["I'm ready!", "じゅんび できた！", "Great! Let's go in!", "よし！ はいろう！"],
    ]),
  ], ["Have a great day!", "すてきな いちにちに してね！"]),

  L(67, "kiko", [
    T("Whew! We ran a lot! I'm tired. How about you?", "ふう！ たくさん はしったね！ わたしは つかれた。きみは？", [
      ["Me too. I'm tired.", "おなじ。つかれた。", "Let's sit down here.", "ここに すわろう。"],
      ["I'm sleepy.", "ねむい。", "Big yawn! Ha ha!", "おおきな あくび！ あはは！"],
      ["I'm hot!", "あつい！", "Me too! Let's rest in the shade.", "わたしも！ ひかげで やすもう。"],
    ]),
    T("Let's take a break. Here's some water!", "ひとやすみ しよう。はい、おみず！", [
      ["Thank you.", "ありがとう。", "You're welcome! Drink up!", "どういたしまして！ のんでね！"],
      ["Thank you, Kiko!", "ありがとう、キコ！", "You're welcome! Cold water is nice!", "どういたしまして！ つめたい おみず、いいね！"],
    ]),
    T("Oh no! I lost my ball! I'm sad!", "あーん！ ボールが なくなった！ かなしい！", [
      ["Oh no! Let's look for it.", "えー！ さがそう。", "Thank you! You're so kind!", "ありがとう！ やさしいね！"],
      ["Look! It's under the bench!", "みて！ ベンチの したに ある！", "Yay! There it is!", "やった！ あった！"],
    ]),
    T("I'm happy now! How about you?", "もう うれしい！ きみは？", [
      ["Me too. I'm happy!", "おなじ。うれしい！", "Yay! Happy friends!", "やった！ にこにこ ともだち！"],
      ["I'm happy! Let's play!", "うれしい！ あそぼう！", "Hooray! Let's play tag!", "やったあ！ おにごっこ しよう！"],
    ]),
  ], ["Let's play again after the break!", "やすんだら また あそぼうね！"]),

  L(68, "birimo", [
    T("Look! I have a new hat! Are you happy today?", "みて！ あたらしい ぼうし！ きょうは うれしい？", [
      ["Yes, I am.", "うん、うれしい。", "Yay! Me too!", "わーい！ ぼくも！"],
      ["No, I'm not. I'm hungry.", "ううん。おなかが すいてるの。", "Oh! Let's eat a snack soon!", "そっか！ もうすぐ おやつに しよう！"],
      ["No, I'm not. I'm sleepy.", "ううん。ねむいの。", "Oh! Big yawn!", "あっ！ おおきな あくび！"],
    ]),
    T("Now you ask me!", "こんどは ぼくに きいてみて！", [
      ["Are you happy?", "うれしい？", "Yes, I am! I love my new hat!", "うん、うれしい！ あたらしい ぼうし だいすき！"],
      ["Are you hungry, Birimo?", "ビリモ、おなか すいた？", "Yes, I am! Yum, yum!", "うん、すいた！ もぐ もぐ！"],
    ]),
    T("Look at that big dog. Woof! Are you scared?", "あの おおきな いぬを みて。ワン！ こわい？", [
      ["No, I'm not.", "ううん、こわくない。", "Wow! You're brave!", "わあ！ ゆうきが あるね！"],
      ["Yes, I am!", "うん、こわい！", "It's OK! I'm here!", "だいじょうぶ！ ぼくが いるよ！"],
    ]),
  ], ["Thanks for telling me your feelings!", "きもちを おしえて くれて ありがとう！"]),

  L(69, "haru", [
    T("Whoosh! The wind is so strong! How are you?", "ビューン！ かぜが すごく つよい！ だいじょうぶ？", [
      ["I'm cold.", "さむい。", "Oh no! Wait a minute!", "あらら！ ちょっと まってね！"],
      ["I'm cold, Haru!", "さむいよ、ハル！", "Oh! Just a minute!", "あ！ ちょっと まってね！"],
    ]),
    T("Here, take my jacket!", "はい、ぼくの ジャケットを きて！", [
      ["Thank you!", "ありがとう！", "You're welcome! Warm now?", "どういたしまして！ あったかい？"],
      ["Thank you, Haru!", "ありがとう、ハル！", "You're welcome! Zip it up!", "どういたしまして！ チャックを しめてね！"],
    ]),
    T("Let's run to the bench! Run, run! How are you now?", "ベンチまで はしろう！ はしれ、はしれ！ いまは どう？", [
      ["I'm hot!", "あつい！", "Me too! Take off the jacket!", "ぼくも！ ジャケット、ぬいで いいよ！"],
      ["I'm hot. Let's eat ice cream!", "あつい。アイスを たべよう！", "Good idea! Yum!", "いい かんがえ！ おいしそう！"],
    ]),
  ], ["Hot or cold, picnics are fun!", "あつくても さむくても、ピクニックは たのしい！"]),

  L(70, "riko", [
    T("You look tired. Are you OK?", "つかれてる みたい。だいじょうぶ？", [
      ["I'm tired.", "つかれた。", "Let's go to the nurse's office.", "ほけんしつに いこう。"],
      ["I'm tired and cold.", "つかれたし、さむい。", "Oh no! Let's go to the nurse.", "たいへん！ ほけんしつの せんせいの ところへ いこう。"],
      ["I'm sleepy.", "ねむいの。", "Let's go and rest a little.", "ちょっと やすみに いこう。"],
    ]),
    T("Lie down here. Here's some water!", "ここに よこに なって。はい、おみず！", [
      ["Thank you.", "ありがとう。", "You're welcome. Rest now.", "どういたしまして。ゆっくり やすんでね。"],
      ["Thank you, Riko.", "ありがとう、リコ。", "You're welcome. Close your eyes.", "どういたしまして。めを とじてね。"],
    ]),
    T("Hello again! How are you now?", "また きたよ！ いまは どう？", [
      ["I'm OK now.", "もう だいじょうぶ。", "Good! I'm so glad!", "よかった！ ほっと した！"],
      ["I'm good now!", "もう げんき！", "Yay! Great!", "やった！ よかった！"],
    ]),
    T("Let's go back to class. Oops! Ouch! My knee!", "きょうしつに もどろう。おっと！ いたっ！ ひざが！", [
      ["Are you OK?", "だいじょうぶ？", "Yes, I'm OK. Thank you!", "うん、だいじょうぶ。ありがとう！"],
      ["Oh no! Are you OK, Riko?", "わあ！ リコ、だいじょうぶ？", "I'm OK! Just a little bump.", "だいじょうぶ！ ちょっと ぶつけた だけ。"],
    ]),
  ], ["We help each other. Take care!", "たすけあえたね。おだいじに！"]),

  L(71, "kiko", [
    T("The card game is over! Let's count your cards. How many cards?", "カードゲーム おしまい！ きみの カードを かぞえよう。なんまい？", [
      ["Twelve cards.", "12まい。", "Twelve! Nice!", "12まい！ いいね！"],
      ["Eleven cards.", "11まい。", "Eleven! Good!", "11まい！ いいね！"],
      ["Thirteen cards.", "13まい。", "Thirteen! Wow!", "13まい！ わあ！"],
    ]),
    T("Now you ask me!", "こんどは わたしに きいてみて！", [
      ["How many cards?", "なんまい？", "Let's see... fourteen cards!", "えーと… 14まい！"],
      ["How many cards, Kiko?", "キコは なんまい？", "Hmm... fourteen cards!", "うーん… 14まい！"],
    ]),
    T("Oh, wait! One more card! Fourteen... Your turn!", "あ、まって！ もう 1まい！ 14… きみの ばん！", [
      ["Fifteen!", "15！", "Yes! Fifteen cards!", "そう！ 15まい！"],
      ["Fifteen cards!", "15まい！", "That's right! Fifteen!", "そのとおり！ 15まい！"],
    ]),
    T("Let's play one more game! OK?", "もう 1かい あそぼう！ いい？", [
      ["Yes! Let's play!", "うん！ あそぼう！", "Yay! I'll mix the cards.", "やった！ カードを まぜるね。"],
      ["OK! One more game!", "いいよ！ もう 1かい！", "Great! Here we go!", "よし！ いくよ！"],
    ]),
  ], ["Cards and counting are fun!", "カードも かぞえるのも たのしいね！"]),

  L(72, "birimo", [
    T("Look at my sticker book! I have so many! Ask me!", "ぼくの シールちょうを みて！ たくさん あるよ！ きいてみて！", [
      ["How many stickers?", "シールは なんまい？", "Hmm... let's count together!", "うーん… いっしょに かぞえよう！"],
      ["Wow! How many stickers?", "わあ！ シールは なんまい？", "I don't know! Let's count!", "わからない！ かぞえよう！"],
    ]),
    T("Sixteen, seventeen, eighteen, nineteen... What comes next?", "16、17、18、19… つぎは？", [
      ["Twenty!", "20！", "Yes! Twenty!", "そう！ 20！"],
      ["Twenty stickers!", "シールは 20まい！", "That's right! Twenty stickers!", "そのとおり！ シールは 20まい！"],
    ]),
    T("Now let's count your stickers. How many stickers?", "こんどは きみの シールを かぞえよう。なんまい？", [
      ["Seventeen stickers.", "17まい。", "Seventeen! Cool!", "17まい！ すごい！"],
      ["Nineteen stickers.", "19まい。", "Nineteen! So many!", "19まい！ たくさん！"],
      ["Twenty stickers!", "20まい！", "Twenty! Same as me!", "20まい！ ぼくと おなじ！"],
    ]),
    T("Here's a star sticker for you!", "ほしの シールを きみに あげる！", [
      ["Thank you!", "ありがとう！", "You're welcome!", "どういたしまして！"],
      ["Wow! Thank you, Birimo!", "わあ！ ありがとう、ビリモ！", "You're welcome! It's shiny!", "どういたしまして！ キラキラ だよ！"],
    ]),
  ], ["Stickers make me happy!", "シールって うれしいね！"]),

  L(73, "haru", [
    T("Let's clean up the balls. How many balls in the basket?", "ボールを かたづけよう。かごに ボールは いくつ？", [
      ["Thirteen balls.", "13こ。", "Thirteen! We need twenty.", "13こ！ 20こ いるんだ。"],
      ["Let's count! Thirteen balls.", "かぞえよう！ 13こ。", "Thirteen! We need twenty.", "13こ！ 20こ いるんだ。"],
    ]),
    T("Here are more balls! Keep counting!", "ボールが まだ あるよ！ かぞえつづけて！", [
      ["Fourteen, fifteen, sixteen!", "14、15、16！", "Yes! Keep going!", "そう！ つづけて！"],
      ["Fourteen, fifteen, sixteen, seventeen, eighteen!", "14、15、16、17、18！", "Wow! Almost there!", "わあ！ もう すこし！"],
    ]),
    T("Now you ask me! Look at the blue basket.", "こんどは ぼくに きいてみて！ あおい かごを みて。", [
      ["How many balls?", "ボールは いくつ？", "Twenty balls! It's full!", "20こ！ いっぱい！"],
      ["How many balls, Haru?", "ハル、ボールは いくつ？", "Let's see... twenty balls!", "えーと… 20こ！"],
    ]),
  ], ["All clean! Thanks for helping!", "ぜんぶ かたづいた！ てつだって くれて ありがとう！"]),

  L(74, "riko", [
    T("Let's play rock, paper, scissors! Ready?", "じゃんけん しよう！ いい？", [
      ["OK! Rock, paper, scissors, one, two, three!", "いいよ！ じゃん けん ぽん！", "Ha ha! Show me your hand!", "あはは！ てを みせて！"],
      ["Yes! Let's play!", "うん！ やろう！", "OK! Here I go!", "よし！ いくよ！"],
    ]),
    T("I have scissors! What do you have?", "わたしは チョキ！ きみは？", [
      ["Rock! I win!", "グー！ かった！", "Oh no! You win!", "あーん！ きみの かち！"],
      ["Paper! You win!", "パー！ リコの かち！", "Yay! I win!", "やった！ わたしの かち！"],
      ["Scissors! One more time!", "チョキ！ もう いっかい！", "A tie! One more time!", "あいこ！ もう いっかい！"],
    ]),
    T("That was fun! One more game?", "たのしい！ もう 1かい やる？", [
      ["Yes! One more time!", "うん！ もう いっかい！", "OK! Rock, paper, scissors, one, two, three!", "よし！ じゃん けん ぽん！"],
      ["OK! This time I'll win!", "いいよ！ こんどは かつよ！", "Ha ha! Rock, paper, scissors, one, two, three!", "あはは！ じゃん けん ぽん！"],
    ]),
    T("I have paper! What do you have?", "わたしは パー！ きみは？", [
      ["Scissors! I win!", "チョキ！ かった！", "Oh no! You win again!", "あーん！ また きみの かち！"],
      ["Rock! You win!", "グー！ リコの かち！", "Yay! I win this time!", "やった！ こんどは わたしの かち！"],
      ["Paper! One more time!", "パー！ もう いっかい！", "Another tie! Ha ha!", "また あいこ！ あはは！"],
    ]),
  ], ["Rock, paper, scissors is so fun!", "じゃんけんって たのしいね！"]),

  L(75, "kiko", [
    T("My turn! Go, ball, go! Crash!", "わたしの ばん！ いけ、ボール！ ガシャーン！", [
      ["How many pins?", "ピンは なんぼん？", "Let's see... seven pins!", "えーと… 7ほん！"],
      ["Wow! How many pins?", "わあ！ ピンは なんぼん？", "Seven pins! Yay!", "7ほん！ やった！"],
    ]),
    T("Now it's your turn! Roll! Wow! How many pins?", "こんどは きみの ばん！ ころがして！ わあ！ ピンは なんぼん？", [
      ["Ten pins!", "10ぽん！", "A strike! Super!", "ストライク！ すごい！"],
      ["Eight pins.", "8ぽん。", "Eight! Nice!", "8ぽん！ いいね！"],
      ["Five pins.", "5ほん。", "Five! Great!", "5ほん！ やったね！"],
    ]),
    T("My turn again! Look! I got ten pins!", "また わたしの ばん！ みて！ 10ぽん たおれた！", [
      ["Good job!", "よく がんばったね！", "Thank you!", "ありがとう！"],
      ["Wow! Good job, Kiko!", "わあ！ キコ、よく がんばったね！", "Thanks! I'm so happy!", "ありがとう！ すごく うれしい！"],
    ]),
  ], ["Bowling is so fun! Let's play again!", "ボウリング たのしい！ また やろうね！"]),

  L(76, "birimo", [
    T("Let's make a class flag! What color do you like?", "クラスの はたを つくろう！ なにいろが すき？", [
      ["I like blue.", "あおが すき。", "Blue is cool!", "あお、かっこいい！"],
      ["I like purple.", "むらさきが すき。", "Purple is pretty!", "むらさき、きれい！"],
      ["I like 〇〇.", "〇〇が すき。", "Oh, nice color!", "いい いろだね！"],
    ]),
    T("Now you ask me!", "こんどは ぼくに きいてみて！", [
      ["What color do you like?", "なにいろが すき？", "I like green! Like the grass!", "みどりが すき！ くさの いろ！"],
      ["What color do you like, Birimo?", "ビリモは なにいろが すき？", "I like yellow! Like the sun!", "きいろが すき！ たいようの いろ！"],
    ]),
    T("Let's put a star on the flag. What color is the star?", "はたに ほしを つけよう。ほしは なにいろ？", [
      ["Yellow!", "きいろ！", "Yes! A yellow star!", "うん！ きいろい ほし！"],
      ["A white star!", "しろい ほし！", "Nice! A white star!", "いいね！ しろい ほし！"],
    ]),
    T("Look! Our flag is done! Do you like it?", "みて！ はたが できた！ すき？", [
      ["Yes! I like it!", "うん！ すき！", "Yay! Me too!", "やった！ ぼくも！"],
      ["I like it a lot!", "とっても すき！", "Hooray! A great flag!", "やったあ！ すてきな はた！"],
    ]),
  ], ["Our class flag is the best!", "ぼくたちの クラスの はた、さいこう！"]),

  L(77, "haru", [
    T("Let's paint! Here's red. Do you like red?", "えを かこう！ あかが あるよ。あかは すき？", [
      ["Yes, I do. I like red.", "うん、すき。あかが すき。", "Great! Red for you!", "よかった！ あかを どうぞ！"],
      ["No, I don't. I like yellow.", "ううん、すきじゃない。きいろが すき。", "OK! Here's yellow!", "わかった！ きいろを どうぞ！"],
      ["No, I don't. I like blue.", "ううん、すきじゃない。あおが すき。", "OK! Here's blue!", "わかった！ あおを どうぞ！"],
    ]),
    T("Now you ask me!", "こんどは ぼくに きいてみて！", [
      ["Do you like red?", "あかは すき？", "Yes, I do! Red is my color!", "うん、すき！ あかは ぼくの いろ！"],
      ["Do you like black?", "くろは すき？", "No, I don't. I like orange!", "ううん。オレンジが すき！"],
    ]),
    T("Let's paint a sun. Do you like orange?", "たいようを かこう。オレンジは すき？", [
      ["Yes, I do.", "うん、すき。", "Me too! An orange sun!", "ぼくも！ オレンジの たいよう！"],
      ["No, I don't.", "ううん、すきじゃない。", "OK! A yellow sun!", "わかった！ きいろい たいよう！"],
    ]),
  ], ["What a bright picture!", "あかるい え だね！"]),

  L(78, "riko", [
    T("Let's mix red and yellow. What color is it?", "あかと きいろを まぜよう。なにいろに なった？", [
      ["It's orange!", "オレンジ だよ！", "Yes! Red and yellow make orange!", "そう！ あかと きいろで オレンジ！"],
      ["Orange!", "オレンジ！", "That's right! Orange!", "そのとおり！ オレンジ！"],
    ]),
    T("Your turn! What colors do you want to mix?", "きみの ばん！ なにいろと なにいろを まぜる？", [
      ["Let's mix blue and yellow.", "あおと きいろを まぜよう。", "OK! Mix, mix... wow! It's green!", "いいよ！ まぜ まぜ… わあ！ みどりに なった！"],
      ["Let's mix red and white.", "あかと しろを まぜよう。", "OK! Mix, mix... oh! It's pink!", "いいよ！ まぜ まぜ… あっ！ ピンクに なった！"],
      ["Let's mix red and blue.", "あかと あおを まぜよう。", "OK! Mix, mix... look! It's purple!", "いいよ！ まぜ まぜ… みて！ むらさきに なった！"],
    ]),
    T("Look! Birimo mixed red and white. What color is it?", "みて！ ビリモが あかと しろを まぜたよ。なにいろに なった？", [
      ["It's pink!", "ピンク だよ！", "Yes! Red and white make pink!", "そう！ あかと しろで ピンク！"],
      ["It's orange!", "オレンジ だよ！", "Oops! Red and yellow make orange. This is pink!", "おしい！ あかと きいろで オレンジ。これは ピンクだよ！"],
    ]),
  ], ["Mixing colors is like magic!", "いろを まぜるのって まほう みたい！"]),

  L(79, "kiko", [
    T("Look! A rainbow! Wow!", "みて！ にじ！ わあ！", [
      ["Wow! How many colors?", "わあ！ いろは いくつ？", "Let's count! Seven colors!", "かぞえよう！ 7しょく！"],
      ["How many colors, Kiko?", "キコ、いろは いくつ？", "Hmm... seven colors!", "うーん… 7しょく！"],
    ]),
    T("Red, orange, yellow, green, blue... What color do you like?", "あか、オレンジ、きいろ、みどり、あお… なにいろが すき？", [
      ["I like green.", "みどりが すき。", "Green is so pretty!", "みどり、とっても きれい！"],
      ["I like red.", "あかが すき。", "Red is bright!", "あかは あかるいね！"],
      ["I like 〇〇.", "〇〇が すき。", "Oh, nice!", "いいね！"],
    ]),
    T("I like purple. It's at the bottom! Can you see it?", "わたしは むらさきが すき。いちばん したに あるよ！ みえる？", [
      ["Yes, I can!", "うん、みえる！", "It's so pretty!", "とっても きれい！"],
      ["Yes! I see purple!", "うん！ むらさきが みえる！", "Purple is my favorite!", "むらさきは いちばん すきな いろ！"],
    ]),
    T("Oh! The rainbow is going away. Say bye-bye!", "あ！ にじが きえて いく。バイバイって いおう！", [
      ["Bye-bye, rainbow!", "バイバイ、にじ！", "Bye-bye! Come back soon!", "バイバイ！ また きてね！"],
      ["See you, rainbow!", "またね、にじ！", "Bye! Come back again!", "バイバイ！ また きてね！"],
    ]),
  ], ["Let's look for rainbows again!", "また にじを さがそうね！"]),

  L(80, "birimo", [
    T("Welcome to my T-shirt shop! What color do you like?", "ぼくの Tシャツやさんへ ようこそ！ なにいろが すき？", [
      ["I like blue.", "あおが すき。", "A blue T-shirt? OK!", "あおい Tシャツ？ いいよ！"],
      ["I like pink.", "ピンクが すき。", "A pink T-shirt? OK!", "ピンクの Tシャツ？ いいよ！"],
      ["I like 〇〇.", "〇〇が すき。", "Good color! OK!", "いい いろ！ いいよ！"],
    ]),
    T("Here's a T-shirt in your color. A star or a heart?", "きみの いろの Tシャツ だよ。ほしと ハート、どっちが いい？", [
      ["A star, please.", "ほしを ください。", "OK! One big star!", "はい！ おおきな ほし ひとつ！"],
      ["A heart, please.", "ハートを ください。", "OK! One big heart!", "はい！ おおきな ハート ひとつ！"],
    ]),
    T("All done! Your new T-shirt! Here you are.", "できた！ きみの あたらしい Tシャツ！ はい、どうぞ。", [
      ["Thank you!", "ありがとう！", "You're welcome!", "どういたしまして！"],
      ["Wow! Thank you, Birimo!", "わあ！ ありがとう、ビリモ！", "You're welcome! It looks great!", "どういたしまして！ にあってるよ！"],
    ]),
    T("Do you want one more T-shirt?", "もう 1まい Tシャツ ほしい？", [
      ["Yes! A green T-shirt, please.", "うん！ みどりの Tシャツを ください。", "OK! Coming right up!", "はい！ すぐ つくるね！"],
      ["No, thank you.", "ううん、だいじょうぶ。", "OK! Enjoy your T-shirt!", "わかった！ Tシャツ、たのしんでね！"],
    ]),
  ], ["Come back to my shop again!", "また ぼくの おみせに きてね！"]),

  L(81, "haru", [
    T("Look at the playground! What sport do you like?", "こうていを みて！ なんの スポーツが すき？", [
      ["I like soccer.", "サッカーが すき。", "Me too! Kick!", "ぼくも！ キック！"],
      ["I like basketball.", "バスケットボールが すき。", "Cool! Shoot!", "かっこいい！ シュート！"],
      ["I like 〇〇.", "〇〇が すき。", "Oh, cool!", "かっこいいね！"],
    ]),
    T("Now you ask me!", "こんどは ぼくに きいてみて！", [
      ["What sport do you like?", "なんの スポーツが すき？", "I like soccer! It's so fun!", "サッカーが すき！ すごく たのしい！"],
      ["What sport do you like, Haru?", "ハルは なんの スポーツが すき？", "Soccer! I like swimming, too!", "サッカー！ すいえいも すき！"],
    ]),
    T("Let's play together after school! OK?", "ほうかご いっしょに あそぼう！ いい？", [
      ["OK! Let's play!", "いいよ！ あそぼう！", "Yay! I'll bring my ball!", "やった！ ボールを もって くるね！"],
      ["Yes! Let's play soccer!", "うん！ サッカー しよう！", "Great! Let's kick the ball!", "よし！ けろう！"],
    ]),
  ], ["See you on the playground!", "こうていで またね！"]),

  L(82, "riko", [
    T("Yummy lunch! What food do you like?", "おいしい きゅうしょく！ なんの たべものが すき？", [
      ["I like curry and rice.", "カレーライスが すき。", "Me too! Yummy!", "わたしも！ おいしいよね！"],
      ["I like sushi.", "おすしが すき。", "Sushi is great!", "おすし、いいね！"],
      ["I like 〇〇.", "〇〇が すき。", "Oh, yummy!", "おいしそう！"],
    ]),
    T("Now you ask me!", "こんどは わたしに きいてみて！", [
      ["What food do you like?", "なんの たべものが すき？", "I like sushi! Yummy!", "おすしが すき！ おいしいよ！"],
      ["What food do you like, Riko?", "リコは なんの たべものが すき？", "I like sushi! I like pizza, too!", "おすしが すき！ ピザも すき！"],
    ]),
    T("Do you like noodles?", "めんは すき？", [
      ["Yes, I do!", "うん、すき！", "Yay! Noodle friends!", "やった！ めん なかま！"],
      ["No, I don't.", "ううん、すきじゃない。", "That's OK! More for me! Ha ha!", "だいじょうぶ！ わたしが たくさん たべちゃう！ あはは！"],
      ["I like noodles!", "めんが すき！", "Me too! Slurp!", "わたしも！ ずるずる！"],
    ]),
  ], ["Lunchtime is the best time!", "きゅうしょくの じかん さいこう！"]),

  L(83, "kiko", [
    T("Let's make a salad! I like tomatoes. Your turn!", "サラダを つくろう！ わたしは トマトが すき。きみの ばん！", [
      ["I like carrots.", "にんじんが すき。", "Crunch, crunch! Carrots are good!", "ポリ ポリ！ にんじん おいしいね！"],
      ["I like tomatoes, too!", "おなじ！ トマトが すき！", "Yay! Tomato friends!", "やった！ トマト なかま！"],
      ["I like 〇〇.", "〇〇が すき。", "Oh, nice!", "いいね！"],
    ]),
    T("I don't like onions. How about you?", "わたしは たまねぎが すきじゃない。きみは？", [
      ["I don't like onions!", "たまねぎ、すきじゃない！", "Ha ha! Same!", "あはは！ おなじ！"],
      ["Really? I like onions!", "ほんとう？ たまねぎ、すきだよ！", "Wow! You can have my onions!", "わあ！ わたしの たまねぎ あげる！"],
      ["I don't like carrots.", "にんじんが すきじゃない。", "Oh! Then I can eat your carrots!", "えっ！ じゃあ きみの にんじん たべちゃう！"],
    ]),
    T("Let's try a little onion together!", "いっしょに たまねぎを ちょっと たべてみよう！", [
      ["Hmm... It's OK!", "うーん… わるくない！", "Yay! Good try!", "やったね！ よく がんばった！"],
      ["No, thank you!", "ううん、だいじょうぶ！", "Ha ha! OK!", "あはは！ わかった！"],
    ]),
    T("Our salad is ready! Do you like it?", "サラダが できた！ すき？", [
      ["Yes! I like it!", "うん！ すき！", "Yay! Let's eat!", "やった！ たべよう！"],
      ["Yes! It's yummy!", "うん！ おいしい！", "Hooray! We're good cooks!", "やったあ！ りょうり じょうずだね！"],
    ]),
  ], ["Salad is yummy and good for you!", "サラダは おいしくて からだに いいね！"]),

  L(84, "birimo", [
    T("I play tennis. Do you play tennis?", "ぼくは テニスを するよ。きみは テニスを する？", [
      ["Yes, I do!", "うん、するよ！", "Great! Let's play together!", "やった！ いっしょに やろう！"],
      ["No, I don't. I play soccer.", "ううん、しない。サッカーを するよ。", "Soccer is fun, too!", "サッカーも たのしいね！"],
      ["No, I don't. I play 〇〇.", "ううん、しない。〇〇を するよ。", "Oh, cool!", "かっこいいね！"],
    ]),
    T("Now you ask me! Ask about soccer!", "こんどは ぼくに きいてみて！ サッカーの ことを きいて！", [
      ["Do you play soccer?", "サッカーは する？", "Yes, I do! Kick, kick!", "うん、するよ！ キック、キック！"],
      ["Do you play soccer, Birimo?", "ビリモは サッカーを する？", "Yes, I do! I'm a goalie!", "うん、するよ！ ゴールキーパー なんだ！"],
    ]),
    T("Look at the ball! Do you play volleyball?", "ボールを みて！ バレーボールは する？", [
      ["Yes, I do.", "うん、するよ。", "Cool! Let's hit the ball!", "かっこいい！ ボールを うとう！"],
      ["No, I don't.", "ううん、しない。", "That's OK! Let's try it!", "だいじょうぶ！ やってみよう！"],
    ]),
    T("What sport do you play after school?", "ほうかごは どんな スポーツを する？", [
      ["I play soccer.", "サッカーを するよ。", "Kick, kick! Fun!", "キック、キック！ たのしいね！"],
      ["I play badminton.", "バドミントンを するよ。", "Cool! Whoosh!", "かっこいい！ シュッ！"],
      ["I play 〇〇.", "〇〇を するよ。", "Oh, nice!", "へえ、いいね！"],
    ]),
  ], ["Let's play sports together!", "いっしょに スポーツ しようね！"]),

  L(85, "haru", [
    T("Survey time! What sport do you like?", "アンケートの じかん！ なんの スポーツが すき？", [
      ["I like soccer.", "サッカーが すき。", "Soccer! OK!", "サッカー！ わかった！"],
      ["I like baseball.", "やきゅうが すき。", "Baseball! OK!", "やきゅう！ わかった！"],
      ["I like 〇〇.", "〇〇が すき。", "OK! Got it!", "わかった！"],
    ]),
    T("Next question! What food do you like?", "つぎの しつもん！ なんの たべものが すき？", [
      ["I like pizza.", "ピザが すき。", "Pizza! Yummy!", "ピザ！ おいしいよね！"],
      ["I like sushi.", "おすしが すき。", "Sushi! Yummy!", "おすし！ おいしいよね！"],
      ["I like 〇〇.", "〇〇が すき。", "OK! Got it!", "わかった！"],
    ]),
    T("Last question! What food don't you like?", "さいごの しつもん！ すきじゃない たべものは？", [
      ["I don't like onions.", "たまねぎが すきじゃない。", "Onions! OK!", "たまねぎ！ わかった！"],
      ["I don't like carrots.", "にんじんが すきじゃない。", "Carrots! OK!", "にんじん！ わかった！"],
      ["I don't like 〇〇.", "〇〇が すきじゃない。", "OK! Got it!", "わかった！"],
    ]),
    T("Thanks! Now you ask me!", "ありがとう！ こんどは ぼくに きいてみて！", [
      ["What food do you like?", "なんの たべものが すき？", "I like pizza! Yummy!", "ピザが すき！ おいしいよね！"],
      ["What food do you like, Haru?", "ハルは なんの たべものが すき？", "I like pizza! Yummy!", "ピザが すき！ おいしいよね！"],
    ]),
  ], ["Our survey is done! Thank you!", "アンケート できた！ ありがとう！"]),

  L(86, "haru", [
    T("Let's read our cards! Hello. I'm Haru. I like soccer. Your turn!", "カードを よもう！ こんにちは。ぼくは ハル。サッカーが すき。きみの ばん！", [
      ["Hello. I'm 〇〇. I like cats.", "こんにちは。〇〇です。ねこが すき。", "Nice card! Cats are cute!", "いい カード！ ねこ かわいいね！"],
      ["Hi! I'm 〇〇. I like pink.", "やあ！ 〇〇です。ピンクが すき。", "Nice card! Pink is pretty!", "いい カード！ ピンク きれいだね！"],
    ]),
    T("Cool! What food do you like?", "いいね！ どんな たべものが すき？", [
      ["I like pizza.", "ピザが すき。", "Yum! Let's draw a pizza on your card!", "おいしそう！ カードに ピザを かこう！"],
      ["I like chocolate.", "チョコレートが すき。", "Yum! Draw some chocolate!", "おいしそう！ チョコを かこう！"],
      ["I like 〇〇.", "〇〇が すき。", "Yum! Draw it on your card!", "おいしそう！ カードに かこう！"],
    ]),
    T("I don't like spiders! How about you?", "ぼくは クモが すきじゃない！ きみは？", [
      ["No, I don't like spiders!", "ううん、クモ、すきじゃない！", "Ha ha! Same here!", "あはは！ おなじだね！"],
      ["I like spiders!", "クモ、すきだよ！", "Really? Wow, you're brave!", "ほんとう？ わあ、ゆうきが あるね！"],
    ]),
    T("Our cards are done! Let's show the class! Ready?", "カードが できた！ クラスに みせよう！ いい？", [
      ["Yes! Let's go!", "うん！ いこう！", "Yay! Let's go!", "やった！ いこう！"],
      ["I'm ready!", "じゅんび できた！", "Great! You can do it!", "よし！ きみなら できる！"],
    ]),
  ], ["Your card is so cool!", "きみの カード、すごく いいね！"]),

  L(87, "kiko", [
    T("One is happy. Three is sleepy. Six is hungry. Roll the dice!", "1は うれしい。3は ねむい。6は おなかが すいた。サイコロを ふって！", [
      ["One! I'm happy!", "1！ うれしい！", "Yay! Happy, happy!", "やった！ にこ にこ！"],
      ["Three! I'm sleepy.", "3！ ねむい。", "Big yawn! Ha ha!", "おおきな あくび！ あはは！"],
      ["Six! I'm hungry!", "6！ おなかが すいた！", "Ha ha! Snack time!", "あはは！ おやつの じかん！"],
    ]),
    T("My turn! Roll, roll... Now ask me!", "わたしの ばん！ ころ ころ… きいてみて！", [
      ["How are you?", "どんな きもち？", "Six! I'm hungry!", "6！ おなかが すいた！"],
      ["How are you, Kiko?", "キコ、どんな きもち？", "One! I'm happy!", "1！ うれしい！"],
    ]),
    T("This game is fun! How are you now?", "この ゲーム たのしい！ いまは どんな きもち？", [
      ["I'm happy!", "うれしい！", "Me too!", "わたしも！"],
      ["I'm great!", "さいこう！", "Yay! Super!", "やった！ すごい！"],
    ]),
  ], ["Dice games are so fun!", "サイコロ ゲームって たのしいね！"]),

  L(88, "haru", [
    T("Quiz time! Guess my favorite sport. Ask me!", "クイズの じかん！ ぼくの すきな スポーツを あてて。きいてみて！", [
      ["Do you like soccer?", "サッカーは すき？", "Yes, I do! You got it!", "うん、すき！ あたり！"],
      ["Do you like tennis?", "テニスは すき？", "No, I don't. It's soccer!", "ううん。サッカー なんだ！"],
      ["Do you like baseball?", "やきゅうは すき？", "No, I don't. It's soccer!", "ううん。サッカー なんだ！"],
    ]),
    T("Now I guess! Do you like cats?", "こんどは ぼくが あてる！ ねこは すき？", [
      ["Yes, I do.", "うん、すき。", "Yay! I got it!", "やった！ あたり！"],
      ["No, I don't.", "ううん、すきじゃない。", "Oh no! I'm wrong!", "あーあ！ はずれ！"],
    ]),
    T("One more! Do you like ice cream?", "もう ひとつ！ アイスクリームは すき？", [
      ["Yes, I do! I like ice cream!", "うん、すき！ アイスクリーム だいすき！", "Me too! I got it!", "ぼくも！ あたり！"],
      ["No, I don't.", "ううん、すきじゃない。", "Really? Wow!", "ほんとう？ へえ！"],
    ]),
    T("Your turn! Ask me about food!", "きみの ばん！ たべものの ことを きいて！", [
      ["Do you like pizza?", "ピザは すき？", "Yes, I do! I love pizza!", "うん、すき！ ピザ だいすき！"],
      ["Do you like onions?", "たまねぎは すき？", "No, I don't! Ha ha!", "ううん、すきじゃない！ あはは！"],
      ["Do you like 〇〇?", "〇〇は すき？", "Hmm... yes, I do!", "うーん… すきだよ！"],
    ]),
  ], ["That was a fun quiz!", "たのしい クイズ だったね！"]),

  L(89, "haru", [
    T("All aboard! Let's go around the world! How are you?", "しゅっぱーつ！ せかいを まわろう！ げんき？", [
      ["I'm great!", "すごく げんき！", "Me too! Here we go!", "ぼくも！ しゅっぱつ！"],
      ["I'm happy!", "うれしい！", "Yay! A fun trip!", "やった！ たのしい たびだね！"],
      ["I'm excited!", "わくわく する！", "Me too! Look at the sea!", "ぼくも！ うみを みて！"],
    ]),
    T("We're at the port! Look at the flags! How many flags?", "みなとに ついた！ はたを みて！ はたは いくつ？", [
      ["Twelve flags!", "12まい！", "Wow, so many!", "わあ、たくさん！"],
      ["Ten flags.", "10まい。", "Ten? Let's count again. Twelve!", "10まい？ もう いちど かぞえよう。12まい！"],
    ]),
    T("I like the blue flag. What color do you like?", "ぼくは あおい はたが すき。きみは なにいろが すき？", [
      ["I like the red flag!", "あかい はたが すき！", "Red is bright!", "あかは あかるいね！"],
      ["I like green.", "みどりが すき。", "Green is nice!", "みどり、いいね！"],
      ["I like 〇〇.", "〇〇が すき。", "Oh, nice!", "いいね！"],
    ]),
    T("Our trip is over. See you!", "たびは おしまい。またね！", [
      ["See you!", "またね！", "Bye-bye!", "バイバイ！"],
      ["Thank you! See you, Haru!", "ありがとう！ またね、ハル！", "Thank you, too! Bye!", "こちらこそ ありがとう！ バイバイ！"],
    ]),
  ], ["What a fun trip around the world!", "せかい りょこう、たのしかったね！"]),

  L(90, "haru", [
    T("Welcome to the presentation! Your turn! What's your name?", "はっぴょうかいへ ようこそ！ きみの ばん！ きみの なまえは？", [
      ["Hello. I'm 〇〇.", "こんにちは。〇〇です。", "Hello! Welcome!", "こんにちは！ ようこそ！"],
      ["Hi! I'm 〇〇.", "やあ！ 〇〇です。", "Hi! Great to see you!", "やあ！ あえて うれしい！"],
    ]),
    T("How are you today?", "きょうは げんき？", [
      ["I'm great!", "すごく げんき！", "Super!", "すごい！"],
      ["I'm good!", "げんき だよ！", "Great!", "よかった！"],
    ]),
    T("What color and what sport do you like?", "すきな いろと スポーツは なに？", [
      ["I like blue and soccer.", "あおと サッカーが すき。", "Cool! Me too!", "かっこいい！ ぼくも！"],
      ["I like red and tennis.", "あかと テニスが すき。", "Nice! Red and tennis!", "いいね！ あかと テニス！"],
      ["I like pink and swimming.", "ピンクと すいえいが すき。", "Nice! Pink and swimming!", "いいね！ ピンクと すいえい！"],
    ]),
    T("What food don't you like?", "すきじゃない たべものは？", [
      ["I don't like onions!", "たまねぎが すきじゃない！", "OK! Onions!", "わかった！ たまねぎ！"],
      ["I don't like carrots.", "にんじんが すきじゃない。", "OK! Carrots!", "わかった！ にんじん！"],
      ["I don't like 〇〇.", "〇〇が すきじゃない。", "OK! Thank you!", "わかった！ ありがとう！"],
    ]),
  ], ["Great presentation! Clap, clap!", "すてきな はっぴょう！ パチ パチ！"]),
];
