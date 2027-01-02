/**
 * run20 A: ワールド13（L361〜390・あさひのみなとまち）の ロールプレイ台本。
 * 小2（4〜6 ターン）。ほとんど 5 ターン、はっぴょう・まとめの L370・L375・L385・L390 は 6 ターン。
 * 相手の セリフの あとに 子どもが こたえ、相手は その こたえに 反応する。
 * 日本語は ひらがな・カタカナ だけ（L1〜400）。
 */
import { L, T, type LessonRolePlay } from "./helpers";

export const WORLD_13: LessonRolePlay[] = [
  L(361, "birimo", [
    T("Look! I found an old map in this book! What do you see?", "みて！ この ほんの なかに ふるい ちずを みつけたよ！ なにが みえる？", [
      ["I see an island!", "しまが みえる！", "Yes! A little island!", "そう！ ちいさな しま！"],
      ["I see a big mountain.", "おおきな やまが みえる。", "Wow! It's very tall!", "わあ！ とても たかいね！"],
      ["I see 〇〇.", "〇〇 が みえる。", "Oh, I see it, too!", "あ、ぼくにも みえる！"],
    ]),
    T("Look at this man in the corner. He's the map maker. What does he have?", "すみの この ひとを みて。ちずを つくる ひとだよ。なにを もってる？", [
      ["He has a long pen.", "ながい ペンを もってるよ。", "Yes! He draws maps with it!", "そう！ それで ちずを かくんだ！"],
      ["He has a big book.", "おおきな ほんを もってるよ。", "Right! It's a map book!", "そのとおり！ ちずの ほんだよ！"],
    ]),
    T("He has a cat, too! What does he like?", "ねこも いるよ！ この ひとは なにが すき？", [
      ["He likes old maps.", "ふるい ちずが すき。", "Me too! Old maps are so cool!", "ぼくも！ ふるい ちずって かっこいい！"],
      ["He likes cats!", "ねこが すき！", "Yes! The cat sits on his map!", "そう！ ねこが ちずの うえに すわってる！"],
    ]),
    T("This is my new map now! Look, there's a harbor. What do you see near it?", "これは もう ぼくの あたらしい ちず！ みて、みなとが あるよ。その ちかくに なにが みえる？", [
      ["I see a ship.", "ふねが みえる。", "Yes! A big white ship!", "そう！ おおきな しろい ふね！"],
      ["I see a lighthouse.", "とうだいが みえる。", "Yes! It's tall and red!", "そう！ たかくて あかいね！"],
    ]),
    T("These places aren't on any map yet. Do you want to go?", "ここは まだ どの ちずにも ないんだ。いって みたい？", [
      ["Yes! Let's go on a journey!", "うん！ たびに でよう！", "Hooray! Pack your bags!", "やったー！ にもつを よういしてね！"],
      ["Yes! I like adventures!", "うん！ ぼうけんが すき！", "Me too! I love adventures!", "ぼくも！ ぼうけん だいすき！"],
    ]),
  ], ["A new journey starts tomorrow!", "あした あたらしい たびが はじまるよ！"]),

  L(362, "haru", [
    T("Look at that big ship! Is that our ship?", "あの おおきな ふねを みて！ あれが ぼくたちの ふね？", [
      ["Yes, it is! It's so big!", "うん、そうだよ！ すごく おおきい！", "Wow! I can't wait!", "わあ！ まちきれない！"],
      ["Yes! Look at the flags!", "うん！ はたを みて！", "They're so colorful!", "カラフルだね！"],
    ]),
    T("Here are our tickets. What time does the ship leave?", "ぼくたちの きっぷだよ。ふねは なんじに でる？", [
      ["The ship leaves at seven.", "ふねは 7じに でるよ。", "Seven? We have ten minutes!", "7じ？ あと 10ぷんだ！"],
      ["At seven! Hurry up!", "7じ！ いそいで！", "OK! Let's run!", "わかった！ はしろう！"],
    ]),
    T("My mom is calling. She wants to know the time. Tell her!", "ママから でんわだ。じかんを しりたいって。おしえて あげて！", [
      ["Hi! The ship leaves at seven!", "もしもし！ ふねは 7じに でます！", "Thanks! Mom says have fun!", "ありがとう！ ママが たのしんでねって！"],
      ["We leave at seven. Don't worry!", "7じに でるよ。しんぱい しないで！", "Thanks! Now she's happy!", "ありがとう！ これで ママも あんしん！"],
    ]),
    T("Look! The captain waves to us! Let's wave back!", "みて！ せんちょうさんが てを ふってる！ ふりかえそう！", [
      ["Good morning, Captain!", "おはようございます、せんちょうさん！", "He's smiling! He's so nice!", "わらってる！ やさしいね！"],
      ["Hello! Hello!", "こんにちは！ こんにちは！", "He waves again! Ha ha!", "また ふって くれた！ あはは！"],
    ]),
    T("The captain calls out. What can we say?", "せんちょうさんが よんでるよ。なんて いおうか？", [
      ["All aboard!", "みんな のって！", "Yes! Up we go!", "よし！ のりこもう！"],
      ["Let's get on!", "のろう！", "OK! Watch your step!", "うん！ あしもとに きを つけて！"],
    ]),
  ], ["Next stop, a new world!", "つぎは、あたらしい せかいへ！"]),

  L(363, "haru", [
    T("I love the sea! The waves are so big today. Do you like the sea?", "ぼく、うみが だいすき！ きょうは なみが おおきいね。きみは うみ すき？", [
      ["Yes! I like the sea, too.", "うん！ わたしも うみが すき。", "Yay! Let's watch the waves!", "やった！ なみを みよう！"],
      ["Yes, I do! It's so blue!", "うん、すき！ とても あおいね！", "Yes! Blue and shiny!", "そう！ あおくて キラキラ！"],
      ["No. I like mountains.", "ううん。やまが すき。", "Mountains are cool, too!", "やまも かっこいいよね！"],
    ]),
    T("Look! A dolphin! It jumps so high! Do you like dolphins?", "みて！ イルカだ！ すごく たかく とぶよ！ イルカ すき？", [
      ["Yes! I love dolphins!", "うん！ イルカ だいすき！", "Me too! It's jumping again!", "ぼくも！ また とんでる！"],
      ["Yes! They're so cute!", "うん！ とても かわいいね！", "Look, there's a baby, too!", "みて、あかちゃんも いるよ！"],
    ]),
    T("The captain wants to know about us. What do I like?", "せんちょうさんが ぼくたちの ことを しりたいって。ぼくは なにが すき？", [
      ["Haru likes the sea.", "ハルは うみが すき。", "That's right! I love the sea!", "そのとおり！ うみが だいすき！"],
      ["Haru likes dolphins!", "ハルは イルカが すき！", "Yes! Dolphins are the best!", "そう！ イルカ さいこう！"],
    ]),
    T("Now tell him about you! What do you like?", "こんどは きみの ことを おしえて あげて！ きみは なにが すき？", [
      ["I like fishing.", "つりが すき。", "Fun! Let's fish from the deck!", "たのしそう！ デッキから つりを しよう！"],
      ["I like swimming.", "すいえいが すき。", "Me too! But not here. The waves are big!", "ぼくも！ でも ここは だめ。なみが おおきいよ！"],
      ["I like 〇〇.", "〇〇 が すき。", "Oh, nice!", "いいね！"],
    ]),
    T("The wind is strong! Hold on to your hat! Do you like the wind?", "かぜが つよい！ ぼうしを おさえて！ きみは かぜ すき？", [
      ["No. I like sunny days.", "ううん。はれの ひが すき。", "Me too! Warm and sunny!", "ぼくも！ あたたかくて はれ！"],
      ["Yes! It's fun!", "うん！ たのしい！", "Ha ha! You're brave!", "あはは！ ゆうきが あるね！"],
    ]),
  ], ["What a fun day on the deck!", "デッキで たのしい 1にちだったね！"]),

  L(364, "riko", [
    T("Look! This is my travel notebook!", "みて！ これは わたしの たびノート！", [
      ["Can I see it?", "みても いい？", "Sure! Here you are.", "もちろん！ はい、どうぞ。"],
      ["Wow! It's so pretty!", "わあ！ とても かわいい！", "Thanks! I put stickers on it!", "ありがとう！ シールを はったの！"],
    ]),
    T("This page is about the dolphins. What do you see?", "この ページは イルカの こと。なにが みえる？", [
      ["I see a dolphin!", "イルカが みえる！", "Yes! I drew it yesterday!", "そう！ きのう かいたの！"],
      ["I see the sea.", "うみが みえる。", "Yes! I used blue pencils!", "そう！ あおい いろえんぴつを つかったの！"],
    ]),
    T("Let's play reporter! Tell the camera about me. What do I have?", "レポーターごっこを しよう！ カメラに わたしの ことを つたえて。わたしは なにを もってる？", [
      ["She has a notebook.", "ノートを もってるよ。", "Yes! A blue one!", "そう！ あおい ノート！"],
      ["She has colored pencils.", "いろえんぴつを もってるよ。", "That's right! Twelve colors!", "そのとおり！ 12しょく！"],
    ]),
    T("Good! And what do I draw?", "いいね！ じゃあ、わたしは なにを かく？", [
      ["She draws dolphins.", "イルカを かくよ。", "Yes! Dolphins are my favorite!", "そう！ イルカが いちばん すき！"],
      ["She draws pictures every day.", "まいにち えを かくよ。", "That's right! Every day!", "そのとおり！ まいにち！"],
    ]),
    T("I have an extra notebook. Do you want it?", "ノートが もう 1さつ あるの。ほしい？", [
      ["Yes, please! Thank you!", "うん、ほしい！ ありがとう！", "Here you are! Let's draw together!", "はい、どうぞ！ いっしょに かこう！"],
      ["Yes! I want to draw, too!", "うん！ わたしも かきたい！", "Great! Here's a pencil!", "いいね！ はい、えんぴつ！"],
    ]),
  ], ["Let's fill our notebooks with fun!", "ノートを たのしい ことで いっぱいに しようね！"]),

  L(365, "haru", [
    T("Let's pretend. I'm a harbor worker now. Hello! Welcome to Sunrise Harbor!", "ごっこあそびを しよう。ぼくは みなとで はたらく ひと。こんにちは！ あさひのみなとまちへ ようこそ！", [
      ["Hello! Nice to meet you.", "こんにちは！ はじめまして。", "Nice to meet you, too!", "こちらこそ、はじめまして！"],
      ["Thank you! It's a pretty town!", "ありがとう！ きれいな まちですね！", "Thanks! We have a big lighthouse!", "ありがとう！ おおきな とうだいが あるんだよ！"],
    ]),
    T("Who are your friends? Please tell me.", "きみの なかまは だれ？ おしえて。", [
      ["This is Kiko. She likes fish.", "こちらは キコ。さかなが すきなの。", "Fish? We have lots of fish here!", "さかな？ ここには さかなが いっぱい あるよ！"],
      ["This is Riko. She has a notebook.", "こちらは リコ。ノートを もってるよ。", "A notebook? Great for a trip!", "ノート？ たびに ぴったりだね！"],
    ]),
    T("And who is this little one?", "じゃあ、この ちいさな こは だれ？", [
      ["This is Birimo. He likes maps.", "こちらは ビリモ。ちずが すきなの。", "Maps? I have one, too!", "ちず？ ぼくも もってるよ！"],
      ["This is Birimo. He loves adventures.", "こちらは ビリモ。ぼうけんが だいすきなの。", "Adventures! How exciting!", "ぼうけん！ わくわくするね！"],
    ]),
    T("Is there anyone else?", "ほかにも だれか いる？", [
      ["This is Ms. Emma. She has a big bag.", "こちらは エマせんせい。おおきな かばんを もってるよ。", "Wow! A big bag for a big trip!", "わあ！ ながい たびの ための おおきな かばん！"],
      ["And me! I like the sea.", "それと わたし！ うみが すき。", "The sea is beautiful here!", "ここの うみは きれいだよ！"],
    ]),
    T("Nice to meet you all! How can I help you?", "みんな、はじめまして！ なにか おてつだい できる？", [
      ["We have a map. Can you help us?", "ちずが あるの。てつだって くれる？", "Of course! Let's start at the lighthouse!", "もちろん！ とうだいから はじめよう！"],
      ["Where is the lighthouse?", "とうだいは どこ？", "It's over there! Let's go!", "あそこだよ！ いこう！"],
    ]),
  ], ["Welcome to our town! Have a fun trip!", "ぼくたちの まちへ ようこそ！ たのしい たびを してね！"]),

  L(366, "riko", [
    T("Let's look at family photos! Who is this in your photo?", "かぞくの しゃしんを みせあおう！ きみの しゃしんの この ひとは だれ？", [
      ["This is my brother.", "これは わたしの おにいちゃん。", "Oh, he looks kind!", "わあ、やさしそう！"],
      ["This is my sister.", "これは わたしの おねえちゃん。", "Oh, she looks nice!", "わあ、すてきな ひと！"],
      ["This is my dad.", "これは わたしの パパ。", "He looks tall!", "せが たかそう！"],
    ]),
    T("Tell me more! What does your family do on weekends?", "もっと おしえて！ きみの かぞくは しゅうまつに なにを する？", [
      ["My brother plays the guitar.", "おにいちゃんは ギターを ひくよ。", "Cool! I love guitar music!", "かっこいい！ ギターの おんがく だいすき！"],
      ["My sister plays tennis.", "おねえちゃんは テニスを するよ。", "Wow! She's sporty!", "わあ！ スポーツが とくいなんだね！"],
      ["My mom washes the car.", "ママは くるまを あらうよ。", "How nice! A shiny car!", "すてき！ ピカピカの くるま！"],
    ]),
    T("Here's my photo. Now you ask me!", "これが わたしの しゃしん。こんどは きみが きいてみて！", [
      ["Who is this?", "これは だれ？", "This is my brother. He plays the piano.", "これは わたしの おにいちゃん。ピアノを ひくの。"],
      ["Who is this with the dog?", "いぬと いっしょの この ひとは だれ？", "That's my grandpa. He walks the dog every day.", "それは おじいちゃん。まいにち いぬの さんぽを するの。"],
    ]),
    T("My brother plays the piano every night. Do you play music?", "おにいちゃんは まいばん ピアノを ひくの。きみは おんがくを する？", [
      ["Yes! I play the recorder.", "うん！ リコーダーを ふくよ。", "Nice! Let's play together!", "いいね！ いっしょに えんそうしよう！"],
      ["No. I like listening.", "ううん。きくのが すき。", "Me too! Music is fun!", "わたしも！ おんがくって たのしい！"],
    ]),
    T("Who else is in your family? Tell me one more!", "かぞくに ほかには だれが いる？ もう ひとり おしえて！", [
      ["My uncle plays soccer.", "おじさんは サッカーを するよ。", "Cool! Soccer is fun!", "かっこいい！ サッカー たのしいよね！"],
      ["This is my grandma. She bakes cookies.", "これは おばあちゃん。クッキーを やくよ。", "Yum! I love cookies!", "おいしそう！ クッキー だいすき！"],
    ]),
  ], ["Families are so fun! Thanks for showing me!", "かぞくって たのしいね！ みせて くれて ありがとう！"]),

  L(367, "kiko", [
    T("Look at all the birds! My grandma watches birds every morning. Cool, right?", "とりが いっぱい！ わたしの おばあちゃんは まいあさ とりを みるの。すごいでしょ？", [
      ["That's cool!", "すごいね！", "Thanks! She knows all their names!", "ありがとう！ おばあちゃんは とりの なまえを ぜんぶ しってるの！"],
      ["Wow! What birds?", "わあ！ どんな とり？", "Seagulls, sparrows and more!", "カモメに スズメ、ほかにも いろいろ！"],
    ]),
    T("She teaches me their names. That one is a seagull. Do you know any birds?", "おばあちゃんが なまえを おしえて くれるの。あれは カモメ。きみは とりを しってる？", [
      ["Yes! I know crows.", "うん！ カラスを しってるよ。", "Crows are smart!", "カラスって かしこいよね！"],
      ["No. Teach me, please!", "ううん。おしえて！", "OK! That small brown one is a sparrow!", "いいよ！ あの ちいさい ちゃいろの とりは スズメ！"],
    ]),
    T("Tell me about a grandma you know! What does she like to do?", "しって いる おばあちゃんの ことを おしえて！ なにを するのが すき？", [
      ["My grandma watches birds, too!", "わたしの おばあちゃんも とりを みるよ！", "Really? Just like my grandma!", "ほんとう？ わたしの おばあちゃんと おなじ！"],
      ["My grandma watches TV.", "わたしの おばあちゃんは テレビを みるよ。", "Ha ha! Mine watches TV, too!", "あはは！ わたしの おばあちゃんも テレビを みるよ！"],
      ["My grandma likes gardening.", "わたしの おばあちゃんは にわしごとが すき。", "Oh, nice! Flowers are pretty!", "いいね！ おはなって きれい！"],
    ]),
    T("And a grandpa you know? What does he like?", "じゃあ、おじいちゃんは？ なにが すき？", [
      ["My grandpa likes fishing.", "おじいちゃんは つりが すき。", "My grandpa goes fishing, too!", "わたしの おじいちゃんも つりに いくよ！"],
      ["My grandpa likes music.", "おじいちゃんは おんがくが すき。", "Fun! Music makes us happy!", "いいね！ おんがくって たのしく なるよね！"],
      ["My grandpa likes 〇〇.", "おじいちゃんは 〇〇 が すき。", "That's cool!", "すてきだね！"],
    ]),
    T("Oh no! That seagull wants Birimo's sandwich! What do we do?", "たいへん！ あの カモメが ビリモの サンドイッチを ねらってる！ どう しよう？", [
      ["Hold it up high!", "たかく もちあげて！", "Yes! Birimo holds it up! Go away, seagull!", "うん！ ビリモが もちあげたよ！ あっちへ いって、カモメさん！"],
      ["Let's run!", "にげよう！", "Ha ha! Run, run!", "あはは！ はしれ、はしれ！"],
    ]),
  ], ["Phew! Birimo's sandwich is safe! Birds are fun to watch!", "ふう！ サンドイッチは ぶじ！ とりを みるのって たのしいね！"]),

  L(368, "birimo", [
    T("Help! There's a spider on the wall!", "たすけて！ かべに クモが いる！", [
      ["Don't worry. It's small.", "だいじょうぶ。ちいさいよ。", "Really? But it has eight legs!", "ほんとう？ でも あしが 8ほんも あるよ！"],
      ["Don't worry! I'll help.", "だいじょうぶ！ たすけるよ。", "Thank you! You're brave!", "ありがとう！ ゆうきが あるね！"],
    ]),
    T("I'm under the blanket! Do you like spiders?", "ぼく、もうふの なかに いるよ！ きみは クモ すき？", [
      ["No. I don't like spiders.", "ううん。クモは すきじゃない。", "See? They're scary!", "でしょ？ こわいよね！"],
      ["Yes! They're cool!", "うん！ かっこいい！", "Cool? Not for me!", "かっこいい？ ぼくは むり！"],
    ]),
    T("Look at the inn's cat! He's hiding under the bed! Why?", "やどの ねこを みて！ ベッドの したに かくれてる！ どうして？", [
      ["Because he doesn't like spiders!", "クモが すきじゃないから！", "Ha ha! Just like me!", "あはは！ ぼくと おなじ！"],
      ["Because he's scared!", "こわいから！", "Me too! So scared!", "ぼくも！ すごく こわい！"],
    ]),
    T("What don't you like? Tell me!", "きみは なにが にがて？ おしえて！", [
      ["I don't like green peppers.", "ピーマンが すきじゃない。", "Me neither! Yuck!", "ぼくも！ うえー！"],
      ["I don't like thunder.", "かみなりが すきじゃない。", "Thunder is so loud!", "かみなりって すごい おとだよね！"],
      ["I don't like 〇〇.", "〇〇 が すきじゃない。", "Oh, I see!", "そうなんだ！"],
    ]),
    T("Oh! The spider is going out the window! Bye-bye, spider!", "あっ！ クモが まどから でて いくよ！ バイバイ、クモさん！", [
      ["Bye-bye, little spider!", "バイバイ、ちいさな クモさん！", "Phew! Thank you, everyone!", "ふう！ みんな、ありがとう！"],
      ["Goodbye! Don't come back!", "さようなら！ もう こないでね！", "Ha ha! Yes, don't come back!", "あはは！ そう、もう こないで！"],
    ]),
  ], ["Thank you! I can sleep now. Good night!", "ありがとう！ これで ねむれるよ。おやすみ！"]),

  L(369, "riko", [
    T("So many cats! This is the owner's cat cafe. Does the owner like cats?", "ねこが いっぱい！ ここは おみせの ひとの ねこカフェ。おみせの ひとは ねこが すきかな？", [
      ["Yes, she does!", "うん、すきだよ！", "Right! She has twelve cats here!", "そのとおり！ ここに 12ひきも いるの！"],
      ["Of course! Look at all the cats!", "もちろん！ ねこが こんなに いるもん！", "Yes! Twelve cats!", "そう！ 12ひき！"],
    ]),
    T("Look at that big cat. Does he drink milk?", "あの おおきな ねこを みて。ミルクを のむかな？", [
      ["No, he doesn't.", "ううん、のまないよ。", "Right. He drinks water. Milk isn't good for cats.", "そのとおり。みずを のむの。ミルクは ねこに よくないの。"],
      ["I don't know. Does he?", "わからない。のむの？", "No, he doesn't. He drinks water!", "ううん、のまないの。みずを のむのよ！"],
    ]),
    T("This kitten has a ball! Now you ask me!", "この こねこ、ボールを もってる！ こんどは きみが きいてみて！", [
      ["Does she like toys?", "この こは おもちゃが すき？", "Yes, she does! She plays all day!", "うん、すきよ！ いちにちじゅう あそんでるの！"],
      ["Does she like the ball?", "この こは ボールが すき？", "Yes, she does! Look, she's rolling it!", "うん、すきよ！ みて、ころがしてる！"],
    ]),
    T("There's a black cat on the shelf. Ask me about him!", "たなの うえに くろい ねこが いるよ。あの こに ついて きいてみて！", [
      ["Does he like fish?", "あの こは さかなが すき？", "Yes, he does! He loves fish!", "うん、すきよ！ さかなが だいすきなの！"],
      ["Does he sleep a lot?", "あの こは よく ねるの？", "Yes, he does! He sleeps all day!", "うん、そうなの！ いちにちじゅう ねてるの！"],
    ]),
    T("Do you like cats?", "きみは ねこ すき？", [
      ["Yes! I like kittens.", "うん！ こねこが すき。", "Me too! They're so soft!", "わたしも！ ふわふわよね！"],
      ["Yes, I do! They're cute!", "うん、すき！ かわいいもん！", "Let's pet them gently!", "やさしく なでようね！"],
      ["No. I like dogs.", "ううん。いぬが すき。", "Dogs are cute, too!", "いぬも かわいいよね！"],
    ]),
  ], ["Bye-bye, kitties! See you next time!", "バイバイ、ねこちゃんたち！ また ね！"]),

  L(370, "kiko", [
    T("Poster time! Who is on your poster?", "ポスターの じかん！ きみの ポスターには だれが いる？", [
      ["This is my dad.", "これは わたしの おとうさん。", "He looks fun!", "たのしそうな ひと！"],
      ["This is my mom.", "これは わたしの おかあさん。", "She has a nice smile!", "すてきな えがお！"],
      ["This is my 〇〇.", "これは わたしの 〇〇。", "Oh, nice!", "いいね！"],
    ]),
    T("Tell me about a dad! Real or pretend is OK. What does he do at home?", "おとうさんの ことを おしえて！ ほんとうでも ごっこでも いいよ。いえで なにを する？", [
      ["He cooks dinner.", "ばんごはんを つくるよ。", "Yum! I love dinner time!", "おいしそう！ ばんごはんの じかん だいすき！"],
      ["He cooks curry on Sundays.", "にちようびに カレーを つくるよ。", "Curry! My favorite!", "カレー！ だいすき！"],
      ["He washes the dishes.", "おさらを あらうよ。", "What a nice dad!", "すてきな おとうさん！"],
    ]),
    T("Now tell me about a mom! What doesn't she like?", "こんどは おかあさんの ことを おしえて！ おかあさんの にがてな ものは？", [
      ["She doesn't like tomatoes.", "トマトが すきじゃないの。", "Ha ha! Lots of kids don't!", "あはは！ こどもにも おおいよね！"],
      ["She doesn't like spiders.", "クモが すきじゃないの。", "Me neither! Spiders are scary!", "わたしも！ クモって こわい！"],
      ["She doesn't like rainy days.", "あめの ひが すきじゃないの。", "Oh, I see!", "そうなんだ！"],
    ]),
    T("Does your dad cook every day?", "おとうさんは まいにち りょうりを する？", [
      ["Yes, he does.", "うん、するよ。", "Wow! He's a great cook!", "わあ！ りょうりの めいじんだね！"],
      ["No, he doesn't. Mom cooks, too.", "ううん、しないよ。おかあさんも つくるよ。", "Oh, they take turns!", "そっか、こうたいで つくるんだね！"],
    ]),
    T("My poster is about my grandma! Now you ask me!", "わたしの ポスターは おばあちゃんの こと！ こんどは きみが きいてみて！", [
      ["What does she cook?", "おばあちゃんは なにを つくるの？", "She cooks fish soup. Yum!", "さかなの スープを つくるの。おいしいよ！"],
      ["Does she like fish?", "おばあちゃんは さかなが すき？", "Yes, she does! Just like me!", "うん、すきよ！ わたしと おなじ！"],
    ]),
    T("Let's practice the ending! What do you say to everyone?", "おわりの ことばを れんしゅうしよう！ みんなに なんて いう？", [
      ["Thank you for listening!", "きいて くれて ありがとう！", "Perfect! Big clap!", "ばっちり！ おおきな はくしゅ！"],
      ["That's my family!", "これが わたしの かぞく！", "Great poster! Clap, clap!", "すてきな ポスター！ パチパチ！"],
    ]),
  ], ["Your poster is wonderful! Let's put it on the wall!", "きみの ポスター、すばらしい！ かべに はろう！"]),

  L(371, "haru", [
    T("Good morning! I always brush my teeth after breakfast. What about you?", "おはよう！ ぼくは いつも あさごはんの あとに はを みがくよ。きみは？", [
      ["Me too. I always brush my teeth.", "わたしも。いつも はを みがくよ。", "Great! Clean teeth!", "いいね！ ピカピカの は！"],
      ["I always wash my face first.", "わたしは いつも さいしょに かおを あらうよ。", "Good! Splash, splash!", "いいね！ パシャパシャ！"],
    ]),
    T("What do you usually eat for breakfast?", "あさごはんは たいてい なにを たべる？", [
      ["I usually eat rice.", "たいてい ごはんを たべるよ。", "Me too! Rice gives me energy!", "ぼくも！ ごはんで げんきが でるよ！"],
      ["I usually eat toast.", "たいてい トーストを たべるよ。", "Toast is yummy!", "トースト、おいしいよね！"],
      ["I usually eat 〇〇.", "たいてい 〇〇 を たべるよ。", "Oh, nice!", "いいね！"],
    ]),
    T("I wash my face with cold water. Do you?", "ぼくは つめたい みずで かおを あらうよ。きみも？", [
      ["Me too. It wakes me up!", "わたしも。めが さめるよね！", "Yes! Cold water is great!", "そう！ つめたい みずは さいこう！"],
      ["No. I use warm water.", "ううん。あたたかい みずを つかうよ。", "Warm water is nice, too!", "あたたかい みずも いいね！"],
    ]),
    T("Where's my towel? I can't find it!", "ぼくの タオルは どこ？ みつからない！", [
      ["It's on the bed!", "ベッドの うえに あるよ！", "Oh, there it is! Thanks!", "あ、あった！ ありがとう！"],
      ["It's under your bag.", "かばんの したに あるよ。", "Oh! Thank you!", "あっ！ ありがとう！"],
    ]),
    T("Let's get ready! What do you always take with you?", "じゅんびしよう！ きみは いつも なにを もって いく？", [
      ["I always take my hat.", "いつも ぼうしを もって いくよ。", "Good idea! It's sunny!", "いい かんがえ！ はれて いるもんね！"],
      ["I always take a water bottle.", "いつも すいとうを もって いくよ。", "Smart! Let's drink a lot!", "かしこい！ たくさん のもうね！"],
    ]),
  ], ["We're ready! Let's go out!", "じゅんび できた！ でかけよう！"]),

  L(372, "riko", [
    T("Let's pretend. I'm a student here. I sometimes forget my hat!", "ごっこあそびを しよう。わたしは この がっこうの せいと。ときどき ぼうしを わすれちゃうの！", [
      ["Really? Me too!", "ほんとう？ わたしも！", "Ha ha! We're the same!", "あはは！ おなじだね！"],
      ["Oh no! I never forget my hat.", "あらら！ わたしは ぼうしを ぜったい わすれないよ。", "Wow! You're so careful!", "わあ！ しっかり してるね！"],
    ]),
    T("What do you sometimes forget?", "きみは ときどき なにを わすれる？", [
      ["I sometimes forget my water bottle.", "ときどき すいとうを わすれるよ。", "Oh no! You get thirsty!", "たいへん！ のどが かわいちゃう！"],
      ["I sometimes forget my homework.", "ときどき しゅくだいを わすれるよ。", "Oops! Your teacher is surprised!", "あらら！ せんせいが びっくりだね！"],
      ["I sometimes forget 〇〇.", "ときどき 〇〇 を わすれるよ。", "Oh, I see!", "そうなんだ！"],
    ]),
    T("I never forget my notebook. It's very important to me. What do you never forget?", "わたしは ノートを ぜったい わすれないの。とても だいじだから。きみが ぜったい わすれない ものは？", [
      ["I never forget my school bag.", "ランドセルは ぜったい わすれないよ。", "Good! You need it!", "いいね！ ひつようだもんね！"],
      ["I never forget my lunch.", "おべんとうは ぜったい わすれないよ。", "Ha ha! Food is important!", "あはは！ たべものは だいじ！"],
    ]),
    T("I never eat breakfast in bed. Do you?", "わたしは ベッドで あさごはんを ぜったい たべないの。きみは？", [
      ["No! I never eat in bed.", "ううん！ ベッドでは ぜったい たべないよ。", "Me neither! Crumbs everywhere!", "わたしも！ パンくずだらけに なるもんね！"],
      ["Yes! I sometimes do it on Sundays.", "うん！ にちようびに ときどき するよ。", "Wow, lucky you!", "わあ、いいなあ！"],
    ]),
    T("Birimo often hurries in the morning. Do you hurry, too?", "ビリモは あさ よく いそいでるの。きみも いそぐ？", [
      ["Yes! I sometimes wake up late.", "うん！ ときどき ねぼうするよ。", "Hurry, hurry! Ha ha!", "いそげ、いそげ！ あはは！"],
      ["No. I never wake up late.", "ううん。ねぼうは ぜったい しないよ。", "Wow! You're an early bird!", "わあ！ はやおきさんだね！"],
    ]),
  ], ["Let's all remember our hats!", "みんな、ぼうしを わすれないようにね！"]),

  L(373, "kiko", [
    T("This bread is so good! The baker next door makes it. Do you like bread?", "この パン、すごく おいしい！ となりの パンやさんが つくってるの。きみは パン すき？", [
      ["Yes! I love bread!", "うん！ パン だいすき！", "Me too! It's still warm!", "わたしも！ まだ あたたかいよ！"],
      ["Yes, I do! It's so soft!", "うん、すき！ とても ふわふわ！", "Yes! Soft and yummy!", "そう！ ふわふわで おいしい！"],
    ]),
    T("She makes bread every morning. Now you ask me!", "パンやさんは まいあさ パンを つくるの。こんどは きみが きいてみて！", [
      ["What time does she get up?", "パンやさんは なんじに おきるの？", "Good question! Listen!", "いい しつもん！ きいてね！"],
      ["What time does she make bread?", "パンやさんは なんじに パンを つくるの？", "First, she gets up early. Listen!", "まず、とても はやおき なの。きいてね！"],
    ]),
    T("She gets up at four in the morning!", "パンやさんは あさの 4じに おきるの！", [
      ["That's early!", "はやいね！", "Yes! Very early!", "そう！ とっても はやいの！"],
      ["Wow! I'm still sleeping then!", "わあ！ その じかん、わたしは まだ ねてる！", "Ha ha! Me too!", "あはは！ わたしも！"],
    ]),
    T("What time do you get up?", "きみは なんじに おきる？", [
      ["I get up at seven.", "7じに おきるよ。", "Seven is good!", "7じは いいね！"],
      ["I get up at six thirty.", "6じ30ぷんに おきるよ。", "Oh, that's early, too!", "わあ、それも はやいね！"],
    ]),
    T("Let's tell everyone about the baker! What time does she get up?", "みんなに パンやさんの ことを つたえよう！ パンやさんは なんじに おきる？", [
      ["She gets up at four.", "4じに おきるよ。", "Right! Four o'clock!", "そのとおり！ 4じ！"],
      ["At four! That's early!", "4じ！ はやいね！", "Yes! Thank you for the bread!", "そう！ パンを ありがとう！"],
    ]),
  ], ["The bread is yummy! Let's eat!", "パン、おいしいね！ たべよう！"]),

  L(374, "haru", [
    T("School is over! What do you do after school?", "がっこうが おわった！ きみは ほうかごに なにを する？", [
      ["I play soccer after school.", "ほうかごは サッカーを するよ。", "Cool! I play soccer, too!", "かっこいい！ ぼくも サッカーを するよ！"],
      ["I read books after school.", "ほうかごは ほんを よむよ。", "Nice! Reading is fun!", "いいね！ どくしょって たのしい！"],
    ]),
    T("Now you ask me!", "こんどは きみが きいてみて！", [
      ["What about you?", "あなたは？", "I go to the park! I play tag there.", "ぼくは こうえんに いくよ！ そこで おにごっこを するんだ。"],
      ["What do you do after school?", "ほうかごに なにを するの？", "I go to the park! I play tag!", "こうえんに いくよ！ おにごっこを するんだ！"],
    ]),
    T("Look at that girl with books. What does she do after school?", "ほんを もった あの おんなのこを みて。ほうかごに なにを するのかな？", [
      ["She studies after school.", "ほうかごは べんきょうするよ。", "Yes! She likes math!", "そう！ さんすうが すきなんだって！"],
      ["She studies math.", "さんすうを べんきょうするよ。", "Right! She's good at it!", "そのとおり！ とくいなんだって！"],
    ]),
    T("And that boy has a big ball. What does he do after school?", "それから あの おとこのこは おおきな ボールを もってる。ほうかごに なにを するのかな？", [
      ["He plays soccer.", "サッカーを するよ。", "Yes! On Mondays and Fridays!", "そう！ げつようびと きんようび！"],
      ["He plays basketball.", "バスケットボールを するよ。", "Good guess! But it's a soccer ball!", "いい よそう！ でも サッカーボールだよ！"],
    ]),
    T("I do my homework after school, too. Do you do homework?", "ぼくは ほうかごに しゅくだいも するよ。きみは しゅくだいを する？", [
      ["Yes. I do my homework after school.", "うん。ほうかごに しゅくだいを するよ。", "Great! Then we can play!", "いいね！ それから あそべるね！"],
      ["Yes! Then I play games.", "うん！ それから ゲームを するよ。", "Ha ha! Me too!", "あはは！ ぼくも！"],
    ]),
  ], ["After school is fun time! Let's play!", "ほうかごは たのしい じかん！ あそぼう！"]),

  L(375, "riko", [
    T("Camera on! Let's make a day-in-my-life video. What time do you usually get up?", "カメラ スタート！ じぶんの 1にちの ビデオを つくろう。きみは たいてい なんじに おきる？", [
      ["I usually get up at seven.", "たいてい 7じに おきるよ。", "Nice! That's a good time!", "いいね！ ちょうど いい じかん！"],
      ["I usually get up at six thirty.", "たいてい 6じ30ぷんに おきるよ。", "Wow! Early!", "わあ！ はやい！"],
    ]),
    T("What do you always do in the morning?", "あさ いつも なにを する？", [
      ["I always eat breakfast with my family.", "いつも かぞくと あさごはんを たべるよ。", "How nice! Breakfast together!", "すてき！ みんなで あさごはん！"],
      ["I always brush my teeth.", "いつも はを みがくよ。", "Good! Clean teeth!", "いいね！ ピカピカの は！"],
      ["I always walk my dog.", "いつも いぬの さんぽを するよ。", "Fun! Your dog is happy!", "たのしそう！ いぬも うれしいね！"],
    ]),
    T("What do you do after school?", "ほうかごは なにを する？", [
      ["I play with my friends.", "ともだちと あそぶよ。", "Fun! What a nice day!", "たのしそう！ いい 1にちだね！"],
      ["I study and play the piano.", "べんきょうと ピアノを するよ。", "Nice! Piano is fun!", "いいね！ ピアノ たのしいよね！"],
    ]),
    T("Do you read before bed?", "ねる まえに ほんを よむ？", [
      ["I sometimes read before bed.", "ときどき ねる まえに よむよ。", "Me too! Picture books are the best!", "わたしも！ えほんは さいこう！"],
      ["Yes! I always read before bed.", "うん！ いつも ねる まえに よむよ。", "Wow! Great habit!", "わあ！ いい しゅうかんだね！"],
      ["No. I sometimes draw pictures.", "ううん。ときどき えを かくよ。", "Fun! I like drawing, too!", "たのしそう！ わたしも えを かくのが すき！"],
    ]),
    T("What time do you go to bed?", "なんじに ねる？", [
      ["I go to bed at nine.", "9じに ねるよ。", "Good! Sleep is important!", "いいね！ ねむるのは だいじ！"],
      ["At eight thirty.", "8じ30ぷん。", "Early! Good for you!", "はやいね！ えらい！"],
    ]),
    T("That's the end of the video! What do you say to the camera?", "ビデオは これで おしまい！ カメラに なんて いう？", [
      ["Thank you for watching!", "みて くれて ありがとう！", "Perfect! Video done!", "ばっちり！ ビデオ かんせい！"],
      ["Bye! See you!", "バイバイ！ またね！", "Ha ha! Bye-bye!", "あはは！ バイバイ！"],
    ]),
  ], ["Great video! Let's watch it together!", "すてきな ビデオ！ いっしょに みよう！"]),

  L(376, "kiko", [
    T("Look! The boats are coming back! Look at that man. Now you ask me!", "みて！ ふねが かえって きたよ！ あの おとこの ひとを みて。こんどは きみが きいてみて！", [
      ["What does he do?", "あの ひとの しごとは なに？", "He's a fisher. He catches fish every morning.", "りょうしさんだよ。まいあさ さかなを とるの。"],
      ["Who is he?", "あの ひとは だれ？", "He's a fisher. He catches fish!", "りょうしさんだよ。さかなを とるの！"],
    ]),
    T("He uses a big net. Look at that woman on the boat. What does she do?", "おおきな あみを つかうんだよ。ふねの うえの あの おんなの ひとを みて。あの ひとの しごとは なに？", [
      ["She drives the boat.", "ふねを うんてんしてるよ。", "Yes! She's the captain!", "そう！ せんちょうさんなの！"],
      ["She's the captain! Her job looks fun!", "せんちょうさんだ！ たのしそうな しごと！", "Yes! I want to drive a boat, too!", "そう！ わたしも ふねを うんてんしたい！"],
    ]),
    T("Look at that man in the white hat. He cooks fish for people. What's his job?", "しろい ぼうしの あの おとこの ひとを みて。みんなに さかなりょうりを つくるの。しごとは なに？", [
      ["He's a cook!", "コックさんだ！", "That's right! It smells good!", "そのとおり！ いい におい！"],
      ["He's a chef!", "シェフだ！", "Yes! A great chef!", "そう！ すごい シェフ！"],
    ]),
    T("Ask me about that man with the hammer!", "かなづちを もった あの ひとに ついて きいてみて！", [
      ["What does he do?", "あの ひとの しごとは なに？", "He fixes boats! Look at the hammer!", "ふねを なおすの！ かなづちを みて！"],
      ["What's his job?", "あの ひとの しごとは？", "He fixes boats! Bang, bang!", "ふねを なおすの！ トン、トン！"],
    ]),
    T("What job do you like?", "どの しごとが すき？", [
      ["I like the captain's job. Her job looks fun!", "せんちょうさんの しごとが すき。たのしそう！", "Yes! Driving boats is cool!", "そう！ ふねの うんてんって かっこいい！"],
      ["I like the cook's job.", "コックさんの しごとが すき。", "Yum! Cooking is fun!", "おいしそう！ りょうりって たのしいよね！"],
      ["I like the fisher's job.", "りょうしさんの しごとが すき。", "Me too! Big fish!", "わたしも！ おおきな さかな！"],
    ]),
  ], ["Harbor jobs are so cool!", "みなとの しごとって かっこいいね！"]),

  L(377, "kiko", [
    T("Let's play bakery! I'm the baker today. Hello! Can I help you?", "パンやさんごっこを しよう！ きょうは わたしが パンやさん。いらっしゃいませ！ なにに しますか？", [
      ["A melon bun, please.", "メロンパンを ください。", "Sure! Here you are!", "はい！ どうぞ！"],
      ["Two rolls, please.", "ロールパンを ふたつ ください。", "OK! Here you are!", "かしこまりました！ どうぞ！"],
    ]),
    T("Now switch! You're the baker. I'm a customer. Hello!", "こんどは こうたい！ きみが パンやさん。わたしは おきゃくさん。こんにちは！", [
      ["Hello! Can I help you?", "いらっしゃいませ！ なにに しますか？", "Yes! A croissant, please!", "はい！ クロワッサンを ください！"],
      ["Good morning! Can I help you?", "おはようございます！ なにに しますか？", "Yes! Two rolls, please!", "はい！ ロールパンを ふたつ ください！"],
    ]),
    T("Here's the money. Thank you!", "はい、おかね。ありがとう！", [
      ["You're welcome! Have a nice day!", "どういたしまして！ よい 1にちを！", "You too!", "あなたもね！"],
      ["You're welcome! See you next time!", "どういたしまして！ また きてね！", "I will! Yum!", "うん、くるね！ おいしそう！"],
    ]),
    T("That was fun! Look at that lady in the apron. Now you ask me!", "たのしかった！ あの エプロンの おんなの ひとを みて。こんどは きみが きいてみて！", [
      ["Where does she work?", "あの ひとは どこで はたらいてるの？", "She works at the bakery!", "パンやさんで はたらいてるよ！"],
      ["What does she do?", "あの ひとの しごとは なに？", "She makes bread every morning!", "まいあさ パンを つくるの！"],
    ]),
    T("That man has many letters. Where does he work?", "あの おとこの ひとは てがみを たくさん もってる。どこで はたらいてるかな？", [
      ["He works at the post office.", "ゆうびんきょくで はたらいてるよ。", "That's right!", "そのとおり！"],
      ["At the post office!", "ゆうびんきょく！", "Yes! He brings letters!", "そう！ てがみを とどけるの！"],
    ]),
  ], ["Our bakery is open! Bread for everyone!", "パンやさん、かいてん！ みんなに パンを どうぞ！"]),

  L(378, "haru", [
    T("Look! That man fixes boats. This boat has a hole!", "みて！ あの ひとは ふねを なおすんだ。この ふねには あなが あいてる！", [
      ["Oh no! A big hole!", "たいへん！ おおきな あな！", "Don't worry! He can fix it!", "だいじょうぶ！ あの ひとが なおせるよ！"],
      ["Wow! He fixes boats!", "わあ！ ふねを なおすんだね！", "Yes! He's very good!", "そう！ とても じょうずなんだ！"],
    ]),
    T("He has many tools. What does he use?", "どうぐが たくさん あるね。なにを つかうのかな？", [
      ["He uses a hammer.", "かなづちを つかうよ。", "Yes! Tap, tap!", "そう！ トン、トン！"],
      ["He uses a big brush.", "おおきな はけを つかうよ。", "Yes! For the paint!", "そう！ ペンキを ぬるんだね！"],
    ]),
    T("Look at this long tool. Now you ask me!", "この ながい どうぐを みて。こんどは きみが きいてみて！", [
      ["What's this called?", "これは なんて いうの？", "It's a saw. It cuts wood.", "のこぎりだよ。きを きるんだ。"],
      ["What's that?", "あれ なに？", "It's a saw! Be careful!", "のこぎりだよ！ きを つけて！"],
    ]),
    T("Does he make boats?", "あの ひとは ふねを つくるの？", [
      ["No, he doesn't. He fixes them.", "ううん。なおすんだよ。", "That's right! Old boats look new!", "そのとおり！ ふるい ふねが あたらしく なるね！"],
      ["No! He fixes boats.", "ううん！ ふねを なおすんだよ。", "Right! He's a boat doctor!", "そう！ ふねの おいしゃさんだね！"],
    ]),
    T("I'll write it in my notebook! What does he do?", "ノートに かいて おくね！ あの ひとは なにを する ひと？", [
      ["He fixes boats. He uses a hammer.", "ふねを なおす。かなづちを つかう。", "Perfect! I'll write that!", "ばっちり！ そう かくね！"],
      ["He fixes holes in boats.", "ふねの あなを なおすよ。", "Yes! Good notes!", "そう！ いい メモだね！"],
    ]),
  ], ["Wow, the boat looks new! Let's say thank you!", "わあ、ふねが あたらしく なった！ ありがとうって いおう！"]),

  L(379, "riko", [
    T("This market is so busy! Look at all the fish! Now you ask me!", "この いちば、すごく にぎやか！ さかなが いっぱい！ こんどは きみが きいてみて！", [
      ["Who catches the fish?", "だれが さかなを とるの？", "Good question! Let's find out!", "いい しつもん！ しらべて みよう！"],
      ["Who buys the fish?", "だれが さかなを かうの？", "Lots of people do! Cooks, too!", "たくさんの ひとよ！ コックさんも！"],
    ]),
    T("Look at the boats. Who catches the fish?", "ふねを みて。だれが さかなを とる？", [
      ["The fisher does.", "りょうしさんだよ。", "Right! He goes out very early.", "そのとおり！ とても はやく ふねを だすの。"],
      ["That man on the boat!", "ふねの うえの あの ひと！", "Yes! He's a fisher!", "そう！ りょうしさんよ！"],
    ]),
    T("Who sells the fish? Look at that woman!", "だれが さかなを うるの？ あの おんなの ひとを みて！", [
      ["She does.", "あの ひとだよ。", "Yes! She calls out the prices!", "そう！ ねだんを おおきな こえで いってるの！"],
      ["That woman does!", "あの おんなの ひとだよ！", "Right! Her voice is so big!", "そのとおり！ こえが おおきいね！"],
    ]),
    T("And who puts the fish in ice boxes?", "じゃあ、さかなを こおりの はこに いれるのは だれ？", [
      ["That boy does!", "あの おとこのこだよ！", "Yes! He's strong!", "そう！ ちからもちね！"],
      ["The man in the hat does.", "ぼうしの おとこの ひとだよ。", "Yes! He works fast!", "そう！ はやく はたらくね！"],
    ]),
    T("Who eats the fish? Ha ha!", "だれが さかなを たべる？ あはは！", [
      ["I do! I love fish!", "わたし！ さかな だいすき！", "Me too! Let's buy some!", "わたしも！ かって いこう！"],
      ["We do!", "わたしたち！", "Yes! Let's have fish for lunch!", "そう！ おひるは さかなに しよう！"],
    ]),
  ], ["What a busy market! Let's come again!", "にぎやかな いちばだね！ また こようね！"]),

  L(380, "riko", [
    T("Let's pretend. I'm the lighthouse keeper. Hello, reporter! Ask me anything!", "ごっこあそびを しよう。わたしは とうだいもり。こんにちは、きしゃさん！ なんでも きいてね！", [
      ["What do you do every day?", "まいにち なにを しますか？", "I check the lamp every night. Ships need the light!", "まいばん あかりを てんけんするの。ふねには あかりが ひつようなの！"],
      ["Nice to meet you!", "はじめまして！", "Nice to meet you, too!", "こちらこそ、はじめまして！"],
    ]),
    T("Ask me more!", "もっと きいてね！", [
      ["Do you like your job?", "おしごとは すきですか？", "Yes, I love it!", "ええ、だいすきよ！"],
      ["Is your job hard?", "しごとは たいへんですか？", "Sometimes. But I love it!", "ときどきね。でも だいすきよ！"],
    ]),
    T("I watch the ships every night. Do you want to see the lamp?", "まいばん ふねを みまもるの。あかりを みて みたい？", [
      ["Yes, please!", "うん、みたい！", "Here it is! It's very bright!", "これよ！ とても あかるいでしょ！"],
      ["Yes! I want to see it!", "うん！ みて みたい！", "Come up! Ships can see it from far away!", "のぼって きて！ ふねは とおくからでも みえるの！"],
    ]),
    T("Any more questions?", "ほかに しつもんは ある？", [
      ["What time do you get up?", "なんじに おきますか？", "I get up at noon! I work at night!", "おひるに おきるの！ よるに はたらくから！"],
      ["Do you sleep at night?", "よるは ねますか？", "No! I sleep in the morning.", "ううん！ あさに ねるのよ。"],
    ]),
    T("Our interview is almost over!", "インタビューは もうすぐ おしまい！", [
      ["Thank you for your time!", "おじかんを ありがとうございました！", "You're welcome! Come again!", "どういたしまして！ また きてね！"],
      ["Thank you! It was fun!", "ありがとう！ たのしかった！", "Thank you, too!", "こちらこそ ありがとう！"],
    ]),
  ], ["That was a great interview! Let's tell everyone!", "すてきな インタビューだったね！ みんなに つたえよう！"]),

  L(381, "haru", [
    T("Let's pretend. I'm a kid from this town. Hi! I like collecting badges!", "ごっこあそびを しよう。ぼくは この まちの こ。やあ！ ぼくは バッジを あつめるのが すき！", [
      ["Really? Me too!", "ほんとう？ わたしも！", "Cool! Look at my ship badge!", "いいね！ ぼくの ふねの バッジを みて！"],
      ["Oh, I see. What badges?", "そうなんだ。どんな バッジ？", "Ship badges and fish badges!", "ふねの バッジと さかなの バッジ！"],
    ]),
    T("I live near the big bridge!", "ぼくは おおきな はしの ちかくに すんでいるよ！", [
      ["Oh, I see.", "そうなんだ。", "I can see the sea from my house!", "いえから うみが みえるんだ！"],
      ["Wow! Can you see the sea?", "わあ！ うみが みえる？", "Yes! Every day!", "うん！ まいにち！"],
    ]),
    T("I don't like rainy days. The sea is gray!", "ぼくは あめの ひが すきじゃない。うみが はいいろに なるから！", [
      ["Me neither.", "わたしも すきじゃない。", "Sunny days are the best!", "はれの ひが いちばん！"],
      ["Really? I like puddles!", "ほんとう？ わたしは みずたまりが すき！", "Ha ha! Puddles are fun!", "あはは！ みずたまりって たのしいね！"],
    ]),
    T("I like ice cream! It's so yummy!", "ぼくは アイスクリームが すき！ すごく おいしいよね！", [
      ["Really? Me too!", "ほんとう？ わたしも！", "Let's buy some later!", "あとで かいに いこう！"],
      ["Oh, I see. I like cake.", "そうなんだ。わたしは ケーキが すき。", "Cake is yummy, too!", "ケーキも おいしいよね！"],
    ]),
    T("I don't like spiders! They're scary!", "ぼくは クモが すきじゃない！ こわいもん！", [
      ["Me neither!", "わたしも にがて！", "Ha ha! We're the same!", "あはは！ おなじだね！"],
      ["Really? I like spiders!", "ほんとう？ わたしは クモが すき！", "Wow! You're brave!", "わあ！ ゆうきが あるね！"],
    ]),
  ], ["That was fun! Let's talk again!", "たのしかった！ また おしゃべりしようね！"]),

  L(382, "riko", [
    T("I like soccer. How about you?", "わたしは サッカーが すき。きみは？", [
      ["I like basketball.", "わたしは バスケットボールが すき。", "Cool! It's fun!", "かっこいい！ たのしいよね！"],
      ["I like swimming.", "わたしは すいえいが すき。", "Nice! I like swimming, too!", "いいね！ わたしも すいえいが すき！"],
      ["I like 〇〇.", "わたしは 〇〇 が すき。", "Oh, nice!", "いいね！"],
    ]),
    T("Now you ask me!", "こんどは きみが きいてみて！", [
      ["I like dodgeball. How about you?", "わたしは ドッジボールが すき。きみは？", "I like dodgeball, too!", "わたしも ドッジボールが すき！"],
      ["I like tag. How about you?", "わたしは おにごっこが すき。きみは？", "Me too! I'm fast!", "わたしも！ はしるの はやいよ！"],
    ]),
    T("My favorite food is curry. What about you?", "わたしの いちばん すきな たべものは カレー。きみは？", [
      ["My favorite food is sushi.", "わたしの いちばん すきな たべものは すし。", "Yum! Sushi is great!", "おいしいよね！ すし さいこう！"],
      ["My favorite food is ramen.", "わたしの いちばん すきな たべものは ラーメン。", "Yum! I love ramen, too!", "おいしいよね！ わたしも ラーメン だいすき！"],
      ["My favorite food is 〇〇.", "わたしの いちばん すきな たべものは 〇〇。", "Oh, nice!", "いいね！"],
    ]),
    T("What's your favorite color?", "いちばん すきな いろは なに？", [
      ["My favorite color is blue. What about you?", "わたしの いちばん すきな いろは あお。きみは？", "I like pink!", "わたしは ピンクが すき！"],
      ["My favorite color is red. How about you?", "わたしの いちばん すきな いろは あか。きみは？", "I like yellow!", "わたしは きいろが すき！"],
    ]),
    T("I like summer. How about you?", "わたしは なつが すき。きみは？", [
      ["I like summer, too!", "わたしも なつが すき！", "Yay! Summer is fun!", "やった！ なつって たのしいね！"],
      ["I like winter. I like snow!", "わたしは ふゆが すき。ゆきが すき！", "Snow is pretty!", "ゆきって きれいよね！"],
    ]),
  ], ["We like lots of things! That was fun!", "すきな もの、いっぱい あるね！ たのしかった！"]),

  L(383, "kiko", [
    T("I love music! Listen to those drums! Now you ask me!", "わたし、おんがくが だいすき！ あの たいこを きいて！ こんどは きみが きいてみて！", [
      ["What kind of music do you like?", "どんな おんがくが すき？", "I like songs with a fast beat!", "はやい リズムの うたが すき！"],
      ["What kind?", "どんな しゅるい？", "Songs with a fast beat! They make me dance!", "はやい リズムの うた！ おどりたく なるの！"],
    ]),
    T("What kind of music do you like?", "きみは どんな おんがくが すき？", [
      ["I like quiet music.", "しずかな おんがくが すき。", "Nice! Good for bedtime!", "いいね！ ねる まえに ぴったり！"],
      ["I like dance music!", "ダンスの おんがくが すき！", "Me too! Let's dance!", "わたしも！ おどろう！"],
      ["I like 〇〇.", "〇〇 が すき。", "Oh, nice!", "いいね！"],
    ]),
    T("I like books, too!", "わたしは ほんも すき！", [
      ["What kind?", "どんな しゅるい？", "Animal books! I love fish books!", "どうぶつの ほん！ さかなの ほんが だいすき！"],
      ["What kind of books do you like?", "どんな ほんが すき？", "I like picture books about the sea!", "うみの えほんが すき！"],
    ]),
    T("What kind of food do you like?", "きみは どんな たべものが すき？", [
      ["I like sweet food.", "あまい たべものが すき。", "Me too! Cake!", "わたしも！ ケーキ！"],
      ["I like spicy food!", "からい たべものが すき！", "Wow! You're brave!", "わあ！ ゆうきが あるね！"],
    ]),
    T("I like animals! Ask me!", "わたし、どうぶつが すき！ きいてみて！", [
      ["What kind of animals do you like?", "どんな どうぶつが すき？", "I like cats! And fish!", "ねこが すき！ それと さかな！"],
      ["What kind?", "どんな しゅるい？", "Cats! They love fish, like me!", "ねこ！ わたしと おなじで さかなが だいすきなの！"],
    ]),
  ], ["We like so many things! Let's enjoy the concert!", "すきな もの、いっぱいだね！ おんがくかいを たのしもう！"]),

  L(384, "birimo", [
    T("The wind is so loud! Look, there's a hedgehog near the boats!", "かぜの おとが すごい！ みて、ふねの ちかくに ハリネズミが いるよ！", [
      ["Sorry? Can you say that again?", "えっ？ もう いちど いって くれる？", "A hedgehog! Near the boats!", "ハリネズミ！ ふねの ちかく！"],
      ["Oh, I got it! It's so cute!", "あ、わかった！ すごく かわいい！", "Yes! It's tiny!", "そう！ ちっちゃいね！"],
    ]),
    T("The hedgehog eats porridge from the fridge on the bridge!", "ハリネズミが はしの うえで れいぞうこの オートミールを たべてる！", [
      ["Can you speak more slowly, please?", "もう すこし ゆっくり はなして くれる？", "Sure! The hedgehog eats porridge. Slowly!", "いいよ！ ハリネズミが オートミールを たべる。ゆっくりね！"],
      ["Sorry? Can you say that again?", "えっ？ もう いちど いって くれる？", "The hedgehog eats porridge!", "ハリネズミが オートミールを たべるの！"],
    ]),
    T("Porridge! From the fridge!", "オートミール！ れいぞうこから！", [
      ["Oh, I got it. Thank you!", "あ、わかった。ありがとう！", "You're welcome! Ha ha!", "どういたしまして！ あはは！"],
      ["Sorry? From the bridge?", "えっ？ はしから？", "No, from the fridge!", "ちがうよ、れいぞうこから！"],
    ]),
    T("Now the badger eats fudge on the bridge!", "こんどは アナグマが はしの うえで ファッジを たべてる！", [
      ["Can you speak more slowly, please?", "もう すこし ゆっくり はなして くれる？", "OK! The badger eats fudge!", "いいよ！ アナグマが ファッジを たべる！"],
      ["Ha ha! Fudge on the bridge!", "あはは！ はしの うえの ファッジ！", "Yes! Sweet fudge!", "そう！ あまい ファッジ！"],
    ]),
    T("The wind is so noisy again! Look at the waves!", "また かぜの おとが うるさい！ なみを みて！", [
      ["Sorry? Can you say that again?", "えっ？ もう いちど いって くれる？", "Look at the waves! So big!", "なみを みて！ すごく おおきい！"],
      ["Oh, I got it. Big waves!", "あ、わかった。おおきな なみ！", "Yes! Hold on to your hat!", "そう！ ぼうしを おさえて！"],
    ]),
  ], ["Asking again is smart! Let's go inside!", "ききかえすのは かしこいね！ なかに はいろう！"]),

  L(385, "haru", [
    T("Let's pretend. I'm a kid from this town. Guess what? I have a pet!", "ごっこあそびを しよう。ぼくは この まちの こ。ねえ きいて！ ぼく、ペットを かってるんだ！", [
      ["That's cool! What kind?", "かっこいい！ どんなの？", "A lizard! He's green!", "トカゲ！ みどりいろなんだ！"],
      ["Really? What kind of pet?", "ほんとう？ どんな ペット？", "A lizard! He's so cute!", "トカゲ！ すごく かわいいんだ！"],
    ]),
    T("His name is Rocky. He eats bugs!", "なまえは ロッキー。むしを たべるんだ！", [
      ["Sorry? Can you say that again?", "えっ？ もう いちど いって くれる？", "Rocky! He eats bugs!", "ロッキー！ むしを たべるんだ！"],
      ["Bugs? Wow!", "むし？ わあ！", "Yes! Little bugs!", "うん！ ちいさな むし！"],
    ]),
    T("My family has a dog, too! How about you?", "ぼくの いえには いぬも いるんだ！ きみは？", [
      ["Really? Me too! I have a dog.", "ほんとう？ わたしも！ いぬを かってるよ。", "Let's walk our dogs together!", "いっしょに いぬの さんぽを しよう！"],
      ["I have a hamster.", "ハムスターを かってるよ。", "Hamsters are so cute!", "ハムスターって かわいいよね！"],
      ["I don't have a pet.", "ペットは かってないよ。", "That's OK! Come and see Rocky!", "だいじょうぶ！ ロッキーに あいに きてね！"],
    ]),
    T("Now you ask me!", "こんどは きみが きいてみて！", [
      ["I like soccer. How about you?", "わたしは サッカーが すき。きみは？", "I like soccer, too!", "ぼくも サッカーが すき！"],
      ["I like fish. How about you?", "わたしは さかなが すき。きみは？", "Ha ha! I like fish, too!", "あはは！ ぼくも さかなが すき！"],
    ]),
    T("I love summer festivals! Look at the lanterns!", "ぼく、なつまつりが だいすき！ ちょうちんを みて！", [
      ["Really? Me too!", "ほんとう？ わたしも！", "Let's go together tomorrow!", "あした いっしょに いこう！"],
      ["That's cool! The lanterns are pretty!", "かっこいい！ ちょうちんが きれい！", "Yes! Red and yellow!", "うん！ あかと きいろ！"],
    ]),
    T("Rocky likes lanterns, too. He's in my pocket!", "ロッキーも ちょうちんが すきなんだ。ぼくの ポケットに いるよ！", [
      ["Sorry? Can you say that again?", "えっ？ もう いちど いって くれる？", "Rocky is in my pocket! Ha ha!", "ロッキーが ポケットに いるの！ あはは！"],
      ["Really? Can I see him?", "ほんとう？ みても いい？", "Sure! Here he is!", "いいよ！ ほら、この こ！"],
    ]),
  ], ["That was a long chat! You're a great talker!", "ながく おしゃべり できたね！ おしゃべり じょうず！"]),

  L(386, "riko", [
    T("Quiz time! I'm thinking of a person in this town. Ask me questions!", "クイズの じかん！ この まちの ある ひとを おもいうかべてるよ。しつもんしてね！", [
      ["Does he work at the lighthouse?", "その ひとは とうだいで はたらいてる？", "No, he doesn't. He works near the water.", "ううん。みずの ちかくで はたらいてるの。"],
      ["Does she work at the bakery?", "その ひとは パンやさんで はたらいてる？", "No! It's a man. He works near the water.", "ううん！ おとこの ひとよ。みずの ちかくで はたらいてるの。"],
    ]),
    T("He gets up very early. Ask me more!", "その ひとは とても はやおきなの。もっと きいて！", [
      ["Does he fix boats?", "その ひとは ふねを なおす？", "No, he doesn't!", "ううん、なおさないよ！"],
      ["Does he work at the market?", "その ひとは いちばで はたらいてる？", "Sometimes! He brings fish there!", "ときどきね！ そこに さかなを はこぶの！"],
    ]),
    T("Here's a big hint. He uses a big net!", "おおきな ヒントよ。おおきな あみを つかうの！", [
      ["Is it the fisher?", "りょうしさん？", "Yes! You got it!", "そう！ あたり！"],
      ["Does he catch fish?", "その ひとは さかなを とる？", "Yes, he does! It's the fisher!", "うん！ りょうしさんよ！"],
    ]),
    T("Next quiz! She gets up at four. Ask me!", "つぎの クイズ！ その ひとは 4じに おきるの。きいてみて！", [
      ["Does she make bread?", "その ひとは パンを つくる？", "Yes, she does!", "うん、つくるよ！"],
      ["Does she work at the bakery?", "その ひとは パンやさんで はたらいてる？", "Yes, she does! Good question!", "うん、そうよ！ いい しつもん！"],
    ]),
    T("Who is it? Guess!", "だれでしょう？ あててね！", [
      ["Is it the baker?", "パンやさん？", "Yes! You got it!", "そう！ あたり！"],
      ["Is it the cat cafe owner?", "ねこカフェの ひと？", "Good try! She gets up at four. It's the baker!", "おしい！ 4じに おきるのは パンやさんよ！"],
    ]),
  ], ["You're a quiz master! That was fun!", "クイズの めいじんだね！ たのしかった！"]),

  L(387, "kiko", [
    T("Let's talk about our friends' days! Haru is a night owl. What time does he get up?", "ともだちの 1にちの はなしを しよう！ ハルは よふかしさん。ハルは なんじに おきる？", [
      ["He gets up at eight.", "8じに おきるよ。", "Ha ha! So late!", "あはは！ おそいね！"],
      ["He gets up at seven thirty.", "7じ30ぷんに おきるよ。", "Yes! Then he eats a big breakfast!", "そう！ それから たくさん あさごはんを たべるの！"],
    ]),
    T("Now Riko. She's an early bird! What does she always do?", "こんどは リコ。リコは はやおきさん！ リコは いつも なにを する？", [
      ["She always reads in the morning.", "いつも あさに ほんを よむよ。", "Yes! She loves books!", "そう！ ほんが だいすきなの！"],
      ["She always has a notebook.", "いつも ノートを もってるよ。", "That's right! In her bag!", "そのとおり！ かばんの なかにね！"],
    ]),
    T("She gets up at six. What does she do then?", "リコは 6じに おきるの。それから なにを する？", [
      ["Then she eats breakfast.", "それから あさごはんを たべるよ。", "Yes! Toast and milk!", "そう！ トーストと ミルク！"],
      ["Then she reads a book.", "それから ほんを よむよ。", "Right! Every morning!", "そのとおり！ まいあさ！"],
    ]),
    T("Now your friend! What time does your friend get up?", "こんどは きみの ともだち！ その こは なんじに おきる？", [
      ["He gets up at seven.", "7じに おきるよ。", "Oh, nice! Same as me!", "いいね！ わたしと おなじ！"],
      ["She gets up at six thirty.", "6じ30ぷんに おきるよ。", "Wow! An early bird!", "わあ！ はやおきさんだね！"],
    ]),
    T("What does your friend always do?", "その ともだちは いつも なにを する？", [
      ["She always plays tag.", "いつも おにごっこを するよ。", "Fun! I like tag, too!", "たのしそう！ わたしも おにごっこ すき！"],
      ["He always tells jokes.", "いつも じょうだんを いうよ。", "Ha ha! A funny friend!", "あはは！ おもしろい ともだち！"],
    ]),
  ], ["Our friends have fun days!", "ともだちの 1にちって たのしいね！"]),

  L(388, "riko", [
    T("Let's write postcards! I'm writing to my mom. What does this town have?", "えはがきを かこう！ わたしは おかあさんに かくの。この まちには なにが ある？", [
      ["This town has a big lighthouse.", "この まちには おおきな とうだいが あるよ。", "Yes! I'll write that!", "そう！ それを かくね！"],
      ["This town has a fish market.", "この まちには さかないちばが あるよ。", "Good! The fish is so fresh!", "いいね！ さかなが とても しんせん！"],
    ]),
    T("What about the people here?", "ここの ひとたちは どう？", [
      ["The people here get up early.", "ここの ひとたちは はやおき。", "Yes! Very early!", "そう！ とっても はやい！"],
      ["The people here are kind.", "ここの ひとたちは やさしい。", "That's true! Very kind!", "ほんとうね！ とても やさしい！"],
      ["The people here love fish.", "ここの ひとたちは さかなが だいすき。", "Ha ha! Kiko loves fish, too!", "あはは！ キコも さかなが だいすき！"],
    ]),
    T("Who is your postcard for?", "きみの えはがきは だれに おくるの？", [
      ["It's for my grandma.", "おばあちゃんに だよ。", "She'll be so happy!", "きっと よろこぶね！"],
      ["It's for my friend.", "ともだちに だよ。", "Nice! Friends love postcards!", "いいね！ えはがきって うれしいよね！"],
    ]),
    T("What do you love here?", "ここの なにが だいすき？", [
      ["I love the sea.", "うみが だいすき。", "Me too! It's so blue!", "わたしも！ とても あおいね！"],
      ["I love the bakery.", "パンやさんが だいすき。", "Yum! The bread is the best!", "おいしいよね！ パンが さいこう！"],
    ]),
    T("How do you end your postcard?", "えはがきの さいごは なんて かく？", [
      ["I miss you. See you soon!", "あいたいな。また すぐ あおうね！", "Perfect ending!", "ばっちりな おわりかた！"],
      ["Bye! See you soon!", "バイバイ！ また すぐ あおうね！", "Nice and short!", "みじかくて いいね！"],
    ]),
  ], ["Now let's put on a stamp and mail it!", "さあ、きってを はって ポストに いれよう！"]),

  L(389, "haru", [
    T("Let's walk on the beach. Look, there's the cat cafe! What does the owner like?", "はまべを あるこう。みて、ねこカフェだ！ おみせの ひとは なにが すき？", [
      ["She likes cats.", "ねこが すきだよ。", "Yes! She has twelve cats!", "そう！ ねこが 12ひきも いるんだ！"],
      ["She likes kittens!", "こねこが すき！", "Yes! So many kittens!", "そう！ こねこが いっぱい！"],
    ]),
    T("And there's the boat fixer! Where does he work?", "それから ふねを なおす ひと！ どこで はたらいてる？", [
      ["He works at the shipyard.", "ぞうせんじょで はたらいてるよ。", "That's right!", "そのとおり！"],
      ["At the shipyard!", "ぞうせんじょ！", "Yes! He fixes boats there!", "そう！ そこで ふねを なおすんだ！"],
    ]),
    T("Does he make boats?", "あの ひとは ふねを つくるの？", [
      ["No. He doesn't make boats. He fixes them.", "ううん。ふねは つくらないよ。なおすんだよ。", "Right! You remember!", "そのとおり！ よく おぼえてるね！"],
      ["No! He fixes boats.", "ううん！ ふねを なおすんだよ。", "Right! He uses a hammer!", "そう！ かなづちを つかうんだ！"],
    ]),
    T("And the baker gets up at four. Does she sleep late?", "それから パンやさんは 4じに おきる。おそくまで ねてる？", [
      ["No. She doesn't sleep late.", "ううん。おそくまで ねないよ。", "Right! She's an early bird!", "そのとおり！ はやおきさんだね！"],
      ["No! She gets up at four!", "ううん！ 4じに おきるよ！", "Right! Bread for everyone!", "そう！ みんなの ために パンを やくんだ！"],
    ]),
    T("Who else do you remember? Tell me!", "ほかに だれを おぼえてる？ おしえて！", [
      ["The lighthouse keeper! She checks the lamp.", "とうだいもりさん！ あかりを しらべるよ。", "Yes! Every night!", "そう！ まいばん！"],
      ["The fisher! He works at the harbor.", "りょうしさん！ みなとで はたらいてるよ。", "Yes! He catches fish!", "そう！ さかなを とるんだ！"],
    ]),
  ], ["We'll miss you, Sunrise Harbor!", "さようなら、あさひのみなとまち！ さみしく なるね！"]),

  L(390, "haru", [
    T("Welcome to the show! Let's practice a friend speech! Who is your friend?", "はっぴょうかいへ ようこそ！ ともだち しょうかいの スピーチを れんしゅうしよう！ きみの ともだちは だれ？", [
      ["My friend Kiko loves fish.", "わたしの ともだちの キコは さかなが だいすき。", "Good start! Kiko really loves fish!", "いい はじまり！ キコは ほんとうに さかなが だいすき！"],
      ["My friend Riko loves books.", "わたしの ともだちの リコは ほんが だいすき。", "Nice! Riko reads every day!", "いいね！ リコは まいにち ほんを よむよ！"],
      ["My friend Birimo loves maps.", "わたしの ともだちの ビリモは ちずが だいすき。", "Ha ha! Birimo has a new map!", "あはは！ ビリモは あたらしい ちずを もってるね！"],
    ]),
    T("What does your friend always do?", "その ともだちは いつも なにを する？", [
      ["She always smiles.", "いつも にこにこ してるよ。", "That's so nice!", "すてきだね！"],
      ["He always tells jokes.", "いつも じょうだんを いうよ。", "Ha ha! A fun friend!", "あはは！ たのしい ともだち！"],
      ["She always reads books.", "いつも ほんを よむよ。", "Wow! She knows a lot!", "わあ！ ものしりだね！"],
    ]),
    T("What time does your friend get up?", "その ともだちは なんじに おきる？", [
      ["She gets up at seven.", "7じに おきるよ。", "Seven! Good!", "7じ！ いいね！"],
      ["He gets up at noon!", "おひるに おきるよ！", "Ha ha! Very late!", "あはは！ とっても おそい！"],
    ]),
    T("What doesn't your friend like?", "その ともだちの にがてな ものは？", [
      ["She doesn't like rainy days.", "あめの ひが すきじゃないの。", "Oh, I see!", "そうなんだ！"],
      ["He doesn't like spiders.", "クモが すきじゃないの。", "Me neither!", "ぼくも にがて！"],
    ]),
    T("What does your friend do after school?", "その ともだちは ほうかごに なにを する？", [
      ["She studies after school.", "ほうかごは べんきょうするよ。", "Great! A hard worker!", "すごい！ がんばりやさんだね！"],
      ["He plays soccer after school.", "ほうかごは サッカーを するよ。", "Cool! I love soccer!", "かっこいい！ ぼくも サッカー だいすき！"],
    ]),
    T("Now the last line! What do you say?", "さいごの ひとこと！ なんて いう？", [
      ["Thank you for listening!", "きいて くれて ありがとう！", "Perfect! Everyone is clapping!", "ばっちり！ みんな はくしゅ してる！"],
      ["That's my friend. Thank you for listening!", "これが わたしの ともだち。きいて くれて ありがとう！", "Great speech! Clap, clap!", "すてきな スピーチ！ パチパチ！"],
    ]),
  ], ["What a great speech! Thank you!", "すばらしい スピーチ！ ありがとう！"]),
];
