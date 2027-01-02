/**
 * run20 A: ワールド14（L391〜420・にぎわいの いちば）の ロールプレイ台本。
 * L391〜400 は 小2、L401〜420 は 小3（どちらも 4〜6 ターン）。ほとんど 5 ターン、
 * ふりかえり・はっぴょうの L395・L400・L405・L410・L415・L419・L420 は 6 ターン。
 * 相手の セリフの あとに 子どもが こたえ、相手は その こたえに 反応する。
 * 日本語は ひらがな・カタカナ だけ（L401〜 も かなの かきかたに そろえる）。
 */
import { L, T, type LessonRolePlay } from "./helpers";

export const WORLD_14: LessonRolePlay[] = [
  L(391, "riko", [
    T("Wow! This is the Bustling Market! What do you see?", "わあ！ ここが にぎわいの いちば！ なにが みえる？", [
      ["There are many shops!", "おみせが たくさん ある！", "Yes! So many shops!", "そう！ おみせが いっぱい！"],
      ["There are many people.", "ひとが たくさん いる。", "Yes! It's so crowded!", "そう！ とても こんでるね！"],
      ["There is a big fountain.", "おおきな ふんすいが ある。", "I see it! Let's meet there later.", "みえた！ あとで あそこで あおう。"],
    ]),
    T("Look over there! What's in those boxes?", "あそこを みて！ あの はこには なにが はいってる？", [
      ["There are many apples!", "りんごが たくさん ある！", "Red apples! They look sweet!", "あかい りんご！ あまそう！"],
      ["There are many oranges.", "オレンジが たくさん ある。", "Oranges! I love oranges!", "オレンジ！ だいすき！"],
    ]),
    T("I can smell fish! Can you smell it?", "さかなの においが する！ きみも わかる？", [
      ["Yes! There is a fish shop over there.", "うん！ あそこに さかなやさんが あるよ。", "Kiko will be so happy!", "キコが よろこぶね！"],
      ["No. I smell bread!", "ううん。パンの においが する！", "Oh, yes! Fresh bread!", "ほんとうだ！ やきたての パン！"],
    ]),
    T("The map says, find the golden apple! What else do you see?", "ちずに、きんの りんごを さがせって かいて あるよ！ ほかに なにが みえる？", [
      ["There is a toy store.", "おもちゃやさんが ある。", "Fun! Let's go there later!", "たのしそう！ あとで いこう！"],
      ["There are many flowers.", "おはなが たくさん ある。", "So pretty! Red, yellow and pink!", "きれい！ あか、きいろ、ピンク！"],
      ["There is a 〇〇.", "〇〇 が ある。", "Oh, really? Let's go and see!", "へえ、そうなの？ みに いこう！"],
    ]),
    T("It's very crowded! What can we do?", "とても こんでるね！ どう しようか？", [
      ["Let's stay together!", "いっしょに いよう！", "Good idea! Hold my hand!", "いい かんがえ！ てを つなごう！"],
      ["Let's walk slowly!", "ゆっくり あるこう！", "OK! Slowly, slowly. Excuse me!", "うん！ ゆっくり、ゆっくり。すみません！"],
    ]),
  ], ["Let's find the golden apple together!", "いっしょに きんの りんごを さがそう！"]),

  L(392, "kiko", [
    T("Let's play fruit shop! I'm the fruit seller. Hello! Fresh fruit here!", "くだものやさんごっこを しよう！ わたしは くだものやさん。いらっしゃい！ しんせんな くだものだよ！", [
      ["Hello! Do you have any peaches?", "こんにちは！ ももは ありますか？", "Yes, we have some. They're very sweet!", "はい、ありますよ。とても あまいです！"],
      ["Hi! Do you have any bananas?", "こんにちは！ バナナは ありますか？", "Yes, we have some. Here they are!", "はい、ありますよ。こちらです！"],
    ]),
    T("What else do you want?", "ほかに なにが ほしい？", [
      ["Do you have any cherries?", "さくらんぼは ありますか？", "Sorry, we don't have any cherries today.", "ごめんね、きょうは さくらんぼが ないの。"],
      ["Do you have any grapes?", "ぶどうは ありますか？", "Yes, we have some. Purple grapes!", "はい、ありますよ。むらさきの ぶどう！"],
    ]),
    T("How about some pears? They look great!", "なしは どう？ おいしそうでしょ！", [
      ["Pears! Yes, please.", "なし！ はい、ください。", "Here you go!", "はい、どうぞ！"],
      ["No, thank you.", "いいえ、けっこうです。", "OK! Maybe next time.", "わかった！ また こんどね。"],
    ]),
    T("Now let's switch! You're the seller. Do you have any melons?", "こんどは こうたい！ きみが おみせの ひと。メロンは ありますか？", [
      ["Yes, we have some.", "はい、ありますよ。", "Yay! One melon, please!", "やった！ メロンを 1こ ください！"],
      ["No. Sorry, we don't have any.", "いいえ。ごめんなさい、ないんです。", "That's OK!", "だいじょうぶ！"],
    ]),
    T("I want some strawberries, please!", "いちごが ほしいです！", [
      ["Sorry, we don't have any strawberries.", "ごめんなさい、いちごは ないんです。", "Oh no! Then apples, please!", "ざんねん！ じゃあ、りんごを ください！"],
      ["Here you go! Strawberries!", "はい、どうぞ！ いちごです！", "Thank you! They smell so sweet!", "ありがとう！ とても あまい におい！"],
    ]),
  ], ["That was fun! You're a great fruit seller!", "たのしかったね！ きみは すてきな くだものやさんだよ！"]),

  L(393, "birimo", [
    T("Let's play bakery! I'm the baker. Good morning! What would you like?", "パンやさんごっこを しよう！ ぼくは パンやさん。おはよう！ なにに する？", [
      ["Can I have some bread, please?", "パンを もらえますか？", "Sure! Coming right up!", "いいよ！ すぐ だすね！"],
      ["Can I have some rolls, please?", "ロールパンを もらえますか？", "Sure! Here are some rolls!", "いいよ！ はい、ロールパン！"],
    ]),
    T("Here you go. Fresh and warm!", "はい、どうぞ。やきたてで あたたかいよ！", [
      ["Thank you!", "ありがとう！", "You're welcome!", "どういたしまして！"],
      ["Thank you! It smells good!", "ありがとう！ いい におい！", "I baked it this morning!", "けさ やいたんだ！"],
    ]),
    T("Do you want some butter, too?", "バターも いる？", [
      ["Yes, please!", "うん、おねがい！", "Here's some butter!", "はい、バター！"],
      ["No, thank you.", "ううん、だいじょうぶ。", "OK! It's yummy just like that!", "わかった！ そのままでも おいしいよ！"],
      ["Yes! Can I have some jam, too?", "うん！ ジャムも もらえる？", "Sure! Strawberry jam!", "いいよ！ いちごジャム！"],
    ]),
    T("Now you're the baker! I'm hungry. Can I have some bread, please?", "こんどは きみが パンやさん！ ぼく、おなかが すいた。パンを もらえますか？", [
      ["Sure! Here you go.", "いいよ！ はい、どうぞ。", "Thank you! Yum!", "ありがとう！ おいしい！"],
      ["Here you go. It's warm!", "はい、どうぞ。あたたかいよ！", "Thank you! It's so soft!", "ありがとう！ ふわふわ！"],
    ]),
    T("Can I have two rolls for my friends, too?", "ともだちに ロールパンも 2こ もらえる？", [
      ["Sure! Here you go. Two rolls!", "いいよ！ はい、どうぞ。ロールパン 2こ！", "Thanks! My friends will love them!", "ありがとう！ ともだちも よろこぶよ！"],
      ["Of course! Here you go.", "もちろん！ はい、どうぞ。", "Thank you! You're a great baker!", "ありがとう！ きみは すごい パンやさんだね！"],
    ]),
  ], ["Let's eat bread with our friends!", "みんなで パンを たべよう！"]),

  L(394, "birimo", [
    T("I'm the juice seller! Orange, apple and tomato! What would you like?", "ぼくは ジュースやさん！ オレンジ、りんご、トマト！ なにに する？", [
      ["A glass of orange juice, please.", "オレンジジュースを 1ぱい ください。", "Sure! Fresh orange juice!", "いいよ！ しんせんな オレンジジュース！"],
      ["A glass of apple juice, please.", "りんごジュースを 1ぱい ください。", "OK! Sweet apple juice!", "いいよ！ あまい りんごジュース！"],
    ]),
    T("Here you go! How is it?", "はい、どうぞ！ どう？", [
      ["It's yummy! Thank you!", "おいしい！ ありがとう！", "Yay! I'm so happy!", "やった！ うれしい！"],
      ["It's so cold and sweet!", "つめたくて あまい！", "Fresh fruit makes great juice!", "しんせんな くだものは おいしい ジュースに なるんだ！"],
    ]),
    T("Your friends are thirsty, too. What do they want?", "ともだちも のどが かわいてるよ。なにが いいかな？", [
      ["Two glasses of apple juice, please.", "りんごジュースを 2はい ください。", "OK! One, two. Here you go!", "いいよ！ 1、2。はい、どうぞ！"],
      ["Two glasses of orange juice, please.", "オレンジジュースを 2はい ください。", "Sure! Two glasses of orange juice!", "いいよ！ オレンジジュース 2はい！"],
    ]),
    T("Our teacher wants a hot drink. What can I make?", "せんせいは あたたかい のみものが ほしいって。なにを つくろうか？", [
      ["A cup of tea, please.", "こうちゃを 1ぱい ください。", "Sure! A hot cup of tea!", "いいよ！ あつい こうちゃ！"],
      ["A cup of hot milk, please.", "ホットミルクを 1ぱい ください。", "OK! Warm milk is nice!", "いいよ！ あたたかい ミルクって いいよね！"],
    ]),
    T("How about tomato juice? Try a glass!", "トマトジュースは どう？ 1ぱい のんでみて！", [
      ["OK! A glass of tomato juice, please.", "いいよ！ トマトジュースを 1ぱい ください。", "Here you go! Tomato juice is healthy!", "はい、どうぞ！ トマトジュースは からだに いいよ！"],
      ["No, thank you. I'm full!", "ううん、もう いいよ。おなか いっぱい！", "Ha ha! That's OK!", "あはは！ だいじょうぶ！"],
    ]),
  ], ["Thanks for coming to my juice stand!", "ジューススタンドに きて くれて ありがとう！"]),

  L(395, "riko", [
    T("Here's the shopping list from the inn! Let's check it. What do we need?", "やどの かいものリストだよ！ みて みよう。なにが いる？", [
      ["We need some eggs.", "たまごが いるね。", "Yes! Eggs are on the list!", "そう！ たまごが リストに あるね！"],
      ["We need some bread.", "パンが いるね。", "Right! Bread for breakfast!", "そのとおり！ あさごはんの パン！"],
    ]),
    T("Now let's check the kitchen. Ask me about the food!", "こんどは だいどころを しらべよう。たべものの ことを きいて！", [
      ["Do we have any milk?", "ぎゅうにゅうは ある？", "No, we don't. Let's buy some!", "ううん、ないよ。かおう！"],
      ["Do we have any butter?", "バターは ある？", "Yes, we do! Lots of butter.", "うん、あるよ！ たくさん。"],
    ]),
    T("Now I'll ask you. Do we have any tomatoes?", "こんどは わたしが きくね。トマトは ある？", [
      ["No, we don't.", "ううん、ないよ。", "OK! Let's write tomatoes on the list.", "わかった！ リストに トマトって かこう。"],
      ["No, we don't. We need some tomatoes.", "ううん、ないよ。トマトが いるね。", "Right! Three tomatoes!", "そうだね！ トマト 3こ！"],
    ]),
    T("It's a game! Let's hurry! What do we get first?", "これは ゲームだよ！ いそごう！ まず なにを かう？", [
      ["We need some eggs first!", "まず たまごが いる！", "OK! Eggs, check!", "わかった！ たまご、よし！"],
      ["Let's buy tomatoes first!", "まず トマトを かおう！", "OK! Three tomatoes, check!", "わかった！ トマト 3こ、よし！"],
    ]),
    T("Look! Kiko's team is fast! What should we do?", "みて！ キコの チームが はやい！ どう しよう？", [
      ["Let's run! We need some milk!", "はしろう！ ぎゅうにゅうが いる！", "Milk, check! Go, go!", "ぎゅうにゅう、よし！ いけ、いけ！"],
      ["Let's go to the bakery!", "パンやさんに いこう！", "Bread, check! Almost done!", "パン、よし！ もう すこし！"],
    ]),
    T("Let's look at the list again. Do we have everything?", "もう いちど リストを みよう。ぜんぶ ある？", [
      ["Yes! We have everything!", "うん！ ぜんぶ ある！", "Hooray! We did it!", "やったー！ できたね！"],
      ["No, we don't. We need some cheese!", "ううん、ない。チーズが いる！", "Oh! Let's get cheese, quick!", "あっ！ いそいで チーズを かおう！"],
    ]),
  ], ["We're a great shopping team!", "わたしたち、すごい かいもの チームだね！"]),

  L(396, "kiko", [
    T("Look at this hat! It has cherries on it! Let's play shop. I'm the clerk!", "この ぼうしを みて！ さくらんぼが ついてる！ おみせやさんごっこを しよう。わたしが おみせの ひと！", [
      ["Excuse me. How much is this hat?", "すみません。この ぼうしは いくらですか？", "It's five hundred yen. Please try it on!", "500えんです。かぶって みてね！"],
      ["It's so cute! How much is it?", "とても かわいい！ いくら？", "It's five hundred yen. Try it on!", "500えんです。かぶって みて！"],
    ]),
    T("It looks good on you! Do you want it?", "にあってるよ！ ほしい？", [
      ["Yes, please!", "うん、ください！", "Thank you! Here you go.", "ありがとう！ はい、どうぞ。"],
      ["No, thank you. It's too big.", "ううん、いいです。おおきすぎる。", "OK! Maybe next time.", "わかった！ また こんどね。"],
    ]),
    T("Look at these socks, too. They're soft and warm! Ask me the price!", "この くつしたも みて。やわらかくて あたたかいよ！ ねだんを きいて！", [
      ["How much are these socks?", "この くつしたは いくらですか？", "They're two hundred yen.", "200えんです。"],
      ["How much are they?", "いくらですか？", "Only two hundred yen!", "たった 200えん！"],
    ]),
    T("Now you're the clerk! How much is this bag?", "こんどは きみが おみせの ひと！ この かばんは いくら？", [
      ["It's three hundred yen.", "300えんです。", "OK! I'll take it.", "わかった！ これに する。"],
      ["It's eight hundred yen.", "800えんです。", "Wow, OK! It's a nice bag.", "わあ、いいよ！ すてきな かばんだもん。"],
    ]),
    T("How much is this pencil?", "この えんぴつは いくら？", [
      ["It's fifty yen.", "50えんです。", "Cheap! Here's fifty yen.", "やすい！ はい、50えん。"],
      ["It's a hundred yen.", "100えんです。", "OK! Here's a hundred yen.", "わかった！ はい、100えん。"],
    ]),
  ], ["Shopping is fun! Thank you!", "かいもの たのしいね！ ありがとう！"]),

  L(397, "riko", [
    T("Let's pretend. I'm the owner of this old bookstore. Welcome!", "ごっこあそびを しよう。わたしは この ふるい ほんやさんの てんちょう。いらっしゃい！", [
      ["Wow! How many books are there?", "わあ！ ほんは なんさつ あるの？", "It's a secret! Let's find out!", "ひみつ！ しらべて みよう！"],
      ["So many books! How many shelves are there?", "ほんが いっぱい！ たなは いくつ あるの？", "There are twenty big shelves!", "おおきな たなが 20こ あるよ！"],
    ]),
    T("Let's count the books on this shelf. Ready? Go!", "この たなの ほんを かぞえよう。いい？ スタート！", [
      ["Ready! Ten, twenty, thirty, forty, fifty!", "いいよ！ 10、20、30、40、50！", "Fifty! You count fast!", "50！ かぞえるの はやいね！"],
      ["Ten, twenty, thirty, forty, fifty, sixty!", "10、20、30、40、50、60！", "Sixty books on one shelf!", "1つの たなに 60さつ！"],
    ]),
    T("Now guess the number of books in my store!", "じゃあ、この おみせの ほんの かずを あててみて！", [
      ["A thousand books!", "1000さつ！", "That's right! About a thousand!", "あたり！ だいたい 1000さつ！"],
      ["Sixty books!", "60さつ！", "More! About a thousand!", "もっと！ だいたい 1000さつ！"],
    ]),
    T("Now you're the owner! I like this picture book. How much is it?", "こんどは きみが てんちょう！ この えほんが すき。いくら？", [
      ["It's a hundred yen.", "100えんです。", "Only a hundred yen? Great!", "たった 100えん？ いいね！"],
      ["It's a hundred yen. The story is great!", "100えんです。おはなしが すてきですよ！", "Then I'll buy it!", "じゃあ、かう！"],
    ]),
    T("Here's a hundred yen. Thank you!", "はい、100えん。ありがとう！", [
      ["You're welcome! Enjoy the story!", "どういたしまして！ おはなしを たのしんでね！", "I will! I love old books!", "うん！ ふるい ほん だいすき！"],
      ["You're welcome! Come again!", "どういたしまして！ また きてね！", "Thanks! I'll come back soon!", "ありがとう！ また すぐ くるね！"],
    ]),
  ], ["What a wonderful old bookstore!", "すてきな ふるい ほんやさんだね！"]),

  L(398, "birimo", [
    T("Let's play toy store! I'm the toy seller. Look at this robot! It can dance!", "おもちゃやさんごっこを しよう！ ぼくは おもちゃやさん。この ロボットを みて！ おどれるんだよ！", [
      ["Cool! How much is it?", "かっこいい！ いくら？", "It's five thousand yen.", "5000えんだよ。"],
      ["Wow! It's dancing! How much is it?", "わあ！ おどってる！ いくら？", "It's five thousand yen!", "5000えんだよ！"],
    ]),
    T("What do you think?", "どう おもう？", [
      ["That's too expensive.", "それは たかすぎるよ。", "Oh no! It's a very good robot!", "ええっ！ とても いい ロボットなのに！"],
      ["Five thousand? That's too expensive!", "5000えん？ たかすぎるよ！", "Oh no! Sorry!", "あらら！ ごめんね！"],
    ]),
    T("Do you want a different robot?", "ほかの ロボットが いい？", [
      ["Yes. Do you have a cheaper one?", "うん。もっと やすいのは ある？", "Yes! Look at this little robot!", "あるよ！ この ちいさい ロボットを みて！"],
      ["Yes! Do you have a small one?", "うん！ ちいさいのは ある？", "Yes! This little one!", "あるよ！ この ちいさいの！"],
    ]),
    T("It's only three hundred yen!", "たった 300えん！", [
      ["It's cute! I'll take it!", "かわいい！ これに する！", "Thank you! Here you go!", "ありがとう！ はい、どうぞ！"],
      ["Three hundred yen? I'll take it!", "300えん？ これに する！", "Great! Here you go!", "やった！ はい、どうぞ！"],
    ]),
    T("Look! It dances just like me! Do you like it?", "みて！ ぼくと おなじように おどるよ！ きにいった？", [
      ["Yes! It's so cool!", "うん！ とても かっこいい！", "Yay! Let's dance together!", "やった！ いっしょに おどろう！"],
      ["Yes! It's so funny!", "うん！ とても おもしろい！", "Ha ha! Dance, dance!", "あはは！ おどれ、おどれ！"],
    ]),
  ], ["Have fun with your new robot!", "あたらしい ロボットで たのしく あそんでね！"]),

  L(399, "birimo", [
    T("Today is Market Day! Kids can take care of the shops. You're the cashier!", "きょうは マーケットデー！ こどもが おみせばんを するんだ。きみは レジの かかり！", [
      ["OK! Hello! What would you like?", "うん！ いらっしゃいませ！ なにに しますか？", "I'd like some strawberries, please.", "いちごを ください。"],
      ["Hello! Welcome!", "いらっしゃいませ！", "Hi! I'd like some strawberries.", "こんにちは！ いちごが ほしいです。"],
    ]),
    T("And this toy, too. How much is it altogether?", "それと、この おもちゃも。ぜんぶで いくら？", [
      ["That's three hundred fifty yen, please.", "350えんです。", "Three hundred fifty? OK!", "350えん？ わかった！"],
      ["Let me see. That's three hundred fifty yen.", "えっと。350えんです。", "OK! I have my wallet!", "うん！ おさいふ あるよ！"],
    ]),
    T("Here's five hundred yen.", "はい、500えん。", [
      ["Thank you! Here's your change.", "ありがとう！ おつりです。", "Thanks! A hundred fifty yen!", "ありがとう！ 150えんだね！"],
      ["Here's your change. A hundred fifty yen.", "おつりです。150えんです。", "Thank you! That's right!", "ありがとう！ あってるね！"],
    ]),
    T("Can I have a bag, please?", "ふくろを もらえる？", [
      ["Sure! Here you go.", "いいよ！ はい、どうぞ。", "Thank you so much!", "どうも ありがとう！"],
      ["Of course! Here's a bag.", "もちろん！ はい、ふくろ。", "Thanks! It's a nice bag!", "ありがとう！ すてきな ふくろ！"],
    ]),
    T("OK, I'm done shopping! Bye!", "よし、かいもの おしまい！ バイバイ！", [
      ["Bye! Have a nice day!", "バイバイ！ よい いちにちを！", "Thanks! Bye!", "ありがとう！ バイバイ！"],
      ["Thank you! See you! Have a nice day!", "ありがとう！ またね！ よい いちにちを！", "Thanks! See you!", "ありがとう！ またね！"],
    ]),
  ], ["You're a great cashier!", "きみは すてきな レジの かかりだね！"]),

  L(400, "kiko", [
    T("Our own shop is open! I'm the first customer. Hello!", "わたしたちの おみせが オープン！ わたしが さいしょの おきゃくさん。こんにちは！", [
      ["Welcome! What would you like?", "いらっしゃいませ！ なにに しますか？", "Everything looks yummy!", "ぜんぶ おいしそう！"],
      ["Hi! We have fruit and cookies!", "こんにちは！ くだものと クッキーが あります！", "Wow! Everything looks yummy!", "わあ！ ぜんぶ おいしそう！"],
    ]),
    T("Can I have two peaches, please?", "ももを ふたつ もらえますか？", [
      ["Sure! Here you go!", "いいよ！ はい、どうぞ！", "Thank you! They smell sweet!", "ありがとう！ あまい におい！"],
      ["Of course! Here you go! Two peaches!", "もちろん！ はい、どうぞ！ もも ふたつ！", "Thanks! They look great!", "ありがとう！ おいしそう！"],
    ]),
    T("How much are they?", "いくらですか？", [
      ["That's two hundred yen.", "200えんです。", "OK! Here's two hundred yen!", "わかった！ はい、200えん！"],
      ["Two hundred yen, please.", "200えん おねがいします。", "OK! Here you are.", "わかった！ はい、どうぞ。"],
    ]),
    T("Now I'm the seller! Welcome! What would you like?", "こんどは わたしが おみせの ひと！ いらっしゃいませ！ なにに しますか？", [
      ["Can I have some cookies, please?", "クッキーを もらえますか？", "Sure! Here you go!", "いいよ！ はい、どうぞ！"],
      ["Can I have some cherries?", "さくらんぼを もらえますか？", "Of course! They're the best in the market!", "もちろん！ いちばで いちばん おいしいよ！"],
    ]),
    T("Now ask me the price!", "じゃあ、ねだんを きいて！", [
      ["How much are they?", "いくらですか？", "They're only a hundred yen!", "たった 100えん！"],
      ["How much is it altogether?", "ぜんぶで いくら？", "It's eighty yen!", "80えんだよ！"],
    ]),
    T("Thanks for coming! Our shop is so busy! Is it fun?", "きて くれて ありがとう！ おみせ、おおいそがし！ たのしい？", [
      ["Yes! Shops are so fun!", "うん！ おみせって とても たのしい！", "I think so, too!", "わたしも そう おもう！"],
      ["Yes! Let's play again!", "うん！ また やろう！", "OK! Let's open the shop again!", "いいよ！ また おみせを ひらこう！"],
    ]),
  ], ["Our market shop is the best!", "わたしたちの おみせ、さいこう！"]),

  L(401, "kiko", [
    T("Here's today's special soup! It smells good! Ask me about it!", "きょうの とくべつな スープだよ！ いい におい！ スープの ことを きいて！", [
      ["What's in the soup?", "スープには なにが はいってるの？", "Guess! Look closely.", "あててみて！ よく みてね。"],
      ["It looks yummy! What's in the soup?", "おいしそう！ スープには なにが はいってるの？", "Thanks! Guess! Look closely.", "ありがとう！ あててみて！ よく みてね。"],
    ]),
    T("What can you see?", "なにが みえる？", [
      ["There are carrots! I can see orange.", "にんじんが はいってる！ オレンジいろが みえる。", "Yes! Lots of carrots!", "そう！ にんじん たっぷり！"],
      ["There are onions.", "たまねぎが はいってる。", "Right! Onions make it sweet.", "そのとおり！ たまねぎで あまく なるの。"],
    ]),
    T("What else? Taste it!", "ほかには？ あじみ してみて！", [
      ["There is some cheese!", "チーズが はいってる！", "Yes! It's creamy!", "そう！ クリーミーでしょ！"],
      ["There are potatoes, too.", "じゃがいもも はいってる。", "That's right!", "そのとおり！"],
    ]),
    T("I hope there is some fish! Is there any fish?", "さかなが はいってると いいな！ さかなは はいってる？", [
      ["No. There isn't any fish.", "ううん。さかなは はいって ないよ。", "Oh no! I love fish!", "ええっ！ さかな だいすきなのに！"],
      ["No fish. Sorry!", "さかなは なし。ごめんね！", "Oh no! Fish soup next time!", "ざんねん！ つぎは さかなの スープね！"],
    ]),
    T("Let's make our own soup! What's in your soup?", "じぶんの スープを つくろう！ きみの スープには なにが はいってる？", [
      ["There are tomatoes and beans.", "トマトと まめが はいってる。", "Yum! Red soup!", "おいしそう！ あかい スープ！"],
      ["There is some chicken.", "とりにくが はいってる。", "Nice! Chicken soup is warm.", "いいね！ チキンスープは あたたまるよ。"],
      ["There is some 〇〇.", "〇〇 が はいってる。", "Sounds yummy!", "おいしそう！"],
    ]),
  ], ["Soup makes everyone happy!", "スープって みんなを しあわせに するね！"]),

  L(402, "riko", [
    T("Let's play cooking class! You're the teacher. What do I do first?", "りょうりきょうしつごっこを しよう！ きみが せんせい。まず なにを する？", [
      ["First, wash your hands.", "まず、てを あらってね。", "OK! Done! My hands are clean.", "はい！ できた！ てが きれいに なったよ。"],
      ["First, put on an apron.", "まず、エプロンを つけてね。", "OK! I'm ready!", "はい！ じゅんび できた！"],
    ]),
    T("What's next?", "つぎは？", [
      ["Next, cut the carrots.", "つぎに、にんじんを きってね。", "OK! I have a knife.", "はい！ ほうちょうを もったよ。"],
      ["Next, wash the potatoes.", "つぎに、じゃがいもを あらってね。", "OK! Scrub, scrub!", "はい！ ゴシゴシ！"],
    ]),
    T("Now I'm cutting with a big knife!", "いま おおきな ほうちょうで きってるよ！", [
      ["Be careful!", "きを つけて！", "OK! Slowly, slowly.", "うん！ ゆっくり、ゆっくり。"],
      ["Be careful! Go slowly.", "きを つけて！ ゆっくりね。", "Thanks! I'll be careful.", "ありがとう！ きを つけるね。"],
    ]),
    T("Done! What do we do now?", "できた！ つぎは どう する？", [
      ["Next, cut the onions.", "つぎに、たまねぎを きってね。", "Oh! The onions make me cry! Into the pot!", "わっ！ たまねぎで なみだが でる！ おなべに いれよう！"],
      ["Next, put them in a pot.", "つぎに、おなべに いれてね。", "OK! In they go!", "はい！ ポイッ！"],
    ]),
    T("Ouch! The pot is hot!", "あちっ！ おなべが あつい！", [
      ["Be careful! Are you OK?", "きを つけて！ だいじょうぶ？", "I'm OK. Thank you!", "だいじょうぶ。ありがとう！"],
      ["Oh no! Be careful with the pot!", "たいへん！ おなべに きを つけて！", "Thanks! I won't touch it again!", "ありがとう！ もう さわらないよ！"],
    ]),
  ], ["Cooking class is fun! You're a great teacher!", "りょうりきょうしつ たのしい！ きみは すてきな せんせいだね！"]),

  L(403, "haru", [
    T("Let's make pancakes! What do we do first?", "パンケーキを つくろう！ まず なにを する？", [
      ["Put in two eggs.", "たまごを 2こ いれて。", "OK! One, two!", "わかった！ 1、2！"],
      ["Put in a cup of milk.", "ぎゅうにゅうを 1カップ いれて。", "OK! Splash!", "わかった！ ジャー！"],
    ]),
    T("Now the flour is in, too. What's next?", "こむぎこも いれたよ。つぎは？", [
      ["Mix it well.", "よく まぜて。", "OK! Round and round!", "わかった！ ぐるぐる！"],
      ["Mix it well with a spoon.", "スプーンで よく まぜて。", "OK! Mix, mix, mix!", "わかった！ まぜ、まぜ、まぜ！"],
    ]),
    T("Then what?", "それから？", [
      ["Then add some salt. Just a little.", "それから、しおを すこし いれて。", "Salt? In pancakes? OK!", "しお？ パンケーキに？ わかった！"],
      ["Then add some sugar.", "それから、さとうを くわえて。", "Yum! Sweet pancakes!", "おいしそう！ あまい パンケーキ！"],
    ]),
    T("My arm is tired! Can I stop?", "うでが つかれた！ やめても いい？", [
      ["Don't stop! Keep mixing!", "とめないで！ まぜつづけて！", "OK, OK! I'll keep mixing!", "わかった、わかった！ まぜつづけるよ！"],
      ["Let's take turns. I'll mix!", "こうたいしよう。わたしが まぜる！", "Thanks! You're a good friend!", "ありがとう！ やさしいね！"],
    ]),
    T("It's all mixed! What else can we add?", "まぜおわった！ ほかに なにを いれようか？", [
      ["Then add some chocolate chips!", "それから、チョコチップを いれて！", "Yum! Chocolate pancakes!", "おいしそう！ チョコの パンケーキ！"],
      ["Put in some blueberries!", "ブルーベリーを いれて！", "Great idea! Berry pancakes!", "いい かんがえ！ ベリーの パンケーキ！"],
      ["Then add some 〇〇!", "それから、〇〇 を いれて！", "Sounds yummy!", "おいしそう！"],
    ]),
  ], ["Let's cook them now! I can't wait!", "さあ、やこう！ まちきれない！"]),

  L(404, "kiko", [
    T("The pancakes are ready! Come and smell them!", "パンケーキが できたよ！ においを かいでみて！", [
      ["It smells good!", "いい においが する！", "Yes! Sweet and warm!", "そう！ あまくて あたたかい！"],
      ["Wow! It smells so good!", "わあ！ とても いい におい！", "I know! I'm so hungry!", "でしょ！ おなか ペコペコ！"],
    ]),
    T("Look at this pancake! How does it look?", "この パンケーキを みて！ どう みえる？", [
      ["It looks delicious.", "おいしそう。", "It's golden and fluffy!", "きつねいろで ふわふわ！"],
      ["It looks so yummy!", "とても おいしそう！", "Yes! Golden and fluffy!", "うん！ きつねいろで ふわふわ！"],
    ]),
    T("Let's try it! How does it taste?", "たべてみよう！ どんな あじ？", [
      ["It tastes sweet!", "あまい！", "Yes! Sweet and soft!", "そう！ あまくて やわらかい！"],
      ["It tastes great! I love it!", "とても おいしい！ だいすき！", "Me too!", "わたしも！"],
    ]),
    T("There's some salt in it. Does it taste salty?", "しおが すこし はいってるよ。しょっぱい？", [
      ["No, it doesn't. It tastes sweet.", "ううん、しょっぱく ない。あまいよ。", "Right! Just a little salt.", "そうだね！ しおは ほんの すこし。"],
      ["A little. But it tastes good!", "すこし。でも おいしい！", "Yes! Salt makes it better.", "そう！ しおで もっと おいしく なるの。"],
    ]),
    T("Now try it with my honey! How is it?", "こんどは わたしの はちみつを かけて たべてみて！ どう？", [
      ["It tastes sweet and yummy!", "あまくて おいしい！", "I'm so happy!", "うれしい！"],
      ["It tastes so good with honey!", "はちみつで とても おいしい！", "Yay! Let's share!", "やった！ わけっこ しよう！"],
    ]),
  ], ["We're real cooks now!", "わたしたち、もう ほんものの コックさんだね！"]),

  L(405, "riko", [
    T("It's recipe time! What should we make?", "レシピの じかんだよ！ なにを つくろうか？", [
      ["Let's make fruit salad!", "フルーツサラダを つくろう！", "Yum! Good idea!", "おいしそう！ いい かんがえ！"],
      ["Let's make sandwiches!", "サンドイッチを つくろう！", "Yes! Easy and yummy!", "うん！ かんたんで おいしい！"],
      ["Let's make 〇〇!", "〇〇 を つくろう！", "Sounds fun!", "たのしそう！"],
    ]),
    T("OK! Let's tell everyone. What's the first step?", "よし！ みんなに はっぴょうしよう。さいしょは なにを する？", [
      ["First, wash the fruit.", "まず、くだものを あらう。", "Yes! Clean and shiny!", "そう！ ピカピカに ね！"],
      ["First, wash your hands.", "まず、てを あらう。", "Good! Clean hands first!", "いいね！ まずは きれいな て！"],
    ]),
    T("And next?", "その つぎは？", [
      ["Next, cut it into small pieces.", "つぎに、ちいさく きる。", "Be careful with the knife!", "ほうちょうに きを つけてね！"],
      ["Next, cut the bread.", "つぎに、パンを きる。", "OK! Little squares!", "わかった！ ちいさな しかく！"],
    ]),
    T("Then what?", "それから？", [
      ["Then mix it with yogurt.", "それから、ヨーグルトと まぜる。", "Yum! Creamy!", "おいしそう！ クリーミー！"],
      ["Then put ham and cheese on it.", "それから、ハムと チーズを のせる。", "Yum! My favorite!", "おいしそう！ わたしの だいすきな もの！"],
    ]),
    T("What's the last step?", "さいごは なに？", [
      ["Finally, enjoy!", "さいごに、めしあがれ！", "Ha ha! That's the best step!", "あはは！ いちばん いい ステップだね！"],
      ["Finally, put it on a plate.", "さいごに、おさらに のせる。", "Pretty! It looks delicious!", "きれい！ おいしそう！"],
    ]),
    T("Our teacher is here! Let's give her some. What can we say?", "せんせいが きたよ！ すこし あげよう。なんて いう？", [
      ["Do you want to try some?", "すこし たべて みますか？", "Look! She says yes!", "みて！ たべるって！"],
      ["Please try it!", "たべて みてください！", "She tried it! She loves it!", "たべたよ！ だいすきだって！"],
    ]),
  ], ["Our recipe was a big hit!", "わたしたちの レシピ、だいせいこう！"]),

  L(406, "haru", [
    T("Look! Free samples! What's this?", "みて！ ししょくだ！ これ なに？", [
      ["It's cheese with honey.", "はちみつの かかった チーズだよ。", "Cheese and honey? Interesting!", "チーズと はちみつ？ おもしろい！"],
      ["It's bread! It looks soft.", "パンだよ！ やわらかそう。", "Yes! It's still warm!", "うん！ まだ あたたかいよ！"],
    ]),
    T("I'm hungry! What should I try?", "おなか すいた！ なにを たべて みようかな？", [
      ["Try this! It's delicious.", "これ たべてみて！ おいしいよ。", "Thanks! Wow, so good!", "ありがとう！ わあ、おいしい！"],
      ["Try this bread! It's soft and warm.", "この パン たべてみて！ やわらかくて あたたかいよ。", "Thanks! You're right!", "ありがとう！ ほんとうだ！"],
    ]),
    T("I have some rice crackers. Do you want to try some?", "おせんべいが あるよ。すこし たべてみる？", [
      ["Sure! Thanks.", "うん！ ありがとう。", "Here you go! They're crunchy!", "はい、どうぞ！ パリパリだよ！"],
      ["Yes, please!", "うん、おねがい！", "Here you go!", "はい、どうぞ！"],
    ]),
    T("Our teacher is coming! Let's give her a sample. What can you say?", "せんせいが くるよ！ ししょくを あげよう。なんて いう？", [
      ["Do you want to try some?", "すこし たべて みますか？", "She's smiling! She likes it!", "わらってる！ きにいったみたい！"],
      ["Try this! It's so yummy!", "これ たべてみて！ とても おいしいよ！", "She tried it! She loves it!", "たべたよ！ だいすきだって！"],
    ]),
    T("The last one is a sweet cake! Do you want to try some?", "さいごは あまい ケーキ！ すこし たべてみる？", [
      ["Sure! Thanks. I love cake!", "うん！ ありがとう。ケーキ だいすき！", "Here you go! Enjoy!", "はい、どうぞ！ めしあがれ！"],
      ["Yes, please! Just a little.", "うん、おねがい！ すこしだけ。", "OK! A small piece for you!", "わかった！ ちいさい ひときれね！"],
    ]),
  ], ["Samples are so fun! Let's come back tomorrow!", "ししょくって たのしいね！ あしたも こよう！"]),

  L(407, "kiko", [
    T("Let's pretend. I'm the noodle cook tonight! Here are your noodles!", "ごっこあそびを しよう。こんやは わたしが ラーメンやさん！ はい、ラーメン！", [
      ["Thank you! They smell good!", "ありがとう！ いい におい！", "Enjoy!", "めしあがれ！"],
      ["Wow! Thanks!", "わあ！ ありがとう！", "You're welcome! Eat them while they're hot!", "どういたしまして！ あついうちに たべてね！"],
    ]),
    T("You ate them all! How was it?", "ぜんぶ たべたね！ どうだった？", [
      ["It was delicious!", "おいしかった！", "Thank you! I'm so happy!", "ありがとう！ うれしい！"],
      ["So yummy! I love noodles!", "とても おいしい！ めんが だいすき！", "Me too!", "わたしも！"],
    ]),
    T("Would you like some more noodles?", "ラーメン、おかわり する？", [
      ["No, thank you. I'm full.", "ううん、もう いいよ。おなか いっぱい。", "OK! You ate a lot!", "わかった！ たくさん たべたね！"],
      ["Yes, please. Just a little.", "うん、おねがい。すこしだけ。", "OK! Here's a small bowl.", "わかった！ ちいさい おわんだよ。"],
    ]),
    T("Would you like some dessert?", "デザートは いる？", [
      ["Yes, please! I love dessert!", "うん、おねがい！ デザート だいすき！", "Here's some ice cream!", "はい、アイスクリーム！"],
      ["Yes, please. Just a little.", "うん、おねがい。すこしだけ。", "Here's a little ice cream!", "はい、アイスクリームを すこし！"],
      ["No, thank you. I'm full.", "ううん、もう いいよ。おなか いっぱい。", "OK! Maybe next time.", "わかった！ また こんどね。"],
    ]),
    T("Look! Birimo wants his fourth bowl! Are you full, too?", "みて！ ビリモが 4はいめを ほしがってる！ きみも おなか いっぱい？", [
      ["Yes! I'm full. It was delicious!", "うん！ おなか いっぱい。おいしかった！", "Ha ha! Me too!", "あはは！ わたしも！"],
      ["Yes, I'm full. Thank you!", "うん、おなか いっぱい。ありがとう！", "You're welcome! Come again!", "どういたしまして！ また きてね！"],
    ]),
  ], ["What a yummy night at the food stalls!", "やたいで おいしい よるだったね！"]),

  L(408, "haru", [
    T("Let's play restaurant! I'm your waiter. Here's the menu!", "レストランごっこを しよう！ ぼくが ウェイター。はい、メニュー！", [
      ["Thank you!", "ありがとう！", "You're welcome! Take your time.", "どういたしまして！ ゆっくり えらんでね。"],
      ["Thanks! Everything looks good!", "ありがとう！ ぜんぶ おいしそう！", "The cake is very popular!", "ケーキが とても にんきだよ！"],
    ]),
    T("What would you like to eat?", "なにを たべたい？", [
      ["Excuse me. I can't eat eggs.", "すみません。たまごが たべられないの。", "Oh, OK. Thanks for telling me.", "そうなんだ。おしえて くれて ありがとう。"],
      ["I can't eat shrimp.", "えびが たべられないの。", "OK! No shrimp for you.", "わかった！ えびは なしね。"],
      ["I can't eat 〇〇.", "〇〇 が たべられないの。", "OK! Thanks for telling me.", "わかった！ おしえて くれて ありがとう。"],
    ]),
    T("How about the chocolate cake?", "チョコレートケーキは どう？", [
      ["Does it have eggs in it?", "たまごは はいってる？", "Let me check. Yes, it does. Sorry.", "しらべるね。うん、はいってる。ごめんね。"],
      ["Does it have nuts in it?", "ナッツは はいってる？", "Let me check. Yes, it does. Sorry.", "しらべるね。うん、はいってる。ごめんね。"],
    ]),
    T("How about the fruit jelly? It's just fruit!", "フルーツゼリーは どう？ くだもの だけだよ！", [
      ["Great! A fruit jelly, please.", "よかった！ フルーツゼリーを ください。", "Sure! One fruit jelly!", "かしこまりました！ フルーツゼリー 1つ！"],
      ["Does it have milk in it?", "ぎゅうにゅうは はいってる？", "No, it doesn't!", "ううん、はいって ないよ！"],
    ]),
    T("And what would you like to drink?", "のみものは なにに する？", [
      ["Orange juice, please.", "オレンジジュースを ください。", "OK! Coming right up!", "わかった！ すぐ もって くるね！"],
      ["Water, please.", "おみずを ください。", "Sure! Coming right up!", "いいよ！ すぐ もって くるね！"],
      ["I'd like 〇〇, please.", "〇〇 を ください。", "OK! Coming right up!", "わかった！ すぐ もって くるね！"],
    ]),
  ], ["Here's your food! Enjoy!", "おまたせ しました！ めしあがれ！"]),

  L(409, "birimo", [
    T("Welcome to the world food street! Look at this curry!", "せかいの たべもの ストリートへ ようこそ！ この カレーを みて！", [
      ["It looks good! Is it spicy?", "おいしそう！ からい？", "A little. But it's really good!", "すこし。でも とても おいしいよ！"],
      ["Wow! Is it spicy?", "わあ！ からい？", "A little! Try some!", "すこし！ たべてみて！"],
    ]),
    T("Here's a spoon! How is it?", "はい、スプーン！ どう？", [
      ["Spicy, spicy! Water, please!", "からい、からい！ おみず ちょうだい！", "Ha ha! Here's some water!", "あはは！ はい、おみず！"],
      ["It's a little spicy. I like it!", "すこし からい。すきだよ！", "Me too!", "ぼくも！"],
    ]),
    T("Now I'll ask you! Here's a lemon drink. Is it sour?", "こんどは ぼくが きくね！ レモンの のみものだよ。すっぱい？", [
      ["Yes, very.", "うん、とても。", "Ha ha! Your face is funny!", "あはは！ おもしろい かお！"],
      ["Yes, a little.", "うん、すこし。", "Just a little? You're strong!", "すこし だけ？ つよいね！"],
      ["No, not at all.", "ううん、ぜんぜん。", "Really? Wow!", "ほんとう？ すごい！"],
    ]),
    T("Here's some corn soup. Is it salty?", "コーンスープだよ。しょっぱい？", [
      ["No, not at all. It's sweet.", "ううん、ぜんぜん。あまいよ。", "Right! It's sweet corn soup!", "そのとおり！ あまい コーンスープ！"],
      ["Yes, a little.", "うん、すこし。", "Just a little salt! It's yummy.", "しおが すこし だけ！ おいしいよね。"],
    ]),
    T("Here's a dumpling. Ask me about it!", "ぎょうざだよ。この ぎょうざの ことを きいて！", [
      ["Is it spicy?", "からい？", "No, not at all! It's yummy!", "ううん、ぜんぜん！ おいしいよ！"],
      ["Is it salty?", "しょっぱい？", "Yes, a little.", "うん、すこし。"],
      ["Is it sweet?", "あまい？", "No! It has meat in it.", "ううん！ おにくが はいってるよ。"],
    ]),
  ], ["Spicy, sour, salty! What a fun food street!", "からい、すっぱい、しょっぱい！ たのしい ストリートだね！"]),

  L(410, "riko", [
    T("Let's pretend. I'm a guest at your food stand. Hello!", "ごっこあそびを しよう。わたしは きみの やたいの おきゃくさん。こんにちは！", [
      ["Welcome! Please sit down.", "いらっしゃいませ！ どうぞ すわって ください。", "Thank you! It smells good!", "ありがとう！ いい におい！"],
      ["Hello! Welcome to our food stand!", "こんにちは！ わたしたちの やたいへ ようこそ！", "Thank you! I'm so hungry!", "ありがとう！ おなか ペコペコ！"],
    ]),
    T("What's good today?", "きょうの おすすめは？", [
      ["Try this! It's curry and rice.", "これ たべてみて！ カレーライスだよ。", "Curry! I love curry!", "カレー！ だいすき！"],
      ["Try this fish soup!", "この さかなの スープ たべてみて！", "Fish soup! It looks yummy!", "さかなの スープ！ おいしそう！"],
    ]),
    T("Wow! It's hot! Hot, hot!", "わあ！ あつい！ あつい、あつい！", [
      ["Is it spicy? Here's some water.", "からい？ おみずを どうぞ。", "Thank you! It's a little spicy.", "ありがとう！ すこし からい。"],
      ["Here's some water.", "おみずを どうぞ。", "Thank you! That's better!", "ありがとう！ らくに なった！"],
    ]),
    T("It's so good! I ate it all!", "とても おいしい！ ぜんぶ たべちゃった！", [
      ["Would you like some more?", "おかわりは いかが？", "Yes, please! Just a little. And some dessert, too!", "うん、おねがい！ すこしだけ。それと デザートも！"],
      ["Yay! Would you like some dessert?", "やった！ デザートは いかが？", "Yes, please! I love dessert!", "うん、おねがい！ デザート だいすき！"],
    ]),
    T("What dessert do you have?", "どんな デザートが あるの？", [
      ["Try these lamb cookies!", "この こひつじの クッキー たべてみて！", "So cute! Thank you!", "かわいい！ ありがとう！"],
      ["Try this fruit jelly!", "この フルーツゼリー たべてみて！", "Yum! I love jelly!", "おいしそう！ ゼリー だいすき！"],
    ]),
    T("Thank you! I'm full now. Bye!", "ありがとう！ もう おなか いっぱい。バイバイ！", [
      ["Thank you! Bye!", "ありがとう！ バイバイ！", "Bye! I'll come again!", "バイバイ！ また くるね！"],
      ["Thanks for coming! See you!", "きて くれて ありがとう！ またね！", "See you! It was so good!", "またね！ とても おいしかった！"],
    ]),
  ], ["Your food stand is the best!", "きみの やたい、さいこう！"]),

  L(411, "riko", [
    T("This corner has food from around the world! Look at this pasta!", "この コーナーには せかいの たべものが あるよ！ この パスタを みて！", [
      ["People in Italy eat a lot of pasta.", "イタリアの ひとは パスタを たくさん たべるよ。", "That's right! Pasta is from Italy.", "そのとおり！ パスタは イタリアから きたの。"],
      ["I love pasta!", "パスタ だいすき！", "Me too! It's yummy!", "わたしも！ おいしいよね！"],
    ]),
    T("What about tacos?", "タコスは？", [
      ["People in Mexico eat a lot of tacos.", "メキシコの ひとは タコスを たくさん たべるよ。", "Yes! Tacos are yummy!", "そう！ タコスは おいしい！"],
      ["Tacos are from Mexico, right?", "タコスは メキシコの たべもの だよね？", "That's right!", "そのとおり！"],
    ]),
    T("And look, curry! Which country?", "それに、カレー！ どこの くに？", [
      ["People in India eat a lot of curry.", "インドの ひとは カレーを たくさん たべるよ。", "Yes! Lots of spicy curry!", "そう！ からい カレーが いっぱい！"],
      ["India! People eat a lot of curry there.", "インド！ そこでは カレーを たくさん たべるよ。", "Right!", "そうだね！"],
    ]),
    T("Who eats a lot of fish?", "さかなを たくさん たべるのは だれ？", [
      ["People in Japan eat a lot of fish!", "にほんの ひとは さかなを たくさん たべるよ！", "Yes! Kiko does, too!", "そう！ キコもね！"],
      ["Kiko eats a lot of fish!", "キコは さかなを たくさん たべるよ！", "Ha ha! That's true!", "あはは！ ほんとうだね！"],
    ]),
    T("What food do you eat a lot of?", "きみは なにを たくさん たべる？", [
      ["I eat a lot of rice.", "ごはんを たくさん たべるよ。", "Me too! Rice is the best!", "わたしも！ ごはん さいこう！"],
      ["I eat a lot of noodles.", "めんを たくさん たべるよ。", "Yum! Noodles are fun to eat!", "おいしいよね！ めんって たべるのが たのしい！"],
      ["I eat a lot of 〇〇.", "〇〇 を たくさん たべるよ。", "Oh, nice!", "いいね！"],
    ]),
  ], ["Food around the world is so fun!", "せかいの たべものって たのしいね！"]),

  L(412, "kiko", [
    T("I met a traveler. In her country, people eat bread and cheese for breakfast! What about Japan?", "たびの ひとに あったの。その ひとの くにでは、あさごはんに パンと チーズを たべるんだって！ にほんは？", [
      ["In Japan, many people eat rice for breakfast.", "にほんでは、おおくの ひとが あさごはんに ごはんを たべるよ。", "Yes! Rice and miso soup!", "そう！ ごはんと おみそしる！"],
      ["In Japan, many people eat bread, too.", "にほんでも、おおくの ひとが パンを たべるよ。", "Oh, really? Bread is popular!", "へえ、そうなの？ パンは にんきなんだね！"],
    ]),
    T("What do you usually eat for breakfast?", "きみは あさごはんに ふだん なにを たべる？", [
      ["I usually have toast and milk.", "たいてい トーストと ぎゅうにゅう。", "Toast is yummy!", "トースト おいしいよね！"],
      ["I usually have rice and eggs.", "たいてい ごはんと たまご。", "That's a good breakfast!", "いい あさごはんだね！"],
      ["I usually have 〇〇.", "たいてい 〇〇。", "Sounds good!", "いいね！"],
    ]),
    T("Now you ask me!", "こんどは きみが きいてみて！", [
      ["What do you usually eat for breakfast?", "ふだん あさごはんに なにを たべるの？", "Fish! I eat fish every morning!", "さかな！ まいあさ さかなを たべるの！"],
      ["What do you eat for breakfast, Kiko?", "キコは あさごはんに なにを たべるの？", "Fish, of course!", "もちろん、さかな！"],
    ]),
    T("Do you eat fish for breakfast, too?", "きみも あさごはんに さかなを たべる？", [
      ["Yes! I usually have fish on Sundays.", "うん！ にちようびは たいてい さかな。", "Yay! Fish friends!", "やった！ さかな なかま！"],
      ["No. I usually have bread.", "ううん。たいてい パン。", "Bread is nice, too!", "パンも いいよね！"],
    ]),
    T("What's the best breakfast?", "いちばん いい あさごはんは なに？", [
      ["I think rice is the best!", "ごはんが いちばんだと おもう！", "Rice gives you energy!", "ごはんは げんきが でるよね！"],
      ["Pancakes are the best!", "パンケーキが いちばん！", "Yum! Sweet breakfast!", "おいしそう！ あまい あさごはん！"],
    ]),
  ], ["Breakfast is the most important meal of the day!", "あさごはんは 1にちで いちばん だいじな ごはんだね！"]),

  L(413, "haru", [
    T("Look at all these boxes! Ask me about them!", "この はこを みて！ はこの ことを きいて！", [
      ["Where does this cheese come from?", "この チーズは どこから きたの？", "It comes from a farm in the mountains.", "やまの ぼくじょうから きたんだ。"],
      ["Where does this milk come from?", "この ぎゅうにゅうは どこから きたの？", "It comes from a farm near here.", "この ちかくの ぼくじょうから きたんだ。"],
    ]),
    T("Now I'll ask you. Where does this fish come from?", "こんどは ぼくが きくね。この さかなは どこから きたの？", [
      ["It comes from the sea over there.", "あそこの うみから きたんだよ。", "Yes! The sea is so close!", "そう！ うみが すぐ ちかくだもんね！"],
      ["It comes from a harbor in the north.", "きたの みなとから きたんだよ。", "Wow! It came a long way!", "わあ！ とおくから きたんだね！"],
    ]),
    T("These bananas came by ship. Why?", "この バナナは ふねで きたんだ。どうして？", [
      ["Because bananas come from warm places.", "バナナは あたたかい ところから くるから。", "That's right! It's cold here.", "そのとおり！ ここは さむいもんね。"],
      ["Because they come from warm places.", "あたたかい ところから くるから。", "Yes! They grow in the sun.", "そう！ たいようの したで そだつんだ。"],
    ]),
    T("Let's check more boxes. Ask me again!", "もっと はこを しらべよう。また きいて！", [
      ["Where does this rice come from?", "この おこめは どこから きたの？", "It comes from a farm in the north.", "きたの のうじょうから きたんだ。"],
      ["Where do these oranges come from?", "この オレンジは どこから きたの？", "They come from warm places, too!", "これも あたたかい ところから きたんだよ！"],
    ]),
    T("How many boxes are there? Thirteen or thirty?", "はこは いくつ ある？ 13？ それとも 30？", [
      ["Thirty! I counted them all.", "30！ ぜんぶ かぞえたよ。", "Wow! Thirty boxes!", "わあ！ 30はこ！"],
      ["Thirteen boxes!", "13はこ！", "Almost! There are thirty!", "おしい！ 30はこ だよ！"],
    ]),
  ], ["Food comes from all over the world!", "たべものは せかいじゅうから くるんだね！"]),

  L(414, "riko", [
    T("Tomorrow is the lunch box contest! What should we put in?", "あしたは おべんとう コンテスト！ なにを いれようか？", [
      ["Let's put in some broccoli.", "ブロッコリーを いれよう。", "Good idea! It's green and healthy.", "いい かんがえ！ みどりで からだに いいね。"],
      ["Let's put in some rice balls.", "おにぎりを いれよう。", "Yes! I love rice balls!", "うん！ おにぎり だいすき！"],
      ["Let's put in some 〇〇.", "〇〇 を いれよう。", "OK! Let's think about it!", "いいね！ かんがえて みよう！"],
    ]),
    T("Vegetables are important. Do you know why?", "やさいは だいじ なんだよ。どうしてか わかる？", [
      ["Because vegetables are good for you.", "やさいは からだに いいから。", "That's right!", "そのとおり！"],
      ["I think vegetables are good for you.", "やさいは からだに いいと おもう。", "Me too!", "わたしも！"],
    ]),
    T("Haru wants fried chicken and cake! What do you think?", "ハルは からあげと ケーキが いいって！ どう おもう？", [
      ["Rice gives you energy. Let's put in rice!", "ごはんは げんきが でるよ。ごはんを いれよう！", "Yes! Rice is a good idea!", "うん！ ごはんは いいね！"],
      ["Let's put in some vegetables, too!", "やさいも いれよう！", "Right! Colorful and healthy!", "そうだね！ カラフルで けんこう！"],
    ]),
    T("What makes you strong?", "なにを たべると つよく なる？", [
      ["Fish makes you strong!", "さかなで つよく なるよ！", "Yes! Kiko will be happy!", "そう！ キコが よろこぶね！"],
      ["Eggs are good for you!", "たまごは からだに いいよ！", "Yes, for many people! But I can't eat eggs.", "うん、おおくの ひとにはね！ でも わたしは たまごが たべられないの。"],
    ]),
    T("Can we put in some cake?", "ケーキも いれて いい？", [
      ["Yes, just a little. Don't eat too many sweets!", "うん、すこしだけね。あまい ものを たべすぎないで！", "OK! One small piece!", "わかった！ ちいさいのを 1つ！"],
      ["Let's put in some fruit. It's sweet, too!", "くだものを いれよう。あまいよ！", "Good idea! Strawberries!", "いい かんがえ！ いちご！"],
    ]),
  ], ["Our lunch box is healthy and yummy!", "わたしたちの おべんとう、けんこうで おいしい！"]),

  L(415, "birimo", [
    T("Let's have our own contest! I'm the judge today. Please tell me about your lunch box.", "コンテストごっこを しよう！ きょうは ぼくが しんさいん。きみの おべんとうの ことを おしえて。", [
      ["My lunch box has rice, eggs and broccoli.", "わたしの おべんとうには ごはん、たまご、ブロッコリーが はいってるよ。", "Wow! That sounds great!", "わあ！ すてきだね！"],
      ["My lunch box has rice balls and tomatoes.", "わたしの おべんとうには おにぎりと トマトが はいってるよ。", "Yum! I love rice balls!", "おいしそう！ おにぎり だいすき！"],
      ["My lunch box has 〇〇.", "わたしの おべんとうには 〇〇 が はいってるよ。", "Oh, nice!", "いいね！"],
    ]),
    T("What else does it have?", "ほかには なにが はいってる？", [
      ["It has fish and cucumbers, too.", "さかなと きゅうりも はいってる。", "Fish! Very healthy!", "さかな！ からだに とても いいね！"],
      ["My lunch box has strawberries, too!", "わたしの おべんとうには いちごも はいってる！", "Sweet! I love strawberries!", "あまいね！ いちご だいすき！"],
    ]),
    T("What's it like?", "どんな おべんとう？", [
      ["It's colorful and healthy.", "カラフルで からだに いいよ。", "Yes! It looks so pretty!", "うん！ とても きれい！"],
      ["It's red, green and yellow!", "あか、みどり、きいろ！", "So colorful!", "とても カラフル！"],
    ]),
    T("Why is a colorful lunch box healthy?", "どうして カラフルな おべんとうは からだに いいの？", [
      ["Because vegetables are good for you.", "やさいは からだに いいから。", "That's right!", "そのとおり！"],
      ["Because it has fish and vegetables.", "さかなと やさいが はいってるから。", "Good reason!", "いい りゆう！"],
    ]),
    T("It looks so good! Can I try it?", "とても おいしそう！ たべても いい？", [
      ["Sure! Please try it!", "いいよ！ たべてみて！", "Yum! So good!", "おいしい！ さいこう！"],
      ["Yes! Here you go.", "うん！ はい、どうぞ。", "Thank you! Yum!", "ありがとう！ おいしい！"],
    ]),
    T("Now look at my lunch box! One sandwich and fifteen cookies!", "こんどは ぼくの おべんとうを みて！ サンドイッチ 1つと クッキー 15まい！", [
      ["Too many cookies!", "クッキーが おおすぎる！", "Ha ha! But I love cookies!", "あはは！ でも クッキー だいすきなんだ！"],
      ["Wow! Please try some vegetables!", "わあ！ やさいも たべてみて！", "OK, OK! I'll try broccoli!", "わかった、わかった！ ブロッコリーを たべてみる！"],
    ]),
  ], ["Everyone wins! Your lunch box is great!", "みんな ゆうしょう！ きみの おべんとう、すてき！"]),

  L(416, "kiko", [
    T("Welcome to the riddle contest! It's red and round. You eat it in summer. Guess!", "なぞなぞ コンテストへ ようこそ！ あかくて まるい。なつに たべるよ。あててみて！", [
      ["Is it a watermelon?", "すいか？", "No! A watermelon is green outside. It's a tomato!", "ちがう！ すいかの そとは みどりだよ。こたえは トマト！"],
      ["Is it a tomato?", "トマト？", "Yes! You got it!", "あたり！ よく わかったね！"],
      ["Is it a cherry?", "さくらんぼ？", "Almost! But it's bigger. It's a tomato!", "おしい！ もっと おおきいよ。こたえは トマト！"],
    ]),
    T("Here's another one. It's long and yellow. Monkeys love it. What is it?", "もう 1つ。ながくて きいろい。サルが だいすき。なーんだ？", [
      ["It's a banana!", "バナナ！", "That's right! Easy one!", "あたり！ かんたんだったね！"],
      ["A banana!", "バナナだ！", "Yes! Monkeys love bananas!", "そう！ サルは バナナが だいすき！"],
    ]),
    T("Now you make a riddle!", "こんどは きみが なぞなぞを だして！", [
      ["It's yellow and sour. What is it?", "きいろくて すっぱい。なーんだ？", "I know! It's a lemon!", "わかった！ レモン！"],
      ["It's white and round. You eat it with soy sauce.", "しろくて まるい。おしょうゆで たべるよ。", "An egg! I know it!", "たまご！ わかったよ！"],
    ]),
    T("Good one! One more! It's orange and long. Rabbits love it. Guess!", "いい なぞなぞ！ もう 1つ！ オレンジいろで ながい。ウサギが だいすき。あててみて！", [
      ["Is it a carrot?", "にんじん？", "Yes! Good guess!", "うん！ よく わかったね！"],
      ["It's a carrot!", "にんじんだ！", "Yes! You're so good!", "そう！ すごいね！"],
    ]),
    T("Your turn again! Give me a food riddle!", "また きみの ばん！ たべものの なぞなぞを だして！", [
      ["It's brown and sweet. Kids love it. What is it?", "ちゃいろくて あまい。こどもが だいすき。なーんだ？", "Chocolate! I love chocolate!", "チョコレート！ だいすき！"],
      ["It's green and long. You eat it in salads. What is it?", "みどりで ながい。サラダで たべるよ。なーんだ？", "A cucumber!", "きゅうり！"],
    ]),
  ], ["You're a riddle master!", "きみは なぞなぞ めいじんだね！"]),

  L(417, "haru", [
    T("Let's share food stories! What's your favorite food?", "たべものの おはなしを しよう！ きみの いちばん すきな たべものは？", [
      ["I love curry.", "カレーが だいすき。", "Me too! Curry is the best!", "ぼくも！ カレー さいこう！"],
      ["I love fried rice.", "チャーハンが だいすき。", "Yum! Fried rice is so good!", "おいしいよね！ チャーハン！"],
      ["I love 〇〇.", "〇〇 が だいすき。", "Oh, nice!", "いいね！"],
    ]),
    T("Who makes it at home?", "いえで だれが つくるの？", [
      ["My dad makes it on Sundays.", "パパが にちようびに つくるよ。", "Just like my dad! He cooks on Sundays, too!", "ぼくの パパと おなじ！ パパも にちようびに つくるんだ！"],
      ["My mom makes it on Saturdays.", "ママが どようびに つくるよ。", "Saturday dinner! How nice!", "どようびの ばんごはん！ いいね！"],
      ["My grandma makes it on weekends.", "おばあちゃんが しゅうまつに つくるよ。", "Grandma's cooking is the best!", "おばあちゃんの りょうりって さいこうだよね！"],
    ]),
    T("How does it taste?", "どんな あじ？", [
      ["It's a little spicy, but I love it.", "すこし からいけど、だいすき。", "I love spicy food, too!", "ぼくも からい たべもの だいすき！"],
      ["It's a little sweet. I love it!", "すこし あまい。だいすき！", "Sweet and yummy!", "あまくて おいしそう！"],
    ]),
    T("My dad puts in lots of vegetables. What's in your favorite food?", "ぼくの パパは やさいを たくさん いれるんだ。きみの すきな たべものには なにが はいってる？", [
      ["It has carrots and potatoes.", "にんじんと じゃがいもが はいってる。", "Yum! Just like my dad's curry!", "おいしそう！ ぼくの パパの カレーと おなじ！"],
      ["It has eggs and onions.", "たまごと たまねぎが はいってる。", "Sounds yummy!", "おいしそう！"],
    ]),
    T("Do you help cook it?", "きみも つくるのを てつだう？", [
      ["Yes! I cut the vegetables.", "うん！ やさいを きるよ。", "Wow! You're a good cook!", "わあ！ りょうり じょうずだね！"],
      ["No, but I love eating it!", "ううん、でも たべるのは だいすき！", "Ha ha! Me too!", "あはは！ ぼくも！"],
    ]),
  ], ["Food stories make me hungry!", "たべものの おはなしで おなかが すいて きた！"]),

  L(418, "riko", [
    T("Let's make a recipe card! My recipe is strawberries and cream. What do I need?", "レシピカードを つくろう！ わたしの レシピは いちごクリーム。なにが いる？", [
      ["You need ten strawberries.", "いちごが 10こ いるよ。", "Yes! And some cream!", "そう！ それと クリーム！"],
      ["You need some cream.", "クリームが いるよ。", "Right! I have cream here.", "そうだね！ クリームは ここに あるよ。"],
    ]),
    T("What's the first step?", "さいしょの てじゅんは？", [
      ["Wash the strawberries.", "いちごを あらう。", "OK! Wash, wash!", "わかった！ あらって、あらって！"],
      ["First, wash them.", "まず、あらう。", "OK! Clean strawberries!", "わかった！ きれいな いちご！"],
    ]),
    T("Next?", "つぎは？", [
      ["Cut them in half.", "はんぶんに きる。", "OK! Little halves!", "わかった！ はんぶんに なった！"],
      ["Cut them in half. Be careful!", "はんぶんに きる。きを つけて！", "OK! Slowly, slowly.", "うん！ ゆっくり、ゆっくり。"],
    ]),
    T("And then?", "それから？", [
      ["Put them on a plate.", "おさらに のせる。", "OK! So pretty!", "わかった！ きれい！"],
      ["Put them on a plate with some cream.", "クリームと いっしょに おさらに のせる。", "Yum! It looks delicious!", "おいしそう！"],
    ]),
    T("Now let's make your recipe card! What's your recipe?", "こんどは きみの レシピカードを つくろう！ きみの レシピは なに？", [
      ["My recipe is banana pancakes.", "わたしの レシピは バナナパンケーキ。", "Yum! Let's make it next time!", "おいしそう！ こんど つくろう！"],
      ["My recipe is fruit yogurt. You need yogurt and fruit.", "わたしの レシピは フルーツヨーグルト。ヨーグルトと くだものが いるよ。", "Easy and healthy!", "かんたんで けんこう！"],
      ["My recipe is 〇〇.", "わたしの レシピは 〇〇。", "Sounds yummy!", "おいしそう！"],
    ]),
  ], ["Let's cook at home with our cards!", "カードを みて、いえでも つくろうね！"]),

  L(419, "kiko", [
    T("It's our last day at the market! Let's play shop one more time. I'm the seller!", "いちばの さいごの ひ！ もう いちど おみせやさんごっこを しよう。わたしが おみせの ひと！", [
      ["Excuse me. How much are these apples?", "すみません。この りんごは いくらですか？", "They're eighty yen each.", "1こ 80えんです。"],
      ["How much are these peaches?", "この ももは いくら？", "They're a hundred yen each.", "1こ 100えんです。"],
    ]),
    T("They're fresh and sweet! How many do you want?", "しんせんで あまいよ！ いくつ ほしい？", [
      ["Can I have five, please?", "5こ もらえますか？", "Sure! Five for you!", "いいよ！ 5こね！"],
      ["Can I have two, please?", "2こ もらえますか？", "Of course! Two for you!", "もちろん！ 2こね！"],
    ]),
    T("Here you go!", "はい、どうぞ！", [
      ["Thank you!", "ありがとう！", "You're welcome!", "どういたしまして！"],
      ["Thank you! They look great!", "ありがとう！ おいしそう！", "They're the best in the market!", "いちばで いちばん おいしいよ！"],
    ]),
    T("Do you want this golden basket, too? It's ten thousand yen!", "この きんの かごも いる？ 10000えんだよ！", [
      ["No! That's too expensive.", "いらない！ それは たかすぎるよ。", "Ha ha! I know!", "あはは！ だよね！"],
      ["No, thank you. That's too expensive!", "ううん、いいです。たかすぎる！", "OK! Maybe next time.", "わかった！ また こんどね。"],
    ]),
    T("Wait! What's that behind my stand?", "まって！ わたしの おみせの うしろの あれは なに？", [
      ["It's a golden apple!", "きんの りんごだ！", "A golden apple! I can't believe it!", "きんの りんご！ しんじられない！"],
      ["Wow! It's shiny and gold!", "わあ！ キラキラの きんいろ！", "It's the golden apple!", "きんの りんごだよ！"],
    ]),
    T("The map was right! We found it! How do you feel?", "ちずは ただしかった！ みつけたね！ どんな きもち？", [
      ["I'm so happy!", "とても うれしい！", "Me too! Hooray!", "わたしも！ やったー！"],
      ["I'm so excited!", "すごく わくわくする！", "Me too! What an adventure!", "わたしも！ すごい ぼうけん！"],
    ]),
  ], ["Thank you, Bustling Market!", "ありがとう、にぎわいの いちば！"]),

  L(420, "haru", [
    T("The market show is starting! Is your shop ready?", "マーケットショーが はじまるよ！ きみの おみせは じゅんび できた？", [
      ["Yes! Welcome to our shop!", "うん！ わたしたちの おみせへ ようこそ！", "Wow! It looks great!", "わあ！ すてきな おみせ！"],
      ["Welcome to our shop! Come in!", "わたしたちの おみせへ ようこそ！ どうぞ！", "Thanks! It's so colorful!", "ありがとう！ とても カラフル！"],
    ]),
    T("It smells good! What's good here?", "いい におい！ なにが おすすめ？", [
      ["Try our fruit salad!", "わたしたちの フルーツサラダを たべてみて！", "Fruit salad! Yum!", "フルーツサラダ！ おいしそう！"],
      ["Try our pancakes!", "わたしたちの パンケーキを たべてみて！", "Pancakes! I love them!", "パンケーキ！ だいすき！"],
      ["Try our 〇〇!", "わたしたちの 〇〇 を たべてみて！", "Sounds yummy!", "おいしそう！"],
    ]),
    T("How do you make it?", "どうやって つくるの？", [
      ["First, we cut the fruit. Then we add honey.", "まず、くだものを きる。それから はちみつを くわえる。", "Sweet and fresh!", "あまくて さわやか！"],
      ["First, we mix eggs and milk. Then we cook it.", "まず、たまごと ぎゅうにゅうを まぜる。それから やく。", "Warm and fluffy!", "あたたかくて ふわふわ！"],
    ]),
    T("How much is it?", "いくら？", [
      ["It's only a hundred yen!", "たった 100えん！", "Only a hundred yen? Great!", "たった 100えん？ いいね！"],
      ["It's only fifty yen!", "たった 50えん！", "Fifty yen? So cheap!", "50えん？ とても やすい！"],
    ]),
    T("Can I have two, please?", "2つ ください。", [
      ["Sure! Here you go!", "いいよ！ はい、どうぞ！", "Thank you! It's delicious!", "ありがとう！ おいしい！"],
      ["Of course! Enjoy!", "もちろん！ めしあがれ！", "Thanks! It's so good!", "ありがとう！ とても おいしい！"],
    ]),
    T("Look! The golden apple is opening! What's inside?", "みて！ きんの りんごが ひらいてる！ なかに なにが ある？", [
      ["It's a new map!", "あたらしい ちずだ！", "A new map! Wide green fields!", "あたらしい ちず！ ひろい みどりの のはら！"],
      ["A map! Let's look at it!", "ちずだ！ みて みよう！", "Wow! I can see green fields!", "わあ！ みどりの のはらが みえる！"],
    ]),
  ], ["What a great market show! I'll never forget it!", "すてきな マーケットショー だったね！ ぜったい わすれないよ！"]),
];
