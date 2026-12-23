/**
 * run20 A: ワールド21（L601〜630・ことづての とう）の ロールプレイ台本。
 * 小4・ステージ3（4〜6 ターン）。ほとんど 5 ターン、ふりかえり・はっぴょうの L605・L610・L615・L620・L625・L629・L630 は 6 ターン。
 * 相手の セリフの あとに 子どもが こたえ、相手は その こたえに 反応する。
 * 日本語は ひらがな・カタカナ だけ（ワールド1〜19 と そろえる）。
 */
import { L, T, type LessonRolePlay } from "./helpers";

export const WORLD_21: LessonRolePlay[] = [
  L(601, "haru", [
    T("Welcome to the Tower of Messages! Look at all the birds! What are they doing?", "ことづての とうへ ようこそ！ とりが いっぱい！ なにを してるのかな？", [
      ["They carry letters! Messages fly from this tower every day.", "てがみを はこんでるよ！ まいにち この とうから メッセージが とんでいくの。", "That's right! The birds are the mail carriers here!", "そのとおり！ ここでは とりが ゆうびんやさん なんだ！"],
      ["Wow! Messages fly from this tower every day!", "わあ！ まいにち この とうから メッセージが とんでいくんだね！", "Yes! Look, there goes another one!", "うん！ みて、また 1わ とんでいった！"],
      ["They're flying with letters!", "てがみを もって とんでるよ！", "Yes! Each bird has a letter!", "うん！ どの とりも てがみを もってるね！"],
    ]),
    T("Birds carry letters to people far away. How do you send messages to your friends?", "とりたちは とおくの ひとに てがみを はこぶんだ。きみは ともだちに どうやって メッセージを おくる？", [
      ["I usually call them.", "ふだんは でんわ するよ。", "Calling is quick and easy!", "でんわは はやくて かんたん だよね！"],
      ["I usually write letters.", "ふだんは てがみを かくよ。", "Letters! How nice!", "てがみ！ すてき！"],
      ["I usually 〇〇.", "ふだんは 〇〇。", "Oh, that's a good way!", "へえ、それは いい ほうほう だね！"],
    ]),
    T("Now you ask me!", "こんどは きみが きいてみて！", [
      ["How about you?", "きみは どう？", "I usually call my friends. But I want to try bird mail!", "ぼくは ふだん ともだちに でんわ するよ。でも、とりの ゆうびんを ためして みたい！"],
      ["How do you send messages?", "どうやって メッセージを おくるの？", "I usually call my friends. But bird mail looks fun!", "ふだんは ともだちに でんわ だよ。でも、とりの ゆうびんも たのしそう！"],
    ]),
    T("Look! A bird is landing next to us! It has a letter. What should we do?", "みて！ とりが すぐ よこに おりて きた！ てがみを もってるよ。どう しよう？", [
      ["Let's open it!", "あけて みよう！", "OK! Look, it's a map of the tower!", "よし！ みて、とうの ちず だよ！"],
      ["Let's say hello to the bird!", "とりに こんにちはって いおう！", "Ha ha! It's flapping its wings!", "あはは！ はねを パタパタ してる！"],
    ]),
    T("This tower is amazing! What do you want to do here?", "この とう、すごいね！ ここで なにを したい？", [
      ["I want to send a letter by bird!", "とりで てがみを おくりたい！", "Me too! Let's write one together!", "ぼくも！ いっしょに かこう！"],
      ["I want to climb to the top!", "いちばん うえまで のぼりたい！", "Great idea! The view is wonderful up there!", "いいね！ うえからの ながめは すばらしいよ！"],
      ["I want to 〇〇.", "〇〇 したい。", "That sounds fun!", "たのしそう！"],
    ]),
  ], ["Let's go inside and look around!", "なかに はいって みて まわろう！"]),

  L(602, "riko", [
    T("Let's play phone! You call the tower. Ring, ring! Hello, Tower of Messages!", "でんわごっこ しよう！ きみが とうに でんわして。リン、リン！ もしもし、ことづての とう です！", [
      ["Hello, this is 〇〇.", "もしもし、〇〇 です。", "Oh, hi! Thanks for calling!", "あ、こんにちは！ でんわ ありがとう！"],
      ["Hi! This is 〇〇. How are you?", "こんにちは！ 〇〇 です。げんき？", "I'm great! It's nice to hear your voice!", "げんき だよ！ こえが きけて うれしい！"],
    ]),
    T("Who do you want to talk to?", "だれと はなしたい？", [
      ["May I speak to Haru?", "ハルさんと はなせますか？", "Sure. Just a moment, please.", "はい。しょうしょう おまちください。"],
      ["May I speak to Kiko, please?", "キコさんと はなせますか？", "Of course. Just a moment.", "もちろん。ちょっと まってね。"],
    ]),
    T("Oops! I pushed the red button. The call stopped. Sorry!", "おっと！ あかい ボタンを おしちゃった。でんわが きれちゃった。ごめんね！", [
      ["That's OK!", "だいじょうぶ！", "Thanks! You're so kind.", "ありがとう！ やさしいね。"],
      ["Don't worry. It happens.", "きに しないで。よく あるよ。", "Ha ha, thanks!", "あはは、ありがとう！"],
    ]),
    T("Now I'll call you. Ring, ring! Hi, it's me! May I speak to Haru?", "こんどは わたしが かけるね。リン、リン！ もしもし、わたし！ ハルさんと はなせますか？", [
      ["Sure. Just a moment, please.", "はい。しょうしょう おまちください。", "Thanks!", "ありがとう！"],
      ["Yes. Hold on, please.", "はい。すこし おまちください。", "OK. Thanks!", "うん、ありがとう！"],
    ]),
    T("That was fun! What do we say at the end of a call?", "たのしかった！ でんわの さいごには なんて いう？", [
      ["Thank you. Bye!", "ありがとう。バイバイ！", "Perfect! That's how we end a call!", "ばっちり！ そうやって でんわを おわるんだよ！"],
      ["Thank you for calling!", "でんわ ありがとう！", "Ha ha! You sound like a real pro!", "あはは！ ほんものの プロ みたい！"],
    ]),
  ], ["You're great on the phone!", "きみは でんわが じょうず だね！"]),

  L(603, "kiko", [
    T("Ring, ring! Hello, is this the Tower of Messages?", "リン、リン！ もしもし、ことづての とう ですか？", [
      ["Yes, it is. Who's calling, please?", "はい、そうです。どちらさま ですか？", "Hi! This is Kiko, from the music room.", "こんにちは！ おんがくしつの キコです。"],
      ["Yes, this is the front desk. Who's calling, please?", "はい、うけつけ です。どちらさま ですか？", "Hello! This is Kiko. I'm in the music room.", "こんにちは！ キコです。いま おんがくしつに いるの。"],
    ]),
    T("May I speak to Haru, please?", "ハルさんと はなせますか？", [
      ["Sure. Hold on, please. I'll get him.", "はい。すこし おまちください。よんで きますね。", "Thank you!", "ありがとう！"],
      ["OK! Hold on, please.", "はい！ すこし おまちください。", "OK. I'll wait.", "うん。まってるね。"],
    ]),
    T("Oh, and can you tell him it's about the bird show?", "あ、それと、とりの ショーの ことだって つたえて くれる？", [
      ["Sure! I'll get him now.", "いいよ！ いま よんで くるね。", "Thank you so much!", "ほんとうに ありがとう！"],
      ["OK! The bird show. Got it.", "いいよ！ とりの ショーね。わかった。", "Great! Thanks!", "よかった、ありがとう！"],
    ]),
    T("Let's switch! You call, and I'll answer. Hello, Tower of Messages!", "こうたい しよう！ きみが かけて、わたしが でるね。もしもし、ことづての とう です！", [
      ["Hello! May I speak to Riko, please?", "もしもし！ リコさんと はなせますか？", "Sure!", "はい！"],
      ["Hi! May I speak to Birimo?", "こんにちは！ ビリモさんと はなせますか？", "OK!", "いいですよ！"],
    ]),
    T("Who's calling, please?", "どちらさま ですか？", [
      ["This is 〇〇.", "〇〇 です。", "Thank you. Hold on, please!", "ありがとう。すこし おまちください！"],
      ["It's your friend from the tower!", "とうの ともだち だよ！", "Ha ha! OK, hold on, please!", "あはは！ わかった、すこし おまちください！"],
    ]),
  ], ["You're a great front desk helper!", "きみは すてきな うけつけさん だね！"]),

  L(604, "birimo", [
    T("Ring, ring! Hello! May I speak to Tom, please?", "リン、リン！ もしもし！ トムさんと はなせますか？", [
      ["I'm sorry. I think you have the wrong number.", "ごめんなさい。ばんごうを まちがえて いると おもいます。", "Oh, sorry to bother you.", "あっ、おじゃま しました。"],
      ["Tom? I'm sorry. There's no Tom here.", "トム？ ごめんなさい。ここに トムは いないよ。", "Oh no! Sorry about that!", "あらら！ ごめんね！"],
    ]),
    T("Wait, is this the pizza shop?", "まって、ここは ピザやさん ですか？", [
      ["No, it isn't. I think you have the wrong number.", "いいえ、ちがいます。ばんごうを まちがえて いると おもいます。", "Oops!", "おっと！"],
      ["No. This is the Tower of Messages.", "いいえ。ここは ことづての とう です。", "Oh! The tower?", "えっ！ とう？"],
    ]),
    T("I'm so sorry. I'm not good at phone numbers!", "ほんとうに ごめんね。でんわばんごうが にがて なんだ！", [
      ["That's OK.", "だいじょうぶ だよ。", "Thank you! You're so kind.", "ありがとう！ やさしいね。"],
      ["It's OK. Everyone makes mistakes.", "いいよ。だれでも まちがえるよ。", "Thanks! I feel better.", "ありがとう！ ほっと した。"],
    ]),
    T("Let's switch! You call me. Ring, ring! Hello?", "こうたい しよう！ きみが ぼくに かけて。リン、リン！ もしもし？", [
      ["Hello, may I speak to Tom, please?", "もしもし、トムさんと はなせますか？", "I'm sorry. I think you have the wrong number.", "ごめんなさい。ばんごうを まちがえて いると おもいます。"],
      ["Hi! Is this the pizza shop?", "こんにちは！ ピザやさん ですか？", "No, it isn't. I think you have the wrong number.", "いいえ、ちがいます。ばんごうを まちがえて いると おもいます。"],
    ]),
    T("This is a robot's house! Ha ha!", "ここは ロボットの いえ だよ！ あはは！", [
      ["Oh, I'm sorry. Wrong number!", "あ、ごめんなさい。ばんごう ちがい だね！", "No problem! Ha ha!", "いいよ！ あはは！"],
      ["Oops! Sorry to bother you.", "おっと！ おじゃま しました。", "That's OK! Have a nice day!", "だいじょうぶ！ よい 1にちを！"],
    ]),
  ], ["Great practice! And never give your address to strangers on the phone.", "いい れんしゅう だったね！ それと、しらない ひとに でんわで じゅうしょを おしえちゃ だめだよ。"]),

  L(605, "kiko", [
    T("Let's practice! You call me. Ring, ring! Hello?", "れんしゅう しよう！ きみが わたしに かけて。リン、リン！ もしもし？", [
      ["Hi, it's 〇〇.", "もしもし、〇〇 だよ。", "Oh, hi! Nice to hear from you!", "あ、こんにちは！ でんわ うれしいな！"],
      ["Hi! It's me, your friend from school!", "もしもし！ わたし、がっこうの ともだち だよ！", "Oh, hi! It's good to hear your voice!", "あ、こんにちは！ こえが きけて うれしい！"],
    ]),
    T("What's up?", "どうしたの？", [
      ["Are you free on Saturday?", "どようび あいてる？", "Yes, I am! I'm free all day.", "うん、あいてるよ！ 1にちじゅう ひま だよ。"],
      ["I have a question. Are you free on Saturday?", "ききたい ことが あるの。どようび あいてる？", "Saturday? Yes! I don't have any plans.", "どようび？ うん！ なにも よていが ないよ。"],
    ]),
    T("What do you want to do?", "なにを したいの？", [
      ["Do you want to go to the park with me?", "いっしょに こうえんに いかない？", "Sounds great! I love the park!", "いいね！ こうえん だいすき！"],
      ["Do you want to fly kites?", "たこあげ しない？", "Kites! Yes, I'd love to!", "たこ！ うん、ぜひ！"],
      ["Do you want to 〇〇?", "〇〇 しない？", "Sure! That sounds fun!", "いいよ！ たのしそう！"],
    ]),
    T("What time should we meet?", "なんじに あう？", [
      ["How about ten o'clock?", "10じは どう？", "Ten o'clock is perfect!", "10じ、ちょうど いいね！"],
      ["Let's meet at two in the afternoon.", "ごごの 2じに あおう。", "Two is good for me!", "2じなら だいじょうぶ！"],
    ]),
    T("Where should we meet?", "どこで あう？", [
      ["At the tower gate!", "とうの もんで！", "OK! The tower gate. Got it!", "わかった！ とうの もんね！"],
      ["Let's meet in front of the park.", "こうえんの まえで あおう。", "OK! In front of the park!", "わかった！ こうえんの まえね！"],
    ]),
    T("Great! See you on Saturday!", "よし！ じゃあ、どようびにね！", [
      ["See you on Saturday! Bye!", "どようびにね！ バイバイ！", "Bye! I can't wait!", "バイバイ！ たのしみ！"],
      ["OK! See you!", "うん！ またね！", "See you soon!", "また すぐにね！"],
    ]),
  ], ["That was a perfect phone invitation!", "かんぺきな でんわの おさそい だったね！"]),

  L(606, "riko", [
    T("Hello? Hello? Can you hear me?", "もしもし？ もしもし？ きこえる？", [
      ["Yes, loud and clear.", "うん、はっきり きこえるよ。", "Great! I can hear you, too!", "よかった！ わたしも きこえるよ！"],
      ["Yes! I can hear you.", "うん！ きこえるよ。", "Good! Your voice is clear!", "よかった！ こえが はっきり きこえる！"],
    ]),
    T("Now you check! Ask me about the camera.", "こんどは きみが たしかめて！ カメラの ことを きいて。", [
      ["Can you see me?", "わたしが みえる？", "Yes! I can see your face!", "うん！ かおが みえるよ！"],
      ["Can you see me now?", "いま わたしが みえる？", "Yes! You're waving!", "うん！ てを ふってるね！"],
    ]),
    T("Oops! I pushed a button. Can you see me?", "おっと！ ボタンを おしちゃった。わたしが みえる？", [
      ["I can hear you, but I can't see you.", "こえは きこえるけど、すがたが みえないよ。", "Oh, sorry! My camera is off.", "あっ、ごめん！ カメラが きれてた。"],
      ["No. I can hear you, but your screen is black.", "ううん。こえは きこえるけど、がめんが まっくら だよ。", "Oops! My camera is off!", "おっと！ カメラが きれてる！"],
    ]),
    T("There! How about now?", "これで どう？", [
      ["Yes! Now I can see you!", "うん！ いま みえるよ！", "Hooray! Hi!", "やったー！ やあ！"],
      ["I can see you! Hello!", "みえるよ！ こんにちは！", "Hello! Nice to see you!", "こんにちは！ あえて うれしい！"],
    ]),
    T("Look! I'm holding something. What is it?", "みて！ なにかを もってるよ。なーんだ？", [
      ["It's a big fish!", "おおきな さかな だ！", "Yes! My aunt caught it this morning!", "そう！ おばさんが けさ つったの！"],
      ["It's a cat!", "ネコ だ！", "Ha ha! No, it's a big fish!", "あはは！ ちがうよ、おおきな さかな だよ！"],
    ]),
  ], ["Video calls are so much fun!", "ビデオつうわって すごく たのしいね！"]),

  L(607, "kiko", [
    T("Hello? Hello? Can you hear me? Everyone is so quiet!", "もしもし？ もしもし？ きこえる？ みんな しーんと してる！", [
      ["No. You're on mute.", "ううん。ミュートに なってるよ。", "On mute? Oh no!", "ミュート？ たいへん！"],
      ["No, I can't. You're on mute!", "ううん、きこえない。ミュートに なってるよ！", "Oops! I'm on mute?", "おっと！ ミュートに なってるの？"],
    ]),
    T("What should I do?", "どう したら いい？", [
      ["Click the microphone.", "マイクを クリックして。", "OK! Click!", "わかった！ カチッ！"],
      ["Look at the bottom. Click the microphone.", "したの ほうを みて。マイクを クリックして。", "The bottom. Click! There!", "したの ほう。カチッ！ できた！"],
    ]),
    T("Can you hear me now?", "これで きこえる？", [
      ["Yes! Now I can hear you!", "うん！ いま きこえるよ！", "Yay! Thank you!", "やった！ ありがとう！"],
      ["Yes, loud and clear!", "うん、はっきり きこえる！", "Great! Thanks!", "よかった！ ありがとう！"],
    ]),
    T("But nobody can see me. Why?", "でも だれも わたしが みえないの。どうして？", [
      ["I can't see you. Your camera is off.", "すがたが みえないよ。カメラが きれてるよ。", "Oh! The camera button!", "あっ！ カメラの ボタン！"],
      ["It's because your camera is off.", "カメラが きれてる からだよ。", "Oops! I'll turn it on.", "おっと！ つけるね。"],
    ]),
    T("There! Can you see me now?", "これで どう？ わたしが みえる？", [
      ["Yes! Now I can see you!", "うん！ いま みえるよ！", "Yay! Hello, everyone!", "やった！ みんな、こんにちは！"],
      ["Yes! Hi! Nice to see you!", "うん！ やあ！ あえて うれしい！", "Nice to see you, too!", "わたしも あえて うれしい！"],
    ]),
  ], ["Thanks for helping me! Video calls are easy now!", "たすけて くれて ありがとう！ これで ビデオつうわも かんたん！"]),

  L(608, "birimo", [
    T("Hi! Tomorrow, we'll meet at the... at the big... Did you get that?", "やあ！ あしたは… おおきな… で あおう。わかった？", [
      ["No. The screen froze. Can you say that again?", "ううん。がめんが とまっちゃった。もう いちど いって くれる？", "Sure! Let's meet at the big tree!", "いいよ！ おおきな きの ところで あおう！"],
      ["No, sorry. You're breaking up.", "ううん、ごめん。こえが とぎれとぎれ だよ。", "Oh no! Let me try again. The big tree!", "あらら！ もう いちど いうね。おおきな き！"],
    ]),
    T("And bring your... and your... OK?", "それと… と… を もって きてね。いい？", [
      ["The screen froze again. Can you say that again?", "また がめんが とまっちゃった。もう いちど いって くれる？", "Sorry! Bring your lunch and your hat!", "ごめん！ おべんとうと ぼうしを もって きて！"],
      ["Sorry, you're breaking up. What should I bring?", "ごめん、こえが とぎれとぎれ だよ。なにを もって いけば いい？", "Your lunch and your hat!", "おべんとうと ぼうし！"],
    ]),
    T("Oh no, my picture is stuck. Can you see me?", "あれ、ぼくの がめんが うごかない。ぼくが みえる？", [
      ["Yes, but the screen froze.", "うん、でも がめんが とまってるよ。", "Oops! Let me call you back.", "おっと！ かけなおすね。"],
      ["Yes, but you're not moving!", "うん、でも うごいて ないよ！", "Ha ha! Let me call you back.", "あはは！ かけなおすね。"],
    ]),
    T("Ring, ring! It's me again! Is the picture clear now?", "リン、リン！ また ぼくだよ！ こんどは がめん きれい？", [
      ["Yes! Now the picture is clear!", "うん！ こんどは はっきり みえるよ！", "Yay! Hello again!", "やった！ もう いちど こんにちは！"],
      ["Yes! Now I can hear you, too!", "うん！ こえも ちゃんと きこえるよ！", "Great! Much better!", "よかった！ ずっと いいね！"],
    ]),
    T("So, where are we meeting tomorrow? Do you remember?", "じゃあ、あしたは どこで あう？ おぼえてる？", [
      ["Yes! At the big tree!", "うん！ おおきな きの ところ！", "That's right! See you there!", "そのとおり！ そこで あおうね！"],
      ["Yes! At the big tree with my lunch and my hat!", "うん！ おべんとうと ぼうしを もって、おおきな きの ところ！", "Perfect! You remembered everything!", "かんぺき！ ぜんぶ おぼえてたね！"],
    ]),
  ], ["Video calls can be tricky, but you did great!", "ビデオつうわは むずかしい ときも あるけど、よく できたね！"]),

  L(609, "haru", [
    T("Hi! I can see you on the screen! Where are you right now?", "やあ！ がめんで きみが みえるよ！ いま どこに いるの？", [
      ["I'm in my bedroom upstairs. Let me show you my room.", "2かいの じぶんの へやに いるよ。へやを みせるね。", "Yes, please! I'd love to see it!", "うん、おねがい！ みて みたい！"],
      ["I'm at home. Let me show you my room!", "いえに いるよ。へやを みせるね！", "Great! I'd love to see it!", "いいね！ みて みたい！"],
    ]),
    T("What's on the left?", "ひだりには なにが ある？", [
      ["On the left, there's a big bookshelf.", "ひだりには、おおきな ほんだなが あるよ。", "Wow, so many books!", "わあ、ほんが いっぱい！"],
      ["On the left, there's my bed.", "ひだりには、わたしの ベッドが あるよ。", "Your bed looks cozy!", "ベッド、きもち よさそう！"],
      ["On the left, there's 〇〇.", "ひだりには、〇〇 が あるよ。", "Oh, cool!", "へえ、いいね！"],
    ]),
    T("And on the right?", "じゃあ、みぎには？", [
      ["On the right, there's my desk.", "みぎには、わたしの つくえが あるよ。", "A desk! Nice and neat!", "つくえ！ きちんと してるね！"],
      ["On the right, there's a window.", "みぎには、まどが あるよ。", "I can see the blue sky!", "あおい そらが みえる！"],
    ]),
    T("What's that on the wall?", "かべに ある あれは なに？", [
      ["This is my favorite poster.", "これは わたしの おきにいりの ポスター。", "Cool! I love posters!", "かっこいい！ ポスター だいすき！"],
      ["This is my favorite picture. My friend drew it.", "これは わたしの おきにいりの え。ともだちが かいたの。", "Wow! It's beautiful!", "わあ！ きれい！"],
      ["This is my favorite 〇〇.", "これは わたしの おきにいりの 〇〇。", "It looks great!", "すてき だね！"],
    ]),
    T("Thanks for the tour! Now you ask me!", "あんない して くれて ありがとう！ こんどは きみが きいてみて！", [
      ["Can you show me your room?", "きみの へやも みせて くれる？", "Sure! Let me show you my room. On the left, there's a big bookshelf!", "いいよ！ へやを みせるね。ひだりには、おおきな ほんだなが あるよ！"],
      ["What's on your wall?", "きみの へやの かべには なにが ある？", "This is my favorite poster. It's a map of all the worlds!", "これは ぼくの おきにいりの ポスター。ぜんぶの ワールドの ちず なんだ！"],
    ]),
  ], ["Your room is great! Thanks for showing me!", "すてきな へや だね！ みせて くれて ありがとう！"]),

  L(610, "riko", [
    T("Let's pretend I'm your friend far away. Hello from far away! Can you hear me?", "わたしは とおくに すむ ともだちって ことに しよう。とおくから こんにちは！ きこえる？", [
      ["Yes, loud and clear! What time is it there?", "うん、はっきり きこえるよ！ そっちは なんじ？", "It's nine at night here. It's dark!", "こっちは よるの 9じ。まっくら だよ！"],
      ["Yes! Hi! What time is it there?", "うん！ やあ！ そっちは なんじ？", "It's nine at night. The stars are out!", "よるの 9じ。ほしが でてるよ！"],
    ]),
    T("What time is it there?", "そっちは なんじ？", [
      ["Really? It's nine in the morning here.", "ほんと？ こっちは あさの 9じ だよ。", "Wow! Good morning to you!", "わあ！ きみには おはよう だね！"],
      ["It's nine in the morning here. The sun is bright!", "こっちは あさの 9じ。おひさまが まぶしいよ！", "Good morning! It's so different!", "おはよう！ ぜんぜん ちがうね！"],
    ]),
    T("What are you going to do today?", "きょうは なにを するの？", [
      ["I'm going to go to school.", "がっこうに いくよ。", "Have fun at school!", "がっこう、たのしんでね！"],
      ["I'm going to play soccer.", "サッカーを するよ。", "Soccer! Have a great game!", "サッカー！ いい しあいを してね！"],
      ["I'm going to 〇〇.", "〇〇 するよ。", "That sounds fun!", "たのしそう！"],
    ]),
    T("It's cold and snowy here. How's the weather there?", "こっちは さむくて ゆきが ふってるよ。そっちの てんきは どう？", [
      ["It's sunny and warm here.", "こっちは はれて いて あたたかいよ。", "Sunny? Lucky you!", "はれ？ いいなあ！"],
      ["Really? It's hot here!", "ほんと？ こっちは あついよ！", "Hot? Wow, so different!", "あつい？ わあ、ぜんぜん ちがう！"],
    ]),
    T("Look! I'm wearing my pajamas. I'm going to bed soon!", "みて！ パジャマを きてるの。もうすぐ ねるんだ！", [
      ["Really? Your pajamas are cute!", "ほんと？ その パジャマ、かわいいね！", "Thanks! They have stars on them!", "ありがとう！ ほしの もよう なの！"],
      ["Really? It's breakfast time here!", "ほんと？ こっちは あさごはんの じかん だよ！", "Ha ha! Enjoy your breakfast!", "あはは！ あさごはん、おいしく たべてね！"],
    ]),
    T("It's late here. I have to go now. Good night!", "こっちは もう おそいの。もう いかなくちゃ。おやすみ！", [
      ["Good night! Talk to you soon!", "おやすみ！ また はなそうね！", "Good morning and good night! Ha ha!", "おはようと おやすみ！ あはは！"],
      ["Good night! Sleep well!", "おやすみ！ ぐっすり ねてね！", "Thanks! Have a great day!", "ありがとう！ いい 1にちを！"],
    ]),
  ], ["Talking with friends far away is so fun!", "とおくの ともだちと はなすのって すごく たのしいね！"]),

  L(611, "kiko", [
    T("Hi! This is Kiko. May I speak to Riko, please?", "もしもし！ キコです。リコさんと はなせますか？", [
      ["Sorry, she's out right now.", "ごめんね、いま でかけてるよ。", "Oh no! That's too bad.", "あらら！ ざんねん。"],
      ["I'm sorry. She's out right now.", "ごめんなさい。いま でかけて います。", "Oh, I see.", "あ、そうなんだ。"],
    ]),
    T("I need to tell her something important!", "だいじな ことを つたえたいの！", [
      ["Can I take a message?", "でんごんを うけましょうか？", "Yes, please! Thank you!", "うん、おねがい！ ありがとう！"],
      ["I can help. Can I take a message?", "てつだえるよ。でんごんを うけましょうか？", "Oh, thank you!", "わあ、ありがとう！"],
    ]),
    T("The bird show starts at five. Please come to the top floor.", "とりの ショーは 5じから。いちばん うえの かいに きてね。", [
      ["Five o'clock, top floor. Got it.", "5じ、いちばん うえの かいね。わかった。", "Thank you!", "ありがとう！"],
      ["OK. The bird show is at five.", "わかった。とりの ショーは 5じ だね。", "Yes! At five!", "うん！ 5じ だよ！"],
    ]),
    T("Can you tell her, please?", "リコに つたえて くれる？", [
      ["Sure. I'll tell her.", "うん。つたえて おくね。", "Thank you so much!", "ほんとうに ありがとう！"],
      ["Sure! I'll tell her. Don't worry!", "うん！ つたえて おくね。しんぱい しないで！", "Thanks! You're a big help!", "ありがとう！ すごく たすかる！"],
    ]),
    T("Oh, and one more thing. Please bring a cushion!", "あ、それと もう 1つ。クッションを もって きてね！", [
      ["A cushion. OK! I'll tell her.", "クッションね。わかった！ つたえて おくね。", "Thank you! You're so helpful!", "ありがとう！ すごく たよりに なるね！"],
      ["Got it! Bring a cushion.", "わかった！ クッションを もって くるのね。", "Perfect! Thanks!", "ばっちり！ ありがとう！"],
    ]),
  ], ["Thanks for taking my message!", "でんごんを うけて くれて ありがとう！"]),

  L(612, "birimo", [
    T("Hello! Message Center. How can I help you?", "もしもし！ でんごんセンター です。どう しましたか？", [
      ["Hi! May I speak to Riko, please?", "もしもし！ リコさんと はなせますか？", "Sorry, she's out right now.", "ごめんなさい、いま でかけて います。"],
      ["Hello. Is Riko there?", "もしもし。リコさんは いますか？", "Sorry, she's not here right now.", "ごめんなさい、いまは いないんです。"],
    ]),
    T("She's at the bird show. Can I take a message?", "とりの ショーに いって います。でんごんを うけましょうか？", [
      ["Yes. Could you tell her to call me back?", "はい。おりかえし でんわするように つたえて もらえますか？", "No problem. I'll tell her.", "わかりました。つたえて おきます。"],
      ["Yes, please. Could you tell her the paint is ready?", "はい、おねがいします。えのぐの じゅんびが できたと つたえて もらえますか？", "The paint is ready. Got it!", "えのぐの じゅんびが できた。わかりました！"],
    ]),
    T("Anything else?", "ほかには ありますか？", [
      ["Could you tell her the party is at six?", "パーティーは 6じだと つたえて もらえますか？", "Party at six! I'll write it down.", "パーティーは 6じ！ メモ しますね。"],
      ["Could you tell her the game starts at three?", "ゲームは 3じから だと つたえて もらえますか？", "The game starts at three. Got it!", "ゲームは 3じから。わかりました！"],
    ]),
    T("I wrote it all down. Is that everything?", "ぜんぶ かいたよ。これで ぜんぶ？", [
      ["Yes, that's everything. Thank you.", "うん、それで ぜんぶ。ありがとう。", "Any time!", "いつでも どうぞ！"],
      ["Yes! You're a great helper!", "うん！ すごく たよりに なるね！", "Thanks! I'm a message robot!", "ありがとう！ ぼくは でんごん ロボット だから！"],
    ]),
    T("Oops! I spilled banana juice on the note!", "おっと！ メモに バナナジュースを こぼしちゃった！", [
      ["That's OK. Could you write it again?", "だいじょうぶ。もう いちど かいて くれる？", "Sure! I'll write it again, neatly!", "うん！ もう いちど ていねいに かくね！"],
      ["Ha ha! That's OK. Thanks anyway!", "あはは！ だいじょうぶ。でも、ありがとう！", "Ha ha! Sorry about that!", "あはは！ ごめんね！"],
    ]),
  ], ["Don't worry. I'll give her your message!", "しんぱい しないで。ちゃんと でんごんを つたえるよ！"]),

  L(613, "haru", [
    T("Hi! I was out all morning. Did anyone call me?", "やあ！ あさは ずっと でかけてたんだ。だれか ぼくに でんわ した？", [
      ["Yes! Riko called you.", "うん！ リコから でんわが あったよ。", "Riko? Oh, OK!", "リコ？ そっか！"],
      ["Yes. Kiko called you.", "うん。キコから でんわが あったよ。", "Kiko? Oh, nice!", "キコ？ へえ、そうなんだ！"],
    ]),
    T("What did she say?", "なんて いってた？", [
      ["She said she was busy today.", "きょうは いそがしいって いってたよ。", "Busy? Oh, OK.", "いそがしい？ そっか。"],
      ["She said she was at the bird show.", "とりの ショーに いるって いってたよ。", "The bird show! Fun!", "とりの ショー！ たのしそう！"],
      ["She said she was 〇〇.", "〇〇 って いってたよ。", "I see!", "なるほど！"],
    ]),
    T("Did anyone else call?", "ほかに だれか でんわ して きた？", [
      ["Yes. Birimo called you.", "うん。ビリモから でんわが あったよ。", "Birimo? OK!", "ビリモ？ わかった！"],
      ["Yes. Your grandpa called you.", "うん。おじいちゃんから でんわが あったよ。", "My grandpa? Oh!", "おじいちゃん？ へえ！"],
    ]),
    T("What did he say?", "なんて いってた？", [
      ["He said he would call back later.", "あとで かけなおすって いってたよ。", "OK! I'll wait for his call.", "わかった！ でんわを まってるね。"],
      ["He said he would come at five.", "5じに くるって いってたよ。", "At five? OK!", "5じ？ わかった！"],
      ["He said he would 〇〇.", "〇〇 するって いってたよ。", "Oh, I see!", "へえ、そうなんだ！"],
    ]),
    T("You're a great helper. Thanks for telling me!", "きみは たよりに なるね。おしえて くれて ありがとう！", [
      ["You're welcome!", "どういたしまして！", "Ha ha! See you later!", "あはは！ またね！"],
      ["No problem! Here's my note, too.", "いいよ！ はい、わたしの メモも。", "Thanks! Your note is so clear!", "ありがとう！ メモ、すごく わかりやすい！"],
    ]),
  ], ["Now I know all my messages!", "これで でんごんが ぜんぶ わかった！"]),

  L(614, "riko", [
    T("Let's play Message Relay! I'll whisper first. The bus leaves at nine. Now tell the next person!", "でんごん リレーを しよう！ さいしょは わたしが ささやくね。バスは 9じに でる。じゃあ、つぎの ひとに つたえて！", [
      ["Riko says the bus leaves at nine.", "リコが、バスは 9じに でるって。", "Perfect! Every word was right!", "かんぺき！ ぜんぶ あってたよ！"],
      ["Riko says the bus leaves at nine. Pass it on!", "リコが、バスは 9じに でるって。つぎに まわして！", "Great! You said it all!", "すごい！ ぜんぶ いえたね！"],
    ]),
    T("What do we say at the end?", "さいごには なんて いうの？", [
      ["Pass it on.", "つぎに まわして。", "Yes! Then they tell the next person.", "そう！ そうしたら、つぎの ひとに つたえるの。"],
      ["Pass it on, please!", "つぎに まわしてね！", "Yes! Nice and clear!", "そう！ はっきり いえたね！"],
    ]),
    T("Oh no! Listen. At the end, Birimo said, the bananas leave at night!", "たいへん！ きいて。さいごに ビリモが、バナナは よるに でるって いったの！", [
      ["Ha ha! Did you hear the message right?", "あはは！ でんごん、ちゃんと きこえた？", "I did! But Birimo heard it wrong!", "わたしは きこえたよ！ でも ビリモが ききまちがえたの！"],
      ["That's not right! The bus leaves at nine.", "ちがうよ！ バスは 9じに でるんだよ。", "Yes! That's the message!", "そう！ それが でんごん だよ！"],
    ]),
    T("Your turn! Make a new message for me!", "きみの ばん！ あたらしい でんごんを つくって！", [
      ["The party is at six. Pass it on.", "パーティーは 6じ。つぎに まわして。", "The party is at six. I'll tell Haru!", "パーティーは 6じ。ハルに つたえるね！"],
      ["Lunch is pizza today. Pass it on.", "きょうの おひるは ピザ。つぎに まわして。", "Pizza! I'll tell Haru!", "ピザ！ ハルに つたえるね！"],
    ]),
    T("I passed your message to Haru. He got it right! How do you feel?", "きみの でんごんを ハルに つたえたよ。ちゃんと あってた！ どんな きもち？", [
      ["I'm so happy! We did it!", "すごく うれしい！ やったね！", "Yes! Great teamwork!", "うん！ すてきな チームワーク！"],
      ["I feel great!", "さいこうの きもち！", "Me too!", "わたしも！"],
    ]),
  ], ["Message Relay is so much fun!", "でんごん リレーって すごく たのしいね！"]),

  L(615, "kiko", [
    T("Hi! It's a busy day at the Message Center! Do you have anything for me?", "やあ！ でんごんセンターは きょう いそがしいの！ わたしに なにか ある？", [
      ["Yes! Here's a message for you.", "うん！ はい、きみに でんごん だよ。", "Oh, thank you for the message!", "わあ、でんごん ありがとう！"],
      ["Yes! Here's a note for you.", "うん！ はい、きみに メモ だよ。", "Oh, a note! Thank you!", "わあ、メモ！ ありがとう！"],
    ]),
    T("Who's it from?", "だれから？", [
      ["Riko called. She said the meeting was at four.", "リコから でんわが あったよ。かいぎは 4じ だって。", "Four? Oh no, it's almost four now!", "4じ？ たいへん、もうすぐ 4じ だ！"],
      ["Your mom called. She said dinner was at six.", "おかあさんから でんわが あったよ。ばんごはんは 6じ だって。", "Dinner at six. Got it!", "ばんごはんは 6じ。わかった！"],
    ]),
    T("Anything else?", "ほかには？", [
      ["Yes. Birimo called. He said he dropped some letters.", "うん。ビリモから でんわ。てがみを いくつか おとしたって。", "Oh no! Not again!", "あらら！ また？"],
      ["No, that's all.", "ううん、それで ぜんぶ。", "OK. Thank you!", "わかった、ありがとう！"],
    ]),
    T("Can you help me sort these letters?", "この てがみを わけるの、てつだって くれる？", [
      ["Sure! I'll help.", "いいよ！ てつだうね。", "Thanks! This pile is for the top floor.", "ありがとう！ この やまは いちばん うえの かいの ぶん。"],
      ["Of course! Where do they go?", "もちろん！ どこに もって いくの？", "These go to the top floor!", "これは いちばん うえの かいへ！"],
    ]),
    T("Oh, here's a letter for you, too! Do you want to open it?", "あ、きみにも てがみが あるよ！ あけて みる？", [
      ["Yes! Who's it from?", "うん！ だれから？", "It's from Ms. Emma!", "エマせんせい から だよ！"],
      ["Yes, please! Thank you!", "うん、おねがい！ ありがとう！", "You're welcome! Look, it's from Ms. Emma!", "どういたしまして！ みて、エマせんせい から だよ！"],
    ]),
    T("She said, “Great job today!” How do you feel?", "「きょうは よく がんばったね！」だって。どんな きもち？", [
      ["I'm so happy!", "すごく うれしい！", "Me too! What a busy day!", "わたしも！ いそがしい 1にち だったね！"],
      ["I feel great! Thank you!", "さいこうの きもち！ ありがとう！", "Yay! We worked so hard!", "やった！ すごく がんばったね！"],
    ]),
  ], ["Messages connect people! Thanks for your help!", "メッセージは ひとと ひとを つなぐね！ てつだって くれて ありがとう！"]),

  L(616, "birimo", [
    T("I'm the detective today! The pie is missing! What were you doing at seven?", "きょうは ぼくが たんてい！ パイが きえちゃった！ 7じに なにを してた？", [
      ["I was writing a letter in my room.", "へやで てがみを かいて いたよ。", "A letter. OK, I'll write that down.", "てがみ。よし、メモ しておくね。"],
      ["I was taking a bath.", "おふろに はいって いたよ。", "A bath. I'll write that down.", "おふろ。メモ しておくね。"],
      ["I was 〇〇.", "〇〇 して いたよ。", "I see. I'll write that down.", "なるほど。メモ しておくね。"],
    ]),
    T("And what were you doing at six?", "じゃあ、6じには なにを してた？", [
      ["We were eating dinner.", "みんなで ばんごはんを たべて いたよ。", "Dinner. That makes sense!", "ばんごはん。なるほど！"],
      ["We were washing the dishes.", "みんなで おさらを あらって いたよ。", "Good helpers!", "えらいね！"],
    ]),
    T("Now you ask me a question!", "こんどは きみが ぼくに しつもんして！", [
      ["What were you doing at seven?", "7じに なにを してたの？", "I was reading a comic book. Really!", "まんがを よんで いたよ。ほんとだよ！"],
      ["Birimo, what were you doing at seven?", "ビリモ、7じに なにを してたの？", "I was reading a comic book! I promise!", "まんがを よんで いたよ！ ほんとうだってば！"],
    ]),
    T("Look! There's a small feather by the window. What do you think?", "みて！ まどの そばに ちいさな はねが ある。どう おもう？", [
      ["I think a bird ate the pie!", "とりが パイを たべたんだと おもう！", "A bird? Good thinking!", "とり？ いい かんがえ！"],
      ["Maybe a bird was here!", "とりが ここに いたのかも！", "Yes! That's a big clue!", "うん！ それは おおきな てがかり だ！"],
    ]),
    T("Let's ask the birds. What should we say?", "とりたちに きいて みよう。なんて いう？", [
      ["What were you doing at seven?", "7じに なにを してたの？", "Ha ha! The birds just say, tweet!", "あはは！ とりたちは ピヨって いう だけ！"],
      ["Excuse me! Did you eat our pie?", "すみません！ わたしたちの パイを たべた？", "That little bird looks surprised!", "あの ちいさな とり、びっくり してる！"],
    ]),
  ], ["The case isn't closed yet! Let's look for more clues!", "じけんは まだ おわって ないよ！ もっと てがかりを さがそう！"]),

  L(617, "haru", [
    T("I called you at eight last night. Why didn't you answer the phone?", "きのうの よる 8じに でんわ したんだ。どうして でなかったの？", [
      ["Sorry I missed your call. I was taking a bath when you called.", "でられなくて ごめんね。でんわが きた とき、おふろに はいって いたの。", "Oh, a bath! That's OK.", "あ、おふろか！ だいじょうぶ だよ。"],
      ["Sorry I missed your call. I was eating dinner.", "でられなくて ごめんね。ばんごはんを たべて いたの。", "Dinner! That's OK.", "ばんごはんか！ だいじょうぶ だよ。"],
      ["I was 〇〇 when you called.", "でんわが きた とき、〇〇 して いたの。", "I see. That's OK.", "なるほど。だいじょうぶ だよ。"],
    ]),
    T("Now you ask me. I didn't answer your call this morning!", "こんどは きみが きいて。ぼく、けさ きみの でんわに でなかったよね！", [
      ["Why didn't you answer the phone?", "どうして でんわに でなかったの？", "Sorry! I was brushing my teeth when you called.", "ごめん！ でんわが きた とき、はを みがいて いたんだ。"],
      ["Why didn't you answer?", "どうして でなかったの？", "I was still sleeping. Sorry!", "まだ ねて いたんだ。ごめんね！"],
    ]),
    T("Kiko called Birimo at seven last night. But he didn't answer! What was he doing?", "キコが きのうの よる 7じに ビリモに でんわ したんだ。でも でなかった！ ビリモは なにを して いたのかな？", [
      ["Maybe he was reading a comic book.", "まんがを よんで いたのかも。", "Yes! That's what he said!", "そう！ ビリモも そう いってた！"],
      ["I think he was sleeping!", "ねて いたんだと おもう！", "Ha ha! Maybe!", "あはは！ そうかも！"],
    ]),
    T("Let's practice. Pretend I called you this afternoon. Now you're calling me back. Ring, ring! Hello?", "れんしゅう しよう。きょうの ごご ぼくが でんわ した つもりで。いま きみが かけなおして きたよ。リン、リン！ もしもし？", [
      ["Hi! Sorry I missed your call.", "もしもし！ でられなくて ごめんね。", "That's OK!", "だいじょうぶ！"],
      ["Hello! It's me. Sorry I missed your call.", "もしもし！ わたし だよ。でられなくて ごめんね。", "No problem!", "いいよ！"],
    ]),
    T("What were you doing when I called?", "ぼくが かけた とき、なにを してたの？", [
      ["I was doing my homework when you called.", "でんわが きた とき、しゅくだいを して いたの。", "Homework! You're a hard worker!", "しゅくだい！ がんばりや だね！"],
      ["I was playing outside when you called.", "でんわが きた とき、そとで あそんで いたの。", "Playing outside sounds fun!", "そとあそび、たのしそう！"],
      ["I was 〇〇 when you called.", "でんわが きた とき、〇〇 して いたの。", "Oh, I see!", "へえ、そうなんだ！"],
    ]),
  ], ["Now we know why we missed our calls! Talk to you soon!", "これで でんわに でられなかった わけが わかったね！ また はなそう！"]),

  L(618, "riko", [
    T("Good morning! Look outside! Everything is white!", "おはよう！ そとを みて！ まっしろ だよ！", [
      ["Wow! While we were sleeping, it snowed!", "わあ！ ねて いる あいだに、ゆきが ふったんだ！", "Yes! So much snow!", "うん！ ゆきが いっぱい！"],
      ["While we were sleeping, it snowed. It's so pretty!", "ねて いる あいだに、ゆきが ふったね。すごく きれい！", "It's like a white blanket!", "しろい もうふ みたい！"],
    ]),
    T("Was it snowing when you woke up?", "きみが おきた とき、ゆきは ふってた？", [
      ["Yes. It was snowing when I woke up.", "うん。おきた とき、ゆきが ふって いたよ。", "Me too! Big, soft snowflakes!", "わたしも！ おおきくて ふわふわの ゆき！"],
      ["No, it wasn't. It was quiet and white.", "ううん、ふって なかった。しずかで まっしろ だったよ。", "So quiet! I love snowy mornings.", "しずか だよね！ ゆきの あさ、だいすき。"],
    ]),
    T("What did you do this morning?", "けさは なにを したの？", [
      ["While I was eating breakfast, I watched the snow.", "あさごはんを たべて いる あいだ、ゆきを ながめて いたよ。", "That sounds so cozy!", "すごく ほっこり するね！"],
      ["While I was getting dressed, I saw a bird.", "きがえて いる あいだに、とりを みたよ。", "A bird in the snow? So cute!", "ゆきの なかの とり？ かわいい！"],
      ["While I was 〇〇, I saw the snow.", "〇〇 して いる あいだに、ゆきを みたよ。", "How nice!", "すてき！"],
    ]),
    T("Birimo saw tiny footprints in the snow! Where do you think they go?", "ビリモが ゆきの なかに ちいさな あしあとを みつけたの！ どこに つづいて いると おもう？", [
      ["Maybe they go to a nest on the roof!", "やねの うえの とりの すまで つづいて いるのかも！", "A nest! Let's look!", "とりの す！ みて みよう！"],
      ["I think they stop at the kitchen window!", "だいどころの まどで おわって いると おもう！", "The kitchen? Let's check!", "だいどころ？ たしかめよう！"],
    ]),
    T("Let's go outside and play in the snow! What do you want to do?", "そとに でて ゆきで あそぼう！ なにを したい？", [
      ["Let's make a snowman!", "ゆきだるまを つくろう！", "Yes! A big one!", "うん！ おおきいのを！"],
      ["Let's have a snowball fight!", "ゆきがっせん しよう！", "OK! Watch out!", "いいよ！ きを つけて！"],
    ]),
  ], ["What a wonderful snowy morning!", "すてきな ゆきの あさ だね！"]),

  L(619, "kiko", [
    T("What's that smell? What happened?", "この におい、なに？ なにが あったの？", [
      ["When the phone rang, I was cooking pancakes.", "でんわが なった とき、パンケーキを やいて いたの。", "Pancakes? Oh no!", "パンケーキ？ たいへん！"],
      ["When the phone rang, I was making toast.", "でんわが なった とき、トーストを やいて いたの。", "Toast? Oh no!", "トースト？ たいへん！"],
    ]),
    T("What happened next?", "それから どう なったの？", [
      ["While I was talking on the phone, my food burned.", "でんわで はなして いる あいだに、たべものが こげちゃった。", "Oh no! Your food is all black!", "あらら！ まっくろ だね！"],
      ["While I was talking, the kitchen got smoky!", "はなして いる あいだに、だいどころが けむりで いっぱいに なったの！", "Oh no! It's so smoky!", "たいへん！ けむりが いっぱい！"],
    ]),
    T("I'll open the window. There! The smoke is going out. Who called you?", "まどを あけるね。ほら！ けむりが でて いくよ。だれから でんわ だったの？", [
      ["My grandma called. She wanted to talk about the snow.", "おばあちゃん だよ。ゆきの はなしが したかったんだって。", "That's nice!", "すてき！"],
      ["Haru called. He had a question.", "ハル だよ。ききたい ことが あったんだって。", "Ha ha! He loves phone calls!", "あはは！ でんわが だいすき だもんね！"],
    ]),
    T("Something happened to me yesterday, too! Ask me!", "わたしにも きのう ハプニングが あったの！ きいて！", [
      ["What happened?", "なにが あったの？", "While I was painting, my cat walked on my picture!", "えを かいて いる あいだに、ネコが えの うえを あるいたの！"],
      ["Oh no! What happened?", "えっ！ なにが あったの？", "While I was painting, my cat stepped in the paint!", "えを かいて いる あいだに、ネコが えのぐを ふんじゃったの！"],
    ]),
    T("Guess what! There were paw prints everywhere!", "それでね！ あちこちに ネコの あしあとが ついちゃったの！", [
      ["What happened next?", "それから どう なったの？", "I washed my cat. She was not happy! Ha ha!", "ネコを あらったの。すごく いやがってた！ あはは！"],
      ["Oh no! What happened next?", "えっ！ それから どう なったの？", "My mom helped me clean up!", "おかあさんが そうじを てつだって くれたの！"],
    ]),
  ], ["Little accidents make funny stories!", "ちいさな ハプニングは おもしろい おはなしに なるね！"]),

  L(620, "birimo", [
    T("Tell me the answer to the pie mystery! What was Haru doing at seven?", "パイの なぞの こたえを おしえて！ 7じに ハルは なにを して いた？", [
      ["Haru was taking a bath.", "ハルは おふろに はいって いたよ。", "A bath! I remember!", "おふろ！ おぼえてる！"],
      ["At seven, Haru was taking a bath.", "7じに、ハルは おふろに はいって いたよ。", "Right! Bath time!", "そのとおり！ おふろの じかん！"],
    ]),
    T("And what was Riko doing?", "じゃあ、リコは なにを して いた？", [
      ["Riko was writing a letter.", "リコは てがみを かいて いたよ。", "Yes! In her room!", "そう！ じぶんの へやでね！"],
      ["She was writing a letter in her room.", "じぶんの へやで てがみを かいて いたよ。", "That's right!", "そのとおり！"],
    ]),
    T("And what about Kiko?", "じゃあ、キコは？", [
      ["Kiko was painting a picture.", "キコは えを かいて いたよ。", "Yes! And I was reading a comic book!", "そう！ そして ぼくは まんがを よんで いた！"],
      ["She was painting!", "えを かいて いたよ！", "Right! And I was reading!", "そのとおり！ そして ぼくは ほんを よんで いた！"],
    ]),
    T("So, what does that tell us?", "じゃあ、それで なにが わかる？", [
      ["So we didn't eat the pie.", "だから わたしたちは パイを たべて いない。", "Right! Not us!", "そうだね！ ぼくたち じゃ ない！"],
      ["So you and Kiko didn't eat the pie!", "だから きみも キコも パイを たべて いない！", "That's right! We didn't do it!", "そのとおり！ ぼくたちは やって ない！"],
    ]),
    T("Then who ate it? Tell me!", "じゃあ、だれが たべたの？ おしえて！", [
      ["It was a hungry little bird!", "おなかが すいた ちいさな とり だったんだ！", "A bird! Wow!", "とり！ わあ！"],
      ["It was the baby birds! They were hungry!", "ひなどり だったんだ！ おなかが すいて いたの！", "Baby birds! So that's why!", "ひなどり！ だから なんだね！"],
    ]),
    T("How did you know? What clues did you find?", "どうして わかったの？ どんな てがかりを みつけた？", [
      ["We found a feather and tiny footprints.", "はねと ちいさな あしあとを みつけたよ。", "Great detective work!", "すばらしい たんていの しごと！"],
      ["There were crumbs on the stairs!", "かいだんに パイの かけらが あったの！", "Crumbs! Smart!", "パイの かけら！ かしこい！"],
    ]),
  ], ["Mystery solved! Let's bake a new pie for everyone!", "なぞ かいけつ！ みんなに あたらしい パイを やこう！"]),

  L(621, "haru", [
    T("Let's write an email to Ms. Emma! How do we start?", "エマせんせいに メールを かこう！ どうやって はじめる？", [
      ["Dear Ms. Emma, how are you?", "エマせんせいへ、おげんき ですか？", "Perfect start!", "ばっちりな はじまり！"],
      ["Dear Ms. Emma, how are you? We miss you!", "エマせんせいへ、おげんき ですか？ あいたいです！", "Nice! She'll smile!", "いいね！ せんせい、にっこり するよ！"],
    ]),
    T("What do you want to tell her?", "せんせいに なにを つたえたい？", [
      ["Today, I want to tell you about the snow.", "きょうは、ゆきの ことを つたえたいです。", "Good idea! The snow was amazing!", "いい かんがえ！ ゆき、すごかったね！"],
      ["Today, I want to tell you about the pie mystery.", "きょうは、パイの なぞの ことを つたえたいです。", "Ha ha! She'll love that story!", "あはは！ せんせい、きっと よろこぶよ！"],
      ["Today, I want to tell you about 〇〇.", "きょうは、〇〇 の ことを つたえたいです。", "Nice topic!", "いい わだい だね！"],
    ]),
    T("What else can we write?", "ほかに なにを かこうか？", [
      ["We had a big snowball fight!", "おおきな ゆきがっせんを したよ！", "Ha ha! She'll laugh!", "あはは！ せんせい、わらうよ！"],
      ["We learned about phone calls!", "でんわの ことを ならったよ！", "Good! She'll be happy!", "いいね！ せんせい、よろこぶよ！"],
    ]),
    T("How should we end the email?", "メールの さいごは どう する？", [
      ["Please write back soon.", "おへんじ まって います。", "Yes! Then she'll write to us!", "うん！ そうしたら、せんせいが かえして くれるね！"],
      ["Please write back soon! From your students.", "おへんじ まって います！ せいとより。", "Nice ending!", "すてきな おわりかた！"],
    ]),
    T("Don't forget the subject! What should it be?", "けんめいを わすれないで！ なんに する？", [
      ["How about Snow at the Tower?", "「とうの ゆき」は どう？", "Great subject! Now let's press send!", "いい けんめい！ じゃあ、そうしんを おそう！"],
      ["How about Hello from the Tower?", "「とうから こんにちは」は どう？", "I like it! Now let's press send!", "いいね！ じゃあ、そうしんを おそう！"],
    ]),
  ], ["Our email is on its way! I hope she writes back soon!", "メールが とどくよ！ はやく おへんじが くると いいな！"]),

  L(622, "riko", [
    T("Did you get my email? I sent it this morning!", "わたしの メール、とどいた？ けさ おくったの！", [
      ["Yes! Thanks for your email.", "うん！ メール ありがとう。", "Yay! I'm glad you got it!", "やった！ とどいて よかった！"],
      ["Yes! I was happy to hear from you.", "うん！ れんらく もらえて うれしかったよ。", "That's so nice!", "すごく うれしい！"],
    ]),
    T("I went to the mountains and saw a big waterfall!", "やまに いって、おおきな たきを みたの！", [
      ["That sounds like fun!", "たのしそう！", "It was! The water was so cold!", "たのしかったよ！ みずが すごく つめたかった！"],
      ["Wow! That sounds amazing!", "わあ！ すごそう！", "Yes! I took lots of pictures!", "うん！ しゃしんを たくさん とったよ！"],
    ]),
    T("Now reply to me! How do you start your email?", "じゃあ、おへんじ して！ メールは どう はじめる？", [
      ["Thanks for your email. I was happy to hear from you.", "メール ありがとう。れんらく もらえて うれしかったよ。", "That's a perfect start!", "かんぺきな はじまり！"],
      ["Dear Riko, thanks for your email.", "リコへ、メール ありがとう。", "Nice! That's very polite!", "いいね！ とても ていねい！"],
    ]),
    T("Next, ask me something in your email!", "つぎは、メールで わたしに なにか きいて！", [
      ["I have a question for you. What was your favorite thing?", "しつもんが あります。いちばん よかった ものは なに？", "The waterfall! It was so big!", "たき！ すごく おおきかったの！"],
      ["I have a question for you. Did you eat anything good?", "しつもんが あります。なにか おいしい もの たべた？", "Yes! I ate fresh corn!", "うん！ とれたての とうもろこしを たべたよ！"],
    ]),
    T("How do you end your email?", "メールの さいごは どう する？", [
      ["Please write back soon!", "おへんじ まってるね！", "OK! I'll write back tomorrow!", "わかった！ あした かえすね！"],
      ["See you soon!", "また すぐにね！", "Yes! I can't wait!", "うん！ たのしみ！"],
    ]),
  ], ["I love getting emails from you!", "きみから メールが くるの、だいすき！"]),

  L(623, "kiko", [
    T("I'm writing an email to my teacher. How should I end it?", "せんせいに メールを かいてるの。どう おわらせたら いい？", [
      ["You can write Best wishes.", "「ベスト ウィッシズ（おげんきで）」って かけば いいよ。", "Best wishes! That sounds polite.", "ベスト ウィッシズ！ ていねいな かんじ。"],
      ["End it with Best wishes, and your name.", "「ベスト ウィッシズ」と じぶんの なまえで おわらせてね。", "Got it! Best wishes, then my name.", "わかった！ ベスト ウィッシズ、それから わたしの なまえね。"],
    ]),
    T("Now I'm writing to my friend. What about this one?", "こんどは ともだちに かいてるの。これは どう する？", [
      ["You can write See you soon.", "「また すぐにね」って かけば いいよ。", "That's friendly! We're meeting next week!", "したしみが ある かんじ！ らいしゅう あうんだ！"],
      ["How about See you soon?", "「また すぐにね」は どう？", "Perfect! I'll see her on Monday!", "ぴったり！ げつようびに あうの！"],
    ]),
    T("My friend has a cold. What can I write?", "ともだちが かぜを ひいてるの。なんて かけば いい？", [
      ["Write Take care.", "「おだいじに」って かいて。", "Take care. That's kind!", "おだいじに。やさしいね！"],
      ["You can write Take care. Feel better soon!", "「おだいじに。はやく よく なってね！」って かけば いいよ。", "Oh, that's so sweet!", "わあ、すごく やさしい！"],
    ]),
    T("And my email to Grandma?", "じゃあ、おばあちゃんへの メールは？", [
      ["For family, you can write Love, Kiko.", "かぞくには「だいすきな キコより」って かけば いいよ。", "Love! Grandma will be so happy!", "だいすき！ おばあちゃん、すごく よろこぶね！"],
      ["Write Love, and your name!", "「だいすきな」と じぶんの なまえを かいてね！", "Love! That's perfect for family!", "だいすき！ かぞくに ぴったり！"],
    ]),
    T("Birimo wants to end his email to the teacher with Bananas forever! Is that OK?", "ビリモは せんせいへの メールを「バナナよ えいえんに！」で おわらせたいんだって！ それで いい？", [
      ["No! For a teacher, write Best wishes.", "だめ！ せんせいには「ベスト ウィッシズ」って かいて。", "Ha ha! You're right!", "あはは！ そのとおり！"],
      ["No, that's a little strange for a teacher!", "ううん、せんせいには ちょっと へん だよ！", "Ha ha! I'll tell him!", "あはは！ ビリモに いって おくね！"],
    ]),
  ], ["Now I know how to end every email! Take care!", "これで どんな メールも おわらせられる！ じゃあね、げんきでね！"]),

  L(624, "birimo", [
    T("My new online friend asked for my address. Should I tell him?", "ネットの あたらしい ともだちが、ぼくの じゅうしょを ききたいって。おしえて いい？", [
      ["No! Don't share your address online.", "だめ！ ネットで じゅうしょを おしえちゃ だめ。", "Oh! OK, I won't!", "えっ！ わかった、おしえない！"],
      ["No, Birimo! Don't share your address online.", "だめ、ビリモ！ ネットで じゅうしょを おしえちゃ だめ。", "Oops! Thank you for telling me!", "おっと！ おしえて くれて ありがとう！"],
    ]),
    T("He wants my password, too. Can I tell him?", "パスワードも ききたいって。おしえて いい？", [
      ["No! Keep your password secret.", "だめ！ パスワードは ひみつに しておいて。", "Secret! OK!", "ひみつ！ わかった！"],
      ["Never! Keep your password secret.", "ぜったい だめ！ パスワードは ひみつに しておいて。", "Never! Got it!", "ぜったい だめ！ わかった！"],
    ]),
    T("This message feels strange! What should I do?", "この メッセージ、なんだか へん！ どう したら いい？", [
      ["If something feels strange, tell an adult.", "なにか へんだと おもったら、おとなに いってね。", "OK! I'll tell Ms. Emma!", "わかった！ エマせんせいに いう！"],
      ["Tell an adult right now!", "いますぐ おとなに いって！", "OK! Let's go together!", "わかった！ いっしょに いこう！"],
    ]),
    T("Ms. Emma said I did the right thing! Now you ask me a question!", "エマせんせいが、ただしい ことを したねって！ こんどは きみが しつもんして！", [
      ["What do you share online?", "ネットで なにを みせて いるの？", "Only my banana pictures! Ha ha!", "バナナの しゃしん だけ！ あはは！"],
      ["What's your favorite thing online?", "ネットで いちばん すきな ものは なに？", "Funny robot videos!", "おもしろい ロボットの どうが！"],
    ]),
    T("Let's make a safety poster! What should we write first?", "あんぜんの ポスターを つくろう！ さいしょに なにを かく？", [
      ["Don't share your address online.", "ネットで じゅうしょを おしえない。", "Rule one! I'll write it big!", "きまり その1！ おおきく かくね！"],
      ["Keep your password secret.", "パスワードは ひみつに する。", "Good! That's rule one!", "いいね！ それが きまり その1！"],
      ["If something feels strange, tell an adult.", "なにか へんだと おもったら、おとなに いう。", "Great rule!", "すてきな きまり！"],
    ]),
  ], ["Thanks! Now I can be safe online!", "ありがとう！ これで ネットでも あんぜん！"]),

  L(625, "haru", [
    T("Hi! You're writing me an email! What's it about?", "やあ！ ぼくに メールを かいてるんだね！ なんの こと？", [
      ["I'm writing to tell you about my trip.", "わたしの りょこうの ことを つたえたくて かいてるよ。", "Your trip! Tell me more!", "りょこう！ もっと おしえて！"],
      ["I'm writing to tell you about my school.", "わたしの がっこうの ことを つたえたくて かいてるよ。", "Your school! Cool!", "きみの がっこう！ いいね！"],
      ["I'm writing to tell you about 〇〇.", "〇〇 の ことを つたえたくて かいてるよ。", "Oh, that sounds interesting!", "へえ、おもしろそう！"],
    ]),
    T("What did you do last weekend?", "せんしゅうまつは なにを したの？", [
      ["First, I went to a festival. Then, I ate cotton candy.", "まず、おまつりに いったよ。それから、わたあめを たべたの。", "Yum! I love cotton candy!", "おいしそう！ わたあめ だいすき！"],
      ["First, I went to the beach. Then, I swam in the sea.", "まず、うみべに いったよ。それから、うみで およいだの。", "Swimming! Sounds great!", "すいえい！ いいね！"],
    ]),
    T("My home is near the mountains. I love skiing!", "ぼくの いえは やまの ちかく なんだ。スキーが だいすき！", [
      ["Skiing! That's so cool!", "スキー！ かっこいい！", "Yes! I go every weekend in winter!", "うん！ ふゆは まいしゅう いくよ！"],
      ["Wow! Is it cold there?", "わあ！ そっちは さむいの？", "Yes! It's very snowy in winter!", "うん！ ふゆは ゆきが すごいよ！"],
    ]),
    T("Now ask me about my town!", "こんどは ぼくの まちの ことを きいて！", [
      ["What's your town like?", "きみの まちは どんな ところ？", "It's small and quiet. There are lots of trees!", "ちいさくて しずか。きが たくさん あるよ！"],
      ["What's your town like? Is it big?", "きみの まちは どんな ところ？ おおきいの？", "No, it's small. But it's very pretty!", "ううん、ちいさいよ。でも とても きれいなんだ！"],
    ]),
    T("And what's your town like?", "じゃあ、きみの まちは どんな ところ？", [
      ["It's big and busy. There are many shops.", "おおきくて にぎやか。おみせが たくさん あるよ。", "Busy! That's so different from my town!", "にぎやか！ ぼくの まちと ぜんぜん ちがう！"],
      ["It's small and quiet, like your town!", "ちいさくて しずか。きみの まちと おなじ！", "Oh, we're the same!", "わあ、おなじ だね！"],
      ["My town has 〇〇.", "わたしの まちには 〇〇 が あるよ。", "Oh, nice!", "へえ、いいね！"],
    ]),
    T("I want to write back! What should I tell you about?", "おへんじを かきたいな！ なにに ついて かこうか？", [
      ["Tell me about your favorite food!", "すきな たべものの ことを おしえて！", "OK! I'll write about my mom's soup!", "わかった！ おかあさんの スープの ことを かくね！"],
      ["Tell me about your friends!", "ともだちの ことを おしえて！", "OK! I'll tell you about my soccer team!", "わかった！ サッカーチームの ことを かくね！"],
    ]),
  ], ["I'll write back soon. Bye for now!", "すぐに おへんじ するね。またね！"]),

  L(626, "riko", [
    T("Kiko sent me this emoji. It has stars for eyes! What does it mean?", "キコが この えもじを おくって きたの。めが ほしに なってる！ どういう いみ？", [
      ["This emoji means I'm excited.", "この えもじは「わくわく してる」って いみ だよ。", "Excited! That makes sense!", "わくわく！ なるほど！"],
      ["It means she's so excited!", "すごく わくわく してるって こと だよ！", "Oh! Kiko is excited!", "へえ！ キコは わくわく してるんだ！"],
    ]),
    T("What does it look like to you?", "きみには なにに みえる？", [
      ["It looks like a face with big, shiny eyes.", "おおきくて キラキラした めの かおに みえるよ。", "Yes! Shiny star eyes!", "そう！ キラキラの ほしの め！"],
      ["It looks like a happy face with stars.", "ほしの ついた にこにこの かおに みえるよ。", "So cute!", "かわいい！"],
    ]),
    T("When can I use it?", "いつ つかえるの？", [
      ["You can use it when you're excited.", "わくわく して いる ときに つかえるよ。", "Like on my birthday!", "たんじょうび みたいな ときね！"],
      ["You can use it when you see something cool.", "かっこいい ものを みた ときに つかえるよ。", "Like a big rainbow!", "おおきな にじ みたいな ときね！"],
    ]),
    T("Look at this one. It's crying, but it's laughing, too! What does it mean?", "これを みて。ないてるけど、わらっても いるの！ どういう いみ？", [
      ["This emoji means something is very funny.", "この えもじは「すごく おもしろい」って いみ だよ。", "Oh! So it's a happy cry!", "へえ！ うれしなき なんだね！"],
      ["It means you're laughing a lot!", "すごく わらって いるって こと だよ！", "Ha ha! I get it now!", "あはは！ わかった！"],
    ]),
    T("Now you pick an emoji and tell me about it!", "こんどは きみが えもじを えらんで、せつめい して！", [
      ["This emoji means I'm sleepy. It looks like a face with a big yawn.", "この えもじは「ねむい」って いみ。おおきな あくびの かおに みえるよ。", "Ha ha! I use that one at night!", "あはは！ よるに それ つかう！"],
      ["This emoji means I love it. It looks like a heart.", "この えもじは「だいすき」って いみ。ハートに みえるよ。", "Hearts are my favorite!", "ハートは わたしの おきにいり！"],
      ["This emoji means 〇〇.", "この えもじは「〇〇」って いみ だよ。", "Cool! I'll try it!", "いいね！ つかって みる！"],
    ]),
  ], ["Emojis are like a little language!", "えもじって ちいさな ことば みたいだね！"]),

  L(627, "kiko", [
    T("Phone, video call, email, or a letter? Which do you like?", "でんわ、ビデオつうわ、メール、てがみ。きみは どれが すき？", [
      ["I like video calls because I can see my friend's face.", "ビデオつうわが すき。ともだちの かおが みられる から。", "Seeing faces is the best!", "かおが みられるのが いちばん だよね！"],
      ["I like letters because they're special!", "てがみが すき。とくべつ だから！", "Me too! I love getting letters!", "わたしも！ てがみを もらうの だいすき！"],
      ["I like 〇〇 because it's fun.", "〇〇 が すき。たのしい から。", "Oh, good reason!", "へえ、いい りゆう！"],
    ]),
    T("Which is better for long messages?", "ながい メッセージには どれが いい？", [
      ["I think email is better for long messages.", "ながい メッセージには メールが いいと おもう。", "Me too! I can look at it again later.", "わたしも！ あとで また みられるし。"],
      ["I think a letter is better for long messages.", "ながい メッセージには てがみが いいと おもう。", "Yes! You can keep it forever!", "そうね！ ずっと とって おけるもんね！"],
    ]),
    T("And for quick questions?", "じゃあ、すぐ ききたい ときは？", [
      ["A phone call is faster than an email.", "でんわの ほうが メールより はやいよ。", "That's true! It's super fast!", "ほんとうね！ すごく はやい！"],
      ["I think phone calls are better for quick questions.", "すぐ ききたい ときは でんわが いいと おもう。", "Right! You get the answer right away!", "そうね！ すぐに こたえが わかるもんね！"],
    ]),
    T("Birimo says bird mail is the best! Is bird mail fast?", "ビリモは とりの ゆうびんが いちばん だって！ とりの ゆうびんって はやい？", [
      ["No! Email is faster than bird mail!", "ううん！ メールの ほうが とりの ゆうびんより はやいよ！", "Ha ha! That's true!", "あはは！ ほんとうね！"],
      ["No, it's slow. But it's exciting!", "ううん、おそいよ。でも わくわく する！", "Yes! That's why Birimo loves it!", "そう！ だから ビリモは だいすき なのね！"],
    ]),
    T("Now ask me what I like!", "こんどは わたしに、なにが すきか きいて！", [
      ["Which do you like?", "きみは どれが すき？", "I think email is better for long messages. I can read it again later!", "わたしは、ながい メッセージには メールが いいと おもう。あとで よみなおせる から！"],
      ["Kiko, what do you like best?", "キコは なにが いちばん すき？", "Email! I can read it again later!", "メール！ あとで よみなおせるの！"],
    ]),
  ], ["Everyone has a different reason! That's cool!", "みんな りゆうが ちがうね！ おもしろい！"]),

  L(628, "birimo", [
    T("Let's write letters to our families! How do you start?", "かぞくに てがみを かこう！ どうやって はじめる？", [
      ["Dear Mom and Dad, I'm writing this letter from the top of the tower.", "おかあさん、おとうさんへ。この てがみは とうの てっぺんから かいて います。", "What a great start!", "すてきな はじまり！"],
      ["Dear Grandma, I'm writing this letter from the tower.", "おばあちゃんへ。この てがみは とうから かいて います。", "She'll love it!", "きっと よろこぶよ！"],
    ]),
    T("What do you want to tell your family?", "かぞくに なにを つたえたい？", [
      ["I miss you, but I'm having a great time.", "あいたいけど、とても たのしく すごして いるよ。", "That's sweet!", "やさしいね！"],
      ["I miss you, but I made lots of friends here.", "あいたいけど、ここで ともだちが たくさん できたよ。", "Your family will be so happy!", "かぞくは すごく よろこぶよ！"],
    ]),
    T("What else can you write? Tell them about something fun!", "ほかに なにを かける？ たのしかった ことを つたえよう！", [
      ["We solved a pie mystery!", "パイの なぞを といたよ！", "Ha ha! That was so fun!", "あはは！ すごく たのしかったね！"],
      ["It snowed, and we played in the snow!", "ゆきが ふって、ゆきで あそんだよ！", "Snow days are the best!", "ゆきの ひは さいこう！"],
    ]),
    T("Your letter is done! Look, here comes a big bird!", "てがみが できたね！ みて、おおきな とりが きたよ！", [
      ["Could you take this letter to my family?", "この てがみを かぞくに とどけて くれる？", "The bird says yes!", "とりが いいよって いってる！"],
      ["Excuse me! Could you take this letter to my home?", "すみません！ この てがみを わたしの いえに とどけて くれる？", "It's nodding! Off it goes!", "うなずいてる！ いって らっしゃい！"],
    ]),
    T("Wow! It's flying over the clouds! How do you feel?", "わあ！ くもの うえを とんでるよ！ どんな きもち？", [
      ["I'm happy! My family will smile!", "うれしい！ かぞくが にっこり するよ！", "Me too! Letters make people happy!", "ぼくも！ てがみは ひとを しあわせに するね！"],
      ["I'm a little sad. I miss them.", "ちょっと さびしい。あいたいな。", "That's OK. Your letter will make them happy!", "だいじょうぶ。きみの てがみで みんな よろこぶよ！"],
    ]),
  ], ["Our letters will arrive in a few days!", "てがみは なんにちか で とどくよ！"]),

  L(629, "haru", [
    T("This is our last tour of the tower. What was your favorite room?", "これが とうの さいごの あんない だよ。いちばん すきだった へやは どこ？", [
      ["My favorite room was the kitchen.", "いちばん すきだった へやは だいどころ。", "The kitchen! I loved it, too!", "だいどころ！ ぼくも だいすき だった！"],
      ["My favorite room was the phone room.", "いちばん すきだった へやは でんわしつ。", "Me too! Calling friends was fun!", "ぼくも！ ともだちに でんわ するの、たのしかった！"],
      ["My favorite room was 〇〇.", "いちばん すきだった へやは 〇〇。", "Nice choice!", "いい えらびかた！"],
    ]),
    T("Here's the phone room. Let's do our first call again! Ring, ring! Hello, Tower of Messages!", "ここが でんわしつ。さいしょの でんわを もう いちど やろう！ リン、リン！ もしもし、ことづての とう です！", [
      ["Hello, this is 〇〇. May I speak to Kiko?", "もしもし、〇〇 です。キコさんと はなせますか？", "Hold on, please. I'll get her!", "すこし おまちください。よんで きます！"],
      ["Hi! May I speak to Riko, please?", "もしもし！ リコさんと はなせますか？", "Sure! Just a moment, please.", "はい！ しょうしょう おまちください。"],
    ]),
    T("Ha ha, just like our first call! Do you remember the pie mystery? What were you doing when the pie disappeared?", "あはは、さいしょの でんわと おなじ！ パイの なぞ、おぼえてる？ パイが きえた とき、なにを してた？", [
      ["I was writing a letter when the pie disappeared.", "パイが きえた とき、てがみを かいて いたよ。", "Ha ha! And I was taking a bath!", "あはは！ ぼくは おふろに はいって いた！"],
      ["I was reading when the pie disappeared!", "パイが きえた とき、ほんを よんで いたよ！", "Ha ha! Just like Birimo!", "あはは！ ビリモと おなじ だ！"],
      ["I was 〇〇 when the pie disappeared.", "パイが きえた とき、〇〇 して いたよ。", "Ha ha! I remember!", "あはは！ おぼえてる！"],
    ]),
    T("And do you remember the snowy morning?", "それに、ゆきの あさの こと おぼえてる？", [
      ["Yes! It was snowing when I woke up.", "うん！ おきた とき、ゆきが ふって いたよ。", "It was so pretty!", "すごく きれい だったね！"],
      ["Yes! We played in the snow all day!", "うん！ 1にちじゅう ゆきで あそんだね！", "That was so fun!", "すごく たのしかったね！"],
    ]),
    T("What did you learn here?", "ここで なにを ならった？", [
      ["I learned how to make phone calls.", "でんわの かけかたを ならったよ。", "You're great on the phone now!", "いまでは でんわが じょうず だね！"],
      ["I learned how to write emails.", "メールの かきかたを ならったよ。", "Your emails are great!", "きみの メール、すてき だよ！"],
    ]),
    T("Tomorrow, there's a radio show on the top floor. Do you want to come?", "あしたは いちばん うえの かいで ラジオばんぐみが あるんだ。きみも くる？", [
      ["Yes! I can't wait!", "うん！ たのしみ！", "Great! It's going to be fun!", "よかった！ きっと たのしいよ！"],
      ["Yes! Can I call the show?", "うん！ ばんぐみに でんわ しても いい？", "Of course! Let's call together!", "もちろん！ いっしょに かけよう！"],
    ]),
  ], ["What a great month at the tower! Thank you, tower!", "とうで すごした すてきな 1かげつ！ ありがとう、とう！"]),

  L(630, "birimo", [
    T("Welcome to Tower Radio! Our first caller is on the line. Hello? Who's this?", "タワーラジオへ ようこそ！ さいしょの かたと でんわが つながって います。もしもし？ どなた ですか？", [
      ["Hello! This is 〇〇. Can you hear me?", "もしもし！ 〇〇 です。きこえますか？", "Yes, loud and clear!", "はい、はっきり きこえます！"],
      ["Hi! It's me, a tower friend! Can you hear me?", "もしもし！ とうの ともだち です！ きこえますか？", "Yes! I can hear you well!", "はい！ よく きこえます！"],
    ]),
    T("Today's question is about the tower. What was your favorite thing here?", "きょうの しつもんは とうに ついて。ここで いちばん すきだった ことは なに？", [
      ["I liked the bird show!", "とりの ショーが すきだった！", "Me too! The birds sang so well!", "ぼくも！ とりたちの うた、すごく じょうず だった！"],
      ["I liked the pie mystery!", "パイの なぞが すきだった！", "Ha ha! Those hungry birds!", "あはは！ あの はらぺこの とりたち！"],
      ["I liked 〇〇.", "〇〇 が すきだった。", "That's great!", "いいね！"],
    ]),
    T("Fun! What were you doing when you heard about our show?", "たのしいね！ この ばんぐみの ことを きいた とき、なにを してた？", [
      ["I was eating lunch when I heard about it.", "きいた とき、おひるごはんを たべて いたよ。", "Lunch! Yum!", "おひるごはん！ おいしそう！"],
      ["I was playing outside when my friend told me.", "ともだちが おしえて くれた とき、そとで あそんで いたよ。", "Your friend is so nice!", "やさしい ともだち だね！"],
      ["I was 〇〇 when I heard about it.", "きいた とき、〇〇 して いたよ。", "Oh, I see!", "へえ、そうなんだ！"],
    ]),
    T("Do you have a message for everyone at the tower?", "とうの みんなに メッセージは ありますか？", [
      ["Yes! Thank you, everyone!", "はい！ みんな、ありがとう！", "Everyone is clapping!", "みんな はくしゅ してるよ！"],
      ["Yes! I love this tower!", "はい！ この とうが だいすき！", "We love you, too!", "ぼくたちも きみが だいすき！"],
    ]),
    T("Oh, another caller is on the line! Now you be the host! Say hello!", "あっ、また でんわが つながったよ！ こんどは きみが しかいしゃ！ あいさつ して！", [
      ["Welcome to Tower Radio! Hello?", "タワーラジオへ ようこそ！ もしもし？", "Hi! I love your show!", "こんにちは！ この ばんぐみ だいすき です！"],
      ["Hello! Can you hear me?", "もしもし！ きこえますか？", "Yes, loud and clear!", "はい、はっきり きこえます！"],
    ]),
    T("I had fun talking with you! OK, end the call like a real host!", "おはなし できて たのしかった！ さあ、ほんものの しかいしゃ みたいに でんわを おわらせて！", [
      ["Thank you for calling. Talk to you soon!", "おでんわ ありがとう。また おはなし しましょう！", "Bye! That was great!", "バイバイ！ すごく よかった！"],
      ["Thank you for calling. Talk to you soon! Bye!", "おでんわ ありがとう。また おはなし しましょう！ バイバイ！", "Ha ha! Bye!", "あはは！ バイバイ！"],
    ]),
  ], ["What a great radio show! You're a real star!", "すてきな ラジオばんぐみ だったね！ きみは ほんものの スター だよ！"]),
];
