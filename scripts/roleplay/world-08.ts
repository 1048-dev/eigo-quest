/**
 * run20 A: ワールド8（L211〜240・たびだちのみち）の ロールプレイ台本。
 * 小2（L201〜400）なので 4〜6 ターン（ふつうは 5、ふくしゅうの L220・L235・L240 は 6）。
 * 相手の セリフの あとに 子どもが こたえ、相手は その こたえに 反応する。
 * 日本語は ひらがな・カタカナ だけ（L1〜400）。
 */
import { L, T, type LessonRolePlay } from "./helpers";

export const WORLD_08: LessonRolePlay[] = [
  L(211, "kiko", [
    T("Let's play! I'm a traveler. Excuse me. I'm lost. Where is the station?", "あそぼう！ わたしは たびびと。すみません。みちに まよいました。えきは どこですか？", [
      ["It's over there.", "あそこだよ。", "Over there? Thank you!", "あそこ？ ありがとう！"],
      ["The station? It's over there!", "えき？ あそこだよ！", "Oh, I see it! Thanks!", "あ、みえた！ ありがとう！"],
      ["It's over there, by the big tree.", "あそこの おおきな きの そばだよ。", "By the big tree! I see it!", "おおきな きの そば！ みえた！"],
    ]),
    T("And where is the zoo?", "じゃあ、どうぶつえんは どこ？", [
      ["It's over there, near the station.", "あそこ、えきの ちかくだよ。", "Near the station. Got it!", "えきの ちかくね。わかった！"],
      ["It's over there, next to the park.", "あそこ、こうえんの となりだよ。", "Next to the park. Thanks!", "こうえんの となりね。ありがとう！"],
    ]),
    T("Now you're the traveler! Ask me!", "こんどは きみが たびびと！ きいてみて！", [
      ["Excuse me. Where is the park?", "すみません。こうえんは どこですか？", "The park? It's over there!", "こうえん？ あそこだよ！"],
      ["Excuse me. Where is the library?", "すみません。としょかんは どこですか？", "It's over there, next to the school!", "あそこ、がっこうの となりだよ！"],
      ["Where is the station?", "えきは どこですか？", "It's over there. Look, a train!", "あそこだよ。みて、でんしゃ！"],
    ]),
    T("Ask me one more!", "もう ひとつ きいて！", [
      ["Where is the zoo?", "どうぶつえんは どこですか？", "It's over there. I can hear a lion!", "あそこだよ。ライオンの こえが きこえる！"],
      ["Where is the bookstore?", "ほんやさんは どこですか？", "It's over there, by the bank.", "あそこの ぎんこうの そばだよ。"],
    ]),
    T("Let's go to the zoo together. Ready?", "いっしょに どうぶつえんに いこう。いい？", [
      ["Yes! Let's go!", "うん！ いこう！", "Yay! This way!", "やった！ こっちだよ！"],
      ["Ready! Where is the map?", "いいよ！ ちずは どこ？", "It's in my bag! Here it is.", "わたしの かばんの なかだよ！ はい、これ。"],
    ]),
  ], ["Thank you for your help!", "てつだって くれて ありがとう！"]),

  L(212, "birimo", [
    T("Hello! Where is the library? Can you help me?", "こんにちは！ としょかんは どこ？ たすけて くれる？", [
      ["Sure! Go straight.", "いいよ！ まっすぐ いって。", "Go straight. Got it!", "まっすぐね。わかった！"],
      ["Sure! Go straight and turn right.", "いいよ！ まっすぐ いって、みぎに まがって。", "Straight, then right. Thank you!", "まっすぐ、それから みぎ。ありがとう！"],
    ]),
    T("I'm at the corner now. Right or left?", "いま かどに いるよ。みぎ？ ひだり？", [
      ["Turn right.", "みぎに まがって。", "OK! I'm turning right!", "わかった！ みぎに まがるよ！"],
      ["Turn right at the corner.", "かどを みぎに まがって。", "Right at the corner. OK!", "かどを みぎね。わかった！"],
    ]),
    T("Oops! Which way is right? This way?", "あれっ！ みぎって どっち？ こっち？", [
      ["No! That's left. Turn right!", "ちがうよ！ そっちは ひだり。みぎに まがって！", "Oh! Right is this way. Thanks!", "あっ！ みぎは こっちか。ありがとう！"],
      ["Yes! This way. Turn right!", "うん！ こっち。みぎに まがって！", "Yay! I'm turning right!", "やった！ みぎに まがるよ！"],
    ]),
    T("I see the library! Thank you!", "としょかんが みえた！ ありがとう！", [
      ["You're welcome!", "どういたしまして！", "Thanks for helping me!", "たすけて くれて ありがとう！"],
      ["You're welcome! Have fun!", "どういたしまして！ たのしんでね！", "Thanks! I love books!", "ありがとう！ ほんが だいすき！"],
    ]),
    T("Next, I want to go to the park. Can you help me again?", "その あと こうえんに いきたいな。また たすけて くれる？", [
      ["Sure! Turn left at the bank.", "いいよ！ ぎんこうを ひだりに まがって。", "Left at the bank. OK!", "ぎんこうを ひだりね。わかった！"],
      ["Sure! Go straight. Then turn left.", "いいよ！ まっすぐ いって、それから ひだりに まがって。", "Straight, then left. Got it!", "まっすぐ、それから ひだり。わかった！"],
    ]),
  ], ["You're a great guide! Bye!", "すてきな あんないやく！ バイバイ！"]),

  L(213, "haru", [
    T("Excuse me. Where is the post office?", "すみません。ゆうびんきょくは どこ？", [
      ["It's on your right.", "みぎがわに あるよ。", "On my right. Oh, I see it!", "みぎがわ。あ、みえた！"],
      ["Go straight. It's on your left.", "まっすぐ いって。ひだりがわに あるよ。", "Straight, then on my left. Thanks!", "まっすぐ、そして ひだりがわ。ありがとう！"],
    ]),
    T("Now I need a bookstore. Where is it?", "こんどは ほんやさんに いきたい。どこ？", [
      ["It's on your left.", "ひだりがわに あるよ。", "On my left! There it is!", "ひだりがわ！ あった！"],
      ["It's on your right, next to the bank.", "みぎがわ、ぎんこうの となりだよ。", "Next to the bank. I see it!", "ぎんこうの となり。みえた！"],
    ]),
    T("Look! A book about cake! Yum! Do you like books?", "みて！ ケーキの ほん！ おいしそう！ きみは ほんが すき？", [
      ["Yes, I do! I like picture books.", "うん、すき！ えほんが すき。", "Picture books are fun!", "えほん、たのしいよね！"],
      ["Yes! I like comic books.", "うん！ まんがが すき。", "Me too! Ha ha!", "ぼくも！ あはは！"],
      ["No, I don't. I like soccer.", "ううん。サッカーが すき。", "Soccer is fun, too!", "サッカーも たのしいね！"],
    ]),
    T("You're looking for the flower shop. Now you ask me!", "きみは はなやさんを さがしてるよ。こんどは きみが きいてみて！", [
      ["Where is the flower shop?", "はなやさんは どこ？", "It's on your right. Look, roses!", "みぎがわだよ。みて、バラ！"],
      ["Excuse me. Where is the flower shop?", "すみません。はなやさんは どこですか？", "Go straight. It's on your left!", "まっすぐ いって。ひだりがわだよ！"],
    ]),
    T("Last one! Where is the cafe?", "さいごだよ！ カフェは どこ？", [
      ["It's on your right, by the park.", "みぎがわ、こうえんの そばだよ。", "By the park! Let's get juice!", "こうえんの そば！ ジュースを のもう！"],
      ["It's on your left.", "ひだりがわに あるよ。", "Found it! Thank you!", "みつけた！ ありがとう！"],
    ]),
  ], ["You're great at giving directions!", "みちあんない、じょうずだね！"]),

  L(214, "riko", [
    T("I'm looking for the supermarket. Where is it?", "スーパーを さがしてるの。どこ？", [
      ["It's next to the park.", "こうえんの となりだよ。", "Next to the park! Thanks!", "こうえんの となりね！ ありがとう！"],
      ["It's next to the station.", "えきの となりだよ。", "Oh, near the trains! Thanks!", "でんしゃの ちかくね！ ありがとう！"],
    ]),
    T("And where is the cafe?", "じゃあ、カフェは どこ？", [
      ["It's between the park and the bookstore.", "こうえんと ほんやさんの あいだだよ。", "Between the park and the bookstore. Got it!", "こうえんと ほんやさんの あいだ。わかった！"],
      ["It's between the bank and the school.", "ぎんこうと がっこうの あいだだよ。", "Between the bank and the school. OK!", "ぎんこうと がっこうの あいだ。わかった！"],
    ]),
    T("Here's the cafe! Let's have a snack. Cake or cookies?", "カフェに ついた！ おやつに しよう。ケーキ？ クッキー？", [
      ["Cake, please!", "ケーキ、おねがい！", "Here you are. Chocolate cake!", "はい、どうぞ。チョコレートケーキ！"],
      ["Cookies, please!", "クッキー、おねがい！", "Here you are. They're warm!", "はい、どうぞ。あたたかいよ！"],
    ]),
    T("Your turn to ask me! Ask about the bookstore.", "こんどは きみが きく ばん！ ほんやさんの ことを きいて。", [
      ["Where is the bookstore?", "ほんやさんは どこ？", "It's next to the cafe!", "カフェの となりだよ！"],
      ["Excuse me. Where is the bookstore?", "すみません。ほんやさんは どこですか？", "It's between the cafe and the bank!", "カフェと ぎんこうの あいだだよ！"],
    ]),
    T("Let's make a map for Ms. Emma. Where is our school?", "エマせんせいに ちずを つくろう。わたしたちの がっこうは どこ？", [
      ["It's next to the library.", "としょかんの となりだよ。", "Next to the library. I'll draw it!", "としょかんの となり。かくね！"],
      ["It's between the park and the post office.", "こうえんと ゆうびんきょくの あいだだよ。", "Great! I'll draw it there!", "いいね！ そこに かくね！"],
    ]),
  ], ["Our map looks great!", "すてきな ちずに なったね！"]),

  L(215, "kiko", [
    T("Hello! I'm a traveler. Where is the zoo? Can you help me?", "こんにちは！ わたしは たびびと。どうぶつえんは どこ？ たすけて くれる？", [
      ["Sure! Go straight.", "いいよ！ まっすぐ いって。", "Go straight. OK!", "まっすぐね。わかった！"],
      ["Sure! Go straight and turn left.", "いいよ！ まっすぐ いって、ひだりに まがって。", "Straight, then left. Got it!", "まっすぐ、それから ひだり。わかった！"],
    ]),
    T("I'm at the corner. Which way?", "かどに ついたよ。どっち？", [
      ["Turn left at the corner.", "かどを ひだりに まがって。", "Left at the corner. Oh, I see a pool!", "かどを ひだりね。あ、プールが みえる！"],
      ["Turn left. You can see a pool.", "ひだりに まがって。プールが みえるよ。", "A pool! I see it!", "プール！ みえた！"],
    ]),
    T("I'm at the pool. Where is the zoo?", "プールに ついたよ。どうぶつえんは どこ？", [
      ["It's on your right.", "みぎがわに あるよ。", "On my right. There it is!", "みぎがわ。あった！"],
      ["It's on your right, next to the pool.", "みぎがわ、プールの となりだよ。", "Next to the pool! I see the gate!", "プールの となり！ もんが みえる！"],
    ]),
    T("Oh, wait! Where is the bus stop?", "あ、まって！ バスていは どこ？", [
      ["Go straight. It's on your right.", "まっすぐ いって。みぎがわに あるよ。", "Straight, then on my right. OK!", "まっすぐ、そして みぎがわ。わかった！"],
      ["It's on your left, by the zoo gate.", "ひだりがわ、どうぶつえんの もんの そばだよ。", "By the gate. Easy!", "もんの そば。かんたん！"],
    ]),
    T("Thank you so much!", "ほんとうに ありがとう！", [
      ["You're welcome. Have a nice trip!", "どういたしまして。よい たびを！", "Thanks! You're so kind!", "ありがとう！ やさしいね！"],
      ["You're welcome! Say hi to the lions!", "どういたしまして！ ライオンに よろしくね！", "Ha ha! I will!", "あはは！ そうするね！"],
    ]),
  ], ["Bye! I'm off to the zoo!", "バイバイ！ どうぶつえんに いってくるね！"]),

  L(216, "birimo", [
    T("Welcome to the Road Cafe! Here's the menu. What would you like?", "ロードカフェへ ようこそ！ メニューです。なにに しますか？", [
      ["I'd like a hamburger, please.", "ハンバーガーを ください。", "A hamburger! Good choice!", "ハンバーガー！ いいね！"],
      ["I'd like a salad, please.", "サラダを ください。", "A salad! Fresh and green!", "サラダ！ しんせんで みどり いろ！"],
      ["I'd like 〇〇, please.", "〇〇 を ください。", "Sure! Coming right up!", "かしこまりました！ すぐ もってくるね！"],
    ]),
    T("Anything to drink?", "のみものは？", [
      ["I'd like milk, please.", "ぎゅうにゅうを ください。", "Milk! Here you are.", "ぎゅうにゅう！ はい、どうぞ。"],
      ["I'd like apple juice, please.", "りんごジュースを ください。", "Apple juice! Here you are.", "りんごジュース！ はい、どうぞ。"],
      ["No, thank you.", "いいえ、けっこうです。", "OK! Just water, then.", "わかった！ じゃあ おみずだね。"],
    ]),
    T("Here's your food! Do you like it?", "おまたせ！ おいしい？", [
      ["Yes, I do! It's yummy!", "うん、すき！ おいしい！", "Yay! I'm happy!", "やった！ うれしい！"],
      ["Yes! It's so good!", "うん！ とっても おいしい！", "Thank you! Eat a lot!", "ありがとう！ たくさん たべてね！"],
    ]),
    T("My turn to eat! Now you're the waiter. Ask me!", "こんどは ぼくが たべる ばん！ きみが てんいんさん。きいてみて！", [
      ["What would you like?", "なにに しますか？", "I'd like a big pizza, please!", "おおきな ピザを ください！"],
      ["Welcome! What would you like?", "いらっしゃいませ！ なにに しますか？", "I'd like ten hamburgers, please! Ha ha!", "ハンバーガーを 10こ ください！ あはは！"],
    ]),
    T("Let's have dessert together! What would you like?", "いっしょに デザートを たべよう！ なにに する？", [
      ["I'd like ice cream, please.", "アイスクリームを ください。", "Me too! Ice cream for two!", "ぼくも！ アイスを ふたつ！"],
      ["I'd like cake, please.", "ケーキを ください。", "Yum! Chocolate cake for you!", "おいしそう！ チョコレートケーキを どうぞ！"],
      ["I'd like 〇〇, please.", "〇〇 を ください。", "Great choice!", "いいね！"],
    ]),
  ], ["Thank you for coming to the Road Cafe!", "ロードカフェに きてくれて ありがとう！"]),

  L(217, "haru", [
    T("Hello! What would you like? We have spaghetti, pizza and curry.", "こんにちは！ なにに しますか？ スパゲッティ、ピザ、カレーが あります。", [
      ["I'd like spaghetti, please.", "スパゲッティを ください。", "Spaghetti! Good choice!", "スパゲッティ！ いいね！"],
      ["I'd like pizza, please.", "ピザを ください。", "Pizza! It's hot and yummy!", "ピザ！ あつあつで おいしいよ！"],
      ["I'd like curry, please.", "カレーを ください。", "Curry! It's not too spicy!", "カレー！ からすぎないよ！"],
    ]),
    T("What would you like to drink?", "のみものは なにに しますか？", [
      ["I'd like orange juice, please.", "オレンジジュースを ください。", "Orange juice! Here you are.", "オレンジジュース！ はい、どうぞ。"],
      ["I'd like water, please.", "おみずを ください。", "Sure! Nice and cold.", "はい！ つめたいよ。"],
      ["I'd like milk, please.", "ぎゅうにゅうを ください。", "Milk! Coming right up!", "ぎゅうにゅう！ すぐ もってくるね！"],
    ]),
    T("Anything else?", "ほかに なにか ありますか？", [
      ["No, thank you.", "いいえ、だいじょうぶです。", "OK! Enjoy your lunch!", "わかった！ ランチを たのしんでね！"],
      ["I'd like ice cream, please.", "アイスクリームを ください。", "Ice cream for dessert! OK!", "デザートに アイス！ わかった！"],
    ]),
    T("Now you're the waiter. Ask me what I want to drink!", "こんどは きみが てんいんさん。ぼくに のみものを きいてみて！", [
      ["What would you like to drink?", "のみものは なにに しますか？", "I'd like apple juice, please!", "りんごジュースを ください！"],
      ["Hello! What would you like to drink?", "こんにちは！ のみものは なにに しますか？", "Hmm... I'd like hot tea, please.", "うーん… あたたかい おちゃを ください。"],
    ]),
    T("And I'd like spaghetti, too! Can you bring it?", "それと スパゲッティも ください！ もってきて くれる？", [
      ["Sure! Here you are.", "いいよ！ はい、どうぞ。", "Thank you! It smells great!", "ありがとう！ いい におい！"],
      ["OK! Spaghetti for you!", "わかった！ スパゲッティを どうぞ！", "Yum! Thank you!", "おいしそう！ ありがとう！"],
    ]),
  ], ["Let's eat together! Yum!", "いっしょに たべよう！ おいしそう！"]),

  L(218, "riko", [
    T("Welcome to my food stand! We have pizza and ice cream. What would you like?", "わたしの やたいへ ようこそ！ ピザと アイスクリームが あるよ。なにに する？", [
      ["I'd like pizza, please.", "ピザを ください。", "Pizza! Hot and yummy!", "ピザ！ あつあつで おいしいよ！"],
      ["I'd like ice cream, please.", "アイスクリームを ください。", "Ice cream! Cold and sweet!", "アイス！ つめたくて あまいよ！"],
    ]),
    T("Ask me about the price!", "ねだんを きいてみて！", [
      ["How much is it?", "いくらですか？", "The pizza is 800 yen. The ice cream is 300 yen.", "ピザは 800えん、アイスクリームは 300えんです。"],
      ["How much is the ice cream?", "アイスクリームは いくらですか？", "It's 300 yen!", "300えんです！"],
      ["How much is the pizza?", "ピザは いくらですか？", "It's 800 yen!", "800えんです！"],
    ]),
    T("Now let's switch! You're the shopkeeper. How much is the ice cream?", "こんどは こうたい！ きみが おみせの ひと。アイスクリームは いくら？", [
      ["It's 300 yen.", "300えんです。", "300 yen! Here you are.", "300えん！ はい、どうぞ。"],
      ["It's 200 yen.", "200えんです。", "Cheap! Here you are.", "やすい！ はい、どうぞ。"],
      ["It's 500 yen.", "500えんです。", "OK! Here you are.", "わかった！ はい、どうぞ。"],
    ]),
    T("Thank you! Can I have a pizza, too?", "ありがとう！ ピザも もらえる？", [
      ["Sure! It's 800 yen.", "いいよ！ 800えんです。", "Here's my money. 800 yen!", "はい、おかね。800えん！"],
      ["Sure! It's 700 yen today.", "いいよ！ きょうは 700えんです。", "A sale! Lucky me!", "セール！ ラッキー！"],
    ]),
    T("Let's switch back! I'm the shopkeeper again. Ask me about a drink!", "また こうたい！ また わたしが おみせの ひと。のみものの ことを きいて！", [
      ["How much is the juice?", "ジュースは いくらですか？", "It's 150 yen!", "150えんです！"],
      ["How much is the tea?", "おちゃは いくらですか？", "It's 100 yen!", "100えんです！"],
    ]),
  ], ["Thank you! Come again!", "ありがとう！ また きてね！"]),

  L(219, "kiko", [
    T("Here's your sandwich. Anything else?", "サンドイッチです。ほかに なにか ありますか？", [
      ["That's all, thank you.", "いじょうです、ありがとう。", "OK! Let me check your total.", "わかった！ ごうけいを みるね。"],
      ["I'd like orange juice, please.", "オレンジジュースを ください。", "Sure! Orange juice, too.", "はい！ オレンジジュースも ね。"],
    ]),
    T("Your total is 1,000 yen. Ready to pay?", "ごうけいは 1000えんです。はらう じゅんびは いい？", [
      ["Here you are.", "はい、どうぞ。", "Thank you! Here's your receipt.", "ありがとう！ レシートです。"],
      ["Yes! Here you are.", "うん！ はい、どうぞ。", "Thank you! That's 1,000 yen.", "ありがとう！ ちょうど 1000えんです。"],
    ]),
    T("Now you're the cashier! I'd like this cake, please!", "こんどは きみが レジの ひと！ この ケーキを ください！", [
      ["Sure! Here you are.", "いいよ！ はい、どうぞ。", "Thank you! It looks yummy!", "ありがとう！ おいしそう！"],
      ["Here you are. Anything else?", "はい、どうぞ。ほかに なにか ありますか？", "That's all, thank you!", "それで ぜんぶです、ありがとう！"],
    ]),
    T("How much is it?", "いくらですか？", [
      ["It's 500 yen.", "500えんです。", "Here you are. 500 yen!", "はい、どうぞ。500えん！"],
      ["Your total is 600 yen.", "ごうけいは 600えんです。", "Here you are. 600 yen!", "はい、どうぞ。600えん！"],
    ]),
    T("Thank you for the cake! Bye!", "ケーキを ありがとう！ バイバイ！", [
      ["Bye! Have a nice day!", "バイバイ！ よい いちにちを！", "You too!", "きみもね！"],
      ["Thank you! See you!", "ありがとう！ またね！", "See you!", "またね！"],
    ]),
  ], ["Playing store is fun!", "おみせやさんごっこ、たのしいね！"]),

  L(220, "riko", [
    T("Welcome to the Road Cafe! What would you like today?", "ロードカフェへ ようこそ！ きょうは なにに しますか？", [
      ["I'd like curry and rice, please.", "カレーライスを ください。", "Curry and rice! Good choice!", "カレーライス！ いいね！"],
      ["I'd like a hamburger, please.", "ハンバーガーを ください。", "A hamburger! Big and juicy!", "ハンバーガー！ おおきくて ジューシー！"],
      ["I'd like 〇〇, please.", "〇〇 を ください。", "Sure! Coming right up!", "かしこまりました！ すぐ もってくるね！"],
    ]),
    T("Anything to drink?", "のみものは？", [
      ["I'd like water, please.", "おみずを ください。", "Sure! Here you are.", "はい、どうぞ。"],
      ["I'd like orange juice, please.", "オレンジジュースを ください。", "Orange juice! Here you are.", "オレンジジュース！ はい、どうぞ。"],
    ]),
    T("Here's your food! Anything else?", "おまたせしました！ ほかに なにか ありますか？", [
      ["How much is it?", "いくらですか？", "Let me check.", "ちょっと まってね。"],
      ["No, thank you. How much is it?", "いいえ、だいじょうぶです。いくらですか？", "OK! Let me check.", "わかった！ ちょっと まってね。"],
    ]),
    T("Your total is 700 yen!", "ごうけいは 700えんです！", [
      ["Here you are.", "はい、どうぞ。", "Thank you! Enjoy your meal!", "ありがとう！ ごゆっくり どうぞ！"],
      ["OK! Here you are.", "うん！ はい、どうぞ。", "Thank you very much!", "どうも ありがとう！"],
    ]),
    T("Now let's switch! You're the waiter. I'm hungry!", "こんどは こうたい！ きみが てんいんさん。わたし、おなかが すいた！", [
      ["Welcome! What would you like?", "いらっしゃいませ！ なにに しますか？", "I'd like spaghetti, please!", "スパゲッティを ください！"],
      ["Hello! Here's the menu.", "こんにちは！ メニューです。", "Thank you! I'd like pizza, please.", "ありがとう！ ピザを ください。"],
    ]),
    T("Mmm, yummy! How much is it?", "んー、おいしい！ いくらですか？", [
      ["It's 600 yen.", "600えんです。", "Here's my money. 600 yen!", "はい、おかね。600えん！"],
      ["It's 900 yen.", "900えんです。", "Wow! OK, here's my money.", "わあ！ じゃあ、はい、おかね。"],
    ]),
  ], ["Restaurant play is so fun!", "レストランごっこ、たのしいね！"]),

  L(221, "haru", [
    T("Let's role-play! I'm a friend from far away. What do you have in Japan?", "ごっこあそびを しよう！ ぼくは とおくの くにの ともだち。にほんには なにが あるの？", [
      ["In Japan, we have sushi.", "にほんには すしが あるよ。", "Sushi! I want to try it!", "すし！ たべてみたい！"],
      ["In Japan, we have beautiful mountains.", "にほんには きれいな やまが あるよ。", "Mountains! How beautiful!", "やま！ きれいだろうね！"],
      ["In Japan, we have 〇〇.", "にほんには 〇〇 が あるよ。", "Wow! Tell me more!", "わあ！ もっと おしえて！"],
    ]),
    T("Cool! What else do you have?", "いいね！ ほかには なにが あるの？", [
      ["We have many hot springs.", "おんせんが たくさん あるよ。", "Hot springs! So warm!", "おんせん！ あたたかそう！"],
      ["In Japan, we have cherry blossoms.", "にほんには さくらが あるよ。", "Pink flowers! So pretty!", "ピンクの はな！ きれい！"],
      ["In Japan, we have ramen.", "にほんには ラーメンが あるよ。", "Noodles! Yum!", "めん！ おいしそう！"],
    ]),
    T("Do you like sushi?", "すしは すき？", [
      ["Yes, I do! I like tuna.", "うん、すき！ マグロが すき。", "Tuna sushi! Yum!", "マグロの すし！ おいしそう！"],
      ["No, I don't. I like tempura.", "ううん。てんぷらが すき。", "Tempura! Crunchy!", "てんぷら！ サクサク！"],
    ]),
    T("In my country, we have big deserts. Tell me one more thing about Japan!", "ぼくの くにには おおきな さばくが あるよ。にほんの こと、もう ひとつ おしえて！", [
      ["In Japan, we have Mount Fuji.", "にほんには ふじさんが あるよ。", "Mount Fuji! I know it from pictures!", "ふじさん！ しゃしんで みた ことが あるよ！"],
      ["In Japan, we have snow festivals.", "にほんには ゆきまつりが あるよ。", "Snow festivals! Sounds cool!", "ゆきまつり！ すごそう！"],
      ["In Japan, we have 〇〇.", "にほんには 〇〇 が あるよ。", "Wow! I want to see it!", "わあ！ みてみたい！"],
    ]),
    T("I want to visit Japan! What food is good?", "にほんに いってみたい！ どんな たべものが おいしい？", [
      ["Sushi! It's delicious.", "すし！ おいしいよ。", "OK! Sushi first!", "わかった！ さいしょは すし！"],
      ["Try takoyaki! It's hot and yummy.", "たこやきを たべてみて！ あつくて おいしいよ。", "Takoyaki! I'll try it!", "たこやき！ たべてみるね！"],
    ]),
  ], ["Thank you! I learned a lot about Japan!", "ありがとう！ にほんの こと、たくさん わかったよ！"]),

  L(222, "birimo", [
    T("Let's make a poster! I want to visit Japan. What can I do there?", "ポスターを つくろう！ ぼく、にほんに いきたいな。にほんでは なにが できる？", [
      ["You can see Mount Fuji.", "ふじさんが みられるよ。", "Mount Fuji! Let's draw it!", "ふじさん！ かこう！"],
      ["You can eat ramen.", "ラーメンが たべられるよ。", "Ramen! Yum, yum!", "ラーメン！ おいしそう！"],
      ["You can visit old temples.", "ふるい おてらに いけるよ。", "Old temples! Cool!", "ふるい おてら！ すてき！"],
    ]),
    T("What can I eat in Japan?", "にほんでは なにが たべられる？", [
      ["You can eat sushi.", "すしが たべられるよ。", "Sushi! I'll draw a big one!", "すし！ おおきく かくね！"],
      ["You can eat takoyaki.", "たこやきが たべられるよ。", "Takoyaki! Round and hot!", "たこやき！ まるくて あつあつ！"],
      ["You can eat 〇〇.", "〇〇 が たべられるよ。", "Yum! Great idea!", "おいしそう！ いい アイデア！"],
    ]),
    T("What can I see in Japan?", "にほんでは なにが みられる？", [
      ["You can see cherry blossoms.", "さくらが みられるよ。", "Pink flowers! Pretty!", "ピンクの はな！ きれい！"],
      ["You can see snow monkeys.", "ゆきの なかの おさるさんが みられるよ。", "Monkeys in the snow? Wow!", "ゆきの なかの おさる？ すごい！"],
      ["You can see 〇〇.", "〇〇 が みられるよ。", "Wow! I want to see it!", "わあ！ みてみたい！"],
    ]),
    T("Let's color it! What color is Mount Fuji?", "いろを ぬろう！ ふじさんは なにいろ？", [
      ["It's blue and white.", "あおと しろだよ。", "Blue and white! Here we go!", "あおと しろ！ ぬるよ！"],
      ["The top is white!", "てっぺんは しろ！", "Snow on top! I'll paint it white!", "てっぺんに ゆき！ しろく ぬるね！"],
    ]),
    T("Our poster is done! Tell me your best idea!", "ポスターが できた！ いちばんの おすすめを おしえて！", [
      ["You can see Mount Fuji. It's beautiful!", "ふじさんが みられるよ。きれいだよ！", "Yes! It's the star of our poster!", "うん！ ポスターの しゅやくだね！"],
      ["You can eat ramen. It's yummy!", "ラーメンが たべられるよ。おいしいよ！", "Yes! I'm hungry now!", "うん！ おなか すいてきた！"],
    ]),
  ], ["What a great poster!", "すてきな ポスターだね！"]),

  L(223, "kiko", [
    T("Let's pretend I'm a friend from far away. Do you have festivals in Japan?", "わたしは とおくの くにの ともだちって ことに しよう。にほんには おまつりが ある？", [
      ["Yes! We have Tanabata in July.", "うん！ 7がつに たなばたが あるよ。", "Tanabata in July! Sounds fun!", "7がつに たなばた！ たのしそう！"],
      ["Yes! We have a snow festival in February.", "うん！ 2がつに ゆきまつりが あるよ。", "A snow festival! So cool!", "ゆきまつり！ すごい！"],
    ]),
    T("Tell me about Tanabata! What can I do there?", "たなばたの ことを おしえて！ なにが できるの？", [
      ["You can write a wish.", "ねがいごとを かけるよ。", "A wish! I love that!", "ねがいごと！ すてき！"],
      ["You can see the stars.", "ほしが みられるよ。", "Stars! I love stars!", "ほし！ ほしが だいすき！"],
    ]),
    T("What can I do in summer?", "なつは なにが できるの？", [
      ["You can enjoy fireworks.", "はなびを たのしめるよ。", "Fireworks! Boom, boom!", "はなび！ ドーン ドーン！"],
      ["You can enjoy summer festivals.", "なつまつりを たのしめるよ。", "Summer festivals! Fun!", "なつまつり！ たのしそう！"],
    ]),
    T("We have a music festival in May. Now you ask me!", "5がつには おんがくの おまつりが あるよ。こんどは きみが きいてみて！", [
      ["What can I do there?", "そこでは なにが できるの？", "You can enjoy music and dancing!", "おんがくと ダンスを たのしめるよ！"],
      ["Can I dance there?", "そこで おどれる？", "Yes! Everyone dances!", "うん！ みんな おどるよ！"],
    ]),
    T("Which Japanese festival is your favorite?", "にほんの おまつりで どれが いちばん すき？", [
      ["I like Tanabata. You can write a wish.", "たなばたが すき。ねがいごとが かけるよ。", "I'll write a wish, too!", "わたしも ねがいごとを かくね！"],
      ["I like summer festivals. You can enjoy yummy food.", "なつまつりが すき。おいしい たべものを たのしめるよ。", "Festival food! I want some!", "おまつりの たべもの！ たべたい！"],
      ["I like 〇〇.", "〇〇 が すき。", "Oh, nice!", "いいね！"],
    ]),
  ], ["I want to visit a Japanese festival!", "にほんの おまつりに いってみたい！"]),

  L(224, "birimo", [
    T("Welcome to the food fair! My tummy is growling! What Japanese food do you like?", "たべもの フェアへ ようこそ！ おなかが グーグー！ どんな にほんの たべものが すき？", [
      ["I like takoyaki. It's delicious.", "たこやきが すき。おいしいよ。", "Takoyaki! Let's get some!", "たこやき！ かいに いこう！"],
      ["I like mochi. It's sweet.", "おもちが すき。あまいよ。", "Mochi! Soft and sweet!", "おもち！ やわらかくて あまい！"],
      ["I like 〇〇.", "〇〇 が すき。", "Yum! Let's find it!", "おいしそう！ さがそう！"],
    ]),
    T("Here's takoyaki! Try it! How is it?", "たこやきだよ！ たべてみて！ どう？", [
      ["It's delicious!", "おいしい！", "Yay! I'm glad!", "やった！ よかった！"],
      ["It's hot and soft!", "あつくて やわらかい！", "Careful! Blow on it!", "きをつけて！ ふーふー して！"],
    ]),
    T("Now try this mochi. Is it sweet?", "こんどは この おもちを たべてみて。あまい？", [
      ["Yes! It's sweet and chewy.", "うん！ あまくて もちもち。", "Chewy and yummy!", "もちもちで おいしいね！"],
      ["It's sweet! I love it!", "あまい！ だいすき！", "Me too! I want another one!", "ぼくも！ もう ひとつ たべたい！"],
    ]),
    T("Now give me some food! What do you have?", "こんどは きみが たべものを ちょうだい！ なにが ある？", [
      ["Here you are. It's a sweet potato.", "はい、どうぞ。やきいもだよ。", "Yum! It's sweet and warm!", "おいしい！ あまくて あたたかい！"],
      ["Here you are. Try this rice ball!", "はい、どうぞ。この おにぎりを たべてみて！", "Yum! It's delicious!", "おいしい！ とっても おいしいよ！"],
    ]),
    T("Look at the crowd! Everyone loves Japanese food. What's your favorite?", "ひとが いっぱい！ みんな にほんの たべものが だいすき。きみの いちばんは？", [
      ["My favorite is mochi. It's sweet!", "いちばん すきなのは おもち。あまいよ！", "Sweet mochi! Good pick!", "あまい おもち！ いいね！"],
      ["My favorite is ramen. It's delicious!", "いちばん すきなのは ラーメン。おいしいよ！", "Ramen! Let's eat it next!", "ラーメン！ つぎは それを たべよう！"],
      ["My favorite is 〇〇.", "いちばん すきなのは 〇〇。", "Nice! Let's find it!", "いいね！ さがそう！"],
    ]),
  ], ["My tummy is full and happy!", "おなか いっぱいで しあわせ！"]),

  L(225, "haru", [
    T("Let's role-play! I'm a visitor from far away. What's fun in Japan?", "ごっこあそびを しよう！ ぼくは とおくから きた りょこうしゃ。にほんでは なにが たのしい？", [
      ["Welcome to Japan! You can eat sushi.", "にほんへ ようこそ！ すしが たべられるよ。", "Sushi! Yum!", "すし！ おいしそう！"],
      ["In Japan, we have Tanabata. It's beautiful.", "にほんには たなばたが あるよ。きれいだよ。", "Tanabata! I want to see it!", "たなばた！ みてみたい！"],
      ["You can see Mount Fuji.", "ふじさんが みられるよ。", "Mount Fuji! So tall!", "ふじさん！ たかいね！"],
    ]),
    T("What do you have in Japan in winter?", "にほんの ふゆには なにが あるの？", [
      ["In Japan, we have snow festivals.", "にほんには ゆきまつりが あるよ。", "Snow festivals! I want to go!", "ゆきまつり！ いってみたい！"],
      ["In Japan, we have hot springs.", "にほんには おんせんが あるよ。", "Hot springs! Nice and warm!", "おんせん！ あたたかくて いいね！"],
    ]),
    T("I want to try a hot spring! What can I do there?", "おんせんに いってみたい！ そこでは なにが できるの？", [
      ["You can relax in hot water.", "あつい おゆで のんびり できるよ。", "That sounds nice!", "よさそう！"],
      ["You can see snow and mountains.", "ゆきと やまが みられるよ。", "Wow! So pretty!", "わあ！ きれい！"],
    ]),
    T("In my country, we have big parks. Now you ask me!", "ぼくの くにには おおきな こうえんが あるよ。こんどは きみが きいてみて！", [
      ["What can I do there?", "そこでは なにが できるの？", "You can ride horses!", "うまに のれるよ！"],
      ["What food do you have?", "どんな たべものが あるの？", "We have big pancakes!", "おおきな パンケーキが あるよ！"],
    ]),
    T("I really want to come to Japan! Is it far?", "にほんに ほんとうに いきたい！ とおい？", [
      ["Yes, but please come to Japan!", "うん、でも にほんに きてね！", "I will! Thank you!", "いくよ！ ありがとう！"],
      ["It's far, but it's fun! Please come!", "とおいけど、たのしいよ！ きてね！", "OK! I'll come someday!", "わかった！ いつか いくね！"],
    ]),
  ], ["Thank you, guide! See you in Japan!", "ありがとう、ガイドさん！ にほんで あおうね！"]),

  L(226, "riko", [
    T("Hi! Let's talk about heroes! Who is your hero?", "やあ！ ヒーローの はなしを しよう！ きみの ヒーローは だれ？", [
      ["My hero is my dad.", "ヒーローは パパ。", "Your dad! Cool!", "パパ！ すてき！"],
      ["My hero is my mom.", "ヒーローは ママ。", "Your mom! Nice!", "ママ！ いいね！"],
      ["My hero is 〇〇.", "ヒーローは 〇〇。", "Oh, nice!", "いいね！"],
    ]),
    T("Why? Tell me!", "どうして？ おしえて！", [
      ["Because he is very kind.", "とても やさしいから。", "Kind people are the best!", "やさしい ひとって さいこう！"],
      ["Because she is strong.", "つよいから。", "Strong heroes are cool!", "つよい ヒーロー、かっこいい！"],
      ["Because he can do everything!", "なんでも できるから！", "Wow! A super hero!", "わあ！ スーパーヒーローだね！"],
    ]),
    T("Now you ask me!", "こんどは きみが きいてみて！", [
      ["Who is your hero?", "あなたの ヒーローは だれ？", "My hero is my grandmother. She is strong!", "わたしの ヒーローは おばあちゃん。つよいの！"],
      ["Who is your hero, Riko?", "リコの ヒーローは だれ？", "My grandmother! She can carry big boxes!", "おばあちゃん！ おおきな はこも はこべるの！"],
    ]),
    T("Do you have a hero in cartoons?", "アニメの なかにも ヒーローは いる？", [
      ["Yes! My hero is a robot cat.", "うん！ ヒーローは ロボットの ねこ。", "Ha ha! A robot cat! Cool!", "あはは！ ロボットの ねこ！ かっこいい！"],
      ["No, I don't. My hero is my mom.", "ううん。ヒーローは ママ。", "Moms are real heroes!", "ママは ほんとうの ヒーローだね！"],
      ["Yes! My hero is 〇〇.", "うん！ ヒーローは 〇〇。", "Cool hero!", "かっこいい ヒーロー！"],
    ]),
    T("Birimo's hero is Birimo! Ha ha! What do you think?", "ビリモの ヒーローは ビリモ じしん！ あはは！ どう おもう？", [
      ["Ha ha! That's funny!", "あはは！ おもしろい！", "Birimo is so silly!", "ビリモって おもしろいよね！"],
      ["My hero is me, too!", "わたしの ヒーローも じぶん！", "Ha ha! Good for you!", "あはは！ いいね！"],
    ]),
  ], ["Heroes make us strong!", "ヒーローって げんきを くれるね！"]),

  L(227, "kiko", [
    T("Let's draw hero posters! My hero is a firefighter. She is brave. Tell me about your hero!", "ヒーローの ポスターを かこう！ わたしの ヒーローは しょうぼうしさん。ゆうかんなの。きみの ヒーローを おしえて！", [
      ["My hero is my mom. She is kind.", "ヒーローは ママ。やさしいよ。", "Kind moms are the best!", "やさしい ママって さいこう！"],
      ["My hero is my brother. He is strong.", "ヒーローは おにいちゃん。つよいよ。", "Strong! Cool!", "つよい！ かっこいい！"],
      ["My hero is 〇〇.", "ヒーローは 〇〇。", "Oh, nice!", "いいね！"],
    ]),
    T("What is your hero like? Use he or she!", "きみの ヒーローは どんな ひと？ he か she で いってね！", [
      ["He is brave.", "ゆうかんだよ。", "Brave! Like a lion!", "ゆうかん！ ライオンみたい！"],
      ["She is funny.", "おもしろいよ。", "Ha ha! I like funny people!", "あはは！ おもしろい ひと、すき！"],
      ["He is kind and cool.", "やさしくて かっこいいよ。", "Kind and cool! Great!", "やさしくて かっこいい！ いいね！"],
    ]),
    T("Look at my poster! Ask me!", "わたしの ポスターを みて！ きいてみて！", [
      ["Who is she?", "この ひとは だれ？", "She is a firefighter. She is my hero!", "しょうぼうしさん。わたしの ヒーローだよ！"],
      ["Is she brave?", "かのじょは ゆうかん？", "Yes! She is very brave!", "うん！ とても ゆうかんだよ！"],
    ]),
    T("She has a big voice, too! Is your hero strong?", "こえも おおきいんだよ！ きみの ヒーローは つよい？", [
      ["Yes! He is very strong.", "うん！ とても つよいよ。", "Wow! Super strong!", "わあ！ すごく つよい！"],
      ["Yes! She is strong and fast.", "うん！ つよくて はやいよ。", "Fast, too! Amazing!", "はやいの！ すごい！"],
      ["No, but he is very smart.", "ううん、でも とても かしこいよ。", "Smart is cool, too!", "かしこいのも かっこいいね！"],
    ]),
    T("Let's give your hero a cape! What color?", "きみの ヒーローに マントを つけよう！ なにいろ？", [
      ["Red! He is a super hero!", "あか！ スーパーヒーローだよ！", "Red is so cool!", "あか、かっこいい！"],
      ["Pink! She is so cool!", "ピンク！ とても かっこいいよ！", "Pink and sparkly!", "ピンクで キラキラ！"],
      ["Blue! It's like the sky.", "あお！ そらみたい。", "Nice! Up, up and away!", "いいね！ そらへ とんでいけ！"],
    ]),
  ], ["Our hero posters look great!", "ヒーローの ポスター、すてきだね！"]),

  L(228, "birimo", [
    T("My hero is a soccer player. He is good at running. What's your hero good at?", "ぼくの ヒーローは サッカーせんしゅ。はしるのが とくい。きみの ヒーローは なにが とくい？", [
      ["He is good at soccer.", "サッカーが とくいだよ。", "Soccer! Goal!", "サッカー！ ゴール！"],
      ["She is good at cooking.", "りょうりが とくいだよ。", "Cooking! Yum!", "りょうり！ おいしそう！"],
      ["My hero is good at 〇〇.", "ヒーローは 〇〇 が とくいだよ。", "Wow! Great!", "わあ！ すごい！"],
    ]),
    T("What can your hero do?", "きみの ヒーローは なにが できる？", [
      ["She can sing very well.", "とても じょうずに うたえるよ。", "La, la, la! Nice!", "ラ ラ ラ！ いいね！"],
      ["He can cook delicious food.", "おいしい りょうりが つくれるよ。", "Yum! Lucky you!", "おいしそう！ いいなあ！"],
      ["She can swim fast.", "はやく およげるよ。", "Like a fish! Splash!", "さかなみたい！ パシャ！"],
    ]),
    T("Now you ask me!", "こんどは きみが きいてみて！", [
      ["What's your hero good at?", "あなたの ヒーローは なにが とくい？", "He is good at running! Zoom!", "はしるのが とくい！ ビューン！"],
      ["What can your hero do?", "あなたの ヒーローは なにが できる？", "He can kick very well! Goal!", "キックが とても じょうず！ ゴール！"],
    ]),
    T("I like a singer, too. She can sing and dance! Do you like singing?", "ぼくは かしゅも すき。うたも ダンスも できるんだ！ きみは うたうのが すき？", [
      ["Yes, I do! I can sing well.", "うん、すき！ じょうずに うたえるよ。", "Let's sing together!", "いっしょに うたおう！"],
      ["No, I don't. I like dancing.", "ううん。おどるのが すき。", "Dancing is fun, too!", "ダンスも たのしいね！"],
    ]),
    T("Now tell me about a friend!", "こんどは ともだちの こと、おしえて！", [
      ["She is good at drawing.", "えを かくのが とくいだよ。", "Wow! An artist!", "わあ！ がかさんだね！"],
      ["He is good at math.", "さんすうが とくいだよ。", "Math! Smart friend!", "さんすう！ かしこい ともだち！"],
      ["She can run very fast.", "とても はやく はしれるよ。", "Zoom! Super fast!", "ビューン！ すごく はやい！"],
    ]),
  ], ["Our heroes and friends are awesome!", "ヒーローも ともだちも すごいね！"]),

  L(229, "haru", [
    T("My hero is my coach. He helps everyone on the team. Tell me about your hero!", "ぼくの ヒーローは コーチ。チームの みんなを たすけて くれるんだ。きみの ヒーローを おしえて！", [
      ["My hero is my mom. She helps me.", "ヒーローは ママ。わたしを たすけて くれるよ。", "Nice! Moms are great!", "いいね！ ママって すごい！"],
      ["My hero is a doctor. He helps sick people.", "ヒーローは おいしゃさん。びょうきの ひとを たすけるよ。", "A doctor! So cool!", "おいしゃさん！ かっこいい！"],
      ["My hero is 〇〇.", "ヒーローは 〇〇。", "Oh, nice!", "いいね！"],
    ]),
    T("Why is your hero cool?", "どうして きみの ヒーローは かっこいいの？", [
      ["Because she is kind to everyone.", "みんなに やさしいから。", "That's a great hero!", "すてきな ヒーローだね！"],
      ["Because he is brave.", "ゆうかんだから。", "Brave heroes are the best!", "ゆうかんな ヒーローって さいこう！"],
      ["Because he helps sick animals.", "びょうきの どうぶつを たすけるから。", "Like a vet! So kind!", "じゅういさんみたい！ やさしいね！"],
    ]),
    T("Now you ask me!", "こんどは きみが きいてみて！", [
      ["Why is he your hero?", "どうして コーチが ヒーローなの？", "Because he helps everyone! He is kind.", "みんなを たすけるから！ やさしいんだ。"],
      ["What does he do?", "コーチは なにを するの？", "He helps us play soccer!", "サッカーを おしえて くれるよ！"],
    ]),
    T("Look! A firefighter! What does she do?", "みて！ しょうぼうしさん！ なにを する ひと？", [
      ["She helps people.", "ひとを たすけるよ。", "Yes! She is so brave!", "そう！ とても ゆうかんだね！"],
      ["She puts out fires.", "かじを けすよ。", "Yes! Splash! Fire, go away!", "そう！ ザバー！ ひを けすぞ！"],
    ]),
    T("Do you help people, too?", "きみも ひとを たすける？", [
      ["Yes! I help my mom.", "うん！ ママを てつだうよ。", "Nice! You're a hero, too!", "いいね！ きみも ヒーローだ！"],
      ["Yes! I help my friends.", "うん！ ともだちを たすけるよ。", "Great! Friends help friends!", "すごい！ ともだちは たすけあうね！"],
    ]),
  ], ["Heroes help everyone!", "ヒーローは みんなを たすけるね！"]),

  L(230, "riko", [
    T("It's poster time! Show me your hero!", "ポスターの じかん！ きみの ヒーローを みせて！", [
      ["This is my hero. She is my mom.", "これが わたしの ヒーロー。ママだよ。", "Nice poster! She looks kind!", "すてきな ポスター！ やさしそう！"],
      ["This is my hero. He is my coach.", "これが わたしの ヒーロー。コーチだよ。", "Cool! He looks strong!", "かっこいい！ つよそう！"],
      ["This is my hero, 〇〇.", "これが わたしの ヒーロー、〇〇。", "Oh, nice poster!", "わあ、すてきな ポスター！"],
    ]),
    T("What is your hero like?", "きみの ヒーローは どんな ひと？", [
      ["He is kind and funny.", "やさしくて おもしろいよ。", "Kind and funny! The best!", "やさしくて おもしろい！ さいこう！"],
      ["She is brave.", "ゆうかんだよ。", "Brave! Cool!", "ゆうかん！ かっこいい！"],
      ["He is very strong.", "とても つよいよ。", "Strong! Like a hero!", "つよい！ まさに ヒーロー！"],
    ]),
    T("What can your hero do?", "きみの ヒーローは なにが できる？", [
      ["She can cook very well.", "りょうりが とても じょうずだよ。", "Yum! Lucky you!", "おいしそう！ いいなあ！"],
      ["He can run fast.", "はやく はしれるよ。", "Zoom! So fast!", "ビューン！ はやい！"],
      ["She can speak English.", "えいごが はなせるよ。", "Wow! Like us!", "わあ！ わたしたちと おなじ！"],
    ]),
    T("Great speech! Now ask me about my poster!", "すてきな はっぴょう！ こんどは わたしの ポスターの ことを きいて！", [
      ["Who is she?", "この ひとは だれ？", "This is my hero, my grandmother. She is a doctor.", "わたしの ヒーロー、おばあちゃん。おいしゃさんなの。"],
      ["What can she do?", "かのじょは なにが できる？", "She can help sick people. She is kind!", "びょうきの ひとを たすけられるの。やさしいよ！"],
    ]),
    T("Why is your hero special?", "どうして きみの ヒーローは とくべつなの？", [
      ["Because he helps me every day.", "まいにち たすけて くれるから。", "That's so nice!", "とっても すてき！"],
      ["Because she is always kind.", "いつも やさしいから。", "Kind people are special!", "やさしい ひとって とくべつだね！"],
      ["I love my hero very much!", "ヒーローが だいすき！", "I can tell!", "つたわって くるよ！"],
    ]),
  ], ["Thank you for sharing your hero!", "ヒーローを しょうかいしてくれて ありがとう！"]),

  L(231, "kiko", [
    T("Let's make a town guidebook! We have a big park in our town. What do you have in your town?", "まちの ガイドブックを つくろう！ わたしの まちには おおきな こうえんが あるよ。きみの まちには なにが ある？", [
      ["We have a library in our town.", "まちには としょかんが あるよ。", "A library! Lots of books!", "としょかん！ ほんが いっぱい！"],
      ["We have a nice beach in our town.", "まちには すてきな はまべが あるよ。", "A beach! Lucky you!", "はまべ！ いいなあ！"],
      ["We have 〇〇 in our town.", "まちには 〇〇 が あるよ。", "Oh, nice! Let's write it!", "いいね！ かこう！"],
    ]),
    T("What else?", "ほかには？", [
      ["We have a big pool in our town.", "まちには おおきな プールが あるよ。", "A pool! Splash!", "プール！ パシャ！"],
      ["We have a zoo in our town.", "まちには どうぶつえんが あるよ。", "A zoo! I love animals!", "どうぶつえん！ どうぶつ だいすき！"],
      ["We have 〇〇, too.", "〇〇 も あるよ。", "Great! I'll write it down!", "いいね！ かいて おくね！"],
    ]),
    T("Now you ask me!", "こんどは きみが きいてみて！", [
      ["What do you have in your town?", "あなたの まちには なにが ある？", "We have a big park! It has a pond.", "おおきな こうえんが あるよ！ いけも あるの。"],
      ["Do you have a library in your town?", "あなたの まちに としょかんは ある？", "Yes! We have a big library!", "うん！ おおきな としょかんが あるよ！"],
    ]),
    T("We have a beach, too. It's beautiful at night! Do you like the beach?", "はまべも あるよ。よるは とっても きれい！ きみは はまべが すき？", [
      ["Yes, I do! I like swimming.", "うん、すき！ およぐのが すき。", "Let's swim together!", "いっしょに およごう！"],
      ["No, I don't. I like parks.", "ううん。こうえんが すき。", "Parks are fun, too!", "こうえんも たのしいね！"],
    ]),
    T("What is the best place in your town?", "きみの まちで いちばん いい ところは？", [
      ["We have a cool park. It's the best!", "かっこいい こうえんが あるよ。いちばんだよ！", "Let's put it on the first page!", "さいしょの ページに のせよう！"],
      ["The library! We have a big one.", "としょかん！ おおきいのが あるよ。", "Great! I'll draw it!", "いいね！ えを かくね！"],
    ]),
  ], ["Our guidebook is looking great!", "ガイドブック、いい かんじ！"]),

  L(232, "birimo", [
    T("We have a station, but we don't have an airport. Do you have an aquarium in your town?", "ぼくの まちには えきは あるけど、くうこうは ないんだ。きみの まちに すいぞくかんは ある？", [
      ["No. We don't have an aquarium.", "ううん。すいぞくかんは ないよ。", "Oh, too bad! Fish are fun!", "ざんねん！ さかな たのしいのにね！"],
      ["Yes! We have a big aquarium.", "うん！ おおきな すいぞくかんが あるよ。", "Wow! Lucky you!", "わあ！ いいなあ！"],
    ]),
    T("Do you have a zoo?", "どうぶつえんは ある？", [
      ["No, we don't. We don't have a zoo.", "ううん、ないよ。どうぶつえんは ないよ。", "Oh! No lions, then!", "そっか！ ライオンは いないんだね！"],
      ["Yes! We have a small zoo.", "うん！ ちいさな どうぶつえんが あるよ。", "A small zoo! Cute!", "ちいさな どうぶつえん！ かわいい！"],
    ]),
    T("We don't have a candy shop! That's sad! What doesn't your town have?", "ぼくの まちには おかしやさんが ないんだ！ かなしい！ きみの まちには なにが ない？", [
      ["We don't have a big stadium.", "おおきな スタジアムが ないよ。", "Oh! No big games, then.", "そっか！ おおきな しあいは ないんだね。"],
      ["We don't have an amusement park.", "ゆうえんちが ないよ。", "Oh no! No roller coasters!", "ええっ！ ジェットコースターも ないんだ！"],
      ["We don't have 〇〇.", "〇〇 が ないよ。", "Oh, I see!", "そうなんだ！"],
    ]),
    T("Now you ask me!", "こんどは きみが きいてみて！", [
      ["Do you have an airport?", "くうこうは ある？", "No! We don't have an airport.", "ううん！ くうこうは ないよ。"],
      ["Do you have a candy shop?", "おかしやさんは ある？", "No! We don't have a candy shop! That's sad!", "ううん！ おかしやさんは ないんだ！ かなしい！"],
    ]),
    T("We have a station, but we don't have an airport. Say it like me!", "えきは あるけど、くうこうは ない。ぼくみたいに いってみて！", [
      ["We have a park, but we don't have a zoo.", "こうえんは あるけど、どうぶつえんは ないよ。", "Great! Just like me!", "いいね！ ぼくと おなじ いいかた！"],
      ["We have a school, but we don't have a pool.", "がっこうは あるけど、プールは ないよ。", "Nice! I see!", "いいね！ そうなんだ！"],
    ]),
  ], ["Our towns are still fun!", "それでも ぼくたちの まちは たのしいね！"]),

  L(233, "kiko", [
    T("Let's plan our dream town! I want a pie shop in our town! Your turn!", "ゆめの まちを かんがえよう！ わたしは まちに パイやさんが ほしい！ きみの ばん！", [
      ["I want a pool in our town.", "まちに プールが ほしい。", "A pool! Great idea!", "プール！ いい アイデア！"],
      ["I want a big stadium in our town.", "まちに おおきな スタジアムが ほしい。", "A stadium! Cool!", "スタジアム！ かっこいい！"],
      ["I want 〇〇 in our town.", "まちに 〇〇 が ほしい。", "Oh, nice idea!", "いい アイデアだね！"],
    ]),
    T("Why?", "どうして？", [
      ["Because I like swimming.", "およぐのが すきだから。", "Swimming is fun!", "すいえい、たのしいよね！"],
      ["Because I like soccer.", "サッカーが すきだから。", "Soccer is fun!", "サッカー、たのしいよね！"],
      ["I like it a lot!", "とっても すきだから！", "I see! Good reason!", "なるほど！ いい りゆう！"],
    ]),
    T("Now you ask me!", "こんどは きみが きいてみて！", [
      ["What do you want in our town?", "まちに なにが ほしい？", "I want a pie shop! I love pie!", "パイやさんが ほしい！ パイが だいすき！"],
      ["Why do you want a pie shop?", "どうして パイやさんが ほしいの？", "Because I like apple pie!", "アップルパイが すきだから！"],
    ]),
    T("Birimo wants a shop with French fries! Ha ha! Do you want one, too?", "ビリモは フライドポテトの おみせが ほしいって！ あはは！ きみも ほしい？", [
      ["Yes! I love French fries!", "うん！ フライドポテト だいすき！", "Me too! Yum!", "わたしも！ おいしいよね！"],
      ["No. I want a candy shop!", "ううん。おかしやさんが ほしい！", "A candy shop! Sweet idea!", "おかしやさん！ あまくて いい アイデア！"],
    ]),
    T("Let's put our ideas on the map! What is your best idea?", "アイデアを ちずに のせよう！ きみの いちばんの アイデアは？", [
      ["I want a big library in our town.", "まちに おおきな としょかんが ほしい。", "A big library! I'll draw it!", "おおきな としょかん！ かくね！"],
      ["I want an animal park in our town.", "まちに どうぶつの こうえんが ほしい。", "Animals in our town! Fun!", "まちに どうぶつ！ たのしい！"],
      ["I want 〇〇 in our town.", "まちに 〇〇 が ほしい。", "Great! It's on the map!", "いいね！ ちずに のせたよ！"],
    ]),
  ], ["Our dream town is so cool!", "ゆめの まち、すてきだね！"]),

  L(234, "riko", [
    T("Our town is quiet. You can see stars at night. What's your town like?", "わたしの まちは しずか。よるは ほしが みられるよ。きみの まちは どんな ところ？", [
      ["Our town is nice.", "わたしの まちは すてきだよ。", "Nice! Tell me more!", "いいね！ もっと おしえて！"],
      ["Our town is big and busy.", "わたしの まちは おおきくて にぎやか。", "Big and busy! Exciting!", "おおきくて にぎやか！ わくわくするね！"],
      ["Our town is 〇〇.", "わたしの まちは 〇〇。", "Oh, I see!", "そうなんだ！"],
    ]),
    T("What can people do there?", "そこでは なにが できるの？", [
      ["You can see stars at night.", "よるは ほしが みられるよ。", "Stars! Just like my town!", "ほし！ わたしの まちと おなじ！"],
      ["You can enjoy shopping at the market.", "いちばで かいものが たのしめるよ。", "Shopping! Fun!", "かいもの！ たのしそう！"],
      ["You can swim in the river.", "かわで およげるよ。", "A river! Cool!", "かわ！ すてき！"],
    ]),
    T("Now you ask me!", "こんどは きみが きいてみて！", [
      ["What's your town like?", "あなたの まちは どんな ところ？", "It's quiet, with lots of trees!", "しずかで、きが いっぱい あるの！"],
      ["What can I do in your town?", "あなたの まちでは なにが できる？", "You can eat yummy bread!", "おいしい パンが たべられるよ！"],
    ]),
    T("Is your town quiet or noisy?", "きみの まちは しずか？ うるさい？", [
      ["Our town is quiet.", "わたしの まちは しずか。", "Quiet towns are nice!", "しずかな まち、いいね！"],
      ["Our town is noisy! Lots of cars!", "わたしの まちは うるさい！ くるまが いっぱい！", "Beep, beep! Ha ha!", "ブッブー！ あはは！"],
    ]),
    T("Let's write the guidebook! What's the best thing in your town?", "ガイドブックを かこう！ きみの まちの いちばん いい ところは？", [
      ["You can see fireworks in summer.", "なつは はなびが みられるよ。", "Fireworks! Let's put that in!", "はなび！ それを のせよう！"],
      ["You can play in a big park.", "おおきな こうえんで あそべるよ。", "A big park! Great!", "おおきな こうえん！ いいね！"],
    ]),
  ], ["Both our towns are great!", "どっちの まちも すてきだね！"]),

  L(235, "kiko", [
    T("Hello! I'm a visitor. What do you have in your town?", "こんにちは！ わたしは おきゃくさん。きみの まちには なにが ある？", [
      ["We have a big park.", "おおきな こうえんが あるよ。", "A big park! Nice!", "おおきな こうえん！ いいね！"],
      ["We have a nice library.", "すてきな としょかんが あるよ。", "A library! I love books!", "としょかん！ ほんが だいすき！"],
      ["We have 〇〇.", "〇〇 が あるよ。", "Oh, nice!", "いいね！"],
    ]),
    T("What can I do there?", "そこでは なにが できるの？", [
      ["You can play soccer there.", "そこで サッカーが できるよ。", "Soccer! Fun!", "サッカー！ たのしそう！"],
      ["You can read books there.", "そこで ほんが よめるよ。", "Books! I like reading!", "ほん！ よむのが すき！"],
    ]),
    T("Do you have a zoo?", "どうぶつえんは ある？", [
      ["No, we don't. But we have a farm.", "ううん、ないよ。でも ぼくじょうが あるよ。", "A farm! I like farms!", "ぼくじょう！ すき！"],
      ["Yes! We have a small zoo.", "うん！ ちいさな どうぶつえんが あるよ。", "A zoo! Yay!", "どうぶつえん！ やった！"],
    ]),
    T("What animals can I see?", "どんな どうぶつが みられるの？", [
      ["You can see cows and goats there.", "そこで ウシや ヤギが みられるよ。", "Moo! Baa! Cute!", "モー！ メー！ かわいい！"],
      ["You can see rabbits there.", "そこで うさぎが みられるよ。", "Rabbits! Hop, hop!", "うさぎ！ ぴょん ぴょん！"],
    ]),
    T("My town is by the sea. Now you ask me!", "わたしの まちは うみの そば。こんどは きみが きいてみて！", [
      ["What do you have in your town?", "あなたの まちには なにが ある？", "We have a big beach! You can swim there.", "おおきな うみべが あるよ！ そこで およげるよ。"],
      ["What can I do there?", "そこでは なにが できる？", "You can eat fresh fish there!", "そこで しんせんな さかなが たべられるよ！"],
    ]),
    T("Thank you, guide! I want to visit your town!", "ありがとう、ガイドさん！ きみの まちに いってみたい！", [
      ["Please visit our town!", "ぜひ わたしたちの まちに きてね！", "I will! Thank you!", "いくね！ ありがとう！"],
      ["Please come! You can have fun there.", "きてね！ そこで たのしく すごせるよ。", "Yay! I can't wait!", "やった！ たのしみ！"],
    ]),
  ], ["What a nice guidebook!", "すてきな ガイドブックだね！"]),

  L(236, "birimo", [
    T("Let's make a hero speech! My hero is Ms. Emma. She is kind. Who is your hero?", "ヒーロー スピーチを つくろう！ ぼくの ヒーローは エマせんせい。やさしいんだ。きみの ヒーローは だれ？", [
      ["My hero is my dad.", "ヒーローは パパ。", "Your dad! Nice!", "パパ！ いいね！"],
      ["My hero is my grandma.", "ヒーローは おばあちゃん。", "Your grandma! Sweet!", "おばあちゃん！ すてき！"],
      ["My hero is 〇〇.", "ヒーローは 〇〇。", "Oh, nice!", "いいね！"],
    ]),
    T("Good! What is your hero like?", "いいね！ きみの ヒーローは どんな ひと？", [
      ["He is kind and funny.", "やさしくて おもしろいよ。", "Kind and funny! Great!", "やさしくて おもしろい！ いいね！"],
      ["She is strong and brave.", "つよくて ゆうかんだよ。", "Strong and brave! Cool!", "つよくて ゆうかん！ かっこいい！"],
    ]),
    T("What can your hero do?", "きみの ヒーローは なにが できる？", [
      ["He can fix bikes.", "じてんしゃを なおせるよ。", "Wow! Handy!", "わあ！ きようだね！"],
      ["She can speak two languages.", "2つの ことばが はなせるよ。", "Two languages! Amazing!", "2つの ことば！ すごい！"],
      ["She can make yummy cakes.", "おいしい ケーキが つくれるよ。", "Yum! Lucky you!", "おいしそう！ いいなあ！"],
    ]),
    T("Now you ask me about my hero!", "こんどは ぼくの ヒーローの ことを きいて！", [
      ["What can she do?", "せんせいは なにが できるの？", "She can speak three languages!", "3つの ことばが はなせるんだ！"],
      ["Why is she your hero?", "どうして せんせいが ヒーローなの？", "Because she helps us every day!", "まいにち ぼくたちを たすけて くれるから！"],
    ]),
    T("Let's practice! Say your whole speech!", "れんしゅうしよう！ スピーチを ぜんぶ いってみて！", [
      ["My hero is my dad. He is kind. He can cook.", "ヒーローは パパ。やさしいよ。りょうりが できるよ。", "Wonderful! Clap, clap!", "すばらしい！ パチ パチ！"],
      ["My hero is my grandma. She is brave.", "ヒーローは おばあちゃん。ゆうかんだよ。", "Great speech!", "すてきな スピーチ！"],
    ]),
  ], ["That's a wonderful speech!", "すばらしい スピーチだね！"]),

  L(237, "haru", [
    T("Let's play treasure hunt! Where is the treasure? Please tell me the way!", "たからさがしを しよう！ たからものは どこ？ みちを おしえて！", [
      ["Go straight. Turn right at the second corner.", "まっすぐ いって。2つめの かどを みぎに まがって。", "Second corner, then right. OK!", "2つめの かどを みぎね。わかった！"],
      ["Go straight. Turn right at the first corner.", "まっすぐ いって。1つめの かどを みぎに まがって。", "First corner, then right. OK!", "1つめの かどを みぎね。わかった！"],
    ]),
    T("OK! I turned right. Now where?", "よし！ みぎに まがったよ。つぎは どこ？", [
      ["It's next to the bank.", "ぎんこうの となりだよ。", "Next to the bank! Let's look!", "ぎんこうの となり！ さがそう！"],
      ["It's next to the big tree.", "おおきな きの となりだよ。", "Next to the big tree! Let's look!", "おおきな きの となり！ さがそう！"],
    ]),
    T("I see it! Is it on my right or left?", "みえた！ ぼくの みぎ？ ひだり？", [
      ["It's on your left.", "ひだりがわだよ。", "Left! Here I go!", "ひだり！ いくよ！"],
      ["It's on your right.", "みぎがわだよ。", "Right! Here I go!", "みぎ！ いくよ！"],
    ]),
    T("I found it! A golden coin! Now you look for my treasure. Ask me!", "みつけた！ きんの コイン！ こんどは きみが ぼくの たからものを さがして。きいてみて！", [
      ["Where is the treasure?", "たからものは どこ？", "Go straight. Turn left at the second corner.", "まっすぐ いって。2つめの かどを ひだりに まがって。"],
      ["Excuse me. Where is the treasure?", "すみません。たからものは どこですか？", "It's next to the post office!", "ゆうびんきょくの となりだよ！"],
    ]),
    T("You found it, too! Last one! Where is the ice cream shop?", "きみも みつけたね！ さいごだよ！ アイスクリームやさんは どこ？", [
      ["Go straight. It's next to the park.", "まっすぐ いって。こうえんの となりだよ。", "Let's go! Ice cream time!", "いこう！ アイスの じかん！"],
      ["Turn right at the third corner. It's there!", "3つめの かどを みぎに まがって。そこだよ！", "Third corner! Yay, ice cream!", "3つめの かど！ やった、アイス！"],
    ]),
  ], ["We're great treasure hunters!", "ぼくたち、すごい たからさがしの めいじんだね！"]),

  L(238, "kiko", [
    T("Quiz time! What do we have in Japan? Tell me one thing!", "クイズの じかん！ にほんには なにが ある？ ひとつ おしえて！", [
      ["In Japan, we have ramen.", "にほんには ラーメンが あるよ。", "That's right! One point!", "せいかい！ 1てん！"],
      ["In Japan, we have Mount Fuji.", "にほんには ふじさんが あるよ。", "Yes! One point!", "そう！ 1てん！"],
      ["In Japan, we have 〇〇.", "にほんには 〇〇 が あるよ。", "Nice! One point!", "いいね！ 1てん！"],
    ]),
    T("Question two! One rice ball is 200 yen. How much are two?", "だい2もん！ おにぎり 1こは 200えん。2こで いくら？", [
      ["It's 400 yen!", "400えん！", "That's right! Two points!", "せいかい！ 2てん！"],
      ["It's 300 yen!", "300えん！", "Good try! It's 400 yen!", "おしい！ 400えんだよ！"],
    ]),
    T("Question three! You're at a cafe. Order a drink!", "だい3もん！ きみは カフェに いるよ。のみものを ちゅうもんして！", [
      ["I'd like orange juice, please.", "オレンジジュースを ください。", "Perfect order! Three points!", "かんぺきな ちゅうもん！ 3てん！"],
      ["I'd like milk, please.", "ぎゅうにゅうを ください。", "Nice and polite! Three points!", "ていねいだね！ 3てん！"],
    ]),
    T("Question four! Order two rice balls!", "だい4もん！ おにぎりを 2こ ちゅうもんして！", [
      ["I'd like two rice balls, please.", "おにぎりを 2こ ください。", "Perfect! Four points!", "かんぺき！ 4てん！"],
      ["Two rice balls, please!", "おにぎり 2こ、おねがいします！", "Good! Four points!", "いいね！ 4てん！"],
    ]),
    T("Last question! Now you give me a quiz!", "さいごの もんだい！ こんどは きみが クイズを だして！", [
      ["What do we have in Japan?", "にほんには なにが ある？", "In Japan, we have hot springs!", "にほんには おんせんが あるよ！"],
      ["How much are three rice balls?", "おにぎり 3こは いくら？", "Hmm... It's 600 yen!", "うーん… 600えん！"],
    ]),
  ], ["You're the quiz champion!", "クイズの チャンピオンだね！"]),

  L(239, "riko", [
    T("It's rehearsal time! How do you start your speech?", "リハーサルの じかん！ スピーチは どう はじめる？", [
      ["Let me tell you about my hero.", "わたしの ヒーローに ついて はなします。", "Great start!", "いい はじまり！"],
      ["Hello, everyone! Let me tell you about my hero.", "みなさん、こんにちは！ わたしの ヒーローに ついて はなします。", "Nice and loud!", "おおきな こえ！ いいね！"],
    ]),
    T("Who is your hero?", "きみの ヒーローは だれ？", [
      ["My hero is my mom.", "ヒーローは ママ。", "Your mom! Nice!", "ママ！ いいね！"],
      ["My hero is my coach.", "ヒーローは コーチ。", "Your coach! Cool!", "コーチ！ かっこいい！"],
      ["My hero is 〇〇.", "ヒーローは 〇〇。", "Oh, nice!", "いいね！"],
    ]),
    T("Let's try the whole speech! Start!", "スピーチを ぜんぶ やってみよう！ はじめ！", [
      ["Let me tell you about my hero. My hero is my mom.", "わたしの ヒーローに ついて はなします。ヒーローは ママです。", "Good! Keep going!", "いいよ！ つづけて！"],
      ["Let me tell you about my hero. My hero is my coach.", "わたしの ヒーローに ついて はなします。ヒーローは コーチです。", "Good! Keep going!", "いいよ！ つづけて！"],
    ]),
    T("How do you end your speech?", "スピーチの おわりは どう いう？", [
      ["Thank you for listening.", "きいてくれて ありがとう。", "Perfect!", "かんぺき！"],
      ["Thank you for listening, everyone!", "みなさん、きいてくれて ありがとう！", "Wonderful! Clap, clap!", "すばらしい！ パチ パチ！"],
    ]),
    T("Speak slowly and smile. Ready for the stage?", "ゆっくり はなして、にっこり わらってね。ステージの じゅんびは いい？", [
      ["Yes! I'm ready!", "うん！ じゅんび できた！", "Great! Big smile!", "いいね！ にっこり！"],
      ["I'm a little nervous.", "ちょっと どきどきする。", "That's OK! Smile with me!", "だいじょうぶ！ いっしょに にっこり！"],
    ]),
  ], ["You're going to do great!", "きっと うまく いくよ！"]),

  L(240, "birimo", [
    T("Welcome to the show! First, tell us about your hero!", "はっぴょうかいへ ようこそ！ まずは きみの ヒーローを しょうかいして！", [
      ["My hero is my dad. He is brave and kind.", "ヒーローは パパ。ゆうかんで やさしいよ。", "Brave and kind! Cool!", "ゆうかんで やさしい！ かっこいい！"],
      ["My hero is my mom. She helps everyone.", "ヒーローは ママ。みんなを たすけるよ。", "A great mom!", "すてきな ママ！"],
      ["My hero is 〇〇.", "ヒーローは 〇〇。", "Oh, nice!", "いいね！"],
    ]),
    T("What can your hero do?", "きみの ヒーローは なにが できる？", [
      ["He can run fast.", "はやく はしれるよ。", "Zoom! Super fast!", "ビューン！ すごく はやい！"],
      ["She can make great cakes.", "すてきな ケーキが つくれるよ。", "Yum! I want some!", "おいしそう！ たべたい！"],
    ]),
    T("Next, tell us about Japan!", "つぎは にほんの ことを おしえて！", [
      ["In Japan, we have beautiful festivals.", "にほんには きれいな おまつりが あるよ。", "Festivals! Fun!", "おまつり！ たのしい！"],
      ["In Japan, we have delicious sushi.", "にほんには おいしい すしが あるよ。", "Sushi! Yum!", "すし！ おいしそう！"],
      ["In Japan, we have 〇〇.", "にほんには 〇〇 が あるよ。", "Wow! Great!", "わあ！ すごい！"],
    ]),
    T("What can people do at a festival?", "おまつりでは なにが できる？", [
      ["You can enjoy fireworks.", "はなびを たのしめるよ。", "Boom! So pretty!", "ドーン！ きれい！"],
      ["You can eat cotton candy.", "わたあめが たべられるよ。", "Cotton candy! Sweet!", "わたあめ！ あまい！"],
    ]),
    T("Last, tell us about your town!", "さいごに きみの まちの ことを おしえて！", [
      ["We have a big park in our town.", "まちには おおきな こうえんが あるよ。", "A big park! Nice!", "おおきな こうえん！ いいね！"],
      ["We have a nice library in our town.", "まちには すてきな としょかんが あるよ。", "A library! Great!", "としょかん！ いいね！"],
      ["We have 〇〇 in our town.", "まちには 〇〇 が あるよ。", "Oh, nice!", "いいね！"],
    ]),
    T("Where is it?", "それは どこに あるの？", [
      ["It's next to the station.", "えきの となりだよ。", "Next to the station! Easy to find!", "えきの となり！ わかりやすいね！"],
      ["It's between the school and the bank.", "がっこうと ぎんこうの あいだだよ。", "Between the school and the bank! Got it!", "がっこうと ぎんこうの あいだ！ わかった！"],
    ]),
  ], ["What a great show! You did it!", "すてきな はっぴょうかい！ やったね！"]),
];
