/**
 * run20 A: ワールド38（L1111〜1140・こころの こうげん）の ロールプレイ台本。
 * 小6（ステージ4・4〜6 ターン）。5 ターン 10・6 ターン 20。
 * ふりかえり・はっぴょう・ワールドの おわりの L1115・L1120・L1125・L1130・L1135・L1139・L1140 は 6 ターン。
 * 目標が「A ― B」で 子どもが A と B の りょうほうを いう ひつようが ある レッスン（L1111・L1112・L1116・L1119・L1123・L1124・L1126・L1127・L1129・L1132・L1134・L1137・L1138）も
 * 「Now let's switch!」を はさむ ため 6 ターン。
 * 相手の セリフの あとに こどもが こたえ、相手は その こたえに 反応する。
 * 日本語は ひらがな・カタカナ だけ（ワールド1〜22 と そろえる）。
 */
import { L, T, type LessonRolePlay } from "./helpers";

export const WORLD_38: LessonRolePlay[] = [
  L(1111, "kiko", [
    T("Let's pretend I'm Puff. I'm floating right next to you. Hello there!", "わたしは パフって ことに しよう。きみの すぐ よこに ふわふわ うかんで いるよ。こんにちは！", [
      ["Hello! Who are you?", "こんにちは！ あなたは だれ？", "I'm Puff, the little cloud of these hills. Welcome!", "わたしは パフ。この おかの ちいさな くもよ。ようこそ！"],
      ["Wow, a talking cloud! Who are you?", "わあ、しゃべる くもだ！ あなたは だれ？", "Ha ha! I'm Puff, and I live here in the highlands. Welcome!", "あはは！ わたしは パフ。この こうげんに すんで いるの。ようこそ！"],
    ]),
    T("Look at the green hills and all the sheep! Now look up. A bit of sunshine just came out above you. Do you know why?", "みどりの おかと たくさんの ひつじを みて！ こんどは うえを みて。きみの うえに おひさまが すこし でて きたわ。どうしてか わかる？", [
      ["Yes! The weather here changes with your feelings.", "うん！ ここの てんきは きもちで かわるんだよね。", "That's right! You must be feeling good.", "そのとおり！ きみは きっと いい きもち なのね。"],
      ["No. Is it because I'm smiling?", "ううん。わたしが わらって いるから？", "Good guess! Here, the sky follows your heart.", "いい よそう！ ここでは そらが こころに あわせて かわるの。"],
    ]),
    T("So, how are you really feeling? Why?", "それで、ほんとうは どんな きもち？ どうして？", [
      ["I'm excited, but a little nervous, because everything here is new.", "わくわく してるけど、ちょっと どきどき してる。ここは ぜんぶ はじめて だから。", "That makes sense. New places can feel like that.", "わかるわ。はじめての ところでは そう なるよね。"],
      ["I'm happy because I'm with my friends.", "ともだちと いっしょ だから うれしい。", "That's why the sunshine is so bright!", "だから おひさまが こんなに あかるいのね！"],
    ]),
    T("Now look over there. There's a rainbow, but it has no colors at all. Do you have a question?", "こんどは あっちを みて。にじが あるけど、いろが ぜんぜん ないの。なにか しつもんは ある？", [
      ["Yes. Why is the rainbow white?", "うん。どうして にじは しろいの？", "It's sad. People here stopped talking about their feelings, so the colors faded.", "かなしい はなしよ。ここの ひとたちが きもちを はなさなく なって、いろが きえて しまったの。"],
      ["Yes. What happened to the colors?", "うん。いろは どう なったの？", "They faded away. People here stopped talking about their feelings.", "きえて しまったの。ここの ひとたちが きもちを はなさなく なったから。"],
    ]),
    T("Now let's switch! You're Puff, and I'm a new traveler. Hello, little cloud! Who are you? And why is the rainbow white?", "こんどは こうたい！ きみが パフで、わたしが あたらしい りょこうしゃ。こんにちは、ちいさな くもさん！ あなたは だれ？ それに、どうして にじは しろいの？", [
      ["I'm Puff, a little cloud. Because people stopped sharing their feelings.", "わたしは パフ、ちいさな くもだよ。みんなが きもちを はなさなく なったからなの。", "Oh, that's so sad. Then let's share ours!", "まあ、かなしいわね。じゃあ わたしたちの きもちを はなそう！"],
      ["Hello! I'm Puff, a little cloud. People stopped sharing their feelings, so the colors faded.", "こんにちは！ わたしは パフ、ちいさな くもだよ。みんなが きもちを はなさなく なって、いろが きえたの。", "Oh no! Then I'll tell you how I feel right now.", "たいへん！ じゃあ いまの わたしの きもちを はなすね。"],
    ]),
    T("Let's switch back! I'm Puff again. Will you help me bring the colors back?", "また こうたい！ わたしは また パフ。いろを とりもどすのを てつだって くれる？", [
      ["Yes! Let's share our feelings and bring the colors back.", "うん！ きもちを はなして、いろを とりもどそう。", "Hooray! I can feel the sun getting warmer.", "やった！ おひさまが あたたかく なって きたわ。"],
      ["Sure! I'm in. I'll tell you how I feel every day.", "いいよ！ まかせて。まいにち きもちを はなすね。", "That's the best promise ever!", "さいこうの やくそくね！"],
    ]),
  ], ["Look, a little sunshine above us! Let's go meet Grandma Rowan at her farmhouse!", "みて、わたしたちの うえに おひさまが すこし！ ローワンおばあさんの のうかへ あいに いこう！"]),

  L(1112, "birimo", [
    T("Let's pretend I'm Grandma Rowan. Good morning, dear! Here are some warm pancakes, and here's the syrup. How do you feel about the pancakes?", "ぼくは ローワンおばあさんって ことに しよう。おはよう！ あたたかい パンケーキと シロップ だよ。パンケーキは どう だい？", [
      ["I'm thrilled! They smell so good.", "すごく わくわく する！ とても いい におい。", "Oh, I'm so glad! Eat them while they're warm.", "おや、うれしいね！ あたたかい うちに おたべ。"],
      ["I'm not just happy. I'm over the moon!", "うれしい だけ じゃ ないよ。さいこうに しあわせ！", "Over the moon! Ho ho, that's wonderful.", "さいこうに しあわせ！ ほっほっ、すばらしいね。"],
    ]),
    T("Why do you feel that way, dear?", "どうして そんな きもち なんだい？", [
      ["Because pancakes are my favorite breakfast.", "パンケーキが いちばん すきな あさごはん だから。", "Then you can have as many as you like!", "それなら すきな だけ おたべ！"],
      ["Because I was so hungry after our long walk.", "ながい さんぽの あとで、おなかが ぺこぺこ だったから。", "Of course! These hills make everyone hungry.", "そうだろうね！ この おかを あるくと だれでも おなかが すくよ。"],
    ]),
    T("I made them with eggs from my own hens. Try some with the syrup!", "うちの にわとりの たまごで つくったんだよ。シロップを かけて たべて ごらん！", [
      ["Wow, they're so soft and sweet!", "わあ、ふわふわで あまい！", "Ho ho! My mother taught me this recipe.", "ほっほっ！ わたしの おかあさんが おしえて くれた つくりかた なんだよ。"],
      ["Yum! They're even better with syrup!", "おいしい！ シロップを かけると もっと おいしい！", "I knew you'd like that!", "きっと きに いると おもったよ！"],
    ]),
    T("Everyone in this village is happy you came. How do you feel about staying here?", "この むらの みんなが きみが きて くれて よろこんで いるよ。ここに いるのは どんな きもち だい？", [
      ["I'm grateful for your kindness, Grandma Rowan.", "ローワンおばあさん、やさしく して くれて、ほんとうに ありがとう。", "Oh my, what kind words!", "おやまあ、なんて やさしい ことば だろう！"],
      ["I'm so happy here. Everyone is so nice to us.", "ここに いられて とても うれしい。みんな とても やさしいから。", "That warms my old heart.", "わたしの こころが ぽかぽか するよ。"],
    ]),
    T("Now let's switch! You're Grandma Rowan, and I'm a hungry guest. Here I am at your table!", "こんどは こうたい！ きみが ローワンおばあさんで、ぼくが おなかを すかせた おきゃくさん。テーブルに すわったよ！", [
      ["Good morning! Here are some pancakes. How do you feel about the pancakes?", "おはよう！ パンケーキを どうぞ。パンケーキは どう？", "I'm thrilled! I want to eat ten of them!", "すごく わくわく する！ 10まい たべたい！"],
      ["Welcome, dear! How do you feel about the pancakes?", "いらっしゃい！ パンケーキは どう？", "I'm over the moon! They look perfect.", "さいこうに しあわせ！ とっても おいしそう。"],
    ]),
    T("Let's switch back! I'm Grandma Rowan again. Would you like another pancake, dear?", "また こうたい！ ぼくは また ローワンおばあさん。パンケーキを もう 1まい どう だい？", [
      ["Yes, please! I'm thrilled about these pancakes.", "うん、おねがい！ この パンケーキに すごく わくわく してるよ。", "Here you go. Eat as much as you like!", "はい どうぞ。たくさん おたべ！"],
      ["No, thank you. I'm full, but I'm so happy.", "ううん、だいじょうぶ。おなかいっぱい。でも とても しあわせ。", "That's OK, dear. I'll save one for later.", "いいんだよ。あとで たべられる ように 1まい とって おくね。"],
    ]),
  ], ["Look, the whole kitchen is full of sunshine now!", "みて、だいどころ じゅうが おひさまで いっぱいだよ！"]),

  L(1113, "haru", [
    T("Let's pretend I'm Puff. Oh no! Biscuit the sheepdog just ran off with your sock! How are you really feeling?", "ぼくは パフって ことに しよう。たいへん！ ぼくようけんの ビスケットが きみの くつしたを もって いっちゃった！ ほんとうは どんな きもち？", [
      ["I'm a little annoyed, not angry.", "ちょっと イライラ してる だけ。おこっては ないよ。", "I see. He thinks it's a game!", "そうか。ビスケットは あそびだと おもって いるんだね！"],
      ["I'm angry! That's my favorite sock!", "おこってる！ いちばん すきな くつした なのに！", "Oh dear. Look, a little cloud is rumbling over you!", "あらら。みて、きみの うえで ちいさな くもが ゴロゴロ いってる！"],
    ]),
    T("How annoyed are you? Show me on the thermometer!", "どのくらい イライラ してる？ おんどけいで おしえて！", [
      ["About a three on the thermometer.", "おんどけいで だいたい 3 くらい。", "Only a three. That's not so bad.", "3 だけ なんだね。そんなに わるく ないね。"],
      ["About a seven. I'm really upset!", "だいたい 7。ほんとうに むかむか する！", "A seven! That's pretty high.", "7！ けっこう たかいね。"],
    ]),
    T("Look! Biscuit is wagging his tail and looking at you with big eyes. Is the number going down?", "みて！ ビスケットが しっぽを ふって、おおきな めで きみを みて いるよ。かずは さがって きた？", [
      ["Yes! I can't stay grumpy with him.", "うん！ ビスケットには ずっと おこって いられない。", "Ha ha! Those eyes work every time.", "あはは！ あの めには だれも かなわないね。"],
      ["Yes, a little. But my sock is all wet now.", "うん、すこし。でも くつしたが びしょびしょ。", "Oh no, a wet sock! That's no fun.", "ああ、ぬれた くつした！ それは いやだね。"],
    ]),
    T("Everyone gets angry sometimes. What do you do when you feel angry?", "だれでも おこる ことは あるよ。きみは おこった とき どう する？", [
      ["When I feel angry, I take a deep breath.", "おこった ときは、しんこきゅう するよ。", "That's a great idea. It helps me, too.", "いい かんがえ だね。ぼくにも きくよ。"],
      ["When I feel angry, I count to ten slowly.", "おこった ときは、ゆっくり 10 まで かぞえるよ。", "Counting is a smart way to calm down.", "かぞえるのは おちつく ための かしこい やりかた だね。"],
      ["I go for a walk and drink some water.", "さんぽを して、みずを のむよ。", "A walk can clear your head.", "さんぽを すると あたまが すっきり するよね。"],
    ]),
    T("Now let's switch! You're Puff, and I'm a traveler. Biscuit just took my hat! Ask me about it!", "こんどは こうたい！ きみが パフで、ぼくが りょこうしゃ。ビスケットが ぼくの ぼうしを もって いっちゃった！ きいて みて！", [
      ["How annoyed are you?", "どのくらい イライラ してる？", "About a two. He's so cute, I can't stay mad!", "2 くらい かな。かわいいから ずっと おこって いられないよ！"],
      ["Are you OK? How do you really feel?", "だいじょうぶ？ ほんとうは どんな きもち？", "I'm a little annoyed, but I'm OK.", "ちょっと イライラ してるけど、だいじょうぶ。"],
    ]),
  ], ["Let's switch back! I'm Puff again. You noticed your feelings so well today!", "また こうたい！ ぼくは また パフ。きょうは じぶんの きもちに よく きが ついたね！"]),

  L(1114, "haru", [
    T("Let's pretend I'm Puff. Oh no, you slipped into that muddy puddle! Are you OK?", "ぼくは パフって ことに しよう。たいへん、どろの みずたまりで すべっちゃったね！ だいじょうぶ？", [
      ["I'm fine. But my face is so hot!", "だいじょうぶ。でも かおが ほてってる！", "Look, there's pink mist all around you!", "みて、きみの まわりに ピンクの もやが でてるよ！"],
      ["Yes, I'm OK. But my pants are all muddy!", "うん、へいき。でも ズボンが どろだらけ！", "Oh dear! Mud everywhere! And look, there's pink mist all around you!", "あらら！ どろだらけ だね！ それに みて、きみの まわりに ピンクの もやが でてるよ！"],
    ]),
    T("Everyone on the village green laughed. How did you feel when everyone laughed?", "むらの ひろばの みんなが わらったね。みんなが わらった とき どんな きもち だった？", [
      ["I felt better, because they were kind.", "きもちが らくに なったよ。みんな やさしかったから。", "Kind laughs are the best. They laughed with you, not at you.", "やさしい わらいは いいね。きみを ばかに したんじゃ なくて、いっしょに わらったんだ。"],
      ["At first I felt shy, but a girl helped me up.", "さいしょは はずかしかったけど、おんなのこが おこして くれたの。", "How nice! And a boy said that puddle catches everybody.", "やさしいね！ それに おとこのこが、あの みずたまりでは だれでも すべるって いってたよ。"],
    ]),
    T("So, how would you describe your feelings today?", "それで、きょうの きもちを ことばに すると どう なる？", [
      ["I was so embarrassed, but then I felt relieved.", "すごく はずかしかったけど、そのあと ほっと したよ。", "Relieved! Look, the sun is coming out again.", "ほっと した！ みて、また おひさまが でて きたよ。"],
      ["I was so embarrassed! My face turned pink.", "すごく はずかしかった！ かおが ピンクに なったよ。", "That's why the mist was pink!", "だから もやが ピンク だったんだね！"],
    ]),
    T("Have you ever felt nervous about something new? What happened?", "あたらしい ことで きんちょう した ことは ある？ どう なった？", [
      ["At first I was nervous, but then I had fun.", "さいしょは きんちょう したけど、そのあと たのしく なったよ。", "That happens a lot with new things!", "あたらしい ことって よく そう なるよね！"],
      ["At my first swimming lesson, I was scared. But I made a friend.", "はじめての すいえいの レッスンで こわかった。でも ともだちが できたよ。", "A new friend! That's a happy ending.", "あたらしい ともだち！ しあわせな おわりかた だね。"],
    ]),
    T("Now let's switch! You're Puff, and I just slipped in the mud. Everyone laughed. Ask me about it!", "こんどは こうたい！ きみが パフで、ぼくが どろで すべった ところ。みんなが わらったよ。きいて みて！", [
      ["How did you feel when everyone laughed?", "みんなが わらった とき どんな きもち だった？", "I felt embarrassed, but they helped me up. So I laughed, too!", "はずかしかったけど、みんなが おこして くれたんだ。だから ぼくも わらったよ！"],
      ["Are you OK? Did you get hurt?", "だいじょうぶ？ けがは しなかった？", "No, I'm fine! Just a little muddy.", "ううん、へいき！ ちょっと どろが ついた だけ。"],
    ]),
  ], ["Let's switch back! I'm Puff again. The sun is out, and the pink mist is gone!", "また こうたい！ ぼくは また パフ。おひさまが でて、ピンクの もやは きえたよ！"]),

  L(1115, "kiko", [
    T("Let's pretend I'm Puff. Welcome to tonight's feelings weather report! You're our first guest. What's the forecast for your feelings?", "わたしは パフって ことに しよう。こんやの きもちの てんきよほうへ ようこそ！ きみが さいしょの ゲストよ。きみの きもちの よほうは？", [
      ["Today, my feelings are cloudy with some sunshine.", "きょうの わたしの きもちは、くもり ときどき はれ。", "Cloudy with some sunshine! A little bit of both.", "くもり ときどき はれ！ りょうほう すこしずつ なのね。"],
      ["Today, my feelings are sunny and warm!", "きょうの わたしの きもちは、はれて ぽかぽか！", "Sunny and warm! I love that forecast.", "はれて ぽかぽか！ すてきな よほうね。"],
    ]),
    T("Why do you feel that way?", "どうして そんな きもち なの？", [
      ["Because I'm with my friends, and everyone here is kind.", "ともだちと いっしょで、ここの みんなが やさしいから。", "Friends make the sky brighter.", "ともだちが いると そらが あかるく なるわね。"],
      ["Because a little thing worried me, but now I feel better.", "ちいさな ことが しんぱい だったけど、いまは らくに なったから。", "I'm glad the clouds are moving away.", "くもが はなれて いって よかったわ。"],
    ]),
    T("Now let's switch! You're the host, and I'm the guest. Ask me about my weather!", "こんどは こうたい！ きみが しかいで、わたしが ゲスト。わたしの てんきを きいて！", [
      ["How's your weather today?", "きょうの あなたの てんきは どう？", "A little rainy. I'm nervous about the party on Saturday.", "すこし あめ。どようびの パーティーで どきどき して いるの。"],
      ["Good evening! What's the forecast for your feelings?", "こんばんは！ あなたの きもちの よほうは？", "Cloudy, but the sun is coming out!", "くもり。でも おひさまが でて きたわ！"],
    ]),
    T("Let's switch back! I'm Puff again. You met so many people in the highlands. How's your weather now?", "また こうたい！ わたしは また パフ。こうげんで たくさんの ひとに あったね。いまの きみの てんきは？", [
      ["It's sunny, because I made new friends.", "はれ。あたらしい ともだちが できたから。", "Sunny! I can feel the warm sunshine.", "はれ！ あたたかい ひざしを かんじるわ。"],
      ["It's warm and bright, because everyone is so kind.", "ぽかぽかで あかるいよ。みんな とても やさしいから。", "Warm and bright! What a lovely forecast.", "ぽかぽかで あかるい！ すてきな よほうね。"],
    ]),
    T("Wait! Look over at the rainbow! What do you see?", "まって！ にじの ほうを みて！ なにが みえる？", [
      ["Look! The red stripe came back!", "みて！ あかい しまが もどって きた！", "It did! It's so bright!", "ほんとう！ とても あざやか！"],
      ["Red returned to the rainbow!", "にじに あかが もどった！", "Yes! The first color is here again!", "そう！ 1つめの いろが また みえるわ！"],
    ]),
    T("Only five colors to go! How do you feel now?", "のこりの いろは あと 5つ！ いまは どんな きもち？", [
      ["I'm so happy! Let's find the other colors together.", "すごく うれしい！ ほかの いろも いっしょに さがそう。", "Yes, let's! We make a great team.", "うん、そうしよう！ わたしたち いい チームね。"],
      ["I'm proud, because we named our feelings so well.", "じまんに おもう。みんな きもちを じょうずに ことばに できたから。", "You should be proud. Your words brought the red back!", "じまんして いいのよ。きみの ことばが あかを とりもどしたの！"],
    ]),
  ], ["What a wonderful weather report! Sleep well!", "すてきな てんきよほう だったね！ ぐっすり ねてね！"]),

  L(1116, "kiko", [
    T("There's a little rain cloud over my head. Can you see it?", "わたしの あたまの うえに ちいさな あまぐもが あるの。みえる？", [
      ["Yes, I can. What's wrong?", "うん、みえるよ。どう したの？", "My flute keeps squeaking. The party is on Saturday!", "フルートが ピーッて なっちゃうの。パーティーは どようび なのに！"],
      ["Yes. You look sad. Are you OK?", "うん。かなしそう。だいじょうぶ？", "Not really. My flute keeps making strange sounds.", "あんまり。フルートが へんな おとを だして しまうの。"],
    ]),
    T("I practice every day, but the high notes still sound terrible!", "まいにち れんしゅう してるのに、たかい おとが まだ ひどいの！", [
      ["That must be hard. I'm sorry to hear that.", "それは たいへんだね。つらかったね。", "Thanks. It really is hard.", "ありがとう。ほんとうに たいへん なの。"],
      ["Oh no. That sounds really frustrating.", "そんな。それは すごく くやしいね。", "It is. I feel like crying.", "うん。なきたく なっちゃう。"],
    ]),
    T("I feel like I'm getting worse. Sometimes I want to give up!", "どんどん へたに なって いる きが するの。ときどき やめたく なっちゃう！", [
      ["Do you want to talk about it?", "その こと、はなしたい？", "Yes. My fingers get stiff when I'm worried.", "うん。しんぱいに なると ゆびが かたく なっちゃうの。"],
      ["I'm listening. Tell me more.", "きいてるよ。もっと おしえて。", "Thanks. My fingers get stiff when I'm nervous.", "ありがとう。きんちょう すると ゆびが かたく なるの。"],
    ]),
    T("And I have to play in front of the whole village. What should I do?", "それに むらの みんなの まえで ふかなきゃ いけないの。どう したら いい？", [
      ["Let's practice together. I'll listen to you.", "いっしょに れんしゅう しよう。わたしが きいて いるよ。", "Really? That would help so much.", "ほんとう？ すごく たすかるわ。"],
      ["Take a deep breath before you play.", "ふく まえに しんこきゅう して みて。", "A deep breath. OK, I'll try it.", "しんこきゅう ね。うん、やって みる。"],
    ]),
    T("Now let's switch! You're me, and I'm your friend. There's a rain cloud over your head. What's wrong?", "こんどは こうたい！ きみが わたしで、わたしが きみの ともだち。きみの あたまの うえに あまぐもが あるよ。どう したの？", [
      ["My flute keeps squeaking.", "フルートが ピーッて なっちゃうの。", "Oh no. That must be hard.", "そんな。それは たいへんだね。"],
      ["The high notes on my flute sound terrible.", "フルートの たかい おとが ひどいの。", "Oh, I'm sorry. You practice so hard.", "ああ、つらいね。あんなに れんしゅう してるのに。"],
    ]),
    T("Do you want to talk about it?", "その こと、はなしたい？", [
      ["Yes, I'd like that.", "うん、はなしたいな。", "OK. I'm right here. Take your time.", "うん。ここに いるよ。ゆっくりで いいからね。"],
      ["Yes, please. I feel a little better already.", "うん、おねがい。もう すこし らくに なったよ。", "I'm glad. I'm all ears.", "よかった。しっかり きいてるよ。"],
    ]),
  ], ["Let's switch back! I'm Kiko again. Thanks for listening. Look, my rain cloud is getting lighter!", "また こうたい！ わたしは また キコ。きいて くれて ありがとう。みて、あまぐもが うすく なって きた！"]),

  L(1117, "kiko", [
    T("I'm so worried about Saturday. What if my hands start shaking?", "どようびが すごく しんぱい。もし てが ふるえだしたら どう しよう？", [
      ["I know how you feel. I had the same problem.", "その きもち、わかるよ。わたしも おなじ ことで こまったの。", "Really? I didn't know that!", "ほんとう？ しらなかった！"],
      ["Don't worry. Lots of people get nervous.", "しんぱい しないで。きんちょう する ひとは たくさん いるよ。", "I guess so. But I'm still scared.", "そう かもね。でも やっぱり こわいの。"],
    ]),
    T("Tell me about a time you were nervous!", "きみが きんちょう した ときの こと、おしえて！", [
      ["At my first piano recital, my hands were shaking.", "はじめての ピアノの はっぴょうかいで、てが ふるえて いたの。", "Your hands were shaking? That's exactly what I'm scared of!", "てが ふるえて いたの？ わたしが こわいのも それ なの！"],
      ["At my first swimming race, my legs were shaking.", "はじめての すいえいの レースで、あしが ふるえて いたの。", "A swimming race! That sounds scary.", "すいえいの レース！ こわそう。"],
      ["At my first soccer game, I was so nervous.", "はじめての サッカーの しあいで、すごく きんちょう したの。", "I know that feeling, too!", "その きもち、わたしも わかるわ！"],
    ]),
    T("How did you feel at that moment?", "その とき、どんな きもち だった？", [
      ["Terrible at first. I wanted to run away.", "さいしょは さいあく。にげだしたかった。", "Me too! That's how I feel now.", "わたしも！ いまの わたしが そう なの。"],
      ["I felt scared, and my face got hot.", "こわくて、かおが ほてったよ。", "Oh, I get that, too.", "ああ、わたしも そう なるわ。"],
    ]),
    T("So what did you do?", "それで、どう したの？", [
      ["I practiced slowly and kept going.", "ゆっくり れんしゅう して、つづけたよ。", "Slowly? That's a good idea. I always rush.", "ゆっくり？ いい かんがえ。わたし いつも あせっちゃうの。"],
      ["I took a deep breath and smiled at my family.", "しんこきゅう して、かぞくに にっこり したよ。", "Smiling at someone! I'll try that.", "だれかに にっこり する！ やって みるわ。"],
    ]),
    T("Now it's my turn to share a story. At my first flute lesson, my fingers got stuck, and I wanted to cry. Ask me about it!", "こんどは わたしが はなす ばん。はじめての フルートの レッスンで、ゆびが うごかなく なって、なきたく なったの。きいて みて！", [
      ["What did you do?", "どう したの？", "I asked my teacher for help, and I practiced every day.", "せんせいに たすけて もらって、まいにち れんしゅう したの。"],
      ["How did you feel?", "どんな きもち だった？", "Embarrassed! But my teacher said everyone starts that way.", "はずかしかった！ でも せんせいが みんな そこから はじまるって いって くれたの。"],
    ]),
  ], ["Your story really helped. Look, my rain cloud is getting smaller!", "きみの はなしで ほんとうに げんきが でたわ。みて、あまぐもが ちいさく なって きた！"]),

  L(1118, "birimo", [
    T("Oh no! My scarf fell apart again. It looks like a fishing net!", "ああ、もう！ マフラーが また ほどけちゃった。さかなを とる あみ みたい！", [
      ["Oh no! Do you want advice, or do you just want me to listen?", "あらら！ アドバイスが ほしい？ それとも、ただ きいて ほしい？", "Just listening would be nice.", "きいて くれるだけで うれしいな。"],
      ["Are you OK? What happened?", "だいじょうぶ？ なにが あったの？", "No! My yarn got all tangled again!", "だいじょうぶ じゃ ない！ けいとが また からまっちゃった！"],
    ]),
    T("Will you hear me out for a minute?", "ちょっとだけ ぼくの はなしを きいて くれる？", [
      ["Sure. I'm listening.", "うん。ちゃんと きいてるよ。", "Thanks. My yarn gets tangled every time.", "ありがとう。けいとが まいかい からまるんだ。"],
      ["Of course. Take your time.", "もちろん。ゆっくりで いいよ。", "Thanks. Every time I knit, the yarn gets tangled.", "ありがとう。あむ たびに けいとが からまるんだ。"],
    ]),
    T("Grandma Rowan makes it look so easy. But my stitches keep sliding off the needles!", "ローワンおばあさんは かんたんそうに あむのに。ぼくの あみめは ぼうから すべって おちちゃう！", [
      ["That sounds really frustrating. Which part is the hardest?", "それは すごく くやしいね。どこが いちばん むずかしい？", "Starting each new row. I always drop a stitch!", "あたらしい だんを はじめる ところ。いつも あみめを おとしちゃう！"],
      ["I see. Then what happened?", "そうなんだ。それから どう なったの？", "Then the whole scarf came apart!", "そうしたら マフラーが ぜんぶ ほどけちゃった！"],
    ]),
    T("Thanks for listening. I feel better already. Now let's switch! You're the knitter, and I'm your friend. Oh no! What's wrong?", "きいて くれて ありがとう。もう らくに なったよ。こんどは こうたい！ きみが あみものを する ひとで、ぼくが ともだち。あれ！ どう したの？", [
      ["I'm frustrated because my knitting keeps coming apart.", "あみものが ほどけて ばかりで、くやしいんだ。", "Oh no. That sounds hard.", "そんな。それは たいへんだね。"],
      ["My scarf fell apart again! It looks like a net!", "マフラーが また ほどけちゃった！ あみ みたい！", "Oh dear. What a mess!", "あらら。たいへんな ことに なったね！"],
    ]),
    T("Do you want advice, or do you just want me to listen?", "アドバイスが ほしい？ それとも、ただ きいて ほしい？", [
      ["I just want you to listen, please.", "ただ きいて くれれば いいよ。", "OK. I'm right here. Tell me everything.", "わかった。ここに いるよ。ぜんぶ はなして。"],
      ["I'd like some advice, please.", "アドバイスが ほしいな。おねがい。", "OK! Try knitting more slowly, and count your stitches.", "いいよ！ もっと ゆっくり あんで、あみめを かぞえて みて。"],
    ]),
  ], ["Let's switch back! I'm Birimo again. Now I'd like some advice, too! Maybe Puff's scarf will be ready by winter.", "また こうたい！ ぼくは また ビリモ。こんどは ぼくも アドバイスが ほしいな！ ふゆまでに パフの マフラーが できるかも。"]),

  L(1119, "kiko", [
    T("Oh no, the last note squeaked again. Maybe I shouldn't play tonight. What do you think?", "ああ、さいごの おとが また ピーッて なった。こんや ふくのは やめた ほうが いいかも。どう おもう？", [
      ["Cheer up! You'll do better next time.", "げんき だして！ つぎは もっと うまく いくよ。", "But next time is tonight! The whole village will be there.", "でも つぎって こんや なのよ！ むらの みんなが くるの。"],
      ["I think you should play. Your music is beautiful.", "ふいた ほうが いいと おもう。きみの おんがくは きれい だもん。", "Really? But I'm so nervous.", "ほんとう？ でも すごく きんちょう してるの。"],
    ]),
    T("What if I squeak in front of everyone?", "もし みんなの まえで ピーッて なったら どう しよう？", [
      ["You can do it! We're right here.", "きみなら できる！ わたしたちが そばに いるよ。", "Thanks. Knowing that makes me feel braver.", "ありがとう。そう きくと ゆうきが でるわ。"],
      ["Then just keep going. Nobody minds a little squeak.", "そしたら そのまま つづけて。ちょっと ピーッて なっても だれも きに しないよ。", "Keep going. OK, I can do that.", "つづける。うん、それなら できそう。"],
      ["Then we'll all squeak with you!", "そしたら みんなで いっしょに ピーッて いうよ！", "Ha ha! A squeaky band!", "あはは！ ピーピー バンド ね！"],
    ]),
    T("OK, I'll try. I really want to play this tune for everyone. Can you listen one more time?", "うん、やって みる。この きょくを みんなに きいて ほしいの。もう いちど きいて くれる？", [
      ["Sure! Go ahead.", "いいよ！ どうぞ。", "OK, here I go!", "よし、いくわよ！"],
      ["Of course! I'll clap for you.", "もちろん！ はくしゅ するね。", "That makes me smile already!", "それだけで もう にこにこ しちゃう！"],
    ]),
    T("The party's over, and I'm back! Ask me about my performance!", "パーティーが おわって もどって きたわ！ わたしの えんそうの こと、きいて！", [
      ["How did it go?", "どう だった？", "There was one tiny squeak, but I kept going, and everyone danced!", "ちいさく 1かい ピーッて なったけど、つづけたら みんな おどったの！"],
      ["You were amazing! Were you nervous?", "すごかったよ！ きんちょう した？", "Yes, at first! But then everyone started dancing.", "うん、さいしょは！ でも そのあと みんなが おどりだしたの。"],
    ]),
    T("Now let's switch! You played the flute at a party, and I'm your friend. I couldn't come, but I'm so curious! How did it go?", "こんどは こうたい！ きみが パーティーで フルートを ふいて、わたしが ともだち。わたしは いけなかったけど、きに なるの！ どう だった？", [
      ["It went really well!", "すごく うまく いったよ！", "I'm so happy for you! I wish I could have heard it.", "よかったね！ わたしも ききたかったな。"],
      ["There was one tiny squeak, but everyone danced!", "ちいさく 1かい ピーッて なったけど、みんな おどったよ！", "A tiny squeak is nothing! Everyone must have loved it.", "ちいさな ピーッなんて へいき！ みんな よろこんで いたのね。"],
    ]),
    T("Next week you'll play again, right? You can do it! We're right here!", "らいしゅうも また ふくんでしょ？ きみなら できる！ わたしたちが そばに いるよ！", [
      ["Thanks. That helps a lot.", "ありがとう。すごく こころづよいよ。", "Anytime! We'll be in the front row.", "いつでも！ いちばん まえの せきに いるね。"],
      ["Thanks! I'll practice every day.", "ありがとう！ まいにち れんしゅう するね。", "That's the spirit!", "その ちょうし！"],
    ]),
  ], ["Let's switch back! I'm Kiko again. You cheered me up so much!", "また こうたい！ わたしは また キコ。きみの おかげで すごく げんきが でたわ！"]),

  L(1120, "birimo", [
    T("Oh, I'm so upset. Something happened to my painting!", "ああ、すごく おちこんでる。ぼくの えが たいへんな ことに なったんだ！", [
      ["Oh no. Tell me what happened.", "そんな。なにが あったか はなして。", "I painted the purple heather and left it outside to dry.", "むらさきの ヒースを かいて、そとで かわかして いたんだ。"],
      ["Oh no! Are you OK?", "えっ！ だいじょうぶ？", "Not really. I painted the purple heather and left it outside to dry.", "あんまり。むらさきの ヒースを かいて、そとで かわかして いたんだ。"],
    ]),
    T("Then guess what? Biscuit ran right across it!", "そうしたら なんと、ビスケットが その うえを はしって いったんだ！", [
      ["Then what happened?", "それから どう なったの？", "My painting got muddy. There are paw prints all over my hills!", "えが どろだらけに なったんだ。ぼくの おかの えに あしあとが いっぱい！"],
      ["Oh no! Was it ruined?", "ええっ！ だめに なっちゃった？", "Yes! It's covered in muddy paw prints!", "うん！ どろの あしあとだらけ なんだ！"],
    ]),
    T("I worked on it for so long. And now it's a mess!", "あんなに ながい じかん かけたのに。もう めちゃくちゃ だよ！", [
      ["That must be hard. How do you feel now?", "それは つらいね。いまは どんな きもち？", "A little better. You didn't interrupt me once.", "すこし らくに なった。きみは いちども はなしを さえぎらなかったね。"],
      ["I'm sorry. You worked so hard on it.", "ざんねん だったね。いっしょうけんめい かいたのに。", "It helps to say it out loud.", "こえに だして いうと たすかるよ。"],
    ]),
    T("Now that I look again, the paw prints are kind of cute. What do you think?", "もう いちど みたら、あしあとって ちょっと かわいいかも。きみは どう おもう？", [
      ["I think so, too! Now it's a painting by you and Biscuit.", "わたしも そう おもう！ きみと ビスケットの えに なったね。", "Ha ha! My first painting with a partner!", "あはは！ はじめての ふたりの さくひん だ！"],
      ["They look like little flowers on the hills!", "おかに さいた ちいさな はな みたい！", "Flowers! I love that idea.", "はな！ その かんがえ、だいすき。"],
    ]),
    T("Now let's switch! You're the one with the problem, and I'm the listener. Oh no, you look upset. Tell me what happened!", "こんどは こうたい！ きみが こまって いる ひとで、ぼくが きく ひと。あれ、おちこんでる みたい。なにが あったか はなして！", [
      ["My painting got muddy.", "えが どろだらけに なっちゃったの。", "Oh no! That must be hard.", "そんな！ それは つらいね。"],
      ["I spilled juice on my homework!", "しゅくだいに ジュースを こぼしちゃった！", "Oh no! Sticky homework!", "ええっ！ べたべたの しゅくだい！"],
    ]),
    T("I'm right here, and I'm listening. Feeling any better?", "ぼくは ここに いるよ。ちゃんと きいてる。すこしは らくに なった？", [
      ["I feel calmer. Thanks for listening.", "おちついたよ。きいて くれて ありがとう。", "Anytime. That's what friends are for.", "いつでも どうぞ。ともだち だもん。"],
      ["Yes, a little. You're a good listener.", "うん、すこし。きみは ききじょうず だね。", "Thanks! I didn't interrupt once!", "ありがとう！ いちども さえぎらなかったよ！"],
    ]),
  ], ["Let's switch back! I'm Birimo again. Hey, look at the rainbow! Orange returned to the rainbow!", "また こうたい！ ぼくは また ビリモ。ねえ、にじを みて！ にじに オレンジが もどったよ！"]),

  L(1121, "haru", [
    T("Let's pretend I'm Puff. Oh, it's so foggy here! I turned all gray. What happened?", "ぼくは パフって ことに しよう。うわあ、すごい きりだ！ ぼく、はいいろに なっちゃった。なにが あったの？", [
      ["Haru and Riko had a fight about the map.", "ハルと リコが ちずの ことで けんか したの。", "A fight? Oh no. That's why I turned gray.", "けんか？ そんな。だから ぼくが はいいろに なったんだね。"],
      ["Two friends had an argument at the fork in the path.", "ふたりの ともだちが みちの わかれめで いいあいに なったの。", "Oh dear. Big feelings make big fog.", "あらら。おおきな きもちは おおきな きりに なるんだ。"],
    ]),
    T("Which way do you think we should go? Why?", "きみは どっちへ いく べきだと おもう？ どうして？", [
      ["I think we should go right, because it's safer.", "みぎへ いく べきだと おもう。その ほうが あんぜん だから。", "Safer is smart, especially in fog.", "あんぜんが いちばん。とくに きりの なかではね。"],
      ["I think we should go left, because it's shorter.", "ひだりへ いく べきだと おもう。その ほうが ちかいから。", "Shorter is nice. But fog makes every path tricky.", "ちかいのは いいね。でも きりの なかでは どの みちも あぶないよ。"],
    ]),
    T("Look! I can't even see my own feet now. What should we do?", "みて！ もう じぶんの あしも みえないよ。どう したら いい？", [
      ["The fog is getting thicker. Let's stop and stay together.", "きりが こく なって きた。とまって、みんなで いっしょに いよう。", "Good idea. Nobody should wander off.", "いい かんがえ。だれも はぐれない ように しよう。"],
      ["Let's hold hands and wait right here.", "てを つないで、ここで まとう。", "Yes! Holding hands keeps us safe.", "うん！ てを つなげば あんしん だね。"],
    ]),
    T("Let's all take a slow, deep breath. How are you really feeling right now?", "みんなで ゆっくり しんこきゅう しよう。いま ほんとうは どんな きもち？", [
      ["I'm a little scared, and I feel bad about the fight.", "ちょっと こわいし、けんかの ことで いやな きもち。", "Thank you for telling me. Your feelings matter.", "おしえて くれて ありがとう。きみの きもちは たいせつ だよ。"],
      ["I'm upset, because nobody listened to me.", "むかむか してる。だれも きいて くれなかったから。", "That hurts. It's hard when nobody listens.", "それは つらいね。きいて もらえないのは たいへん だよ。"],
    ]),
    T("Now let's switch! You're Puff, and I'm a lost traveler. The fog is everywhere! Ask me something!", "こんどは こうたい！ きみが パフで、ぼくが まいごの りょこうしゃ。どこも きりだらけ！ なにか きいて！", [
      ["Which way should we go?", "どっちへ いけば いい？", "I don't know! I can't see a thing!", "わからないよ！ なにも みえないんだ！"],
      ["How are you really feeling?", "ほんとうは どんな きもち？", "I'm scared. I can't see anything!", "こわいよ。なにも みえないんだ！"],
    ]),
  ], ["Let's switch back! I'm Puff again. Let's stay together and wait for the fog to thin.", "また こうたい！ ぼくは また パフ。みんなで いっしょに、きりが うすく なるのを まとう。"]),

  L(1122, "riko", [
    T("Let's pretend I'm your friend. Today at soccer, you didn't pass to me even once. I felt lonely!", "わたしは きみの ともだちって ことに しよう。きょうの サッカーで、きみは わたしに いちども パスして くれなかった。さびしかったよ！", [
      ["I'm sorry. I didn't mean to hurt you.", "ごめんね。きずつける つもりは なかったの。", "Thanks for saying that.", "そう いって くれて ありがとう。"],
      ["Oh no. I'm really sorry. I didn't know you felt that way.", "そんな。ほんとうに ごめん。そんな きもち だって しらなかった。", "Thanks for listening to me.", "きいて くれて ありがとう。"],
    ]),
    T("Why didn't you pass to me?", "どうして パスして くれなかったの？", [
      ["Because I wanted to score a goal so much.", "どうしても ゴールを きめたかったから。", "I see. You were really excited.", "そうなんだ。すごく はりきって いたのね。"],
      ["I didn't see you behind me. I was looking at the goal.", "うしろに いるのが みえなかったの。ゴールばかり みて いたから。", "Oh, so it wasn't on purpose.", "そっか、わざと じゃ なかったのね。"],
    ]),
    T("I got angry and shouted at you. I'm sorry.", "わたし、おこって きみに どなっちゃった。ごめんね。", [
      ["It's OK. I shouted too.", "いいよ。わたしも どなったし。", "Then let's start again.", "じゃあ もう いちど やりなおそう。"],
      ["It's OK. I didn't mean to shout at you, either.", "いいよ。わたしも どなる つもりは なかったの。", "Thanks. We both got upset.", "ありがとう。ふたりとも かっと なっちゃったね。"],
    ]),
    T("Next time, what can we do?", "つぎは どう したら いいかな？", [
      ["Next time, I'll look for you and pass the ball.", "つぎは きみを さがして、ボールを パスするね。", "Yay! I'll call your name, too.", "やった！ わたしも きみの なまえを よぶね。"],
      ["Let's practice passing together after school.", "ほうかごに いっしょに パスの れんしゅうを しよう。", "Great idea! We'll be a great team.", "いい かんがえ！ いい チームに なれるね。"],
    ]),
    T("That sounds good. Feeling better now?", "いいね。すこしは らくに なった？", [
      ["Better. We're getting there.", "さっきより いいよ。すこしずつね。", "Me too. Little by little.", "わたしも。すこしずつ ね。"],
      ["Yes, much better! Are you OK now?", "うん、ずっと らくに なった！ きみは もう だいじょうぶ？", "Yes! I'm happy we talked.", "うん！ はなせて よかった。"],
    ]),
  ], ["Thanks for saying sorry. Let's play soccer together again tomorrow!", "あやまって くれて ありがとう。あしたも いっしょに サッカー しよう！"]),

  L(1123, "kiko", [
    T("Let's pretend I'm Puff. Yesterday I had a little argument with the wind. Here's my Think-Back Card. Ask me the first question!", "わたしは パフって ことに しよう。きのう、かぜと ちょっと いいあいを したの。これが わたしの ふりかえり カード。さいしょの しつもんを して！", [
      ["What could you have done differently?", "どう すれば よかったと おもう？", "I could have listened to the wind. It was trying to help me!", "かぜの はなしを きけば よかった。わたしを たすけようと して いたの！"],
      ["What happened between you and the wind?", "かぜと なにが あったの？", "The wind pushed me, and I got grumpy. But it was trying to help me!", "かぜが わたしを おして、ふきげんに なったの。でも たすけようと して くれて いたのよ！"],
    ]),
    T("Now it's your turn. Let's pretend you and a friend argued about a game. What happened?", "こんどは きみの ばん。きみと ともだちが ゲームの ことで いいあいを した ことに しよう。なにが あったの？", [
      ["We both wanted to go first, and we got upset.", "ふたりとも さいしょに やりたくて、おこっちゃったの。", "Ah, going first. That happens a lot.", "ああ、じゅんばんね。よく ある ことよ。"],
      ["My friend changed the rules, and I got angry.", "ともだちが ルールを かえて、わたしが おこったの。", "Changing the rules can feel unfair.", "ルールを かえられると ずるいって かんじるよね。"],
    ]),
    T("How did you feel?", "どんな きもち だった？", [
      ["I felt angry at first, but then I felt bad.", "さいしょは おこって いたけど、そのあと いやな きもちに なった。", "That's honest. Thank you for sharing.", "すなおね。はなして くれて ありがとう。"],
      ["I was upset, because it didn't feel fair.", "むかむか した。ずるいって かんじたから。", "I understand. Fair play matters.", "わかるわ。ルールを まもるのは たいせつ だもの。"],
    ]),
    T("Look at the card again. What could you have done differently?", "もう いちど カードを みて。どう すれば よかったと おもう？", [
      ["I could have asked first.", "さきに きけば よかった。", "Asking first is a great idea.", "さきに きくのは いい かんがえね。"],
      ["I could have taken a deep breath.", "しんこきゅう すれば よかった。", "Yes! A deep breath helps a lot.", "そう！ しんこきゅうは とても きくわ。"],
    ]),
    T("Now let's pretend I'm your friend. What do you want to say to me?", "こんどは わたしが きみの ともだちって ことに しよう。わたしに なんて いいたい？", [
      ["I should have listened to you.", "きみの はなしを きけば よかった。", "Oh, I'm glad you said that.", "まあ、そう いって くれて うれしい。"],
      ["I could have explained it more calmly.", "もっと おちついて せつめい できたら よかった。", "That means a lot to me.", "そう いって もらえて すごく うれしい。"],
    ]),
    T("I'm sorry, too. I got upset too fast!", "わたしも ごめんね。すぐに おこっちゃった！", [
      ["Thanks for saying that.", "そう いって くれて ありがとう。", "Let's play together again tomorrow.", "あしたも また いっしょに あそぼう。"],
      ["It's OK. Let's talk calmly next time.", "いいよ。つぎは おちついて はなそう。", "Deal! Talking calmly is much better.", "きまり！ おちついて はなす ほうが ずっと いいね。"],
    ]),
  ], ["Now I'm Puff again. Thinking back helps friends grow closer!", "いまは また パフに もどったよ。ふりかえると ともだちと もっと なかよく なれるね！"]),

  L(1124, "birimo", [
    T("Let's pretend I'm your friend. We argued this morning, and I still feel a little upset. What do you want to say?", "ぼくは きみの ともだちって ことに しよう。けさ いいあいを して、まだ ちょっと もやもや してるんだ。なんて いいたい？", [
      ["I'm sorry. Let's make up. Friends?", "ごめんね。なかなおり しよう。ともだち？", "Friends! I missed talking to you.", "ともだち！ はなせなくて さびしかったよ。"],
      ["I'm sorry I didn't listen to you.", "きみの はなしを きかなくて ごめんね。", "Thanks. That means a lot.", "ありがとう。すごく うれしいよ。"],
    ]),
    T("Are you still upset?", "きみは まだ おこってる？", [
      ["No, I feel better now, because we talked.", "ううん、はなしたから もう らくに なったよ。", "Me too. Talking really helps.", "ぼくも。はなすって だいじ だね。"],
      ["Not anymore. I just want to be friends again.", "もう おこって ないよ。また ともだちに なりたい だけ。", "Me too. Let's be friends again.", "ぼくも。また ともだちに なろう。"],
    ]),
    T("So, which path should we take today?", "じゃあ、きょうは どの みちを いこうか？", [
      ["How about we read the map together?", "いっしょに ちずを みて きめるのは どう？", "Sure! Two heads are better than one.", "いいね！ ふたりで かんがえる ほうが いいよ。"],
      ["How about we follow the stream together?", "いっしょに おがわに そって いくのは どう？", "Sure! The water sounds so nice.", "いいね！ みずの おとが きもち いいね。"],
    ]),
    T("And how about we share a snack at the top?", "それと、てっぺんで おやつを わけあうのは どう？", [
      ["Good idea! I'll bring cookies.", "いい かんがえ！ クッキーを もって いくね。", "Yay! I'll bring apples.", "やった！ ぼくは りんごを もって いく。"],
      ["Yes! Let's have a picnic together.", "うん！ いっしょに ピクニック しよう。", "A picnic with my friend. The best!", "ともだちと ピクニック。さいこう！"],
    ]),
    T("Let's go! Whoa! Oops! I slipped on a wet stone!", "しゅっぱつ！ わあっ！ おっと！ ぬれた いしで すべっちゃった！", [
      ["Oh no! Did it hurt?", "たいへん！ いたかった？", "Just a little. But now my bottom is wet!", "ちょっとだけ。でも おしりが びしょびしょ！"],
      ["Are you OK? Here, take my hand!", "だいじょうぶ？ ほら、てを つかまって！", "Thanks! Ha ha, now my bottom is wet.", "ありがとう！ あはは、おしりが びしょびしょ。"],
    ]),
    T("Uh-oh! Now you slipped, too! Does your knee hurt?", "あらら！ こんどは きみも すべった！ ひざは いたい？", [
      ["Just a little. I'm fine!", "ちょっとだけ。だいじょうぶ！", "Ha ha! We're both wet now!", "あはは！ ふたりとも びしょびしょ だね！"],
      ["No, but my shoes are all wet!", "ううん、でも くつが びしょびしょ！", "Ha ha! We match now!", "あはは！ ぼくたち おそろい だね！"],
    ]),
  ], ["Look, the fog is lifting! The best way to end a fight is laughing together.", "みて、きりが はれて きた！ けんかの いちばんの おわりかたは、いっしょに わらう こと だね。"]),

  L(1125, "haru", [
    T("Let's pretend I'm a kid at the village school. I had a fight with my friend yesterday. What should I do?", "ぼくは むらの がっこうの こどもって ことに しよう。きのう ともだちと けんか しちゃった。どう したら いい？", [
      ["Calm down. Listen. Say how you feel. Find a solution.", "おちついて。きいて。きもちを つたえて。かいけつほうを みつけよう。", "Four steps! I like that.", "4つの ステップ！ いいね。"],
      ["First, calm down. Then talk to your friend.", "まず おちついて。それから ともだちと はなして。", "Calm down first. OK, I'll try.", "まず おちつく。うん、やって みる。"],
    ]),
    T("How can I calm down?", "どう やったら おちつける？", [
      ["Take three deep breaths and calm down.", "しんこきゅうを 3かい して、おちついて。", "Three deep breaths. That's easy to remember.", "しんこきゅう 3かい。おぼえやすいね。"],
      ["Count to ten slowly and calm down.", "ゆっくり 10 まで かぞえて、おちついて。", "Count to ten. I can do that.", "10 まで かぞえる。それなら できる。"],
    ]),
    T("But what if my friend doesn't listen?", "でも、ともだちが きいて くれなかったら？", [
      ["Then try again later, when you both feel calm.", "そしたら ふたりとも おちついた あとで、もう いちど はなして みて。", "Later, when we're calm. Good idea.", "おちついた あとで。いい かんがえ。"],
      ["Then ask a teacher to help you talk.", "そしたら せんせいに はなしあいを てつだって もらって。", "A teacher can help. I didn't think of that.", "せんせいに たすけて もらう。おもいつかなかった。"],
    ]),
    T("How do you know these steps work?", "どうして その ステップが きくって わかるの？", [
      ["Because we had a fight and made up.", "わたしたちも けんか して、なかなおり したから。", "You did? Then I believe you!", "そうなの？ じゃあ しんじる！"],
      ["Because my friend and I tried them, and they worked.", "わたしと ともだちで ためしたら、うまく いったから。", "Wow, you tried them yourselves!", "わあ、じぶんたちで ためしたんだね！"],
    ]),
    T("Now let's switch! You give the quiz, and I'll answer. Ask me!", "こんどは こうたい！ きみが クイズを だして、ぼくが こたえる。きいて！", [
      ["What should you do first?", "さいしょに なにを すれば いい？", "Take three deep breaths and calm down!", "しんこきゅうを 3かい して、おちつく！"],
      ["What's step three?", "3つめの ステップは なに？", "Say how you feel!", "きもちを つたえる！"],
    ]),
    T("Let's switch back! I'm a village kid again. Guess what? My friend and I talked today, and we made up!", "また こうたい！ ぼくは また むらの こども。きいて！ きょう ともだちと はなして、なかなおり できたんだ！", [
      ["That's great! The steps worked!", "よかったね！ ステップが きいたんだ！", "Yes! Step three helped the most.", "うん！ 3つめの ステップが いちばん きいたよ。"],
      ["Wow, I'm so happy for you!", "わあ、ほんとうに よかったね！", "Me too! I'll tell everyone about the four steps.", "ぼくも うれしい！ みんなに 4つの ステップを おしえるね。"],
    ]),
  ], ["Thanks for your help! You're a great friend.", "たすけて くれて ありがとう！ きみは いい ともだち だね。"]),

  L(1126, "riko", [
    T("Let's pretend I'm your sleepy friend. Tomorrow we're climbing Heart Hill. I want to sleep late and go in the afternoon!", "わたしは ねぼすけの ともだちって ことに しよう。あしたは ハートの おかに のぼるのよね。わたしは ゆっくり ねて、ごごに いきたいな！", [
      ["Wouldn't it be better if we left early?", "はやく でた ほうが よくない？", "Early? But I love sleeping!", "はやく？ でも ねるのが だいすき なのに！"],
      ["But the afternoon will be too warm. Let's go in the morning!", "でも ごごは あたたかく なりすぎるよ。あさ いこう！", "The morning? But I love sleeping!", "あさ？ でも ねるのが だいすき なのに！"],
    ]),
    T("Why is the morning better?", "どうして あさの ほうが いいの？", [
      ["Because we can see the sunrise from Heart Hill.", "ハートの おかから ひのでが みられるから。", "The sunrise? That does sound nice.", "ひので？ それは すてきかも。"],
      ["Because the air is cool, and the view is beautiful.", "くうきが すずしくて、けしきが きれい だから。", "Cool air and a beautiful view. That's tempting.", "すずしい くうきと きれいな けしき。ちょっと いいかも。"],
    ]),
    T("But I'm so sleepy in the morning!", "でも わたし、あさは すごく ねむいの！", [
      ["We can take pancakes and have a picnic on the hilltop!", "パンケーキを もって いって、おかの てっぺんで ピクニック できるよ！", "A pancake picnic? Now you're talking!", "パンケーキ ピクニック？ それ いいわね！"],
      ["Go to bed early tonight. I'll wake you up!", "こんやは はやく ねて。わたしが おこして あげる！", "You'll wake me up? That helps.", "おこして くれるの？ たすかるわ。"],
    ]),
    T("OK, you've persuaded me! I'll set my alarm clock!", "わかった、きみの いう とおりに するね！ めざましどけいを セット するね！", [
      ["Yay! Thank you!", "やった！ ありがとう！", "You're welcome! I'll be ready at dawn.", "どういたしまして！ よあけまでに じゅんび して おくね。"],
      ["Great! You won't be sorry.", "よかった！ ぜったい こうかい しないよ。", "I hope so! See you at dawn.", "そう だと いいな！ よあけに あおう。"],
    ]),
    T("Now let's switch! You're the sleepy one, and I'll persuade you. Wouldn't it be better if we left early?", "こんどは こうたい！ きみが ねぼすけで、わたしが せっとく する。はやく でた ほうが よくない？", [
      ["Why do you think so?", "どうして そう おもうの？", "Because we can watch the sunrise, and the air is cool!", "ひのでが みられて、くうきも すずしいから！"],
      ["No way! I want to sleep late!", "いやだ！ ゆっくり ねたい！", "But then we'll miss the sunrise!", "でも それだと ひのでを みのがしちゃう！"],
    ]),
    T("And we can have a pancake picnic on the hilltop. Please come!", "それに おかの てっぺんで パンケーキ ピクニックも できるよ。いっしょに いこう！", [
      ["OK, you've persuaded me!", "わかった、きみの いう とおりに するよ！", "Yay! Thank you! See you at half past four!", "やった！ ありがとう！ 4じはんに あおうね！"],
      ["Pancakes? OK, I'll come!", "パンケーキ？ じゃあ いく！", "Ha ha! Pancakes work every time!", "あはは！ パンケーキは いつでも きくわね！"],
    ]),
  ], ["Let's switch back! I'm your sleepy friend again. Half past four, here I come!", "また こうたい！ わたしは また ねぼすけの ともだち。4じはんに ちゃんと いくからね！"]),

  L(1127, "kiko", [
    T("Let's pretend I'm your friend. I'm tired already. Let's take the shortcut!", "わたしは きみの ともだちって ことに しよう。もう つかれちゃった。ちかみちで いこう！", [
      ["Let's take the long path along the ridge. Trust me. It'll be worth it.", "おねの ながい みちで いこう。しんじて。それだけの ことは あるよ。", "The long path? Really?", "ながい みち？ ほんとうに？"],
      ["The ridge path has an amazing view. Trust me!", "おねの みちは けしきが すごいんだ。しんじて！", "An amazing view? Really?", "すごい けしき？ ほんとうに？"],
    ]),
    T("Are you sure?", "ほんとうに？", [
      ["Yes. Grandma Rowan told me about it.", "うん。ローワンおばあさんが おしえて くれたの。", "Grandma Rowan? Then it must be special.", "ローワンおばあさんが？ それなら とくべつ なのね。"],
      ["Yes! You can see a sea of clouds from up there.", "うん！ そこから くもの うみが みえるんだよ。", "A sea of clouds? That sounds magical.", "くもの うみ？ まほう みたい。"],
    ]),
    T("But it's longer, and I don't want to miss the sunrise. Why should I go?", "でも ながいし、ひのでを みのがしたく ないの。どうして ながい みちに するの？", [
      ["Because it's only twenty minutes longer. We'll have time.", "20ぷん ながい だけ だから。まにあうよ。", "Only twenty minutes? OK, that's not so bad.", "20ぷん だけ？ それなら いいかも。"],
      ["Because the view is magical. I'll walk with you.", "けしきが まほう みたい だから。いっしょに あるくよ。", "You'll walk with me? OK, I'll try.", "いっしょに あるいて くれるの？ じゃあ がんばる。"],
    ]),
    T("We made it! Wow, look down! The valleys are full of clouds! You were right. It was so worth it! Don't you think?", "ついた！ わあ、したを みて！ たにが くもで いっぱい！ きみの いう とおり だった。ほんとうに きて よかった！ そう おもわない？", [
      ["Totally! I'm on cloud nine.", "もちろん！ てんにも のぼる きもち。", "Me too! The clouds are turning pink!", "わたしも！ くもが ピンクに なって きた！"],
      ["Yes! It really looks like a sea!", "うん！ ほんとうに うみ みたい！", "It does! The clouds are turning pink!", "ほんとうね！ くもが ピンクに なって きた！"],
    ]),
    T("Now let's switch! You're the tired one, and I'll persuade you. Trust me. It'll be worth it!", "こんどは こうたい！ きみが つかれた ひとで、わたしが せっとく する。しんじて。それだけの ことは あるよ！", [
      ["Are you sure?", "ほんとうに？", "Yes! I saw it with my own eyes.", "うん！ じぶんの めで みたもの。"],
      ["But I'm so tired. Is it far?", "でも すごく つかれてる。とおいの？", "Only twenty minutes more. You can do it!", "あと 20ぷん だけ。きみなら できる！"],
    ]),
    T("Let's switch back! I'm your tired friend again. Look at the pink clouds! Ask me about the walk!", "また こうたい！ わたしは また つかれた ともだち。ピンクの くもを みて！ みちの こと、きいて みて！", [
      ["Was it worth it?", "とおまわり した かいが あった？", "Yes! I'm so glad you persuaded me.", "うん！ せっとく して くれて ほんとうに よかった。"],
      ["Are you still tired?", "まだ つかれてる？", "Not at all! The view woke me up.", "ぜんぜん！ けしきで めが さめちゃった。"],
    ]),
  ], ["Thanks for persuading me, and for walking with me. What a view!", "せっとく して くれて、いっしょに あるいて くれて ありがとう。すごい けしき！"]),

  L(1128, "birimo", [
    T("Let's pretend I'm Mr. Bram. Hello there! I hear you have an idea for the village green. Tell me your idea!", "ぼくは ブラムさんって ことに しよう。やあ！ むらの ひろばの ために アイデアが あるんだって？ きかせて ごらん！", [
      ["We'd like a buddy bench on the village green.", "むらの ひろばに なかよし ベンチが ほしいです。", "A buddy bench? I've never heard of that.", "なかよし ベンチ？ きいた ことが ないな。"],
      ["We want a buddy bench for shy kids.", "はずかしがりの こどもの ための なかよし ベンチが ほしいです。", "A buddy bench for shy kids? I've never heard of that.", "はずかしがりの こどもの ための なかよし ベンチ？ きいた ことが ないな。"],
    ]),
    T("Tell me more. What's a buddy bench, exactly?", "もっと おしえて。なかよし ベンチって いったい なんだい？", [
      ["It's a bench where you sit when you want someone to play with.", "いっしょに あそぶ ひとが ほしい ときに すわる ベンチ です。", "I see. Then other kids come and ask you to play.", "なるほど。そう すると ほかの こが あそぼうって きて くれるんだね。"],
      ["It's a bench for kids who need a friend.", "ともだちが ほしい こどもの ための ベンチ です。", "Oh, a bench for making friends. I see.", "ほう、ともだちを つくる ための ベンチか。なるほど。"],
    ]),
    T("But benches take money and work. Who will paint it?", "でも ベンチには おかねも てまも かかるよ。だれが ペンキを ぬるんだい？", [
      ["We will help paint it!", "わたしたちが ぬるのを てつだいます！", "You'll paint it yourselves? That's very kind.", "じぶんたちで ぬるのかい？ それは ありがたい。"],
      ["My friends and I will paint it after school.", "ほうかごに ともだちと わたしで ぬります。", "After school? You're hard workers!", "ほうかごに？ よく はたらく こたちだ！"],
    ]),
    T("Why is it a good idea for the village?", "どうして むらの ために いい アイデア なんだい？", [
      ["Because if we do this, everyone will benefit.", "これを すれば みんなの ためになる からです。", "Everyone? Now that's a strong reason.", "みんな？ それは つよい りゆう だね。"],
      ["Because shy kids and new kids can find friends more easily.", "はずかしがりの こや あたらしい こが、ともだちを みつけやすく なるから です。", "That's a kind reason.", "やさしい りゆう だね。"],
    ]),
    T("Now let's switch! You're Mr. Bram, and I'm a kid with an idea. Mr. Bram, we want a buddy bench!", "こんどは こうたい！ きみが ブラムさんで、ぼくが アイデアを もった こども。ブラムさん、なかよし ベンチが ほしいです！", [
      ["What's a buddy bench?", "なかよし ベンチって なに？", "It's a bench where you sit when you want a friend!", "ともだちが ほしい ときに すわる ベンチ です！"],
      ["Who will paint it?", "だれが ペンキを ぬるの？", "We will! My friends and I love painting.", "ぼくたちです！ ともだちも ぼくも ぬるのが だいすき です。"],
    ]),
  ], ["Let's switch back! I'm Mr. Bram again. Those are good reasons. You've almost persuaded me!", "また こうたい！ ぼくは また ブラムさん。いい りゆう ばかりだ。もう すこしで せっとく されそう だよ！"]),

  L(1129, "haru", [
    T("Let's pretend I'm a village kid. Let's swim in the icy lake! Come on!", "ぼくは むらの こどもって ことに しよう。つめたい みずうみで およごうよ！ ほら！", [
      ["Thanks for asking, but I'd rather not.", "さそって くれて ありがとう。でも えんりょ しておくね。", "Oh, OK. That's fine!", "そっか、わかった。いいよ！"],
      ["No, thank you. Maybe another time!", "ううん、やめとく。また こんどね！", "Oh, OK!", "そっか、わかった！"],
    ]),
    T("But I'm curious. Why not?", "でも きに なるな。どうして？", [
      ["Because I don't like cold water.", "つめたい みずが にがて だから。", "That's OK. Lots of people don't.", "いいよ。にがての ひとは たくさん いるよ。"],
      ["I get cold so easily. How about a walk instead?", "すぐ さむく なっちゃうの。かわりに さんぽは どう？", "A walk? Sure, that sounds fun.", "さんぽ？ うん、たのしそう。"],
    ]),
    T("Now let's pretend I'm Grandma Rowan. Here's some gooseberry juice, dear. Try some!", "こんどは ぼくが ローワンおばあさんって ことに しよう。グーズベリーの ジュース だよ。のんで ごらん！", [
      ["Maybe just a tiny sip.", "ほんの ひとくち だけ。", "Here you go, dear. Just a tiny sip.", "はい どうぞ。ほんの ひとくち ね。"],
      ["OK! Whoa, that's super sour!", "うん！ わあ、すっごく すっぱい！", "Ho ho! Gooseberries surprise everyone.", "ほっほっ！ グーズベリーには みんな びっくり するんだよ。"],
    ]),
    T("They're quite sour, aren't they? Would you like some more, dear?", "なかなか すっぱい だろう？ もう すこし どう だい？", [
      ["No, thank you. It's a bit sour for me.", "ううん、けっこうです。わたしには ちょっと すっぱいの。", "That's OK. No problem at all.", "いいんだよ。ぜんぜん かまわないよ。"],
      ["No, thanks. Could I have some water instead?", "ううん、だいじょうぶ。かわりに おみずを もらえる？", "Of course, dear. Here's some water.", "もちろん。はい、おみず だよ。"],
    ]),
    T("Now let's switch! You're Grandma Rowan, and I'm a guest. Offer me some juice!", "こんどは こうたい！ きみが ローワンおばあさんで、ぼくが おきゃくさん。ジュースを すすめて みて！", [
      ["Would you like to try some juice?", "ジュースを のんで みる？", "Well, it looks a little sour.", "えっと、ちょっと すっぱそう。"],
      ["Here's some juice, dear. Try some!", "ジュースを どうぞ。のんで ごらん！", "Oh, it smells a little sour.", "あっ、ちょっと すっぱい においが する。"],
    ]),
    T("I don't really like sour things. I'm sorry!", "すっぱい ものは あまり すきじゃ ないんです。ごめんなさい！", [
      ["That's OK. No problem!", "いいのよ。きに しないで！", "Thank you for understanding!", "わかって くれて ありがとう！"],
      ["Don't worry. More for me!", "きに しないで。わたしが のんじゃう！", "Ha ha! Enjoy it!", "あはは！ どうぞ どうぞ！"],
    ]),
  ], ["Let's switch back! I'm Grandma Rowan again. You said no so kindly, dear!", "また こうたい！ ぼくは また ローワンおばあさん。とても やさしく ことわれたね！"]),

  L(1130, "riko", [
    T("Let's pretend I'm Mr. Bram. Welcome to the village hall! You're giving a speech today. Are you OK?", "わたしは ブラムさんって ことに しよう。むらの しゅうかいじょへ ようこそ！ きょうは きみが スピーチを するんだね。だいじょうぶ かい？", [
      ["I'm nervous, but I'm ready.", "きんちょう してるけど、じゅんびは できてます。", "Good. Take your time.", "よし。あわてなくて いいからね。"],
      ["Yes! I practiced my speech five times.", "はい！ スピーチを 5かい れんしゅう しました。", "Five times! You must be ready.", "5かいも！ じゅんび ばんたん だね。"],
    ]),
    T("So, what's your idea for the village?", "それで、むらの ための アイデアは なんだい？", [
      ["A flower garden by the village hall.", "しゅうかいじょの そばの はなばたけ です。", "A flower garden? Interesting.", "はなばたけ？ おもしろいね。"],
      ["A little bookshelf on the village green.", "むらの ひろばの ちいさな ほんだな です。", "A bookshelf outside? Interesting.", "そとに ほんだな？ おもしろいね。"],
      ["We'd like 〇〇 for the village.", "むらに 〇〇 が ほしいです。", "Oh, that's a new idea.", "おや、あたらしい アイデア だね。"],
    ]),
    T("Why should we do it?", "どうして それを やる べき なんだい？", [
      ["Let me tell you why this is a great idea. First, it's good for everyone.", "これが すばらしい アイデアだと いう りゆうを おはなし します。まず、みんなの ためになります。", "Everyone? Go on.", "みんなの？ つづけて。"],
      ["First, it's a great way for people to meet each other.", "まず、ひとと ひとが であう きっかけに なります。", "Meeting each other is important.", "であう ことは たいせつ だね。"],
    ]),
    T("Well, I'm not sure. It takes time and money. Any more reasons?", "でも、どうかな。じかんも おかねも かかるよ。ほかに りゆうは あるかい？", [
      ["Second, kids can help. Third, it's fun for visitors, too.", "2つめ、こどもも てつだえます。3つめ、おきゃくさんにも たのしい です。", "Kids can help? That saves money.", "こどもが てつだう？ それなら おかねが うくね。"],
      ["We can ask the carpenter to help us.", "だいくさんに てつだって もらえます。", "The carpenter? Good thinking.", "だいくさん？ よく かんがえたね。"],
    ]),
    T("Now let's switch! You're Mr. Bram, and I'm the speaker. Everyone voted, but my hands are shaking!", "こんどは こうたい！ きみが ブラムさんで、わたしが スピーチを した ひと。みんなが とうひょう したけど、てが ふるえてる！", [
      ["Are you OK? The answer is yes!", "だいじょうぶ？ こたえは イエス だよ！", "Yay! I can't believe it!", "やった！ しんじられない！"],
      ["Don't worry. Everyone raised their hands. So, it's a yes!", "しんぱい しないで。みんなが てを あげたよ。だから、イエス！", "Hooray! Thank you so much!", "ばんざい！ ほんとうに ありがとう！"],
    ]),
    T("Let's switch back! I'm Mr. Bram again. The village voted, and the answer is yes! How do you feel?", "また こうたい！ わたしは また ブラムさん。むらの みんなが とうひょう して、こたえは イエス だよ！ どんな きもち かい？", [
      ["I'm over the moon!", "さいこうに うれしい！", "I'm happy for you. You earned it.", "よかったね。きみの がんばりの おかげ だよ。"],
      ["I'm so proud! It was worth it.", "すごく じまんに おもう！ がんばった かいが あった。", "It was. Your speech was wonderful.", "そうだね。きみの スピーチは すばらしかった。"],
    ]),
  ], ["Look out the window! The green stripe came back to the rainbow!", "まどの そとを みて！ にじに みどりの しまが もどって きたよ！"]),

  L(1131, "kiko", [
    T("Let's pretend I'm Grandma Rowan. Here's a big question for you, dear. Who do you look up to?", "わたしは ローワンおばあさんって ことに しよう。おおきな しつもんを するよ。きみが あこがれて いる ひとは だれ だい？", [
      ["I look up to my aunt because she's so patient.", "わたしは おばさんに あこがれてる。とても がまんづよいから。", "Patient people are a treasure.", "がまんづよい ひとは たからものだね。"],
      ["I look up to my grandpa.", "わたしは おじいちゃんに あこがれてる。", "A grandpa! How lovely.", "おじいちゃん！ すてきだね。"],
      ["I look up to my coach.", "わたしは コーチに あこがれてる。", "A coach! How lovely.", "コーチ！ すてきだね。"],
    ]),
    T("Tell me more. What does that person do?", "もっと おしえて。その ひとは どんな ことを するんだい？", [
      ["My aunt taught me to ride a bike. She never got annoyed.", "おばさんは じてんしゃの のりかたを おしえて くれたの。いちども イライラ しなかった。", "She sounds wonderful.", "すばらしい ひと だね。"],
      ["My grandpa builds birdhouses and gives them to the neighbors.", "おじいちゃんは とりの いえを つくって、きんじょの ひとに あげるの。", "What a kind grandpa!", "なんて やさしい おじいちゃん だろう！"],
      ["My coach helps every player, even the slow ones.", "コーチは どの せんしゅも たすけるの。おそい こも。", "That's a good coach.", "いい コーチ だね。"],
    ]),
    T("Why do you look up to that person?", "どうして その ひとに あこがれて いるんだい？", [
      ["Because he's really creative and generous.", "とても そうぞうりょくが あって、きまえが いいから。", "Creative and generous! What a great mix.", "そうぞうりょくが あって きまえが いい！ すてきな くみあわせ だね。"],
      ["Because she's kind to everyone.", "だれにでも やさしいから。", "Kindness is the best gift.", "やさしさは いちばんの おくりもの だよ。"],
    ]),
    T("Now let's switch! You're Grandma Rowan, and I'm a young guest. Ask me the big question!", "こんどは こうたい！ きみが ローワンおばあさんで、わたしが わかい おきゃくさん。おおきな しつもんを して！", [
      ["Who do you look up to?", "あこがれて いる ひとは だれ？", "I look up to my grandpa. He fixes everything!", "わたしは おじいちゃんに あこがれてる。なんでも なおして くれるの！"],
      ["Who is your role model, dear?", "あなたの おてほんに なる ひとは だれ？", "My grandpa! He's always making things.", "おじいちゃん！ いつも なにかを つくって いるの。"],
    ]),
    T("He even made a bird feeder out of an old teapot! Ask me more!", "ふるい ティーポットで とりの えさばまで つくったのよ！ もっと きいて！", [
      ["What do you like about him?", "おじいちゃんの どんな ところが すき？", "He's so patient. He never gets upset when I break things.", "とても がまんづよいの。わたしが ものを こわしても ぜったい おこらないの。"],
      ["Wow! What else did he make?", "わあ！ ほかに なにを つくったの？", "A tiny boat for my bath!", "わたしの おふろ ようの ちいさな ふね！"],
    ]),
  ], ["Let's switch back! I'm Grandma Rowan again. Everyone needs someone to look up to, dear.", "また こうたい！ わたしは また ローワンおばあさん。だれにでも あこがれの ひとが ひつよう なんだよ。"]),

  L(1132, "kiko", [
    T("Let's pretend you're the interviewer, and I'm the guest. I played my flute at the welcome party. Ask me about it!", "きみが インタビューする ひとで、わたしが ゲストって ことに しよう。わたしは かんげいかいで フルートを ふいたの。きいて みて！", [
      ["What happened at the welcome party?", "かんげいかいで なにが あったの？", "My hands were shaking before I started.", "ふきはじめる まえ、てが ふるえて いたの。"],
      ["Were you nervous before you played?", "ふく まえ、きんちょう した？", "Yes! My hands were shaking.", "うん！ てが ふるえて いたわ。"],
    ]),
    T("But then I played the first note, and it was clear!", "でも さいしょの おとを ふいたら、きれいな おとが でたの！", [
      ["How did you feel at that moment?", "その しゅんかん、どんな きもち だった？", "At first I was scared, but then I felt so proud.", "さいしょは こわかったけど、そのあと すごく ほこらしく なったの。"],
      ["Wow! Did everyone clap?", "わあ！ みんな はくしゅ した？", "Yes, and some people even danced!", "うん、おどりだす ひとまで いたのよ！"],
    ]),
    T("I almost didn't play after all those squeaks. Ask me a follow-up question!", "ピーッて なって ばかりで、ふくのを やめる ところ だったの。もう ひとつ ふかい しつもんを して！", [
      ["Why did you decide to try again?", "どうして もう いちど やって みようと おもったの？", "My friends cheered for me, and that made me brave.", "ともだちが おうえん して くれて、ゆうきが でたの。"],
      ["What made you change your mind?", "どうして きもちが かわったの？", "My friends said they'd be right there.", "ともだちが そばに いるって いって くれたの。"],
    ]),
    T("One more question, please!", "もう ひとつ しつもんを どうぞ！", [
      ["What did you learn?", "なにを まなんだ？", "I learned not to give up after one squeaky note.", "1かい ピーッて なっても あきらめない ことを まなんだわ。"],
      ["What will you play next time?", "つぎは なにを ふくの？", "A happy tune for Grandma Rowan!", "ローワンおばあさんの ために たのしい きょくを！"],
    ]),
    T("Now let's switch! I'm the interviewer, and you're the guest. Have you ever tried something again after a mistake? Why did you decide to try again?", "こんどは こうたい！ わたしが インタビューする ひとで、きみが ゲスト。しっぱい した あと、もう いちど やって みた ことは ある？ どうして もう いちど やろうと おもったの？", [
      ["Because my friends believed in me.", "ともだちが わたしを しんじて くれたから。", "Friends make us brave.", "ともだちは ゆうきを くれるわね。"],
      ["Because I really wanted to do it.", "どうしても やりたかったから。", "That's a strong reason.", "つよい りゆう ね。"],
    ]),
    T("What did you learn?", "なにを まなんだ？", [
      ["I learned not to give up.", "あきらめない ことを まなんだよ。", "That's a great lesson.", "すてきな まなび ね。"],
      ["I learned that practice really helps.", "れんしゅうは ほんとうに だいじだって まなんだよ。", "Practice always pays off.", "れんしゅうは かならず むくわれるわ。"],
    ]),
  ], ["Let's switch back! You're the interviewer again. You asked such deep questions today!", "また こうたい！ きみは また インタビューする ひと。きょうは とても ふかい しつもんが できたわね！"]),

  L(1133, "haru", [
    T("Let's pretend I'm Grandma Rowan. Ask me anything, dear!", "ぼくは ローワンおばあさんって ことに しよう。なんでも きいて おくれ！", [
      ["What was your childhood like?", "こどもの ころは どんな かんじ でしたか？", "I grew up on a farm right here, with sheep and an old pony.", "この のうじょうで そだったんだよ。ひつじと としとった ポニーと いっしょに。"],
      ["Where did you grow up?", "どこで そだったん ですか？", "Right here on this farm, with sheep and an old pony!", "この のうじょうで だよ。ひつじと としとった ポニーと いっしょに！"],
    ]),
    T("Oh, those were happy days! What else would you like to know?", "ああ、たのしい まいにち だったよ！ ほかに なにを ききたい？", [
      ["Did you have a dream back then?", "その ころ ゆめは ありましたか？", "Yes. I wanted to help sick animals.", "あったよ。びょうきの どうぶつを たすけたかったんだ。"],
      ["What was school like?", "がっこうは どんな ところ でしたか？", "I walked over three hills every day!", "まいにち おかを 3つ こえて あるいたんだよ！"],
    ]),
    T("Once, I failed a big exam. Ask me about it!", "いちど、だいじな しけんに おちた ことが あるんだよ。きいて ごらん！", [
      ["How did you feel at that moment?", "その とき、どんな きもち でしたか？", "Very disappointed. I cried all the way home.", "とても がっかり したよ。いえまで ずっと ないて いたんだ。"],
      ["Oh no! What did you do?", "そんな！ どう したん ですか？", "My teacher helped me, so I tried again and passed!", "せんせいが たすけて くれて、もう いちど うけて ごうかく したんだよ！"],
    ]),
    T("Now let's switch! You're Grandma Rowan, and I'm the interviewer. Did you have a dream back then?", "こんどは こうたい！ きみが ローワンおばあさんで、ぼくが インタビューする ひと。その ころ ゆめは ありましたか？", [
      ["Yes. I wanted to be an animal doctor.", "あったよ。どうぶつの おいしゃさんに なりたかったんだ。", "An animal doctor! What a kind dream.", "どうぶつの おいしゃさん！ やさしい ゆめ ですね。"],
      ["Yes! I wanted to help sick sheep and ponies.", "あったよ！ びょうきの ひつじや ポニーを たすけたかったんだ。", "Sheep and ponies! What a kind dream.", "ひつじや ポニー！ やさしい ゆめ ですね。"],
    ]),
    T("Thank you for sharing. What was school like?", "おはなし して くれて うれしいです。がっこうは どんな ところ でしたか？", [
      ["It was far away, over three hills.", "とおくて、おかを 3つ こえた ところに あったよ。", "Over three hills? Every day? Wow!", "おかを 3つも？ まいにち？ すごい！"],
      ["It was tiny. There were only ten kids!", "とても ちいさかったよ。こどもは 10にん だけ！", "Only ten kids! You all knew each other.", "10にん だけ！ みんな なかよし だったんですね。"],
    ]),
  ], ["Let's switch back! I'm Grandma Rowan again. It was fun to share my old stories with you, dear.", "また こうたい！ ぼくは また ローワンおばあさん。むかしの はなしを きいて もらえて たのしかったよ。"]),

  L(1134, "riko", [
    T("Let's pretend I'm Mr. Bram, the editor of the village newspaper. Our article about Grandma Rowan needs a strong quote. Which quote should we use?", "わたしは むらの しんぶんの へんしゅうちょう、ブラムさんって ことに しよう。ローワンおばあさんの きじには つよい いんようが ひつようだ。どの ことばを つかおうか？", [
      ["Let's use the one about her exam.", "しけんの ときの ことばを つかおう。", "Good choice. She failed, but she tried again.", "いい えらびかた だ。おちたけど、もう いちど がんばったんだね。"],
      ["Let's use the one about her long walk to school.", "がっこうまでの ながい みちの ことばを つかおう。", "That one is fun, too. But the exam one is stronger. Let's use that!", "それも おもしろいね。でも しけんの ことばの ほうが つよい。そっちを つかおう！"],
    ]),
    T("How should we write her words in the article?", "きじには おばあさんの ことばを どう かこうか？", [
      ["“I never gave up,” she told me.", "「わたしは けっして あきらめなかった」と おばあさんは わたしに いった。", "Perfect! Those quotation marks make it strong.", "かんぺき！ いんようふで つよく なるね。"],
      ["We can put her words inside quotation marks.", "おばあさんの ことばを いんようふの なかに いれれば いいよ。", "Right. Her own words are the strongest.", "そのとおり。ほんにんの ことばが いちばん つよい。"],
    ]),
    T("Why is that quote important?", "どうして その いんようが だいじ なんだい？", [
      ["Because it shows how strong she is.", "おばあさんが どれだけ つよいか わかるから。", "Yes. Readers will feel that.", "そうだね。よむ ひとにも つたわるよ。"],
      ["I think it can help kids keep trying.", "こどもたちが がんばりつづける たすけに なると おもう。", "That's a wonderful point.", "すばらしい ところに きが ついたね。"],
    ]),
    T("Now we need a headline. How about Grandma Rowan, Queen of the Sheep?", "こんどは みだしが ひつようだ。「ひつじの じょおう ローワンおばあさん」は どう かな？", [
      ["That's funny, but it's a bit too silly.", "おもしろいけど、ちょっと ふざけすぎ かな。", "Ha ha! Maybe you're right.", "あはは！ そうかも しれないね。"],
      ["Ha ha! I like it, but let's think of another one.", "あはは！ すきだけど、ほかのも かんがえよう。", "OK. Let's keep thinking.", "わかった。もっと かんがえよう。"],
    ]),
    T("Now let's switch! You're the editor, and I'm the writer. Ask me a question about the article!", "こんどは こうたい！ きみが へんしゅうちょうで、わたしが きしゃ。きじに ついて しつもん して！", [
      ["Which quote should we use?", "どの ことばを つかう？", "The one about her exam! It's so strong.", "しけんの ときの ことば！ とても つよいもの。"],
      ["What's a good headline?", "いい みだしは なに？", "I'm not sure yet. Let's think of one together!", "まだ わからない。いっしょに かんがえよう！"],
    ]),
    T("Let's switch back! I'm Mr. Bram again. Do you have a headline idea?", "また こうたい！ わたしは また ブラムさん。みだしの アイデアは あるかい？", [
      ["Yes! How about From Lambs to Legends?", "うん！「こひつじから でんせつへ」は どう？", "From Lambs to Legends! That's catchy.", "「こひつじから でんせつへ」！ おぼえやすいね。"],
      ["Yes. How about The Girl Who Never Gave Up?", "うん。「あきらめなかった おんなのこ」は どう？", "I like that. It matches the quote.", "いいね。いんようと ぴったり だ。"],
    ]),
  ], ["Great work! Our article is ready for the village newspaper.", "よく できた！ むらの しんぶんに のせる きじが できたよ。"]),

  L(1135, "kiko", [
    T("Let's pretend I'm Grandma Rowan. You're the host of the Interview Show. The microphone is yours. Start the show!", "わたしは ローワンおばあさんって ことに しよう。きみは インタビュー ばんぐみの しかいしゃ。マイクは きみの ものよ。ばんぐみを はじめて！", [
      ["Good evening, everyone! Our guest today is Grandma Rowan.", "みなさん、こんばんは！ きょうの ゲストは ローワンおばあさん です。", "Oh my, what a big crowd! Hello, everyone!", "おやまあ、たくさんの ひと！ みなさん、こんばんは！"],
      ["Welcome to the Interview Show! Please meet our special guest.", "インタビュー ばんぐみへ ようこそ！ とくべつな ゲストを ごしょうかい します。", "Oh my, hello! I'm so happy to be here.", "おやまあ、こんばんは！ よんで もらえて うれしいよ。"],
    ]),
    T("Go ahead, dear. Ask me your first question!", "さあ、どうぞ。さいしょの しつもんを して！", [
      ["What was it like on rainy days?", "あめの ひは どう でしたか？", "Wet! Very wet! I sang songs on the way.", "びしょぬれ！ とっても びしょぬれ！ みちで うたを うたったよ。"],
      ["What was your childhood like?", "こどもの ころは どう でしたか？", "I grew up right here, with sheep and an old pony.", "この ばしょで そだったんだよ。ひつじと としとった ポニーと いっしょに。"],
    ]),
    T("Oh, those were happy days. Ask me a follow-up question!", "ああ、たのしい まいにち だったよ。もう ひとつ ふかい しつもんを して！", [
      ["How did you feel when you passed the exam?", "しけんに ごうかく した とき、どんな きもち でしたか？", "I was over the moon! I ran all the way home.", "さいこうに うれしかったよ！ いえまで ずっと はしって かえったんだ。"],
      ["Who helped you when things were hard?", "たいへんな とき、だれが たすけて くれましたか？", "My friends. I was never alone.", "ともだち だよ。ひとりぼっちに なった ことは なかったね。"],
    ]),
    T("The show is almost over. How will you end it?", "ばんぐみは もう すぐ おわりよ。どう やって しめくくる？", [
      ["Please give our guest a big hand!", "ゲストに おおきな はくしゅを おねがい します！", "Oh my, listen to that clapping!", "おやまあ、すごい はくしゅ！"],
      ["Thank you for coming, Grandma Rowan!", "きて くれて ありがとう、ローワンおばあさん！", "It was my pleasure, dear.", "こちらこそ、たのしかったよ。"],
    ]),
    T("Now let's switch! You're Grandma Rowan, and I'm the host. Tell us, what was it like on rainy days?", "こんどは こうたい！ きみが ローワンおばあさんで、わたしが しかいしゃ。おしえて ください。あめの ひは どう でしたか？", [
      ["Wet! But I sang songs to keep going.", "びしょぬれ！ でも うたを うたって あるきつづけたよ。", "Singing in the rain! How lovely.", "あめの なかで うた！ すてき ですね。"],
      ["It was cold and muddy, but I loved the rain.", "さむくて どろどろ だったけど、あめは すき だったよ。", "You loved the rain? How wonderful.", "あめが すき だったんですか？ すてき ですね。"],
    ]),
    T("What a wonderful story! Please give our guest a big hand!", "すばらしい おはなし でした！ ゲストに おおきな はくしゅを おねがい します！", [
      ["Thank you so much!", "ほんとうに ありがとう！", "Thank you for being our guest!", "ゲストに きて くれて ありがとう ございました！"],
      ["Oh my, thank you, everyone!", "おやまあ、みなさん ありがとう！", "Everyone loved your stories!", "みんな おはなしが だいすき でしたよ！"],
    ]),
  ], ["Let's switch back! I'm Grandma Rowan again. You were a wonderful host, dear!", "また こうたい！ わたしは また ローワンおばあさん。すばらしい しかい だったよ！"]),

  L(1136, "birimo", [
    T("Let's pretend I'm Grandma Rowan. Welcome to my Heart Idiom Quiz! First question. What does feel blue mean?", "ぼくは ローワンおばあさんって ことに しよう。こころの かんようく クイズへ ようこそ！ だい1もん。feel blue って どういう いみ だい？", [
      ["It means feel sad.", "かなしい きもちに なるって いみ。", "Correct! Ding, ding!", "せいかい！ ピンポーン！"],
      ["It means feel cold?", "さむく かんじるって いみ？", "Good try! It means feel sad.", "おしい！ かなしい きもちに なるって いみ だよ。"],
    ]),
    T("When do you feel blue?", "きみは どんな とき かなしく なる？", [
      ["I feel blue when it rains all day.", "いちにちじゅう あめの とき、かなしく なる。", "Rainy days can be gloomy.", "あめの ひは きもちが しずむ ことも あるね。"],
      ["I feel blue when my friend is away.", "ともだちが いない とき、かなしく なる。", "Missing a friend is hard.", "ともだちに あえないのは つらいね。"],
    ]),
    T("Next question! You have a big test tomorrow. Do you have butterflies in your stomach?", "つぎの もんだい！ あしたは だいじな テスト。おなかに ちょうちょが いるかい？", [
      ["Yes, I'm so nervous!", "うん、すごく きんちょう してる！", "Correct! That's what it means.", "せいかい！ そういう いみ だよ。"],
      ["No, I feel calm. I studied a lot.", "ううん、おちついてる。たくさん べんきょう したから。", "Ho ho! You're well prepared.", "ほっほっ！ じゅんび ばんたん だね。"],
    ]),
    T("Here's a tricky one. Is learning English a piece of cake now?", "むずかしい もんだい だよ。えいごの べんきょうは もう かんたん かい？", [
      ["Learning English is a piece of cake now? Not yet!", "えいごの べんきょうは もう かんたん？ まだまだ！", "Ha ha! But you're getting better every day.", "あはは！ でも まいにち じょうずに なって いるよ。"],
      ["Not yet, but it's getting easier.", "まだ だけど、だんだん かんたんに なって きた。", "That's the spirit!", "その ちょうし！"],
    ]),
    T("Now let's switch! You're Grandma Rowan, and I'm the player. Quiz me!", "こんどは こうたい！ きみが ローワンおばあさんで、ぼくが かいとうしゃ。クイズを だして！", [
      ["What does feel blue mean?", "feel blue って どういう いみ？", "Ding! It means feel sad.", "ピンポン！ かなしい きもちに なるって いみ！"],
      ["Do you have butterflies in your stomach?", "おなかに ちょうちょが いる？", "Yes! I always do before a quiz!", "うん！ クイズの まえは いつも そう！"],
    ]),
  ], ["Let's switch back! I'm Grandma Rowan again. Have a scone, dear. You earned it!", "また こうたい！ ぼくは また ローワンおばあさん。スコーンを おたべ。よく がんばったね！"]),

  L(1137, "haru", [
    T("Let's pretend I'm Puff. Here's some writing paper and an envelope. Who is your letter for?", "ぼくは パフって ことに しよう。びんせんと ふうとう だよ。だれに てがみを かくの？", [
      ["My friend who moved away.", "ひっこして いった ともだち。", "Oh, you must miss your friend.", "ああ、その ともだちに あいたい だろうね。"],
      ["My grandma. She lives far away.", "おばあちゃん。とおくに すんでるの。", "Oh, you must miss her.", "ああ、あいたい だろうね。"],
    ]),
    T("Why is this person special to you?", "その ひとは どうして きみに とって とくべつ なの？", [
      ["Because we always laughed together.", "いつも いっしょに わらって いたから。", "Laughing together makes a strong bond.", "いっしょに わらうと きずなが つよく なるね。"],
      ["Because I can tell this person anything.", "なんでも はなせる ひと だから。", "That's a very special person.", "とても とくべつな ひと だね。"],
    ]),
    T("What do you want to say in your letter?", "てがみで なんて いいたい？", [
      ["I wanted to tell you how much you mean to me.", "あなたが わたしに とって どれだけ だいじか、つたえたかったの。", "That's beautiful. Those words come from the heart.", "すてきだね。こころからの ことば だね。"],
      ["I want to say thank you for everything.", "いろいろ ありがとうって いいたい。", "A thank-you letter! So sweet.", "ありがとうの てがみ！ すてきだね。"],
    ]),
    T("How do you want to end your letter?", "てがみの さいごは どう する？", [
      ["Please write back soon!", "すぐに おへんじ ちょうだいね！", "Great ending! Now they'll want to write back.", "いい おわりかた！ きっと へんじを かきたく なるよ。"],
      ["I miss you. Let's meet again someday!", "あいたいな。いつか また あおうね！", "Warm words to end with.", "あたたかい しめくくり だね。"],
    ]),
    T("Now let's switch! You're Puff, and I'm writing a letter. Ask me about it!", "こんどは こうたい！ きみが パフで、ぼくが てがみを かいて いる ひと。きいて みて！", [
      ["Who are you writing to?", "だれに かいて いるの？", "My grandpa. He taught me to fish.", "おじいちゃん。つりを おしえて くれたんだ。"],
      ["What do you want to say?", "なんて いいたいの？", "Thank you for everything!", "いろいろ ありがとう！"],
    ]),
    T("Let's switch back! I'm Puff again. Imagine a letter comes back. It says, “Please write back soon!” What will you say?", "また こうたい！ ぼくは また パフ。へんじが きたと そうぞう してね。「すぐに おへんじ ちょうだいね！」って かいて あるよ。なんて こたえる？", [
      ["I promise I will.", "かならず かくよ。やくそく する。", "A promise! That's so sweet.", "やくそく！ すてきだね。"],
      ["I'll write back right away!", "すぐに へんじを かくよ！", "Right away! They'll be so happy.", "すぐに！ きっと よろこぶよ。"],
    ]),
  ], ["Your letter will make someone smile. Let's mail it tomorrow!", "きみの てがみで だれかが にっこり するよ。あした だしに いこう！"]),

  L(1138, "riko", [
    T("Let's pretend I'm the baker in the village. Oh dear, I dropped all my bread rolls!", "わたしは むらの パンやさんって ことに しよう。たいへん、ロールパンを ぜんぶ おとしちゃった！", [
      ["Let me help you pick them up!", "ひろうのを てつだうね！", "Oh, you're so kind!", "まあ、なんて やさしいの！"],
      ["Are you OK? I'll help you.", "だいじょうぶ？ てつだうよ。", "Oh, what a kind kid!", "まあ、やさしいのね！"],
    ]),
    T("Thank you for your help!", "てつだって くれて ありがとう！", [
      ["You're welcome. Pass it on!", "どういたしまして。つぎの ひとにも つないでね！", "Pass it on? I'll be kind to someone, too!", "つないで？ わたしも だれかに やさしく するわね！"],
      ["No problem! I'm happy to help.", "どう いたしまして！ てつだえて うれしい。", "You made my morning!", "おかげで すてきな あさに なったわ！"],
    ]),
    T("Why are you so kind to me?", "どうして そんなに やさしく して くれるの？", [
      ["Because one kind word can change someone's day.", "やさしい ひとことで だれかの いちにちが かわるから。", "That's so true.", "ほんとうに そうね。"],
      ["Because I like helping people.", "ひとを たすけるのが すき だから。", "The village needs more people like you.", "むらには きみ みたいな ひとが もっと ひつようね。"],
    ]),
    T("Now let's switch! You're the baker, and I'm a kid passing by. Here, I picked up all your rolls!", "こんどは こうたい！ きみが パンやさんで、わたしが とおりかかった こ。はい、ロールパンを ぜんぶ ひろったよ！", [
      ["Thank you for your help!", "てつだって くれて ありがとう！", "You're welcome. Pass it on!", "どういたしまして。つぎの ひとにも つないでね！"],
      ["Wow, thanks! You're so kind.", "わあ、ありがとう！ やさしいね。", "It was nothing. I'm glad I could help.", "なんでも ないよ。てつだえて よかった。"],
    ]),
    T("Now you're you again, and I'm a shy kid on the buddy bench. I'm sitting here all alone. Say hi!", "こんどは きみは きみに もどって、わたしが なかよし ベンチの はずかしがりの こ。ひとりで すわって いるの。こえを かけて！", [
      ["Hi! Do you want to play?", "やあ！ いっしょに あそばない？", "Really? I'd love to!", "ほんとう？ あそびたい！"],
      ["Hi! Can I sit with you?", "やあ！ となりに すわっても いい？", "Sure! I'd like that.", "うん！ うれしい。"],
    ]),
    T("Now let's switch! You're the shy kid, and I'm a friendly kid. Let's play together!", "こんどは こうたい！ きみが はずかしがりの こで、わたしが げんきな こ。いっしょに あそぼう！", [
      ["Really? Yes, please!", "ほんとう？ うん、あそびたい！", "Yay! Come on, let's go!", "やった！ さあ、いこう！"],
      ["Thank you! I was feeling lonely.", "ありがとう！ さびしかったの。", "Not anymore! Come on!", "もう だいじょうぶ！ いこう！"],
    ]),
  ], ["Let's switch back! I'm the shy kid again. You made my day! Let's keep the kindness chain going!", "また こうたい！ わたしは また はずかしがりの こ。おかげで すてきな いちにちに なった！ やさしさの リレーを つづけよう！"]),

  L(1139, "birimo", [
    T("This is our last walk in the highlands. What was your favorite moment? Why?", "こうげんで さいごの さんぽ だね。いちばん すきだった ばめんは？ どうして？", [
      ["When the fog cleared, because my friends made up.", "きりが はれた とき。ともだちが なかなおり したから。", "That was a sunny moment.", "あれは あかるい しゅんかん だったね。"],
      ["The pancake breakfast, because Grandma Rowan was so kind.", "パンケーキの あさごはん。ローワンおばあさんが とても やさしかったから。", "Yum! Those pancakes were the best.", "おいしかった！ あの パンケーキは さいこう だったね。"],
      ["The buddy bench, because Finn found a friend.", "なかよし ベンチ。フィンに ともだちが できたから。", "That made my heart warm.", "こころが あたたかく なったよ。"],
    ]),
    T("Those were great times. Ask me about mine!", "どれも すてきな じかん だったね。ぼくのも きいて！", [
      ["What was your favorite moment?", "いちばん すきだった ばめんは？", "Playing with Biscuit every morning!", "まいあさ ビスケットと あそんだ こと！"],
      ["What will you remember most?", "いちばん わすれられない ことは？", "Biscuit's big brown eyes.", "ビスケットの おおきな ちゃいろい め。"],
    ]),
    T("I'm a little quiet today. Can you tell?", "きょうの ぼく、ちょっと しずか でしょ。わかる？", [
      ["Yes. Is everything OK?", "うん。だいじょうぶ？", "Not really. I'm going to miss Biscuit so much.", "あんまり。ビスケットと わかれるのが すごく さみしいんだ。"],
      ["Yes. You look a little sad.", "うん。ちょっと さみしそう。", "I am. I'm going to miss Biscuit.", "そうなんだ。ビスケットと わかれるのが さみしいんだ。"],
    ]),
    T("He's my best dog friend!", "ビスケットは ぼくの いちばんの いぬの ともだち なんだ！", [
      ["That must be hard for you. I should have noticed sooner.", "それは つらいね。もっと はやく きづけば よかった。", "Thanks. I feel better now that I've said it.", "ありがとう。いったら らくに なったよ。"],
      ["I'm sorry. You two are best friends.", "さみしいね。ふたりは なかよし だもんね。", "Thanks for understanding.", "わかって くれて ありがとう。"],
    ]),
    T("Now let's switch! You're the quiet one, and I'm your friend. You look sad. Is everything OK?", "こんどは こうたい！ きみが しずかな ひとで、ぼくが ともだち。さみしそう だね。だいじょうぶ？", [
      ["Not really. I'm going to miss Biscuit.", "あんまり。ビスケットと わかれるのが さみしいの。", "Oh, I understand. He's so sweet.", "ああ、わかるよ。かわいい もんね。"],
      ["Not really. I'll miss everyone here.", "あんまり。ここの みんなと わかれるのが さみしいの。", "Oh, I understand. Everyone here is so nice.", "ああ、わかるよ。ここの みんなは やさしい もんね。"],
    ]),
    T("Let's switch back! I'm Birimo again. Now pretend you played the flute at the party. What was your favorite moment?", "また こうたい！ ぼくは また ビリモ。こんどは きみが パーティーで フルートを ふいた ことに してね。いちばん すきだった ばめんは？", [
      ["The welcome party, because I played my flute again.", "かんげいかい。もう いちど フルートを ふいたから。", "You were so brave that night!", "あの よるの きみは ゆうかん だったよ！"],
      ["The moment everyone danced to my tune!", "みんなが わたしの きょくで おどった しゅんかん！", "Even Biscuit was dancing!", "ビスケットまで おどって いたよ！"],
    ]),
  ], ["What a wonderful trip. The whole sky is clear! Let's take one last picture with Biscuit!", "すてきな たび だったね。そらが すっかり はれたよ！ さいごに ビスケットと しゃしんを とろう！"]),

  L(1140, "birimo", [
    T("Let's pretend I'm Puff. Welcome to the Heart Festival on Heart Hill! Who wants to share what they learned?", "ぼくは パフって ことに しよう。ハートの おかの こころの フェスティバルへ ようこそ！ まなんだ ことを はなしたい ひとは？", [
      ["I do! I learned to say sorry.", "はい！ わたしは ごめんねを いう ことを まなんだよ。", "Saying sorry takes courage.", "あやまるには ゆうきが いるよね。"],
      ["I do! I learned to listen first.", "はい！ わたしは まず きく ことを まなんだよ。", "Listening first is a gift.", "まず きくって すてきな ことだね。"],
    ]),
    T("Why is that important?", "どうして それが だいじ なの？", [
      ["Because it helps friends make up.", "ともだちと なかなおり できるから。", "Yes. It cleared the fog, too!", "そう。きりも はれたもんね！"],
      ["I think it helps people feel understood.", "わかって もらえたって かんじられるから だと おもう。", "Feeling understood makes hearts warm.", "わかって もらえると こころが あたたかく なるね。"],
    ]),
    T("What's the most important thing you learned here?", "ここで まなんだ いちばん だいじな ことは なに？", [
      ["Words can heal hearts.", "ことばは こころを いやす ことが できるんだ。", "Yes! Kind words are like sunshine.", "そう！ やさしい ことばは おひさま みたいだね。"],
      ["I think listening is the most important.", "きく ことが いちばん だいじだと おもう。", "Good listeners make good friends.", "ききじょうずな ひとは いい ともだちに なれるね。"],
    ]),
    T("How are you really feeling right now?", "いま、ほんとうは どんな きもち？", [
      ["I'm happy, but a little sad because we're leaving.", "うれしいけど、もう すぐ おわかれ だから ちょっと さみしい。", "Happy and sad together. That's OK.", "うれしいと さみしいが いっしょ。それで いいんだよ。"],
      ["I'm proud, because we helped bring the colors back.", "じまんに おもう。いろを とりもどす てつだいが できたから。", "You should be proud!", "じまんして いいんだよ！"],
    ]),
    T("Wait! Look up at the rainbow! What do you see?", "まって！ にじを みあげて！ なにが みえる？", [
      ["Look! The purple stripe is back!", "みて！ むらさきの しまが もどった！", "Red, orange, yellow, green, blue and purple!", "あか、オレンジ、きいろ、みどり、あお、むらさき！"],
      ["The rainbow is complete!", "にじが かんせい した！", "Six colors! It's so beautiful!", "6しょく！ とても きれい！"],
    ]),
    T("Now let's switch! You're Puff, and I'm a festival guest. Ask everyone the big question!", "こんどは こうたい！ きみが パフで、ぼくが フェスティバルの おきゃくさん。みんなに だいじな しつもんを して！", [
      ["Who wants to share what they learned?", "まなんだ ことを はなしたい ひとは？", "I do! I learned that feelings are like weather.", "はい！ きもちは てんきに にて いるって まなんだよ。"],
      ["How are you really feeling?", "ほんとうは どんな きもち？", "I'm over the moon! The rainbow is back!", "さいこうに うれしい！ にじが もどったから！"],
    ]),
  ], ["Let's switch back! I'm Puff again. Look, a huge hall above the clouds! I think a new adventure is calling you!", "また こうたい！ ぼくは また パフ。みて、くもの うえに おおきな ホールが！ あたらしい ぼうけんが よんで いるみたい！"]),
];
