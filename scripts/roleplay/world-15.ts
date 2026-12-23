/**
 * run20 A: ワールド15（L421〜450・かぜの そうげん）の ロールプレイ台本。
 * 小3（4〜6 ターン）。ほとんど 5 ターン、はっぴょう・まとめの L425・L430・L435・L440・L445・L449・L450 は 6 ターン。
 * 相手の セリフの あとに 子どもが こたえ、相手は その こたえに 反応する。
 * 日本語は ひらがな・カタカナ だけ（ワールド14 までと おなじ やさしい かき かた）。
 */
import { L, T, type LessonRolePlay } from "./helpers";

export const WORLD_15: LessonRolePlay[] = [
  L(421, "riko", [
    T("Here we are! Wow, it's so windy! What's happening?", "ついた！ わあ、すごい かぜ！ なにが おきてる？", [
      ["The wind is blowing!", "かぜが ふいてる！", "Yes! It's so strong!", "うん！ すごく つよいね！"],
      ["It's so windy today!", "きょうは すごい かぜ！", "I know! Hold on tight!", "ほんとに！ しっかり つかまって！"],
    ]),
    T("Look at the grass! What is it doing?", "くさを みて！ なにを してる？", [
      ["The grass is moving!", "くさが ゆれてる！", "Yes! It's moving like the sea!", "うん！ うみみたいに ゆれてる！"],
      ["It's dancing in the wind!", "かぜの なかで おどってる！", "Ha ha! Yes, it's dancing!", "あはは！ ほんとだ、おどってる！"],
    ]),
    T("Oh no! Your hat! What's happening to it?", "あっ！ きみの ぼうし！ どう なってる？", [
      ["My hat is flying away!", "ぼうしが とんでいく！", "Don't worry! I've got it!", "だいじょうぶ！ つかまえたよ！"],
      ["Oh no! Catch it, please!", "わあ！ つかまえて！", "Got it! Here's your hat!", "とった！ はい、きみの ぼうし！"],
    ]),
    T("Hold your hat tight! Now look up. What's moving in the sky?", "ぼうしを しっかり もってね！ こんどは うえを みて。そらで なにが うごいてる？", [
      ["The clouds are moving fast!", "くもが はやく うごいてる！", "Yes! They look like sheep!", "うん！ ひつじみたい！"],
      ["A bird is flying!", "とりが とんでる！", "Wow! It's riding the wind!", "わあ！ かぜに のって とんでる！"],
    ]),
    T("The map says, find the wind feather. Are you ready?", "ちずに『かぜの はねを さがせ』って かいてある。じゅんびは いい？", [
      ["Yes! I'm ready!", "うん、じゅんび できた！", "Great! Let's go!", "よし！ いこう！"],
      ["Yes! Let's find the feather!", "うん！ はねを さがそう！", "OK! Let's follow the wind!", "うん！ かぜに ついて いこう！"],
    ]),
  ], ["Hold on to your hat, and let's go!", "ぼうしを おさえて、さあ いこう！"]),

  L(422, "haru", [
    T("Hi! Look at my kite! I'm flying it on the hill. What are you doing?", "やあ！ ぼくの たこを みて！ おかで あげてるんだ。きみは なにを してるの？", [
      ["I'm making a kite.", "たこを つくってるよ。", "Cool! I can help you!", "いいね！ てつだうよ！"],
      ["I'm drawing a picture.", "えを かいてるよ。", "Nice! Draw my kite, too!", "いいね！ ぼくの たこも かいて！"],
      ["I'm 〇〇ing.", "〇〇 を してるよ。", "Oh, I see!", "そうなんだ！"],
    ]),
    T("Look! My kite is so high! What do you think?", "みて！ ぼくの たこ、すごく たかい！ どう おもう？", [
      ["That looks fun!", "たのしそう！", "It is! It's so much fun!", "うん！ すごく たのしいよ！"],
      ["Wow! It's so high!", "わあ！ すごく たかい！", "Yes! It's over the trees!", "うん！ きより たかいよ！"],
    ]),
    T("Look, I'm busy now, too! Now you ask me!", "みて、ぼくも いま いそがしいんだ！ こんどは きみが きいて！", [
      ["What are you doing?", "なにを してるの？", "I'm holding the string! It's pulling hard!", "いとを もってるんだ！ つよく ひっぱるよ！"],
      ["Are you flying a kite?", "たこを あげてるの？", "Yes, I am! The wind is perfect!", "うん、そうだよ！ かぜが ちょうど いい！"],
    ]),
    T("Kiko is making a kite over there. Look! She's drawing a fish on it!", "あっちで キコが たこを つくってる。みて！ さかなの えを かいてるよ！", [
      ["That looks fun!", "たのしそう！", "Let's make one together!", "いっしょに つくろう！"],
      ["I'm drawing a fish, too!", "わたしも さかなを かいてる！", "Ha ha! Two fish kites!", "あはは！ さかなの たこが 2つ！"],
    ]),
    T("Oh! Birimo is going up with the kite! What is he doing?", "あっ！ ビリモが たこと いっしょに あがっていく！ なにを してるの？", [
      ["He's holding the string!", "いとを もってる！", "Yes! But he's flying, too!", "うん！ でも とんでるよ！"],
      ["He's flying in the sky!", "そらを とんでる！", "Oh no! Let's catch him!", "たいへん！ つかまえよう！"],
    ]),
  ], ["What a fun day on the hill!", "おかで たのしい 1にち だったね！"]),

  L(423, "birimo", [
    T("The race is starting! Look at Kiko! What's she doing?", "かけっこが はじまる！ キコを みて！ なにを してる？", [
      ["Look! She's running fast!", "みて！ はやく はしってる！", "Yes! She's in front!", "うん！ せんとうだ！"],
      ["Wow! She's number one!", "わあ！ 1ばんだ！", "Yes! She's so fast!", "うん！ すごく はやいね！"],
    ]),
    T("And look at Haru! What about him?", "それに ハルを みて！ ハルは どう？", [
      ["He's running, too!", "ハルも はしってる！", "Yes! He's right behind her!", "うん！ キコの すぐ うしろだ！"],
      ["He's second!", "2ばんだ！", "Yes! He's very close!", "うん！ すごく ちかいね！"],
    ]),
    T("Haru looks tired. Let's cheer for him!", "ハル、つかれてる みたい。おうえん しよう！", [
      ["Go, go, go! You can do it!", "いけ、いけ、いけ！ できるよ！", "Yes! Louder!", "そう！ もっと おおきな こえで！"],
      ["Run faster! Don't stop!", "もっと はやく！ とまらないで！", "Look! He's going faster!", "みて！ はやく なった！"],
    ]),
    T("Oh! Something is chasing them! Can you see it?", "あっ！ なにかが ふたりを おいかけてる！ みえる？", [
      ["Yes! A rabbit is chasing them!", "うん！ うさぎが おいかけてる！", "Ha ha! It's a fast rabbit!", "あはは！ はやい うさぎだね！"],
      ["Yes! It's a little rabbit!", "うん！ ちいさい うさぎ！", "It's so cute! And so fast!", "かわいい！ それに すごく はやい！"],
    ]),
    T("Kiko wins! Who's second?", "キコの かち！ 2ばんは だれ？", [
      ["Haru is second!", "ハルが 2ばん！", "Yes! And the rabbit is third!", "うん！ うさぎは 3ばん！"],
      ["Second is Haru! Third is the rabbit!", "2ばんは ハル！ 3ばんは うさぎ！", "Ha ha! What a fast rabbit!", "あはは！ なんて はやい うさぎ！"],
    ]),
  ], ["What a race! Let's give them some water.", "すごい レース！ みんなに おみずを あげよう。"]),

  L(424, "kiko", [
    T("This picnic is great! I'm eating a rice ball. Are you having fun?", "この ピクニック、さいこう！ わたしは おにぎりを たべてるよ。たのしんでる？", [
      ["Yes, I am! This is fun!", "うん！ たのしい！", "Yay! Me too!", "やった！ わたしも！"],
      ["Yes! The grass is so soft!", "うん！ くさが ふわふわ！", "I know! It's like a bed!", "ほんとに！ ベッドみたい！"],
    ]),
    T("Look at the blue sky! Now you ask me!", "あおい そらを みて！ こんどは きみが きいて！", [
      ["Are you having fun?", "たのしんでる？", "Yes, I am! I love picnics!", "うん！ ピクニック だいすき！"],
      ["Are you hungry?", "おなか すいてる？", "Yes, I am! Very hungry!", "うん！ ペコペコ！"],
    ]),
    T("Wait! Look at Birimo. Is he eating Haru's sandwich?", "まって！ ビリモを みて。ハルの サンドイッチを たべてる？", [
      ["No, he's not! He's smelling it.", "ううん！ においを かいでる だけ。", "Ha ha! That's OK, then!", "あはは！ それなら いいね！"],
      ["Yes! He's eating it!", "うん！ たべてる！", "Oh no! Poor Haru!", "たいへん！ ハル かわいそう！"],
    ]),
    T("Hey! My rice ball is gone! Are you eating it?", "あれ！ わたしの おにぎりが ない！ きみが たべてる？", [
      ["No, I'm not! Look, it's there!", "ううん、たべてないよ！ ほら、そこに ある！", "Oh! There it is! Thanks!", "あっ！ あった！ ありがとう！"],
      ["No, I'm not! I'm eating a sandwich.", "ううん、たべてないよ！ サンドイッチを たべてるの。", "Oh, sorry! I see it now!", "あ、ごめんね！ いま みつけた！"],
    ]),
    T("I'm still hungry! What do you have?", "まだ おなかが すいてる！ きみは なにを もってる？", [
      ["I have cookies. Do you want some?", "クッキーが あるよ。たべる？", "Yes, please! Thank you!", "うん、ちょうだい！ ありがとう！"],
      ["I have grapes. Do you want some?", "ぶどうが あるよ。たべる？", "Yes, please! I love grapes!", "うん、ちょうだい！ ぶどう だいすき！"],
      ["I have 〇〇. Do you want some?", "〇〇 が あるよ。たべる？", "Yes, please! Thanks!", "うん、ちょうだい！ ありがとう！"],
    ]),
  ], ["This is the best picnic!", "さいこうの ピクニック だね！"]),

  L(425, "riko", [
    T("Hello! Can you see me?", "もしもし！ わたしが みえる？", [
      ["Yes! I can see you!", "うん！ みえるよ！", "Yay! I can see you, too!", "やった！ わたしも みえる！"],
      ["Yes! It looks windy there!", "うん！ そっちは かぜが すごそう！", "Ha ha! My hair is flying!", "あはは！ かみが とんでる！"],
    ]),
    T("I'm on a windy hill. Where are you now?", "わたしは かぜの つよい おかに いるよ。きみは いま どこ？", [
      ["I'm sitting on a hill, too!", "わたしも おかに すわってる！", "Same! Look at the view!", "おなじだ！ けしきを みて！"],
      ["I'm in my room.", "へやに いるよ。", "Oh, cozy!", "あったかそう！"],
    ]),
    T("Let's look at the sky together! What are we doing?", "いっしょに そらを みよう！ わたしたち、なにを してる？", [
      ["We're watching the clouds!", "くもを みてる！", "Yes! That one looks like a horse!", "うん！ あの くも、うまみたい！"],
      ["We're watching the birds!", "とりを みてる！", "Yes! They're flying so high!", "うん！ すごく たかく とんでる！"],
    ]),
    T("Oh, wait! Something is happening here! Ask me!", "あっ、まって！ こっちで なにか おきてる！ きいて みて！", [
      ["What are you doing now?", "いま なにを してるの？", "I'm laughing! Birimo is rolling down the hill!", "わらってるの！ ビリモが おかを ころがってる！"],
      ["What's happening?", "どう したの？", "Birimo is rolling down the hill!", "ビリモが おかを ころがってるの！"],
    ]),
    T("Ha ha! Your turn! What are you doing now?", "あはは！ きみの ばん！ いま なにを してる？", [
      ["I'm drinking juice.", "ジュースを のんでるよ。", "Yum! Now I'm thirsty!", "おいしそう！ のどが かわいちゃった！"],
      ["I'm reading a book.", "ほんを よんでるよ。", "Nice! I love books, too!", "いいね！ わたしも ほんが すき！"],
      ["I'm 〇〇ing.", "〇〇 を してるよ。", "Oh, that sounds fun!", "たのしそう！"],
    ]),
    T("Oh no! My battery is low. I have to go!", "あっ！ でんちが もう ない。きらなくちゃ！", [
      ["OK! Bye! See you tonight!", "わかった！ バイバイ！ こんやね！", "Bye-bye! See you tonight!", "バイバイ！ こんやね！"],
      ["OK! Talk to you later!", "わかった！ また はなそうね！", "Yes! Talk to you later!", "うん！ また あとでね！"],
    ]),
  ], ["Enjoy your day!", "たのしい 1にちを！"]),

  L(426, "kiko", [
    T("We're at the farm! Look at the horses! What are they doing?", "ぼくじょうに ついた！ うまを みて！ なにを してる？", [
      ["The horses are eating grass.", "うまたちが くさを たべてる。", "Yes! They look so hungry!", "うん！ おなかが すいてるみたい！"],
      ["They're walking slowly.", "ゆっくり あるいてる。", "Yes! Clip-clop, clip-clop!", "うん！ パカパカ！"],
    ]),
    T("Look! There's a baby horse in the sun!", "みて！ ひなたに こうまが いるよ！", [
      ["Aww, so cute!", "わあ、かわいい！", "I know! It's so small!", "ほんとに！ すごく ちいさいね！"],
      ["It's sitting in the sun!", "ひなたで すわってる！", "Yes! It looks so warm!", "うん！ あったかそう！"],
    ]),
    T("And look under the tree. What are the sheep doing?", "それに きの したを みて。ひつじたちは なにを してる？", [
      ["They're napping.", "ひるね してる。", "Yes! They look sleepy!", "うん！ ねむそう！"],
      ["They're eating, too!", "あの こたちも たべてる！", "Ha ha! Everyone is hungry!", "あはは！ みんな おなかが すいてるね！"],
    ]),
    T("Here comes a little dog! What is it doing?", "ちいさな いぬが きた！ なにを してる？", [
      ["It's running to us!", "こっちに はしって くる！", "Ha ha! It wants to play!", "あはは！ あそびたいんだね！"],
      ["It's wagging its tail!", "しっぽを ふってる！", "Aww! It's happy!", "わあ！ うれしそう！"],
    ]),
    T("The farmer gave me carrots. Would you like to feed the horses?", "ぼくじょうの ひとが ニンジンを くれたよ。うまに あげて みる？", [
      ["Yes, please! Here you are, horses!", "うん、あげたい！ はい どうぞ、うまさん！", "Look! They love carrots!", "みて！ ニンジンが だいすき みたい！"],
      ["Sure! They're coming to me!", "うん！ こっちに きてる！", "Ha ha! They're so hungry!", "あはは！ おなかが ペコペコ だね！"],
    ]),
  ], ["The horses look happy now!", "うまたち、うれしそう！"]),

  L(427, "birimo", [
    T("Let's play hide-and-seek with the animals! Where is the rabbit?", "どうぶつたちと かくれんぼ しよう！ うさぎは どこ？", [
      ["The rabbit is behind the rock.", "うさぎは いわの うしろ。", "Yes! I can see its ears!", "そう！ みみが みえるね！"],
      ["There! I can see its ears!", "あそこ！ みみが みえる！", "Me too! It's behind the rock!", "ぼくも！ いわの うしろだ！"],
    ]),
    T("Oh! Now it's running! Where is it now?", "あっ！ はしりだした！ いま どこ？", [
      ["It's in front of the rock!", "いわの まえに いる！", "Yes! It's so fast!", "うん！ すごく はやい！"],
      ["It's near the flowers!", "はなの ちかくに いる！", "Oh! It's very fast!", "わあ！ とても はやい！"],
    ]),
    T("Look! A fox! Where is the fox?", "みて！ きつねだ！ きつねは どこ？", [
      ["It's next to the tree.", "きの となりに いる。", "Yes! It's watching the rabbit!", "そう！ うさぎを みてる！"],
      ["It's behind the tree.", "きの うしろに いる。", "Oh! It's hiding!", "わあ！ かくれてる！"],
    ]),
    T("Run, rabbit, run! Where is the rabbit now?", "にげて、うさぎさん！ うさぎは いま どこ？", [
      ["It's in a hole!", "あなの なかに いる！", "Good! It's safe now!", "よかった！ もう あんしん！"],
      ["It's under a bush!", "しげみの したに いる！", "Good! The fox can't see it!", "よかった！ きつねから みえないね！"],
    ]),
    T("Now the fox is hiding. Can you find it?", "こんどは きつねが かくれてる。みつけられる？", [
      ["Yes! I found you!", "うん！ みつけた！", "Ha ha! The fox is surprised!", "あはは！ きつね、びっくり してる！"],
      ["Here it is! I found you, fox!", "ここだ！ みつけたよ、きつねさん！", "Ha ha! You have sharp eyes!", "あはは！ めが いいね！"],
    ]),
  ], ["Hide-and-seek is so fun!", "かくれんぼって たのしいね！"]),

  L(428, "haru", [
    T("I can hear a bird. Tweet, tweet! Can you see it?", "とりの こえが する。ピーピー！ みえる？", [
      ["Yes! The bird is between the trees.", "うん！ とりは きと きの あいだに いる。", "Between the trees? Where? I can't see it!", "きの あいだ？ どこ？ みえない！"],
      ["Yes! It's up in the trees!", "うん！ きの うえの ほうに いる！", "Where? I can't see it!", "どこ？ みえない！"],
    ]),
    T("There are so many trees. Which trees?", "きが いっぱい あるね。どの き？", [
      ["Between the big tree and the small tree.", "おおきい きと ちいさい きの あいだ。", "Oh! I see it now!", "あっ！ いま みえた！"],
      ["Look at the tall tree! It's there!", "たかい きを みて！ そこだよ！", "Yes! I found it!", "うん！ みつけた！"],
    ]),
    T("Oh! It's flapping its wings! Now you ask me!", "あっ！ はねを パタパタ してる！ こんどは きみが きいて！", [
      ["Where is the bird now?", "とりは いま どこ？", "It's in its nest, next to the red flowers.", "あかい はなの となりの すの なかだよ。"],
      ["Is it flying away?", "とんでいっちゃう？", "No! It's going to its nest.", "ううん！ すに かえるんだ。"],
    ]),
    T("Look in the nest! How many eggs can you see?", "すの なかを みて！ たまごが いくつ みえる？", [
      ["I see three eggs!", "たまごが 3つ みえる！", "Yes! Three little eggs!", "うん！ ちいさな たまごが 3つ！"],
      ["Three! They're so small!", "3つ！ すごく ちいさい！", "And so cute!", "それに かわいいね！"],
    ]),
    T("The mother bird is back. Where is she?", "おかあさん とりが もどって きた。どこに いる？", [
      ["She's on the eggs.", "たまごの うえに いる。", "Yes! She's keeping them warm.", "うん！ あたためてるんだね。"],
      ["She's between the nest and the flowers.", "すと はなの あいだに いる。", "Oh, yes! She's bringing food!", "あ、ほんとだ！ ごはんを もってきた！"],
    ]),
  ], ["Let's be quiet and watch them.", "しずかに みて いよう。"]),

  L(429, "riko", [
    T("Look at that dog! It's very busy. Can you see it?", "あの いぬを みて！ とても いそがしそう。みえる？", [
      ["Yes! It's digging!", "うん！ あなを ほってる！", "Yes! Look at all the dirt!", "うん！ つちが いっぱい！"],
      ["Yes! It's running around!", "うん！ はしりまわってる！", "Ha ha! It's so busy!", "あはは！ いそがしいね！"],
    ]),
    T("Now you ask me about the dog!", "こんどは きみが いぬの ことを きいて！", [
      ["What is the dog doing?", "あの いぬ、なにを してるの？", "It's digging a hole. Look at the dirt!", "あなを ほってるの。つちを みて！"],
      ["Is it looking for a bone?", "ほねを さがしてるの？", "Yes, it is! It hides bones here!", "そうなの！ ここに ほねを かくすんだって！"],
    ]),
    T("Oh, now it has something in its mouth. What is it?", "あ、こんどは なにかを くわえてる。なに かな？", [
      ["It's a stick!", "ぼうだ！", "Yes! A long stick!", "うん！ ながい ぼう！"],
      ["A big bone!", "おおきな ほね！", "Ha ha! No, it's a stick!", "あはは！ ちがう、ぼうだよ！"],
    ]),
    T("Look at its tail! What is it doing?", "しっぽを みて！ なにを してる？", [
      ["It's wagging its tail!", "しっぽを ふってる！", "Yes! It's happy!", "うん！ うれしいんだね！"],
      ["It's moving fast!", "はやく うごいてる！", "Yes! Swish, swish!", "うん！ ふりふり！"],
    ]),
    T("Now the dog is looking at us! Is it happy?", "こんどは いぬが こっちを みてる！ うれしそう？", [
      ["Yes! It's jumping!", "うん！ ジャンプ してる！", "Ha ha! It wants to play!", "あはは！ あそびたいんだね！"],
      ["Yes! Can I pet it?", "うん！ なでても いい？", "Sure! It's very friendly!", "いいよ！ とても ひとなつっこいよ！"],
    ]),
  ], ["What a happy dog!", "げんきな いぬ だね！"]),

  L(430, "kiko", [
    T("It's report time! Are you ready?", "ほうこくの じかん！ じゅんびは いい？", [
      ["Yes! I'm ready!", "うん、じゅんび できた！", "Great! I'm listening!", "よし！ ちゃんと きいてるよ！"],
      ["Yes! I can go first!", "うん！ さいしょに やるよ！", "Great! Go ahead!", "いいね！ どうぞ！"],
    ]),
    T("Please start with the title!", "タイトルから はじめてね！", [
      ["This is my animal watching report.", "これが わたしの どうぶつ ウォッチング ほうこくです。", "Nice title!", "いい タイトル！"],
      ["Hello, everyone! Here's my report.", "みなさん、こんにちは！ これが わたしの ほうこくです。", "Nice start!", "いい はじまり！"],
    ]),
    T("Tell me about the first animals!", "さいしょの どうぶつの ことを おしえて！", [
      ["The cows are sleeping.", "うしたちは ねています。", "Ha ha! Sleepy cows!", "あはは！ ねむい うしさん！"],
      ["The ducks are swimming in the pond.", "アヒルたちが いけで およいでいます。", "Nice! I like ducks!", "いいね！ アヒル すき！"],
      ["The lambs are jumping.", "こひつじたちが はねています。", "So cute! Jump, jump!", "かわいい！ ぴょん ぴょん！"],
    ]),
    T("Next, tell me where an animal is!", "つぎは、どうぶつが どこに いるか おしえて！", [
      ["A frog is hiding behind a rock.", "かえるが いわの うしろに かくれています。", "Oh! A good hiding place!", "わあ！ いい かくればしょ！"],
      ["A bird is sitting between the trees.", "とりが きと きの あいだに とまっています。", "So nice! I saw it, too!", "すてき！ わたしも みたよ！"],
      ["A cat is sleeping next to the door.", "ねこが ドアの となりで ねています。", "Aww! A sleepy cat!", "わあ！ ねむい ねこさん！"],
    ]),
    T("Wow! One more sentence, please!", "わあ！ もう 1つ おねがい！", [
      ["The horses are eating grass.", "うまたちが くさを たべています。", "Yes! They eat a lot!", "うん！ たくさん たべるよね！"],
      ["A rabbit is running next to the fence.", "うさぎが さくの となりを はしっています。", "Wow! A fast rabbit!", "わあ！ はやい うさぎ！"],
    ]),
    T("That's a great report! How do you finish?", "すてきな ほうこく！ さいごは なんて いう？", [
      ["Thank you for listening.", "きいて くれて ありがとう。", "Clap, clap! Well done!", "パチパチ！ よく できました！"],
      ["That's my report!", "これで わたしの ほうこくは おわりです！", "Wonderful! Clap, clap!", "すばらしい！ パチパチ！"],
    ]),
  ], ["I learned a lot about the animals!", "どうぶつの こと、たくさん わかったよ！"]),

  L(431, "haru", [
    T("I play soccer every day. What do you do every day?", "ぼくは まいにち サッカーを するんだ。きみは まいにち なにを する？", [
      ["I play baseball every day.", "まいにち やきゅうを するよ。", "Cool! You must be strong!", "かっこいい！ きっと つよいね！"],
      ["I play the piano every day.", "まいにち ピアノを ひくよ。", "Wow! That's great!", "わあ！ すごいね！"],
      ["I play 〇〇 every day.", "まいにち 〇〇 を するよ。", "Nice! Every day!", "いいね！ まいにち！"],
    ]),
    T("And look! I'm playing soccer now! What are you doing now?", "それに みて！ いま サッカーを してるよ！ きみは いま なにを してる？", [
      ["I'm resting now.", "いまは やすんでるよ。", "OK! Drink some water!", "わかった！ おみずを のんでね！"],
      ["I'm watching now!", "いまは みてるよ！", "Ha ha! Watch this kick!", "あはは！ この キックを みてて！"],
    ]),
    T("Do you play soccer, too?", "きみも サッカーを する？", [
      ["Yes, I do! I love soccer!", "うん、するよ！ サッカー だいすき！", "Me too! Let's play!", "ぼくも！ やろう！"],
      ["No, I don't. But I can try!", "ううん、しない。でも やって みる！", "Great! It's easy. Just kick!", "いいね！ かんたんだよ。けるだけ！"],
    ]),
    T("Look! Ms. Emma is watching us. Let's call her!", "みて！ エマせんせいが みてる。よんで みよう！", [
      ["Come and join us!", "いっしょに やろう！", "Yay! She's coming!", "やった！ きて くれる！"],
      ["Let's play together!", "いっしょに あそぼう！", "Yes! More players, more fun!", "うん！ ひとが おおいほど たのしい！"],
    ]),
    T("Now we're all playing! What are you doing now?", "みんなで やってる！ きみは いま なにを してる？", [
      ["I'm running now!", "いま はしってる！", "Go, go! Here comes the ball!", "いけ、いけ！ ボールが いくよ！"],
      ["I'm passing the ball!", "ボールを パスしてる！", "Nice pass! I got it!", "ナイス パス！ とったよ！"],
    ]),
  ], ["This is the best game ever!", "さいこうの しあい だね！"]),

  L(432, "kiko", [
    T("I have the ball! Are you open?", "ボールを もってるよ！ フリー？", [
      ["Yes! I'm open!", "うん！ フリーだよ！", "OK! Here it comes!", "よし！ いくよ！"],
      ["Yes! Pass the ball!", "うん！ パスして！", "Here you go!", "はい、いくよ！"],
    ]),
    T("Nice stop! Now kick it! The goal is right there!", "ナイス トラップ！ けって！ ゴールは すぐ そこ！", [
      ["OK! Here I go!", "よし！ いくよ！", "Oh no! The goalkeeper caught it! Nice try!", "あーあ！ キーパーに とられた！ おしい！"],
      ["I'm kicking it!", "けるよ！", "Oh! It hit the post! Nice try!", "あっ！ ポストに あたった！ おしい！"],
    ]),
    T("My turn! I kicked the ball. I missed!", "わたしの ばん！ けったよ。はずれた！", [
      ["Nice try!", "おしい！", "Thanks! Next time!", "ありがとう！ つぎこそ！"],
      ["That's OK! You can do it!", "だいじょうぶ！ できるよ！", "Thanks! I'll try again!", "ありがとう！ また やって みる！"],
    ]),
    T("The goalkeeper threw the ball to me. Where are you?", "キーパーが わたしに ボールを なげたよ。きみは どこ？", [
      ["I'm here! I'm open!", "ここ！ フリーだよ！", "OK! Here it comes! Goal!", "よし！ いくよ！ ゴール！"],
      ["Over here! Pass the ball!", "こっち！ パスして！", "Here you go! Shoot! Goal!", "いくよ！ シュート！ ゴール！"],
    ]),
    T("The game is over! Let's shake hands with the other team.", "しあい しゅうりょう！ あいての チームと あくしゅ しよう。", [
      ["Good game!", "いい しあい だった！", "Yes! They played well, too!", "うん！ あいても じょうず だったね！"],
      ["Thanks for the game!", "しあい ありがとう！", "They're smiling, too!", "あいても わらってるね！"],
    ]),
  ], ["You're a great teammate!", "きみは さいこうの チームメイト だよ！"]),

  L(433, "riko", [
    T("I'm running up the hill. I'm so tired!", "おかを はしって のぼってる。すごく つかれた！", [
      ["Keep going! You can do it!", "そのまま がんばって！ できるよ！", "Thanks! I'll try!", "ありがとう！ がんばる！"],
      ["Don't give up!", "あきらめないで！", "OK! I'll try!", "うん！ がんばる！"],
    ]),
    T("My legs are so tired. Can I stop?", "あしが すごく つかれた。とまっても いい？", [
      ["Come on! Don't give up!", "がんばれ！ あきらめないで！", "OK! I'll keep running!", "わかった！ はしり つづける！"],
      ["Just a little more! You can do it!", "あと すこし！ できるよ！", "OK! Thank you!", "わかった！ ありがとう！"],
    ]),
    T("Oh, look! It's downhill now!", "あっ、みて！ ここから くだりざかだ！", [
      ["Great! Keep going!", "いいね！ そのまま！", "Yay! It's easy now!", "やった！ らくに なった！"],
      ["Run fast now!", "いまだ、はやく はしって！", "OK! Here I go!", "よし！ いくよ！"],
    ]),
    T("Is the finish line far?", "ゴールは とおい？", [
      ["No! You're almost there!", "ううん！ もう すこし！", "Really? I can see it now!", "ほんと？ いま みえた！"],
      ["It's very close! Keep going!", "すごく ちかいよ！ がんばって！", "OK! Just a little more!", "うん！ あと すこし！"],
    ]),
    T("I did it! I finished the race!", "やった！ ゴール した！", [
      ["You did it! Congratulations!", "やったね！ おめでとう！", "Thank you! I'm so happy!", "ありがとう！ すごく うれしい！"],
      ["Wow! You're so strong!", "わあ！ すごく つよいね！", "Thanks! Your cheering helped me!", "ありがとう！ おうえんの おかげだよ！"],
    ]),
  ], ["Now let's rest and drink some water!", "さあ、やすんで おみずを のもう！"]),

  L(434, "birimo", [
    T("The tug-of-war is starting! Look at everyone! What do you see?", "つなひきが はじまる！ みんなを みて！ なにが みえる？", [
      ["Everyone is pulling hard!", "みんな いっしょうけんめい ひっぱってる！", "Yes! Pull, pull!", "うん！ ひけ、ひけ！"],
      ["The rope is moving!", "つなが うごいてる！", "Yes! Left and right!", "うん！ ひだりに みぎに！"],
    ]),
    T("Look at the rope! Who's winning?", "つなを みて！ どっちが かってる？", [
      ["The red team is!", "あかチーム！", "Yes! The red team is strong!", "うん！ あかチームは つよいね！"],
      ["The blue team is!", "あおチーム！", "Really? Look again!", "ほんと？ もう いちど みて！"],
    ]),
    T("Oh! The rope is moving the other way! Now you ask me!", "あっ！ つなが はんたいに うごいてる！ こんどは きみが きいて！", [
      ["Who's winning now?", "いまは どっちが かってる？", "The blue team is! Wow!", "あおチームだ！ すごい！"],
      ["Is the blue team winning?", "あおチームが かってる？", "Yes! They're pulling hard!", "うん！ つよく ひっぱってる！"],
    ]),
    T("Pull, pull! Let's cheer for the red team!", "ひけ、ひけ！ あかチームを おうえん しよう！", [
      ["Go, red team! Pull hard!", "がんばれ、あかチーム！ ひいて！", "Look! They're pulling back!", "みて！ ひっぱり かえしてる！"],
      ["Everyone is pulling hard! Go, go!", "みんな いっしょうけんめい！ いけ、いけ！", "Yes! What a great game!", "うん！ すごい しあい！"],
    ]),
    T("The red team won! What do you say to them?", "あかチームの かち！ なんて いう？", [
      ["Congratulations!", "おめでとう！", "Yes! They look so happy!", "うん！ すごく うれしそう！"],
      ["You did it, red team!", "やったね、あかチーム！", "They're jumping for joy!", "よろこんで ジャンプ してる！"],
    ]),
  ], ["Next time, let's pull together!", "つぎは いっしょに ひこうね！"]),

  L(435, "kiko", [
    T("Welcome to Sports Day! You're a reporter, too! Look at the track. What's happening?", "うんどうかいへ ようこそ！ きみも リポーターだよ！ トラックを みて。なにが おきてる？", [
      ["Haru is running!", "ハルが はしっています！", "Yes! He's so fast!", "うん！ すごく はやい！"],
      ["Birimo is jumping!", "ビリモが ジャンプ しています！", "Ha ha! He's so happy!", "あはは！ うれしそう！"],
    ]),
    T("And what about the people around the track?", "それに トラックの まわりの ひとたちは？", [
      ["Riko is cheering!", "リコが おうえん しています！", "Yes! She's so loud!", "うん！ こえが おおきいね！"],
      ["The kids are clapping!", "こどもたちが はくしゅ しています！", "Yes! Clap, clap!", "うん！ パチパチ！"],
    ]),
    T("Now it's the relay! Who's running?", "こんどは リレー！ だれが はしってる？", [
      ["Haru and Birimo are running!", "ハルと ビリモが はしっています！", "Yes! Haru has the baton!", "うん！ ハルが バトンを もってる！"],
      ["Haru is passing the baton!", "ハルが バトンを わたしています！", "Yes! Birimo has it now!", "うん！ いまは ビリモが もってる！"],
    ]),
    T("Look at Birimo! Is he running?", "ビリモを みて！ はしってる？", [
      ["No! He's flying!", "ううん！ とんでいます！", "Ha ha! Like a butterfly!", "あはは！ ちょうちょ みたい！"],
      ["Yes! He's running so fast!", "うん！ すごく はやく はしっています！", "Wow! He's in front now!", "わあ！ せんとうに なった！"],
    ]),
    T("Birimo is first! Everyone is clapping! What do you say?", "ビリモが 1ばん！ みんな はくしゅ してる！ なんて いう？", [
      ["What a race!", "すごい レース！", "Yes! The best race ever!", "うん！ さいこうの レース！"],
      ["Everyone is having fun!", "みんな たのしんでいます！", "Yes! Everyone is smiling!", "うん！ みんな えがお！"],
    ]),
    T("Our report is almost over. What do reporters say at the end?", "じっきょうは もう すぐ おわり。リポーターは さいごに なんて いう？", [
      ["Back to you!", "スタジオに おかえし します！", "Ha ha! Great reporting!", "あはは！ じょうずな じっきょう！"],
      ["Thank you for watching!", "みて くれて ありがとう！", "Perfect! Just like a TV reporter!", "ばっちり！ テレビの リポーター みたい！"],
    ]),
  ], ["Thanks, partner! See you next time!", "ありがとう、あいぼう！ また ね！"]),

  L(436, "riko", [
    T("Look at this picture! What's happening in it?", "この えを みて！ なにが おきてる？", [
      ["In the picture, a boy is reading.", "えの なかで、おとこのこが ほんを よんでいます。", "Yes! He's under a tree!", "そう！ きの したに いるね！"],
      ["In the picture, a girl is flying a kite.", "えの なかで、おんなのこが たこを あげています。", "Yes! Her kite is so high! And a boy is reading, too!", "そう！ たこが すごく たかい！ おとこのこも ほんを よんでるね！"],
    ]),
    T("Look next to the boy. What's there?", "おとこのこの となりを みて。なにが ある？", [
      ["There's a dog next to him.", "おとこのこの となりに いぬが いるよ。", "Yes! It's sleeping!", "そう！ ねてるね！"],
      ["There's a basket next to him.", "おとこのこの となりに かごが あるよ。", "Yes! Maybe it's his lunch! And a dog is sleeping there, too!", "そう！ おべんとう かもね！ いぬも ねてるよ！"],
    ]),
    T("Look at the girl with the kite. She's smiling. How does she feel?", "たこを もった おんなのこを みて。わらってる。どんな きもち かな？", [
      ["I think she's happy.", "うれしいんだと おもう。", "I think so, too!", "わたしも そう おもう！"],
      ["I think she's having fun.", "たのしんでると おもう。", "Yes! Kites are fun!", "うん！ たこあげは たのしいよね！"],
    ]),
    T("What's in the sky?", "そらには なにが ある？", [
      ["There's a big cloud.", "おおきな くもが あるよ。", "Ha ha! It looks like Birimo!", "あはは！ ビリモ みたい！"],
      ["Some birds are flying.", "とりが とんでるよ。", "Yes! Three little birds!", "そう！ ちいさな とりが 3わ！"],
    ]),
    T("Do you like this picture?", "この え、すき？", [
      ["Yes! I think it's beautiful.", "うん！ きれいだと おもう。", "Me too! The colors are so nice!", "わたしも！ いろが すてき！"],
      ["Yes! I think the dog is cute.", "うん！ いぬが かわいいと おもう。", "Ha ha! It's a sleepy dog!", "あはは！ ねむそうな いぬ だね！"],
    ]),
  ], ["Let's look at another picture next!", "つぎは べつの えを みよう！"]),

  L(437, "kiko", [
    T("Look at this big festival picture! What's on the left?", "この おおきな おまつりの えを みて！ ひだりには なにが ある？", [
      ["On the left, two girls are dancing.", "ひだりでは、ふたりの おんなのこが おどってる。", "Yes! They look so happy!", "うん！ すごく たのしそう！"],
      ["On the left, some kids are singing.", "ひだりでは、こどもたちが うたってる。", "Yes! I can almost hear them!", "うん！ うたが きこえそう！"],
    ]),
    T("What are they wearing?", "なにを みに つけてる？", [
      ["They're wearing flower crowns.", "はなの かんむりを かぶってる。", "So pretty!", "すごく かわいい！"],
      ["They're wearing pink dresses.", "ピンクの ドレスを きてる。", "Yes! They're so cute!", "うん！ かわいいね！"],
    ]),
    T("And what's in the middle?", "それに まんなかには なにが ある？", [
      ["In the middle, there's a big tree.", "まんなかには おおきな きが ある。", "Yes! It's so tall!", "うん！ すごく たかい！"],
      ["In the middle, a boy is climbing a tree.", "まんなかでは、おとこのこが きに のぼってる。", "Wow! He's very high!", "わあ！ すごく たかい ところ！"],
    ]),
    T("Now, what's on the right?", "じゃあ、みぎには なにが ある？", [
      ["On the right, they're eating lunch.", "みぎでは、みんなが おひるを たべてる。", "Yum! I'm hungry now!", "おいしそう！ おなかが すいてきた！"],
      ["On the right, people are playing music.", "みぎでは、みんなが えんそう してる。", "Nice! A festival band!", "いいね！ おまつりの バンド！"],
    ]),
    T("Oh! Where is Birimo in the picture?", "あれ！ えの なかの ビリモは どこ？", [
      ["He's not in the picture!", "えの なかに いないよ！", "Ha ha! Maybe he's hiding!", "あはは！ かくれてる のかも！"],
      ["Maybe he's behind the tree!", "きの うしろ かも！", "Ha ha! Good idea!", "あはは！ そう かもね！"],
    ]),
  ], ["What a busy festival!", "にぎやかな おまつり だね！"]),

  L(438, "haru", [
    T("Look! A big photo in the newspaper! Ask me about it!", "みて！ しんぶんに おおきな しゃしん！ この しゃしんの こと きいて！", [
      ["What's happening in this picture?", "この しゃしんで なにが おきてるの？", "People are cleaning the park!", "ひとたちが こうえんを そうじ してるんだ！"],
      ["Where is this park?", "これは どこの こうえん？", "It's near the plains! People are cleaning it.", "そうげんの ちかくだよ！ みんなで そうじ してる。"],
    ]),
    T("What are the people doing? Look closely!", "ひとたちは なにを してる？ よく みて！", [
      ["Some people are picking up trash.", "ごみを ひろってる ひとが いる。", "Yes! They have big bags!", "うん！ おおきな ふくろを もってるね！"],
      ["Some kids are carrying bags.", "ふくろを はこんでる こどもが いる。", "Yes! They're working hard!", "うん！ がんばってるね！"],
    ]),
    T("Why are they cleaning, do you think?", "どうして そうじ してると おもう？", [
      ["Because the wind was strong.", "かぜが つよかったから。", "Yes! It was windy last night.", "そう！ きのうの よる かぜが つよかったんだ。"],
      ["I think there's trash everywhere.", "ごみが いっぱい あるんだと おもう。", "Right! The wind blew it here.", "そのとおり！ かぜが はこんで きたんだ。"],
    ]),
    T("Look at the trees in the photo. What's happening there?", "しゃしんの きを みて。なにが おきてる？", [
      ["The trees are moving in the wind.", "きが かぜで ゆれてる。", "Yes! It's still windy!", "うん！ まだ かぜが つよいんだ！"],
      ["Some leaves are falling.", "はっぱが おちてる。", "Yes! Lots of leaves!", "うん！ はっぱが いっぱい！"],
    ]),
    T("I have an idea! Let's help them tomorrow!", "いい こと かんがえた！ あした てつだいに いこう！", [
      ["That's a good idea!", "それは いい アイデア！", "Great! I'll bring big bags!", "よし！ おおきな ふくろを もって いこう！"],
      ["Yes! We can go together!", "うん！ いっしょに いける！", "OK! Everyone can help, too!", "うん！ みんなも てつだえるね！"],
    ]),
  ], ["Let's make the park clean again!", "こうえんを また きれいに しよう！"]),

  L(439, "kiko", [
    T("Let's play Spot the Difference! In my picture, the cat is sleeping. What about yours?", "まちがいさがしを しよう！ わたしの えでは、ねこが ねてる。きみの えは？", [
      ["In my picture, the cat is eating fish.", "わたしの えでは、ねこが さかなを たべてる。", "Oh! Not the same!", "あっ！ おなじじゃ ない！"],
      ["In my picture, the cat is playing.", "わたしの えでは、ねこが あそんでる。", "Oh! That's not the same!", "あっ！ おなじじゃ ない！"],
    ]),
    T("That's a difference! What do you say?", "それが ちがいだね！ なんて いう？", [
      ["Found one!", "1つ みつけた！", "Yes! One difference!", "そう！ ちがい 1つめ！"],
      ["Yay! That's one!", "やった！ 1つめ！", "Yes! Four more to go!", "そう！ あと 4つ！"],
    ]),
    T("In my picture, two boys are running. What about yours?", "わたしの えでは、おとこのこが ふたり はしってる。きみの えは？", [
      ["In my picture, they're sitting on a bench.", "わたしの えでは、ベンチに すわってる。", "Found two! Great!", "2つめ！ いいね！"],
      ["In my picture, the boys are eating ice cream.", "わたしの えでは、アイスを たべてる。", "Ha ha! Found two!", "あはは！ 2つめ！"],
    ]),
    T("Now look at my picture and tell me a difference!", "こんどは わたしの えを みて、ちがいを おしえて！", [
      ["In your picture, the bird isn't flying.", "きみの えでは、とりは とんでない。", "Right! It's sitting on a tree!", "そのとおり！ きに とまってる！"],
      ["In your picture, the girl isn't smiling.", "きみの えでは、おんなのこが わらってない。", "Right! She's sleepy!", "そのとおり！ ねむそう なの！"],
    ]),
    T("Great! Two more. Look at the sky!", "いいね！ あと 2つ。そらを みて！", [
      ["In my picture, the sun is shining.", "わたしの えでは、たいようが でてる。", "In mine, it's raining! Found one more!", "わたしのは あめ！ また 1つ みつけた！"],
      ["I found one! There's a rainbow!", "みつけた！ にじが ある！", "Yes! No rainbow in mine!", "そう！ わたしのには にじが ない！"],
    ]),
  ], ["You have sharp eyes!", "めが いいね！"]),

  L(440, "riko", [
    T("Welcome to the Picture Talk Show! Please start!", "えの はっぴょうかいへ ようこそ！ はじめて！", [
      ["Let's look at my picture.", "わたしの えを みてください。", "OK! Show me!", "うん！ みせて！"],
      ["Hello, everyone! Here's my picture.", "みなさん、こんにちは！ これが わたしの えです。", "Wow! It's colorful!", "わあ！ カラフル だね！"],
    ]),
    T("What's happening in the picture?", "えの なかでは なにが おきてる？", [
      ["In the picture, it's raining.", "えの なかでは、あめが ふっています。", "Oh, a rainy day!", "あめの ひ なんだね！"],
      ["In the picture, it's sunny.", "えの なかでは、はれています。", "Oh, a sunny day!", "はれの ひ なんだね！"],
    ]),
    T("What are the people doing?", "ひとたちは なにを してる？", [
      ["People are running.", "ひとたちが はしっています。", "Ha ha! They're in a hurry!", "あはは！ いそいでるね！"],
      ["Kids are playing in the park.", "こどもたちが こうえんで あそんでいます。", "Fun! I want to play, too!", "たのしそう！ わたしも あそびたい！"],
    ]),
    T("Is anyone holding something?", "なにか もってる ひとは いる？", [
      ["A girl is holding an umbrella.", "おんなのこが かさを もっています。", "Oh! A big umbrella!", "あっ！ おおきな かさ！"],
      ["A boy is holding a ball.", "おとこのこが ボールを もっています。", "Yes! He wants to play!", "うん！ あそびたいんだね！"],
    ]),
    T("Nice! What do you think about the people?", "いいね！ ひとたちに ついて どう おもう？", [
      ["I think they're kind.", "みんな やさしいんだと おもいます。", "I think so, too!", "わたしも そう おもう！"],
      ["I think they're happy.", "みんな うれしいんだと おもいます。", "Yes! Everyone is smiling!", "うん！ みんな えがおだね！"],
    ]),
    T("That's a great talk! How do you end it?", "すてきな はっぴょう！ さいごは なんて いう？", [
      ["Thank you for listening!", "きいて くれて ありがとう！", "Clap, clap! Wonderful!", "パチパチ！ すばらしい！"],
      ["That's my picture. Thank you!", "これが わたしの えです。ありがとう！", "Great job! Clap, clap!", "よく できました！ パチパチ！"],
    ]),
  ], ["Everyone loved your picture!", "みんな きみの えが だいすきに なったよ！"]),

  L(441, "riko", [
    T("Oh no! Look outside. How's the weather?", "あーあ！ そとを みて。てんきは どう？", [
      ["It's raining.", "あめが ふってる。", "Yes! We can't fly kites today.", "うん！ きょうは たこあげ できないね。"],
      ["It's rainy and windy!", "あめで かぜも つよい！", "Yes! Let's stay in the tent!", "うん！ テントに いよう！"],
    ]),
    T("Can we go outside?", "そとに いける？", [
      ["No. We're staying inside.", "ううん。なかに いよう。", "OK! The tent is warm.", "わかった！ テントは あったかいね。"],
      ["Not now. Let's play a game!", "いまは だめ。ゲームを しよう！", "Good idea! Let's play!", "いいね！ あそぼう！"],
    ]),
    T("What are we doing now?", "わたしたち、いま なにを してる？", [
      ["We're playing cards.", "トランプを してるよ。", "Yes! It's your turn!", "うん！ きみの ばんだよ！"],
      ["We're reading books.", "ほんを よんでるよ。", "Yes! This story is fun!", "うん！ この おはなし おもしろい！"],
      ["We're 〇〇ing.", "〇〇 を してるよ。", "Oh, fun!", "たのしいね！"],
    ]),
    T("Listen! The rain is getting stronger! Is it loud?", "きいて！ あめが つよく なってきた！ おとが おおきい？", [
      ["Yes! It's very loud!", "うん！ すごく おおきい おと！", "Yes! Drip, drop, drip, drop!", "うん！ ポツポツ、ザーザー！"],
      ["Yes, it is! But we're dry!", "うん、そう！ でも わたしたちは ぬれてない！", "Yes! Warm and dry!", "うん！ あったかくて ぬれてない！"],
    ]),
    T("Oh no! I'm getting wet! There's a hole in the tent!", "たいへん！ ぬれてきた！ テントに あなが ある！", [
      ["Sit next to me! It's dry here.", "わたしの となりに すわって！ ここは ぬれてないよ。", "Thanks! You're so kind!", "ありがとう！ やさしいね！"],
      ["Here! Use my towel!", "はい！ わたしの タオルを つかって！", "Thanks! I'm dry now!", "ありがとう！ かわいた！"],
    ]),
  ], ["Rainy days can be fun, too!", "あめの ひも たのしいね！"]),

  L(442, "haru", [
    T("The rain stopped! Let's go outside! What do you see?", "あめが やんだ！ そとに でよう！ なにが みえる？", [
      ["Look! A rainbow is coming out!", "みて！ にじが でてきた！", "Wow! It's so big!", "わあ！ すごく おおきい！"],
      ["The sun is coming out!", "たいようが でてきた！", "Yes! Look, there's a rainbow, too!", "うん！ みて、にじも あるよ！"],
    ]),
    T("What colors can you see?", "なにいろが みえる？", [
      ["I see red, yellow and blue!", "あか、きいろ、あおが みえる！", "Yes! And green, too!", "うん！ みどりも あるよ！"],
      ["I see purple and green!", "むらさきと みどりが みえる！", "Yes! So many colors!", "うん！ いろが いっぱい！"],
    ]),
    T("Look at it! What do you think?", "みて！ どう おもう？", [
      ["How beautiful!", "きれい！", "Yes! I love rainbows!", "うん！ にじ だいすき！"],
      ["It's so big!", "すごく おおきい！", "Yes! It goes over the hill!", "うん！ おかの うえまで つづいてる！"],
    ]),
    T("Look at the sky now. Is it dark?", "いまの そらを みて。くらい？", [
      ["No! The sky is getting brighter.", "ううん！ そらが あかるく なってきた。", "Right! The clouds are going away!", "そう！ くもが きえて いく！"],
      ["No, it isn't. It's blue now!", "ううん、くらくない。もう あおいよ！", "Right! A blue sky again!", "そう！ また あおぞらだ！"],
    ]),
    T("Why is there a rainbow? Is it magic?", "どうして にじが あるの？ まほう かな？", [
      ["No! The sun is shining on the raindrops.", "ううん！ たいようが あめつぶを てらしてるの。", "Oh! You know a lot!", "へえ！ よく しってるね！"],
      ["Maybe! It's so beautiful!", "そう かも！ すごく きれい！", "Ha ha! It looks like magic!", "あはは！ まほう みたいだね！"],
    ]),
  ], ["Look! The birds are flying under the rainbow!", "みて！ とりたちが にじの したを とんでる！"]),

  L(443, "riko", [
    T("Wow! I'm in the sunflower field! Look at the sunflowers!", "わあ！ ひまわりばたけに いるよ！ ひまわりを みて！", [
      ["The sunflowers are growing tall!", "ひまわりが おおきく そだってる！", "Yes! They're so tall!", "うん！ すごく たかい！"],
      ["They're so yellow!", "すごく きいろい！", "Yes! Like the sun!", "うん！ たいようみたい！"],
    ]),
    T("Look! I'm next to a sunflower. Is it taller than me?", "みて！ ひまわりの となりに たってるよ。わたしより たかい？", [
      ["Yes! It's taller than you!", "うん！ リコより たかい！", "Wow! It's a giant flower!", "わあ！ きょだいな はなだね！"],
      ["Yes, it is! It's very tall!", "うん、そう！ とても たかい！", "Ha ha! I'm so small!", "あはは！ わたし ちいさい！"],
    ]),
    T("Now you stand next to them! How tall are they?", "こんどは きみが となりに たって！ どのくらい たかい？", [
      ["They're taller than me!", "わたしより せが たかい！", "Ha ha! Taller than both of us!", "あはは！ ふたりより たかいね！"],
      ["They're very, very tall!", "とっても とっても たかい！", "Yes! I can't see the top!", "うん！ てっぺんが みえない！"],
    ]),
    T("Listen! Buzz, buzz! What is that?", "きいて！ ブンブン！ あれは なに？", [
      ["It's a bee!", "ハチだ！", "Yes! A little bee!", "うん！ ちいさな ハチ！"],
      ["A bee is flying!", "ハチが とんでる！", "Yes! It's coming this way!", "うん！ こっちに くる！"],
    ]),
    T("What is the bee doing now?", "ハチは いま なにを してる？", [
      ["It's visiting the flowers.", "はなに きてるよ。", "Yes! It's looking for food.", "うん！ ごはんを さがしてるんだね。"],
      ["It's flying away!", "とんでいっちゃう！", "Bye-bye, bee!", "バイバイ、ハチさん！"],
    ]),
  ], ["What a sunny field!", "おひさまいっぱいの はたけ だね！"]),

  L(444, "kiko", [
    T("It's night now. Look up! What can you see?", "もう よるだね。うえを みて！ なにが みえる？", [
      ["The stars are shining.", "ほしが かがやいてる。", "Yes! There are so many!", "うん！ いっぱい ある！"],
      ["I see so many stars!", "ほしが いっぱい みえる！", "Yes! They're shining so bright!", "うん！ すごく キラキラ してる！"],
    ]),
    T("Look over the hill. What's the moon doing?", "おかの ほうを みて。つきは なにを してる？", [
      ["The moon is rising.", "つきが のぼってくる。", "Yes! It's big and round!", "うん！ おおきくて まるいね！"],
      ["It's coming up!", "あがって くる！", "Yes! It's so bright!", "うん！ すごく あかるい！"],
    ]),
    T("Look! A shooting star! Make a wish!", "みて！ ながれぼし！ ねがいごとを して！", [
      ["I wish for a puppy!", "こいぬが ほしい！", "Oh, I hope it comes true!", "かなうと いいね！"],
      ["I wish for 〇〇.", "〇〇 が ほしいな。", "That's a nice wish!", "すてきな ねがいごと！"],
    ]),
    T("What is Birimo wishing for, do you think?", "ビリモは なにを ねがってると おもう？", [
      ["I think he wants a big cake!", "おおきな ケーキが ほしいんだと おもう！", "Ha ha! You're right!", "あはは！ あたり！"],
      ["I think he wants more cookies!", "もっと クッキーが ほしいんだと おもう！", "Ha ha! Maybe!", "あはは！ そう かも！"],
    ]),
    T("It's getting late. Are you getting sleepy?", "おそく なってきたね。ねむく なってきた？", [
      ["Yes. I'm getting sleepy. Good night!", "うん。ねむく なってきた。おやすみ！", "Good night! Sleep well!", "おやすみ！ ぐっすり ねてね！"],
      ["Not yet! I want to watch the stars.", "まだ！ ほしを みて いたい。", "OK! Just five more minutes!", "わかった！ あと 5ふん だけね！"],
    ]),
  ], ["Good night! Sweet dreams!", "おやすみ！ いい ゆめを！"]),

  L(445, "riko", [
    T("I'm writing my Plains Diary. Listen! Today, I saw a rainbow!", "そうげん にっきを かいてるの。きいて！ きょう、にじを みたよ！", [
      ["That's so nice!", "すてき！", "Thanks! It was so big!", "ありがとう！ すごく おおきかったの！"],
      ["Wow! I want to see one, too!", "わあ！ わたしも みたい！", "Maybe tomorrow!", "あした みられる かもね！"],
    ]),
    T("Now it's your diary! How does it start?", "こんどは きみの にっき！ どう はじまる？", [
      ["Today, I'm writing my diary.", "きょう、わたしは にっきを かいています。", "Good start!", "いい はじまり！"],
      ["Today, I'm sitting in the tent.", "きょう、わたしは テントに すわっています。", "Me too! It's cozy here!", "わたしも！ ここ、いごこちが いいね！"],
      ["Today, I'm 〇〇ing.", "きょう、わたしは 〇〇 を しています。", "Oh, nice!", "いいね！"],
    ]),
    T("How's the weather outside?", "そとの てんきは どう？", [
      ["It's windy outside.", "そとは かぜが つよいです。", "Yes! Listen to the wind!", "うん！ かぜの おとを きいて！"],
      ["It's rainy outside.", "そとは あめです。", "Oh! Stay dry!", "わあ！ ぬれないでね！"],
      ["It's sunny outside.", "そとは はれです。", "Nice! A sunny day!", "いいね！ はれの ひ！"],
    ]),
    T("How do you feel today? Why?", "きょうは どんな きもち？ どうして？", [
      ["I'm happy because I saw a rainbow.", "にじを みたので、うれしいです。", "Me too! Rainbows make me happy!", "わたしも！ にじを みると うれしく なる！"],
      ["I'm happy because I played soccer.", "サッカーを したので、うれしいです。", "Nice! Soccer is fun!", "いいね！ サッカーは たのしいよね！"],
      ["I'm happy because 〇〇.", "〇〇 なので、うれしいです。", "That's great!", "よかったね！"],
    ]),
    T("Who is in your diary? What are they doing?", "きみの にっきには だれが いる？ なにを してる？", [
      ["Birimo is eating cookies again.", "ビリモが また クッキーを たべています。", "Ha ha! He loves cookies!", "あはは！ クッキーが だいすき だもんね！"],
      ["My friends are playing cards.", "ともだちが トランプを しています。", "Fun! I love cards!", "たのしそう！ トランプ だいすき！"],
    ]),
    T("That's a great diary! Can you tell me the last line?", "すてきな にっき！ さいごの 1ぎょうを おしえて くれる？", [
      ["Sure! Good night, diary!", "いいよ！ おやすみ、にっき！", "Ha ha! Good night, diary!", "あはは！ おやすみ、にっき！"],
      ["OK! Today was a great day!", "うん！ きょうは さいこうの 1にち！", "Yes, it was!", "うん、ほんとに！"],
    ]),
  ], ["Let's write again tomorrow!", "あしたも また かこうね！"]),

  L(446, "kiko", [
    T("Let's play the Gesture Game! I'm moving my arms like this. Guess what I'm doing!", "ジェスチャーゲームを しよう！ こう うでを うごかしてるよ。なにを してるか あてて！", [
      ["Are you swimming?", "およいでるの？", "No, I'm not! I'm flying!", "ちがうよ！ とんでるの！"],
      ["Are you flying?", "とんでるの？", "Yes, I am! You got it!", "そう！ あたり！"],
    ]),
    T("Your turn! Show me a gesture! Are you dancing?", "きみの ばん！ ジェスチャーを して！ おどってるの？", [
      ["Yes, I am!", "うん、そう！", "Yay! One point for me!", "やった！ わたしに 1てん！"],
      ["No, I'm not. I'm swimming!", "ちがうよ。およいでるの！", "Oh! Swimming! I see!", "あっ！ およいでるのか！"],
    ]),
    T("This is fun! Are you having fun? Are you tired?", "たのしいね！ たのしんでる？ つかれてる？", [
      ["Yes, I am! No, I'm not tired!", "うん、たのしい！ ううん、つかれてないよ！", "Me too! Let's play more!", "わたしも！ もっと やろう！"],
      ["Yes! I'm having fun!", "うん！ たのしんでるよ！", "Great! One more round!", "よかった！ もう 1かい！"],
    ]),
    T("My turn again. I'm moving my hands like this. Guess!", "また わたしの ばん。こう てを うごかしてるよ。あてて！", [
      ["Are you painting?", "えを かいてるの？", "No, I'm not. I'm cooking!", "ちがうよ。りょうりを してるの！"],
      ["Are you cooking?", "りょうりを してるの？", "Yes, I am! One point for you!", "そう！ きみに 1てん！"],
    ]),
    T("Now you do one more! Are you running?", "もう 1かい やって！ はしってるの？", [
      ["Yes, I am! You got it!", "うん、そう！ あたり！", "Yay! I'm good at this!", "やった！ わたし、とくい かも！"],
      ["No, I'm not! I'm jumping!", "ちがうよ！ ジャンプ してるの！", "Oh! Jumping! Ha ha!", "あっ！ ジャンプか！ あはは！"],
    ]),
  ], ["That was a fun game!", "たのしい ゲーム だったね！"]),

  L(447, "riko", [
    T("Let's play Who Is It! He's wearing glasses. He's holding a kite. Who is it?", "だれでしょう ゲームを しよう！ めがねを かけてて、たこを もってる。だれ かな？", [
      ["It's the man with the red kite!", "あかい たこの おとこの ひと！", "Yes! You found him!", "そう！ みつけたね！"],
      ["It's that boy over there!", "あそこの おとこのこ！", "Yes! Good eyes!", "そう！ めが いいね！"],
    ]),
    T("Look at the people here. Now you describe someone!", "ここの ひとたちを みて。こんどは きみが だれかを せつめい して！", [
      ["She's wearing a red hat.", "あかい ぼうしを かぶってる。", "OK! Tell me more!", "わかった！ もっと おしえて！"],
      ["She's wearing a yellow dress.", "きいろい ドレスを きてる。", "OK! I see two girls in yellow!", "わかった！ きいろの こが ふたり いる！"],
    ]),
    T("What is she doing?", "その こは なにを してる？", [
      ["She's holding a kite.", "たこを もってる。", "A kite? Many people have kites!", "たこ？ たこを もってる ひとは いっぱい いるよ！"],
      ["She's smiling and waving.", "わらって てを ふってる。", "Oh! I know! It's Kiko!", "あっ！ わかった！ キコだ！"],
    ]),
    T("One more! Describe a boy this time!", "もう 1かい！ こんどは おとこのこを せつめい して！", [
      ["He's holding a big balloon.", "おおきな ふうせんを もってる。", "A balloon? OK!", "ふうせん？ わかった！"],
      ["He isn't wearing a hat.", "ぼうしを かぶってない。", "No hat? OK!", "ぼうし なし？ わかった！"],
    ]),
    T("Give me one more hint. Then ask me the question!", "もう 1つ ヒントを ちょうだい。それから しつもん して！", [
      ["He isn't wearing shoes. Who is it?", "くつを はいてない。だれでしょう？", "It's Birimo! Ha ha!", "ビリモだ！ あはは！"],
      ["He's wearing a blue shirt. Who is it?", "あおい シャツを きてる。だれでしょう？", "It's Haru! I found him!", "ハルだ！ みつけた！"],
    ]),
  ], ["You're good at this game!", "この ゲーム、じょうず だね！"]),

  L(448, "haru", [
    T("I drew a picture of the plains. In my picture, horses are running. What's in your picture?", "そうげんの えを かいたよ。ぼくの えでは、うまが はしってる。きみの えには なにが ある？", [
      ["In my picture, a dog is running.", "わたしの えでは、いぬが はしってる。", "Nice! A fast dog!", "いいね！ はやい いぬ！"],
      ["In my picture, Birimo is eating a sandwich.", "わたしの えでは、ビリモが サンドイッチを たべてる。", "Ha ha! That's just like Birimo!", "あはは！ ビリモ らしい！"],
    ]),
    T("What's in the sky in your picture?", "きみの えの そらには なにが ある？", [
      ["There's a rainbow.", "にじが あるよ。", "Pretty! I love rainbows!", "きれい！ にじ だいすき！"],
      ["There's a big sun.", "おおきな たいようが あるよ。", "Nice! It's a sunny picture!", "いいね！ はれの えだね！"],
    ]),
    T("How's the weather in your picture?", "きみの えの てんきは どう？", [
      ["It's windy.", "かぜが つよいよ。", "Just like the plains!", "そうげん みたいだね！"],
      ["It's sunny.", "はれてるよ。", "Nice and warm!", "あったかそう！"],
    ]),
    T("What else is in your picture?", "きみの えには ほかに なにが ある？", [
      ["There's a big sunflower.", "おおきな ひまわりが あるよ。", "Wow! A tall sunflower!", "わあ！ せの たかい ひまわり！"],
      ["There's a little cat.", "ちいさな ねこが いるよ。", "Aww, so cute!", "わあ、かわいい！"],
    ]),
    T("Great sentences! Did you use capital letters and periods?", "すてきな ぶん！ おおもじと ピリオドを つかった？", [
      ["Yes, I did!", "うん、つかったよ！", "Perfect! Your sentences are great!", "かんぺき！ すばらしい ぶん だね！"],
      ["Yes! And spaces, too!", "うん！ スペースも！", "Wonderful! Very easy to read!", "すばらしい！ とても よみやすいよ！"],
    ]),
  ], ["Let's put our pictures on the wall!", "えを かべに はろう！"]),

  L(449, "kiko", [
    T("We're having a goodbye picnic! I'm eating a sandwich. What are you doing?", "さよなら ピクニック だよ！ わたしは サンドイッチを たべてる。きみは なにを してる？", [
      ["I'm making a flower crown.", "はなの かんむりを つくってるよ。", "So pretty! Ms. Emma will love it!", "すてき！ エマせんせい、よろこぶよ！"],
      ["I'm drinking juice.", "ジュースを のんでるよ。", "Nice! It's a hot day!", "いいね！ あつい ひ だもんね！"],
      ["I'm 〇〇ing.", "〇〇 を してるよ。", "Oh, fun!", "たのしそう！"],
    ]),
    T("Oh! I'm doing something new now. Ask me!", "あっ！ いま あたらしい ことを してるよ。きいて みて！", [
      ["What are you doing?", "なにを してるの？", "I'm drawing the plains!", "そうげんの えを かいてるの！"],
      ["Are you drawing?", "えを かいてるの？", "Yes, I am! It's a picture of the plains!", "そう！ そうげんの えだよ！"],
    ]),
    T("Look up! Something is falling from the sky! What do you see?", "うえを みて！ そらから なにか おちてくる！ なにが みえる？", [
      ["Look! A feather is falling!", "みて！ はねが おちてくる！", "Yes! And it's shining!", "うん！ それに ひかってる！"],
      ["It's shining! It's the wind feather!", "ひかってる！ かぜの はねだ！", "Yes! We found it!", "うん！ みつけたね！"],
    ]),
    T("Birimo is trying to catch it! What is he doing now?", "ビリモが つかまえようと してる！ いま なにを してる？", [
      ["He's jumping!", "ジャンプ してる！", "Higher! Higher!", "もっと たかく！"],
      ["Look! He's catching it!", "みて！ つかまえてる！", "Yes! He got it!", "うん！ とった！"],
    ]),
    T("Look! The feather is pointing at the map! What do you think?", "みて！ はねが ちずを さしてる！ どう おもう？", [
      ["I think it's a new adventure!", "あたらしい ぼうけんだと おもう！", "Yes! I'm so excited!", "うん！ わくわく する！"],
      ["It's showing a new place!", "あたらしい ばしょを おしえてる！", "Yes! Let's look at the map!", "うん！ ちずを みよう！"],
    ]),
    T("Our time here is almost over. How was it?", "ここで すごす じかんも もう すぐ おわり。どう だった？", [
      ["This was so much fun!", "すごく たのしかった！", "Me too! I loved it!", "わたしも！ だいすき だった！"],
      ["I loved the kites and the rainbow!", "たこと にじが だいすき だった！", "Me too! What a great time!", "わたしも！ さいこうの じかん だった！"],
    ]),
  ], ["Thank you, Windy Plains!", "ありがとう、かぜの そうげん！"]),

  L(450, "haru", [
    T("Welcome to the live show on the plains! I'm the reporter. How are you all?", "そうげんの じっきょう ショーへ ようこそ！ ぼくが リポーターだよ。みんな、げんき？", [
      ["We're having a great time!", "すごく たのしんでるよ！", "Great! Me too!", "よかった！ ぼくも！"],
      ["We're great! It's so sunny!", "げんきだよ！ すごく いい てんき！", "Yes! A perfect day for a show!", "うん！ ショーに ぴったりの ひ！"],
    ]),
    T("Look at the stage! What are the girls doing?", "ステージを みて！ おんなのこたちは なにを してる？", [
      ["Riko and Kiko are dancing.", "リコと キコが おどっています。", "Yes! They're great dancers!", "うん！ ダンスが じょうず！"],
      ["They're dancing and singing!", "おどって うたってる！", "Yes! What a great song!", "うん！ すてきな うた！"],
    ]),
    T("And look up! What's happening in the sky?", "それに うえを みて！ そらで なにが おきてる？", [
      ["Look! Birimo is flying a kite!", "みて！ ビリモが たこを あげています！", "Yes! It's so high!", "うん！ すごく たかい！"],
      ["Look! The kite is flying away!", "みて！ たこが とんでいく！", "Look! Birimo is going with it!", "みて！ ビリモも いっしょに とんでいく！"],
    ]),
    T("Oh no! The kite is pulling him up! Let's cheer for him!", "たいへん！ たこに ひっぱられてる！ おうえん しよう！", [
      ["Keep going! Hold the string!", "がんばって！ いとを はなさないで！", "Yes! He's holding on!", "うん！ ちゃんと つかまってる！"],
      ["You can do it! Keep going!", "できるよ！ がんばって！", "Look! He's coming down!", "みて！ おりて くる！"],
    ]),
    T("He's landing! Where is he now?", "おりてきた！ いま どこ？", [
      ["He's next to the sunflowers.", "ひまわりの となりに いる。", "Yes! He's OK!", "うん！ だいじょうぶ みたい！"],
      ["He's on the grass!", "くさの うえに いる！", "Good! A soft landing!", "よかった！ ふんわり ちゃくちだ！"],
    ]),
    T("Look! The wind feather is glowing! What does the map show?", "みて！ かぜの はねが ひかってる！ ちずには なにが うつってる？", [
      ["It shows old stone ruins!", "ふるい いしの いせきが うつってる！", "Wow! A new adventure!", "わあ！ あたらしい ぼうけんだ！"],
      ["Look! A new path is shining!", "みて！ あたらしい みちが ひかってる！", "Yes! Let's follow it!", "うん！ ついて いこう！"],
    ]),
  ], ["What a show! Let's follow the map!", "すごい ショー！ ちずに ついて いこう！"]),
];
