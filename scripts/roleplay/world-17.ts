/**
 * run20 A: ワールド17（L481〜510・ほしふる てんもんだい）の ロールプレイ台本。
 * 小3（4〜6 ターン）。ほとんど 5 ターン、ふりかえり・はっぴょうの L485・L490・L495・L500・L505・L509・L510 は 6 ターン。
 * 相手の セリフの あとに 子どもが こたえ、相手は その こたえに 反応する。
 * 日本語は ひらがな・カタカナ だけ（ワールド1〜16 と そろえる）。
 */
import { L, T, type LessonRolePlay } from "./helpers";

export const WORLD_17: LessonRolePlay[] = [
  L(481, "riko", [
    T("Look! A white building with a round roof! What is it?", "みて！ まるい やねの しろい たてもの！ あれは なに？", [
      ["It's an observatory!", "てんもんだい だよ！", "Yes! People look at the stars here.", "そう！ ここで ほしを みるんだよ。"],
      ["It's a big dome!", "おおきな ドーム だよ！", "Yes! It's an observatory. People look at stars here.", "そう！ てんもんだい だよ。ここで ほしを みるの。"],
    ]),
    T("We're going to stay here tonight! What are we going to do?", "こんやは ここに とまるよ！ わたしたち、なにを するの？", [
      ["We're going to see the stars!", "ほしを みるんだよ！", "Yes! I can't wait!", "そう！ まちきれない！"],
      ["We're going to look through a telescope!", "ぼうえんきょうを のぞくんだよ！", "Yes! A really big telescope!", "そう！ すごく おおきな ぼうえんきょう！"],
    ]),
    T("What are you going to do first?", "きみは さいしょに なにを するの？", [
      ["I'm going to find the brightest star!", "いちばん あかるい ほしを みつけるよ！", "Good idea! Let's find it together!", "いい かんがえ！ いっしょに さがそう！"],
      ["I'm going to look at the moon.", "つきを みるよ。", "Nice! The moon is so bright tonight!", "いいね！ こんやは つきが とても あかるいよ！"],
      ["I'm going to 〇〇.", "〇〇 を するよ。", "Oh, that sounds fun!", "へえ、たのしそう！"],
    ]),
    T("Ask me about my plan!", "わたしの よていを きいてみて！", [
      ["What are you going to do tonight?", "こんや なにを するの？", "I'm going to draw the stars in my notebook!", "ノートに ほしの えを かくの！"],
      ["Riko, what are you going to do tonight?", "リコ、こんや なにを するの？", "I'm going to count the stars! One, two, three!", "ほしを かぞえるの！ いち、に、さん！"],
    ]),
    T("It's getting dark. Are you ready for tonight?", "くらく なって きたね。こんやの じゅんびは いい？", [
      ["Yes! I'm so excited!", "うん！ すごく わくわく する！", "Me too! Let's go inside!", "わたしも！ なかに はいろう！"],
      ["Yes! Let's go!", "うん！ いこう！", "OK! Follow me!", "よし！ ついて きて！"],
    ]),
  ], ["Tonight is going to be amazing!", "こんやは すごい よるに なるね！"]),

  L(482, "haru", [
    T("This cafeteria is nice! What are you going to do this weekend?", "この しょくどう、いいね！ こんしゅうまつは なにを する よてい？", [
      ["I'm going to play soccer.", "サッカーを する よていだよ。", "Soccer! That sounds fun!", "サッカー！ たのしそう！"],
      ["I'm going to read a book.", "ほんを よむ よていだよ。", "Nice! Books are great!", "いいね！ ほんって いいよね！"],
      ["I'm going to 〇〇.", "〇〇 を する よていだよ。", "Oh, that sounds nice!", "へえ、いいね！"],
    ]),
    T("Now you ask me!", "こんどは きみが きいてみて！", [
      ["What are you going to do this weekend?", "こんしゅうまつは なにを する よてい？", "I'm going to clean the big telescope!", "おおきな ぼうえんきょうを そうじ するんだ！"],
      ["How about you?", "きみは？", "Me? I'm going to help the staff here!", "ぼく？ ここの スタッフさんを てつだうんだ！"],
    ]),
    T("Kiko is going to draw the dome. Do you like drawing?", "キコは ドームの えを かくんだって。きみは えを かくの すき？", [
      ["Yes, I do! I'm going to draw, too!", "うん、すき！ わたしも かく よていだよ！", "Cool! Let's draw with Kiko!", "いいね！ キコと いっしょに かこう！"],
      ["No, I don't. I like sports.", "ううん。スポーツが すき。", "OK! Sports are fun, too!", "そっか！ スポーツも たのしいよね！"],
    ]),
    T("Birimo is going to bake star cookies! Do you want one?", "ビリモが ほしの クッキーを やくんだって！ ひとつ ほしい？", [
      ["Yes, please! I love cookies!", "うん、ちょうだい！ クッキー だいすき！", "Me too! Let's ask him for two!", "ぼくも！ 2まい たのもう！"],
      ["No, thank you. I'm full.", "ううん、だいじょうぶ。おなか いっぱい。", "OK! More for me, then!", "そっか！ じゃあ ぼくが たくさん もらうね！"],
    ]),
    T("What are you going to do tomorrow morning?", "あしたの あさは なにを する よてい？", [
      ["I'm going to get up early.", "はやく おきる よていだよ。", "Me too! Let's eat breakfast together!", "ぼくも！ いっしょに あさごはんを たべよう！"],
      ["I'm going to see the sunrise. How about you?", "ひのでを みる よていだよ。きみは？", "I'm going to sleep a lot! Ha ha!", "ぼくは たくさん ねるよ！ あはは！"],
    ]),
  ], ["This weekend is going to be fun!", "こんどの しゅうまつは たのしく なるね！"]),

  L(483, "kiko", [
    T("I'm going to visit my grandma next month. Are you going to visit someone?", "わたし、らいげつ おばあちゃんに あいに いくの。きみも だれかに あいに いく？", [
      ["Yes! I'm going to visit my uncle.", "うん！ おじさんに あいに いくよ。", "How nice! A fun trip!", "いいね！ たのしい おでかけ！"],
      ["Yes! I'm going to visit my grandpa.", "うん！ おじいちゃんに あいに いくよ。", "Nice! He'll be so happy!", "いいね！ きっと すごく よろこぶよ！"],
      ["No, I'm not. But I want to buy a present!", "ううん。でも おみやげを かいたい！", "Ha ha! Let's look together!", "あはは！ いっしょに みよう！"],
    ]),
    T("Let's find a present! What are you going to give?", "おみやげを さがそう！ なにを あげるの？", [
      ["I'm going to give a keychain.", "キーホルダーを あげるよ。", "Good choice! It's so shiny!", "いいね！ キラキラ してる！"],
      ["I'm going to give a moon postcard.", "つきの ポストカードを あげるよ。", "Nice! The moon is so pretty!", "いいね！ つきって とても きれい！"],
    ]),
    T("Look at this planet sticker! Who is it for?", "この わくせいの シールを みて！ だれに あげるの？", [
      ["This is for my brother!", "これは おにいちゃんに！", "He'll love it!", "きっと よろこぶよ！"],
      ["This is for my mom!", "これは ママに！", "Your mom will smile!", "ママ、にっこり するね！"],
      ["This is for 〇〇.", "これは 〇〇 に。", "Oh, how nice!", "へえ、すてき！"],
    ]),
    T("Look! A Saturn magnet with shiny rings! Do you like it?", "みて！ キラキラの わが ついた どせいの マグネット！ すき？", [
      ["Yes! This is for me!", "うん！ これは じぶんに！", "Ha ha! A present for you!", "あはは！ じぶんへの プレゼント！"],
      ["Yes! I'm going to give it to my dad.", "うん！ パパに あげるよ。", "Your dad will be so happy!", "パパ、すごく よろこぶね！"],
    ]),
    T("Let's pay at the counter! Do you have your money?", "レジで おかねを はらおう！ おかね もってる？", [
      ["Yes, I do! Let's go!", "うん、もってる！ いこう！", "OK! Follow me!", "よし！ ついて きて！"],
      ["Yes! It's in my bag.", "うん！ かばんに はいってる。", "Great! Let's line up!", "よかった！ ならぼう！"],
    ]),
  ], ["Our families will love these presents!", "かぞくは この おみやげを きっと よろこぶね！"]),

  L(484, "riko", [
    T("Look at this poster! Star Party Tonight! Are you going to join us?", "この ポスターを みて！ こんや ほしの パーティー！ きみも くる？", [
      ["Yes, I am.", "うん、いくよ。", "Yay! It's going to be so fun!", "やった！ すごく たのしく なるよ！"],
      ["Yes! I love stars!", "うん！ ほし だいすき！", "Great! The sky is so clear tonight!", "よかった！ こんやは そらが すごく はれてるよ！"],
    ]),
    T("What are you going to bring?", "なにを もって いくの？", [
      ["I'm going to bring a blanket.", "もうふを もって いくよ。", "Good idea! Nice and cozy!", "いい かんがえ！ ぽかぽかだね！"],
      ["I'm going to bring snacks!", "おかしを もって いくよ！", "Yum! Everyone will love that!", "おいしそう！ みんな よろこぶよ！"],
    ]),
    T("There's a morning walk tomorrow, too. Are you going to join us?", "あしたは あさの さんぽも あるの。きみも くる？", [
      ["No, I'm not. I'm going to sleep late.", "ううん、いかない。おそくまで ねるんだ。", "Ha ha! OK, you need sleep!", "あはは！ そうだね、ねるのも だいじ！"],
      ["Yes, I am! I like walking.", "うん、いく！ さんぽ すき。", "Great! Let's walk together!", "よかった！ いっしょに あるこう！"],
      ["Maybe next time!", "また こんど ね！", "OK! No problem!", "うん！ だいじょうぶ！"],
    ]),
    T("Now you invite me to something!", "こんどは きみが わたしを なにかに さそって！", [
      ["Are you going to join us for soccer?", "サッカー、いっしょに やる？", "Yes, I am! I love soccer!", "うん、やる！ サッカー だいすき！"],
      ["Are you going to join us for lunch?", "おひるごはん、いっしょに たべる？", "Yes, I am! I'm so hungry!", "うん、たべる！ おなか ぺこぺこ！"],
    ]),
    T("Haru is going to sleep early. But there's hot cocoa at the party! Let's tell him!", "ハルは はやく ねるんだって。でも パーティーには あたたかい ココアが あるよ！ おしえて あげよう！", [
      ["I think he's going to come!", "きっと くると おもう！", "Me too! He loves hot cocoa!", "わたしも そう おもう！ ハルは ココアが だいすき だもん！"],
      ["Good idea! Let's go!", "いい かんがえ！ いこう！", "OK! Let's find him!", "よし！ ハルを さがそう！"],
    ]),
  ], ["Tonight's star party is going to be great!", "こんやの ほしの パーティー、たのしみ だね！"]),

  L(485, "birimo", [
    T("Let's make a plan for tonight! Are you ready?", "こんやの けいかくを たてよう！ じゅんびは いい？", [
      ["Yes! I'm ready!", "うん！ じゅんび できた！", "Great! Let's start!", "よし！ はじめよう！"],
      ["Yes! Let's make a plan!", "うん！ けいかくを たてよう！", "OK! Here we go!", "うん！ いくよ！"],
    ]),
    T("What are you going to do first?", "さいしょに なにを するの？", [
      ["First, I'm going to eat dinner.", "まず、ばんごはんを たべるよ。", "Yum! Dinner first!", "おいしそう！ まずは ごはん！"],
      ["First, I'm going to take a bath.", "まず、おふろに はいるよ。", "Good! A warm bath!", "いいね！ あたたかい おふろ！"],
    ]),
    T("And then?", "それから？", [
      ["Then, I'm going to put on my jacket.", "それから、ジャケットを きるよ。", "Good idea! It's cool at night.", "いい かんがえ！ よるは すずしいもんね。"],
      ["Then, I'm going to go to the roof.", "それから、やねの うえに いくよ。", "Yes! The sky is so big there!", "うん！ そこは そらが すごく ひろいよ！"],
    ]),
    T("What about after that?", "その あとは？", [
      ["After that, I'm going to watch the stars.", "その あと、ほしを みるよ。", "Wonderful! So many stars!", "すてき！ ほしが いっぱい！"],
      ["After that, I'm going to drink hot cocoa.", "その あと、ホットココアを のむよ。", "Yum! Hot and sweet!", "おいしそう！ あつくて あまい！"],
    ]),
    T("And finally?", "そして さいごは？", [
      ["Finally, I'm going to go to bed.", "さいごに、ねるよ。", "Yes! Sleep is important!", "そう！ ねるのは だいじ！"],
      ["Finally, I'm going to write in my diary.", "さいごに、にっきを かくよ。", "Nice! What a good idea!", "いいね！ すてきな かんがえ！"],
    ]),
    T("Now say your plan! Start with first, and end with finally!", "こんどは けいかくを いって！ First で はじめて、Finally で おわってね！", [
      ["First, I'm going to eat dinner. Finally, I'm going to go to bed.", "まず、ばんごはんを たべる。さいごに、ねる。", "Perfect! What a great plan!", "かんぺき！ すごく いい けいかく！"],
      ["First, I'm going to take a bath. Finally, I'm going to write in my diary.", "まず、おふろに はいる。さいごに、にっきを かく。", "Wonderful! I like your plan!", "すてき！ その けいかく、いいね！"],
    ]),
  ], ["It's going to be a wonderful night!", "すてきな よるに なるね！"]),

  L(486, "kiko", [
    T("Look at all these screens! It's the weather room! What do you see?", "がめんが いっぱい！ てんきの へや だよ！ なにが みえる？", [
      ["I see a weather map!", "てんきの ちずが みえる！", "Yes! There are lots of clouds on it!", "そう！ くもが いっぱい かいて ある！"],
      ["I see lots of clouds!", "くもが いっぱい みえる！", "Yes! Big gray clouds!", "そう！ おおきな はいいろの くも！"],
    ]),
    T("Will it rain tomorrow?", "あした あめ ふるかな？", [
      ["I think it will. The clouds are dark.", "ふると おもう。くもが くろいもん。", "Oh no! I hope not!", "えー！ ふらないと いいな！"],
      ["I don't think so. The wind is strong.", "ふらないと おもう。かぜが つよいもん。", "I hope you're right!", "そう だと いいな！"],
    ]),
    T("Now you ask me!", "こんどは きみが きいてみて！", [
      ["Will it rain tomorrow?", "あした あめ ふるかな？", "I think it will. Look, so many clouds!", "ふると おもう。みて、くもが いっぱい！"],
      ["Kiko, will it rain tomorrow?", "キコ、あした あめ ふるかな？", "I don't think so. It's windy!", "ふらないと おもう。かぜが つよいもん！"],
    ]),
    T("Will it snow tomorrow?", "あした ゆきは ふるかな？", [
      ["I don't think so. It's not cold.", "ふらないと おもう。さむく ないもん。", "You're right! It's warm.", "そうだね！ あたたかいもんね。"],
      ["No! It's not winter!", "ふらないよ！ ふゆじゃ ないもん！", "Ha ha! That's true!", "あはは！ そのとおり！"],
    ]),
    T("We want to see the stars tomorrow night. Will it be clear?", "あしたの よる、ほしを みたいね。はれるかな？", [
      ["I think it will!", "はれると おもう！", "Yay! I hope so!", "やった！ そう だと いいな！"],
      ["I don't think so. Sorry!", "はれないと おもう。ごめんね！", "That's OK! Let's hope for the best!", "いいよ！ はれるのを いのろう！"],
    ]),
  ], ["Let's check the weather again tomorrow!", "あした また てんきを みようね！"]),

  L(487, "haru", [
    T("Let's play weather reporters! Good evening! Here is tomorrow's weather!", "てんきよほうの キャスターごっこを しよう！ こんばんは！ あしたの てんきです！", [
      ["It will be sunny.", "はれるでしょう。", "Sunny! Great news!", "はれ！ いい ニュース！"],
      ["It will rain.", "あめが ふるでしょう。", "Rain! That's too bad.", "あめ！ ざんねん。"],
    ]),
    T("What about the afternoon?", "ごごは どう？", [
      ["It will be cloudy in the afternoon.", "ごごは くもりでしょう。", "Cloudy! Gray skies!", "くもり！ はいいろの そら！"],
      ["It will be sunny in the afternoon!", "ごごは はれるでしょう！", "Hooray! Sunny skies!", "やった！ はれ！"],
    ]),
    T("My turn! It will rain at night. What do you tell people?", "ぼくの ばん！ よるは あめが ふるでしょう。みんなに なんて いう？", [
      ["Don't forget your umbrella!", "かさを わすれないでね！", "Yes! Good advice!", "そう！ いい アドバイス！"],
      ["Wear your rain boots!", "ながぐつを はいてね！", "Yes! Keep your feet dry!", "そう！ あしが ぬれないように！"],
    ]),
    T("What about the day after tomorrow? Will it be clear?", "あさっては どう？ はれるかな？", [
      ["Yes! It will be clear at night.", "うん！ よるは はれるでしょう。", "Great! We can see the stars!", "やった！ ほしが みられる！"],
      ["No. It will be cloudy.", "ううん。くもりでしょう。", "Oh no! No stars that day!", "えー！ その ひは ほしが みえない！"],
    ]),
    T("That's our weather report! How was it?", "これで てんきよほうは おしまい！ どうだった？", [
      ["It was fun!", "たのしかった！", "Yes! You sound like a real reporter!", "うん！ ほんものの キャスター みたい！"],
      ["We were great!", "わたしたち、じょうず だった！", "Yes! Let's do it again tomorrow!", "うん！ あしたも やろう！"],
    ]),
  ], ["Thank you for watching!", "みて くれて ありがとう！"]),

  L(488, "kiko", [
    T("Will it be cold on the roof tonight? I'm a little worried.", "こんや やねの うえは さむいかな？ ちょっと しんぱい。", [
      ["It won't be cold. Don't worry.", "さむく ならないよ。しんぱい しないで。", "Really? That's good!", "ほんとう？ よかった！"],
      ["Don't worry. It will be warm tonight.", "しんぱい しないで。こんやは あたたかいよ。", "Warm? Oh, good!", "あたたかい？ よかった！"],
    ]),
    T("Will it be windy?", "かぜは つよいかな？", [
      ["No, it won't.", "ううん、つよく ならないよ。", "Good! I don't like wind.", "よかった！ かぜは にがて。"],
      ["I don't think so. Look at the trees.", "つよく ないと おもう。きを みて。", "You're right! They aren't moving.", "ほんとうだ！ うごいて ない。"],
    ]),
    T("Will it rain?", "あめは ふるかな？", [
      ["No, it won't. The sky is clear.", "ううん、ふらないよ。そらが はれてるもん。", "Good! No clouds!", "よかった！ くもが ない！"],
      ["Don't worry. It won't rain.", "しんぱい しないで。あめは ふらないよ。", "OK! That's good news!", "うん！ いい しらせ だね！"],
    ]),
    T("But it's dark on the roof. I'm a little scared!", "でも やねの うえは くらいよね。ちょっと こわい！", [
      ["Don't worry. I'll stay with you.", "しんぱい しないで。そばに いるよ。", "Thank you! You're so kind.", "ありがとう！ やさしいね。"],
      ["Don't worry. Let's bring a flashlight!", "しんぱい しないで。かいちゅうでんとうを もって いこう！", "Good idea! Then it won't be so dark.", "いい かんがえ！ それなら くらく ないね。"],
    ]),
    T("Should I bring a blanket, just in case?", "ねんのため、もうふを もって いこうかな？", [
      ["Sure! Let's bring one.", "いいね！ もって いこう。", "OK! A warm blanket!", "うん！ あたたかい もうふ！"],
      ["Yes! It won't be cold, but it's cozy!", "うん！ さむく ならないけど、ぽかぽかだよ！", "Ha ha! Cozy is nice!", "あはは！ ぽかぽかは いいね！"],
    ]),
  ], ["Thanks! I feel much better now!", "ありがとう！ すごく あんしん した！"]),

  L(489, "haru", [
    T("We need to take the telescope to the roof. But this box is so heavy!", "ぼうえんきょうを やねに はこばなきゃ。でも この はこ、すごく おもい！", [
      ["I'll help you.", "てつだうよ。", "Thanks! Let's lift it together!", "ありがとう！ いっしょに もちあげよう！"],
      ["I'll carry it with you!", "いっしょに はこぶよ！", "Thanks! One, two, three, lift!", "ありがとう！ いち、に、さん、よいしょ！"],
    ]),
    T("Oh no! The door is closed. My hands are full!", "あっ！ ドアが しまってる。りょうてが ふさがってるよ！", [
      ["I'll open the door.", "ドアを あけるよ。", "Thank you! That's a big help!", "ありがとう！ すごく たすかる！"],
      ["Wait! I'll get it!", "まって！ あけて あげる！", "Thanks! You're so quick!", "ありがとう！ はやいね！"],
    ]),
    T("It's dark on the stairs. What can we do?", "かいだんが くらいね。どう しよう？", [
      ["I'll get a flashlight.", "かいちゅうでんとうを とって くるよ。", "Great idea! Now I can see!", "いい かんがえ！ これで みえる！"],
      ["Let's walk slowly.", "ゆっくり あるこう。", "Good idea! Step by step!", "いい かんがえ！ 1だんずつ！"],
    ]),
    T("We made it to the roof! I'll help you with the blankets!", "やねに ついた！ もうふは ぼくが てつだうよ！", [
      ["Thanks!", "ありがとう！", "You're welcome!", "どういたしまして！"],
      ["Thanks! I'll carry this one.", "ありがとう！ これは わたしが はこぶね。", "OK! You're a great helper!", "うん！ すごく たよりに なるよ！"],
    ]),
    T("Wow! Look at the sky! Can you see the stars?", "わあ！ そらを みて！ ほし、みえる？", [
      ["Yes! I can see so many!", "うん！ たくさん みえる！", "Me too! It's beautiful!", "ぼくも！ きれい だね！"],
      ["Yes! That one is so bright!", "うん！ あの ほし、すごく あかるい！", "Wow, it's sparkling!", "わあ、キラキラ してる！"],
    ]),
  ], ["What a great team! Thanks for your help!", "すごい チーム！ てつだって くれて ありがとう！"]),

  L(490, "riko", [
    T("Let's make a weather show! Three, two, one, action! This is the Starfall Weather Show!", "てんきよほうの ばんぐみを つくろう！ 3、2、1、アクション！ スターフォール てんきよほう です！", [
      ["Hello, everyone!", "みなさん、こんにちは！", "Nice and loud!", "おおきな こえで いいね！"],
      ["Hi! Welcome to the show!", "こんにちは！ ショーへ ようこそ！", "Great voice!", "いい こえ！"],
    ]),
    T("What's the weather tomorrow morning?", "あしたの あさの てんきは？", [
      ["Tomorrow, it will be cloudy in the morning.", "あしたの あさは くもりでしょう。", "Cloudy! Gray clouds in the sky!", "くもり！ そらに はいいろの くも！"],
      ["Tomorrow, it will be sunny in the morning.", "あしたの あさは はれるでしょう。", "Sunny! What a nice morning!", "はれ！ きもちの いい あさ！"],
    ]),
    T("And in the afternoon?", "ごごは？", [
      ["In the afternoon, it will rain.", "ごごは あめが ふるでしょう。", "Oh! Bring your umbrella!", "あっ！ かさを もってね！"],
      ["In the afternoon, it will be windy.", "ごごは かぜが つよいでしょう。", "Hold on to your hat!", "ぼうしを しっかり おさえてね！"],
    ]),
    T("Will it snow?", "ゆきは ふる？", [
      ["No. It won't snow.", "いいえ。ゆきは ふらないでしょう。", "Good! It's too warm for snow.", "よかった！ ゆきには あたたかすぎるね。"],
      ["No! It won't be cold.", "いいえ！ さむく ならないでしょう。", "Good! No big coats!", "よかった！ ぶあつい コートは いらない！"],
    ]),
    T("What about tomorrow night?", "あしたの よるは？", [
      ["At night, it will be clear.", "よるは はれるでしょう。", "A good night for stars!", "ほしを みるのに ぴったりの よる！"],
      ["It will be cloudy at night.", "よるは くもりでしょう。", "Oh no! No stars!", "えー！ ほしが みえない！"],
    ]),
    T("Now let's end the show! What do you say?", "さあ、ショーを おわりに しよう！ なんて いう？", [
      ["That's all for today's weather.", "きょうの てんきは いじょう です。", "Have a nice day, everyone! Great show!", "みなさん、よい 1にちを！ いい ショー だったね！"],
      ["Thank you for watching!", "みて くれて ありがとう！", "What a great show!", "すてきな ショー だったね！"],
    ]),
  ], ["Cut! You're a real weather reporter!", "カット！ ほんものの キャスター みたい！"]),

  L(491, "birimo", [
    T("Wow, the ceiling is full of stars! Look! What's this big blue ball?", "わあ、てんじょうが ほしで いっぱい！ みて！ この おおきな あおい たまは なに？", [
      ["It's the Earth!", "ちきゅう だよ！", "Yes! That's our home!", "そう！ ぼくたちの いえ だね！"],
      ["The Earth! Our home!", "ちきゅう！ わたしたちの いえ！", "That's right! It's so blue!", "そのとおり！ とても あおいね！"],
    ]),
    T("And this small one is the moon. How does it move?", "そして この ちいさいのが つき。どう うごくの？", [
      ["The moon goes around the Earth.", "つきは ちきゅうの まわりを まわるよ。", "That's right! Round and round!", "そのとおり！ ぐるぐる！"],
      ["It goes around and around!", "ぐるぐる まわるよ！", "Yes! It goes around the Earth!", "そう！ ちきゅうの まわりを まわるんだ！"],
    ]),
    T("How long does it take? Do you know?", "1しゅう どれくらい かかるの？ しってる？", [
      ["Yes! It takes about one month.", "うん！ やく 1かげつ かかるよ。", "Right! About one month!", "せいかい！ やく 1かげつ！"],
      ["No. How long?", "ううん。どれくらい？", "It takes about one month!", "やく 1かげつ かかるんだよ！"],
    ]),
    T("And what goes around the sun?", "じゃあ、たいようの まわりを まわるのは？", [
      ["The Earth goes around the sun.", "ちきゅうは たいようの まわりを まわるよ。", "Yes! We're going around right now!", "そう！ いまも まわってるんだ！"],
      ["The Earth does!", "ちきゅう だよ！", "Right! It's moving right now!", "せいかい！ いまも うごいてるよ！"],
    ]),
    T("One trip around the sun is one year. So one trip is one birthday! How old are you?", "たいようを 1しゅう すると 1ねん。だから 1しゅうで 1かい たんじょうび！ きみは なんさい？", [
      ["I'm eight. That's eight trips!", "8さい。8しゅう だね！", "Wow! Eight trips around the sun!", "すごい！ たいようを 8しゅう！"],
      ["I'm nine. Nine trips!", "9さい。9しゅう！", "Wow! You're a great space traveler!", "すごい！ りっぱな うちゅう りょこうしゃ だね！"],
    ]),
  ], ["Space is amazing! Let's tell our families!", "うちゅうって すごい！ かぞくに おしえよう！"]),

  L(492, "kiko", [
    T("Look at these planet models! Which one is Mars?", "わくせいの もけいを みて！ かせいは どれ？", [
      ["That one! Mars is red.", "あれ！ かせいは あかいよ。", "Yes! It's so red!", "そう！ すごく あかいね！"],
      ["This one, I think!", "これ だと おもう！", "Yes! It's red, like an apple!", "そう！ りんご みたいに あかいね！"],
    ]),
    T("And this one is so big! What is it?", "それに これ、すごく おおきい！ なに？", [
      ["It's Jupiter! Jupiter is very big.", "もくせい だよ！ もくせいは とても おおきいんだ。", "Yes! Much bigger than the Earth!", "そう！ ちきゅうより ずっと おおきい！"],
      ["Jupiter! It's huge!", "もくせい！ すごく おおきい！", "Right! The biggest planet!", "せいかい！ いちばん おおきい わくせい！"],
    ]),
    T("Look at this one! It has beautiful rings! Do you know it?", "これを みて！ きれいな わが ある！ しってる？", [
      ["Yes! It's Saturn. Saturn has rings.", "うん！ どせい だよ。どせいには わが あるんだ。", "That's right! So pretty!", "そのとおり！ とても きれい！"],
      ["No. What is it?", "ううん。なに？", "It's Saturn! Look at the rings!", "どせい だよ！ わを みて！"],
    ]),
    T("My favorite planet is Saturn. What's your favorite planet?", "わたしの いちばん すきな わくせいは どせい。きみの いちばん すきな わくせいは？", [
      ["My favorite planet is Mars.", "わたしの いちばん すきな わくせいは かせい。", "Mars! The red planet!", "かせい！ あかい わくせい！"],
      ["My favorite planet is Jupiter.", "わたしの いちばん すきな わくせいは もくせい。", "Jupiter! Big and strong!", "もくせい！ おおきくて つよそう！"],
      ["My favorite planet is 〇〇.", "わたしの いちばん すきな わくせいは 〇〇。", "Oh, nice choice!", "へえ、いいね！"],
    ]),
    T("Let's take a picture of the models! Ready?", "もけいの しゃしんを とろう！ いい？", [
      ["Ready! Say cheese!", "いいよ！ はい、チーズ！", "Cheese! What a nice picture!", "チーズ！ いい しゃしん！"],
      ["Yes! Smile!", "うん！ にっこり！", "Click! Great picture!", "カシャ！ いい しゃしん！"],
    ]),
  ], ["Planets are so cool! Let's learn more!", "わくせいって かっこいい！ もっと しろう！"]),

  L(493, "haru", [
    T("Look! There are sleeping bags on the wall! Who sleeps in them?", "みて！ かべに ねぶくろが ある！ だれが ねるの？", [
      ["Astronauts sleep in sleeping bags.", "うちゅうひこうしは ねぶくろで ねるんだよ。", "Yes! On the wall! So funny!", "そう！ かべで！ おもしろいね！"],
      ["Astronauts do!", "うちゅうひこうし だよ！", "Right! They sleep on the wall!", "そのとおり！ かべで ねるんだ！"],
    ]),
    T("But why?", "でも どうして？", [
      ["Because they float in space!", "うちゅうでは ういちゃうから！", "Yes! Everything floats!", "そう！ なんでも うくんだ！"],
      ["I think they float!", "ういちゃうから だと おもう！", "That's right! Everything floats up there!", "そのとおり！ あそこでは なんでも うくんだ！"],
    ]),
    T("Do astronauts take baths?", "うちゅうひこうしは おふろに はいるの？", [
      ["No. They can't take a bath.", "ううん。おふろには はいれないよ。", "Right! They use wet towels!", "そのとおり！ ぬれた タオルを つかうんだ！"],
      ["No! The water floats!", "ううん！ みずが うくから！", "Right! Water balls everywhere!", "そう！ みずの たまが あちこちに！"],
    ]),
    T("No baths! Could you live there?", "おふろ なし！ きみは そこで くらせる？", [
      ["No! I love baths!", "むり！ おふろ だいすき！", "Me too! Bath time is the best!", "ぼくも！ おふろの じかんは さいこう！"],
      ["Yes! Floating is fun!", "うん！ うくのは たのしい！", "Ha ha! You're a real astronaut!", "あはは！ ほんものの うちゅうひこうし だね！"],
    ]),
    T("Now you ask me something about space!", "こんどは きみが うちゅうの ことを きいてみて！", [
      ["What do astronauts eat?", "うちゅうひこうしは なにを たべるの？", "They eat space food from bags!", "ふくろに はいった うちゅう しょくを たべるんだ！"],
      ["Do astronauts float all day?", "うちゅうひこうしは 1にちじゅう ういてるの？", "Yes! They float all day long!", "うん！ 1にちじゅう ういてるよ！"],
    ]),
  ], ["I want to visit a space station someday!", "いつか うちゅう ステーションに いって みたいな！"]),

  L(494, "riko", [
    T("We're on the roof! Keep your eyes on the sky!", "おくじょうに ついたよ！ そらを よく みててね！", [
      ["Look! A shooting star!", "みて！ ながれぼし！", "Wow! I see it, too!", "わあ！ わたしも みえた！"],
      ["OK! I'm looking!", "うん！ みてるよ！", "Me too! Oh! A shooting star!", "わたしも！ あっ！ ながれぼし！"],
    ]),
    T("Quick! What do we do?", "はやく！ どう するんだっけ？", [
      ["Make a wish!", "おねがい しよう！", "Yes! Close your eyes!", "そう！ めを とじて！"],
      ["Let's close our eyes and wish!", "めを とじて おねがい しよう！", "Yes! Quick, quick!", "そう！ はやく はやく！"],
    ]),
    T("I made a wish! Did you make a wish?", "わたしは おねがい したよ！ きみは した？", [
      ["Yes, I did!", "うん、したよ！", "Yay! Good for you!", "やったね！"],
      ["No. It was too fast!", "ううん。はやすぎた！", "Don't worry! There will be more!", "だいじょうぶ！ また ながれるよ！"],
    ]),
    T("Now you ask me!", "こんどは きみが きいてみて！", [
      ["What did you wish for?", "なにを おねがい したの？", "It's a secret! Ha ha!", "ひみつ！ あはは！"],
      ["Riko, what did you wish for?", "リコ、なにを おねがい したの？", "That's a secret! Sorry!", "それは ひみつ！ ごめんね！"],
    ]),
    T("Look! Another one! I hope you made a wish. What did you wish for?", "みて！ また ながれた！ おねがい できたかな。なにを おねがい したの？", [
      ["It's a secret!", "ひみつ！", "Ha ha! OK, I won't ask again!", "あはは！ わかった、もう きかない！"],
      ["I wished for a puppy!", "こいぬが ほしいって おねがい したよ！", "A puppy! I hope you get one!", "こいぬ！ かえると いいね！"],
      ["I wished for 〇〇.", "〇〇 を おねがい したよ。", "Oh, I hope it comes true!", "へえ、かなうと いいね！"],
    ]),
  ], ["Let's watch for more shooting stars!", "もっと ながれぼしを さがそう！"]),

  L(495, "birimo", [
    T("Welcome to Space Quiz Night! Question one! Which planet is the biggest?", "うちゅうクイズ ナイトへ ようこそ！ だい1もん！ いちばん おおきい わくせいは どれ？", [
      ["I think it's Jupiter!", "もくせい だと おもう！", "That's right! One point!", "せいかい！ 1てん！"],
      ["I think it's Saturn!", "どせい だと おもう！", "Good try! It's Jupiter!", "おしい！ もくせい だよ！"],
    ]),
    T("Question two! Which planet is red?", "だい2もん！ あかい わくせいは どれ？", [
      ["I think it's Mars!", "かせい だと おもう！", "That's right! Great!", "せいかい！ すごい！"],
      ["I think it's Venus!", "きんせい だと おもう！", "Good try! The answer is Mars!", "おしい！ こたえは かせい だよ！"],
    ]),
    T("Now you ask me a question!", "こんどは きみが もんだいを だして！", [
      ["Which planet is the hottest?", "いちばん あつい わくせいは どれ？", "Let me think. I think it's Venus!", "えっと… きんせい だと おもう！"],
      ["Which planet is very big?", "とても おおきい わくせいは どれ？", "I think it's Jupiter!", "もくせい だと おもう！"],
    ]),
    T("Did I get it right?", "ぼく、あたった？", [
      ["That's right!", "せいかい！", "Yay! One point for me!", "やった！ ぼくに 1てん！"],
      ["Yes! You got it!", "うん！ あたり！", "Yay! I'm so happy!", "やった！ すごく うれしい！"],
    ]),
    T("One more for me! Which planet do we live on? I think it's the moon!", "ぼくに もう 1もん！ ぼくたちが すんでる わくせいは？ つき だと おもう！", [
      ["Good try! The moon isn't a planet!", "おしい！ つきは わくせいじゃ ないよ！", "Oops! You're right! Ha ha!", "あっ！ そうだった！ あはは！"],
      ["Good try! We live on the Earth!", "おしい！ わたしたちは ちきゅうに すんでるよ！", "Oh, of course! The Earth!", "あ、そうか！ ちきゅう だね！"],
    ]),
    T("That was fun! Do you like space quizzes?", "たのしかった！ うちゅうクイズ すき？", [
      ["Yes, I do! Let's play again!", "うん、すき！ また やろう！", "Yes! Let's play next week!", "うん！ らいしゅう やろう！"],
      ["Yes! I love quizzes!", "うん！ クイズ だいすき！", "Me too! You're a quiz star!", "ぼくも！ きみは クイズの スター だね！"],
    ]),
  ], ["Thanks for playing Space Quiz Night!", "うちゅうクイズ ナイトに さんか して くれて ありがとう！"]),

  L(496, "haru", [
    T("Look at this photo! The astronaut is smiling in space! Do you like it?", "この しゃしんを みて！ うちゅうひこうしが うちゅうで わらってる！ すき？", [
      ["Yes! It's so cool!", "うん！ すごく かっこいい！", "I know! I want to go there!", "だよね！ ぼくも いきたい！"],
      ["Yes! Space looks fun!", "うん！ うちゅうって たのしそう！", "Yes! Floating looks fun!", "うん！ うくのって たのしそう！"],
    ]),
    T("What will you be someday?", "きみは いつか なにに なるの？", [
      ["I will be a teacher.", "せんせいに なるよ。", "Nice! You'll be a kind teacher!", "いいね！ やさしい せんせいに なるね！"],
      ["I will be a soccer player.", "サッカー せんしゅに なるよ。", "Cool! I can see you scoring goals!", "かっこいい！ ゴールを きめる すがたが みえるよ！"],
      ["I will be a 〇〇.", "〇〇 に なるよ。", "What a great dream!", "すてきな ゆめ だね！"],
    ]),
    T("Wow! Why?", "わあ！ どうして？", [
      ["Because it's fun!", "たのしい から！", "Yes! Fun is important!", "そう！ たのしいって だいじ！"],
      ["Because I want to help people.", "ひとを たすけたい から。", "That's so kind!", "とても やさしいね！"],
    ]),
    T("Someday I will go to the moon. Your turn!", "ぼくは いつか つきに いくよ。きみの ばん！", [
      ["Someday I will visit Paris!", "いつか パリに いくよ！", "Paris! So beautiful!", "パリ！ とても きれい！"],
      ["Someday I will have a big dog!", "いつか おおきな いぬを かうよ！", "A big dog! So fun!", "おおきな いぬ！ たのしそう！"],
      ["Someday I will 〇〇.", "いつか 〇〇 するよ。", "That's a great plan!", "すてきな けいかく だね！"],
    ]),
    T("My dream is to go to space. What's your biggest dream?", "ぼくの ゆめは うちゅうに いく こと。きみの いちばん おおきな ゆめは？", [
      ["My dream is to be happy!", "わたしの ゆめは しあわせに なる こと！", "That's the best dream!", "それは さいこうの ゆめ だね！"],
      ["My dream is to make many friends.", "わたしの ゆめは ともだちを たくさん つくる こと。", "Wonderful! Let's be friends forever!", "すばらしい！ ずっと ともだち でいようね！"],
    ]),
  ], ["Let's make our dreams come true!", "ゆめを かなえようね！"]),

  L(497, "riko", [
    T("Close your eyes. It's twenty years from now! What will you be in twenty years?", "めを とじて。いまから 20ねんご！ 20ねんごの きみは なにに なってる？", [
      ["I think I'll be a doctor. I like helping people.", "いしゃに なってると おもう。ひとを たすけるのが すき。", "A doctor! You're so kind!", "おいしゃさん！ やさしいね！"],
      ["I'll be a pilot! I like airplanes.", "パイロットに なってる！ ひこうきが すき。", "A pilot! Fly me around the world!", "パイロット！ せかいじゅうに つれて いってね！"],
      ["I think I'll be a 〇〇.", "〇〇 に なってると おもう。", "Oh, wonderful!", "へえ、すてき！"],
    ]),
    T("And what about me? Now you ask me!", "じゃあ、わたしは どうかな？ こんどは きみが きいてみて！", [
      ["What will you be in twenty years?", "20ねんごは なにに なってる？", "I think I'll be a doctor. I like helping people!", "おいしゃさんに なってると おもう。ひとを たすけるのが すきなの！"],
      ["Riko, what will you be in twenty years?", "リコ、20ねんごは なにに なってる？", "I'll be a doctor! I'll help sick people!", "おいしゃさんに なる！ びょうきの ひとを たすけるの！"],
    ]),
    T("Where will you live?", "どこに すんでる？", [
      ["I'll live in a big city.", "おおきな まちに すんでる。", "A big city! So exciting!", "おおきな まち！ わくわく するね！"],
      ["I'll live by the sea.", "うみの そばに すんでる。", "By the sea! How nice!", "うみの そば！ すてき！"],
    ]),
    T("What do you like now?", "いまは なにが すき？", [
      ["I like drawing.", "えを かくのが すき。", "You can draw lots of pictures!", "えを たくさん かけるね！"],
      ["I like animals.", "どうぶつが すき。", "Animals are so cute!", "どうぶつって かわいいよね！"],
      ["I like 〇〇.", "〇〇 が すき。", "Oh, nice!", "へえ、いいね！"],
    ]),
    T("Birimo will be a chef! Will you visit his restaurant?", "ビリモは シェフに なるんだって！ ビリモの レストランに いく？", [
      ["Yes! I'll eat star cookies!", "うん！ ほしの クッキーを たべる！", "Me too! Every day!", "わたしも！ まいにち！"],
      ["Sure! Let's go together!", "もちろん！ いっしょに いこう！", "Yes! It's a promise!", "うん！ やくそく だよ！"],
    ]),
  ], ["Our future is going to be bright!", "わたしたちの みらいは きっと あかるいね！"]),

  L(498, "riko", [
    T("Look! That robot is folding laundry! What do you think?", "みて！ あの ロボット、せんたくものを たたんでる！ どう おもう？", [
      ["I think robots will help us at home.", "ロボットは いえで てつだって くれると おもう。", "Me too! No more chores!", "わたしも！ おてつだいが いらなく なるね！"],
      ["I think robots will cook dinner!", "ロボットが ばんごはんを つくると おもう！", "Yum! Robot curry!", "おいしそう！ ロボットの カレー！"],
    ]),
    T("And I think cars will fly in the sky!", "それに、くるまは そらを とぶと おもう！", [
      ["I don't think so.", "そうは おもわないな。", "I see! Everyone has different ideas!", "そっか！ みんな かんがえが ちがうね！"],
      ["Me too! That's so cool!", "わたしも！ かっこいい！", "Yes! Zoom, zoom!", "そう！ ビューン！"],
      ["Really? Why?", "ほんとう？ どうして？", "Because the roads are so busy!", "みちが すごく こんでる から！"],
    ]),
    T("Now it's your turn! Tell me your idea!", "こんどは きみの ばん！ きみの かんがえを おしえて！", [
      ["I think kids will go to school on the moon!", "こどもは つきの がっこうに いくと おもう！", "Wow! That's a fun idea!", "わあ！ おもしろい かんがえ！"],
      ["I think trains will go very fast!", "でんしゃが すごく はやく なると おもう！", "Yes! Faster and faster!", "うん！ どんどん はやく！"],
    ]),
    T("Birimo thinks people will live under the sea. Do you think so?", "ビリモは ひとが うみの なかに すむと おもってるんだって。きみも そう おもう？", [
      ["I don't think so. It's too cold.", "そうは おもわないな。つめたすぎるもん。", "Ha ha! Maybe you're right!", "あはは！ そうかもね！"],
      ["Yes! I think we will!", "うん！ すむと おもう！", "Me too! An underwater house!", "わたしも！ うみの なかの いえ！"],
    ]),
    T("I think robots will be our friends!", "ロボットは わたしたちの ともだちに なると おもう！", [
      ["Really? Why?", "ほんとう？ どうして？", "Because they'll play games with us!", "いっしょに ゲームを して くれる から！"],
      ["Yes! I think so, too!", "うん！ わたしも そう おもう！", "Yay! Robot friends!", "やった！ ロボットの ともだち！"],
    ]),
  ], ["The future is going to be so exciting!", "みらいって すごく わくわく するね！"]),

  L(499, "kiko", [
    T("Imagine we have a rocket! Which planet do you want to go to?", "ロケットが あると したら！ どの わくせいに いきたい？", [
      ["I want to go to Mars because it's exciting.", "わくわく するから かせいに いきたい。", "Wow! It's an adventure!", "わあ！ ぼうけん だね！"],
      ["I want to go to Saturn because the rings are pretty.", "わが きれい だから どせいに いきたい。", "Yes! They're so pretty!", "そう！ とても きれいだよね！"],
      ["I want to go to 〇〇 because it's cool.", "かっこいい から 〇〇 に いきたい。", "Oh, nice choice!", "へえ、いいね！"],
    ]),
    T("I want to go to Saturn. Ask me why!", "わたしは どせいに いきたいな。どうしてか きいて！", [
      ["Why?", "どうして？", "Because the rings are pretty! I love them!", "わが きれい だから！ だいすきなの！"],
      ["Why Saturn?", "どうして どせいなの？", "The rings are so pretty! I want to see them!", "わが とても きれいなの！ みて みたいな！"],
    ]),
    T("Why do you want to go to space?", "きみは どうして うちゅうに いきたいの？", [
      ["Because I want to see the stars.", "ほしを みたい から。", "Wow! So many stars in space!", "わあ！ うちゅうには ほしが いっぱい！"],
      ["Because it's an adventure!", "ぼうけん だから！", "Yes! A big adventure!", "そう！ おおきな ぼうけん！"],
    ]),
    T("What will you take on the rocket?", "ロケットに なにを もって いく？", [
      ["I'll take my teddy bear.", "くまの ぬいぐるみを もって いくよ。", "Cute! He can float with you!", "かわいい！ いっしょに うかべるね！"],
      ["I'll take snacks!", "おかしを もって いくよ！", "Good idea! Space snacks!", "いい かんがえ！ うちゅうの おやつ！"],
    ]),
    T("Haru wants to go to the sun! Is that a good idea?", "ハルは たいように いきたいんだって！ それって いい かんがえ？", [
      ["No! Because it's too hot!", "ううん！ あつすぎる から！", "Ha ha! You're right!", "あはは！ そのとおり！"],
      ["No way! He'll melt!", "むりだよ！ とけちゃう！", "Ha ha! Way too hot!", "あはは！ あつすぎるよね！"],
    ]),
  ], ["Let's fly our rocket together someday!", "いつか いっしょに ロケットで とぼうね！"]),

  L(500, "birimo", [
    T("Everyone, look at this big cake! It's a party for us! We learned so much together!", "みんな、この おおきな ケーキを みて！ ぼくたちの パーティー だよ！ いっしょに たくさん まなんだね！", [
      ["Congratulations!", "おめでとう！", "Congratulations to you, too!", "きみも おめでとう！"],
      ["Wow! What a big cake!", "わあ！ おおきな ケーキ！", "Yes! It has stars on top!", "うん！ うえに ほしが のってるよ！"],
    ]),
    T("What should we do now?", "これから なにを しようか？", [
      ["Let's celebrate!", "おいわい しよう！", "Yes! Party time!", "うん！ パーティーの じかん！"],
      ["Let's eat the cake!", "ケーキを たべよう！", "Yum! I'll cut it!", "おいしそう！ ぼくが きるね！"],
    ]),
    T("You studied so hard. You're amazing!", "きみは すごく がんばったね。すごいよ！", [
      ["Thank you!", "ありがとう！", "It's true! You never gave up!", "ほんとうだよ！ いちども あきらめなかったね！"],
      ["Thanks! You too, Birimo!", "ありがとう！ ビリモもね！", "Thanks! We're a great team!", "ありがとう！ ぼくたち、いい チーム だね！"],
    ]),
    T("Do you remember our first day? We said, “Look! Stop! Come here!”", "さいしょの ひを おぼえてる？ Look! Stop! Come here! って いったね！", [
      ["Yes, I do! It was fun!", "うん、おぼえてる！ たのしかった！", "Ha ha! Now we can say so much more!", "あはは！ いまは もっと たくさん いえるね！"],
      ["Yes! Look! Stop! Come here!", "うん！ Look! Stop! Come here!", "Ha ha! That's it!", "あはは！ それ それ！"],
    ]),
    T("What do you like about English now?", "いま、えいごの どんな ところが すき？", [
      ["I like talking with you!", "きみと はなすのが すき！", "Aww, me too!", "わあ、ぼくも！"],
      ["I like reading stories.", "おはなしを よむのが すき。", "Stories are the best!", "おはなしって さいこう！"],
      ["I like 〇〇.", "〇〇 が すき。", "Oh, nice!", "へえ、いいね！"],
    ]),
    T("So what do we do next?", "じゃあ、つぎは どう する？", [
      ["We will keep going!", "これからも つづけるよ！", "Yes! Many more adventures!", "うん！ ぼうけんは まだまだ つづく！"],
      ["Let's learn more!", "もっと まなぼう！", "Yes! More and more!", "うん！ もっと もっと！"],
    ]),
  ], ["Let's keep going together! Cake time!", "これからも いっしょに がんばろう！ ケーキの じかん だよ！"]),

  L(501, "haru", [
    T("Ms. Emma told us a story about the stars. Do you remember it?", "エマせんせいが ほしの おはなしを して くれたね。おぼえてる？", [
      ["Yes! Long ago, a little bear lived in the north.", "うん！ むかし、きたに ちいさな くまが すんで いたんだ。", "Yes! It looked up at the sky every night!", "そう！ まいばん そらを みあげて いたんだよね！"],
      ["Yes! It was about a sleepy bear!", "うん！ ねむい くまの おはなし！", "Right! A little bear in the north!", "そう！ きたに すむ ちいさな くま！"],
    ]),
    T("One night, the stars said something to the bear!", "ある よる、ほしが くまに なにかを いったんだ！", [
      ["What happened next?", "それから どう なったの？", "They said, “Come up and sleep with us!”", "ほしは「のぼって きて、いっしょに ねよう！」って いったんだ！"],
      ["What did they say?", "なんて いったの？", "Come up and sleep with us!", "「のぼって きて、いっしょに ねよう！」"],
    ]),
    T("So the bear climbed up to the sky. Then?", "それで くまは そらに のぼったよ。それから？", [
      ["It fell asleep in the sky!", "そらで ねむっちゃった！", "Yes! A sleepy bear in the stars!", "そう！ ほしの なかの ねむい くま！"],
      ["It slept with the stars!", "ほしと いっしょに ねたんだ！", "Yes! Good night, little bear!", "そう！ おやすみ、くまさん！"],
    ]),
    T("People connected the stars. What did they call it?", "ひとびとは ほしを つないだよ。なんて よんだ？", [
      ["They called it the Sleepy Bear.", "ねむい くま って よんだんだ。", "That's right! What a cute name!", "そのとおり！ かわいい なまえ！"],
      ["The Sleepy Bear!", "ねむい くま！", "Yes! I love that name!", "そう！ その なまえ だいすき！"],
    ]),
    T("Now you tell me a story! Start with long ago!", "こんどは きみが おはなしを して！「むかし」で はじめてね！", [
      ["Long ago, a cat lived on the moon.", "むかし、つきに ネコが すんで いたの。", "A cat on the moon! I love it!", "つきの ネコ！ いいね！"],
      ["Long ago, a dragon flew in the sky.", "むかし、ドラゴンが そらを とんで いたの。", "A dragon! So exciting!", "ドラゴン！ わくわく する！"],
    ]),
  ], ["Let's find the Sleepy Bear tonight!", "こんや ねむい くまを さがそう！"]),

  L(502, "kiko", [
    T("Let's make our own constellations! Look at these stars. What do they look like?", "じぶんの せいざを つくろう！ この ほしを みて。なにに みえる？", [
      ["These stars look like a fish!", "この ほしは さかなに みえる！", "A fish! I see it!", "さかな！ みえる みえる！"],
      ["These stars look like a cake!", "この ほしは ケーキに みえる！", "A cake! Yum!", "ケーキ！ おいしそう！"],
      ["These stars look like a 〇〇.", "この ほしは 〇〇 に みえる。", "Oh, I can see it!", "へえ、みえるね！"],
    ]),
    T("Now give it a name!", "こんどは なまえを つけて！", [
      ["Let's call it the Happy Stars!", "にこにこ ぼし って よぼう！", "The Happy Stars! So cute!", "にこにこ ぼし！ かわいい！"],
      ["Let's call it the Night Friend!", "よるの ともだち って よぼう！", "The Night Friend! I like it!", "よるの ともだち！ いいね！"],
      ["Let's call it 〇〇.", "〇〇 って よぼう。", "What a nice name!", "すてきな なまえ！"],
    ]),
    T("I connected these five stars. Ask me about it!", "わたしは この 5つの ほしを つないだよ。きいてみて！", [
      ["What does it look like?", "なにに みえるの？", "It looks like a cat! A happy cat!", "ねこに みえるの！ しあわせな ねこ！"],
      ["Is it an animal?", "どうぶつ？", "Yes! It's a cat! A happy cat!", "うん！ ねこ だよ！ しあわせな ねこ！"],
    ]),
    T("What should I call it?", "なんて なまえに しよう？", [
      ["Let's call it the Happy Cat!", "しあわせ ねこ って よぼう！", "Yes! I love that name!", "うん！ その なまえ だいすき！"],
      ["The Star Cat!", "ほし ネコ！", "Cute! Good idea!", "かわいい！ いい かんがえ！"],
    ]),
    T("Let's make one more! These stars look like a guitar. Do you see it?", "もう 1つ つくろう！ この ほしは ギターに みえる。きみにも みえる？", [
      ["Yes! I see it!", "うん！ みえる！", "Yay! Let's call it the Star Guitar!", "やった！ ほしの ギター って よぼう！"],
      ["No. These stars look like a boat!", "ううん。この ほしは ふねに みえる！", "A boat? Ha ha! You're right!", "ふね？ あはは！ ほんとうだ！"],
    ]),
  ], ["Our sky is full of new friends!", "わたしたちの そらは あたらしい ともだちで いっぱい！"]),

  L(503, "birimo", [
    T("We're going to send a message into space! How should we start?", "うちゅうへ メッセージを おくるよ！ どう はじめよう？", [
      ["Hello! We live on Earth.", "こんにちは！ わたしたちは ちきゅうに すんで います。", "Perfect! Short and friendly!", "ばっちり！ みじかくて やさしい！"],
      ["Hello, space friends!", "こんにちは、うちゅうの ともだち！", "Ha ha! I like it!", "あはは！ いいね！"],
    ]),
    T("What do we like on Earth?", "ちきゅうの ぼくたちは なにが すき？", [
      ["We like music and soccer.", "わたしたちは おんがくと サッカーが すき。", "Yes! Music is great!", "うん！ おんがくって いいよね！"],
      ["We like ice cream!", "わたしたちは アイスクリームが すき！", "Yum! Space friends will want some!", "おいしそう！ うちゅうの ともだちも ほしがるね！"],
      ["We like 〇〇.", "わたしたちは 〇〇 が すき。", "Nice! Let's write that!", "いいね！ それを かこう！"],
    ]),
    T("What do we have on Earth?", "ちきゅうには なにが ある？", [
      ["We have oceans and forests.", "うみと もりが あります。", "Yes! Big blue oceans!", "うん！ おおきな あおい うみ！"],
      ["We have many animals.", "どうぶつが たくさん います。", "Yes! Dogs, cats, and elephants!", "うん！ いぬ、ネコ、ゾウ！"],
    ]),
    T("How should we end the message?", "メッセージは どう おわらせよう？", [
      ["Please write back to us!", "おへんじを ください！", "Yes! I hope they write back!", "うん！ おへんじ くると いいな！"],
      ["Let's say, “Be our friends!”", "「ともだちに なってね！」って かこう！", "Ha ha! That's so nice!", "あはは！ すてき！"],
    ]),
    T("Should we write our names and address?", "なまえと じゅうしょも かく？", [
      ["No. From the children of Earth!", "ううん。ちきゅうの こどもたち より！", "Perfect! That's a nice ending!", "ばっちり！ すてきな おわり！"],
      ["No! Let's keep it a secret!", "ううん！ ひみつに しよう！", "Good idea! It's safer!", "いい かんがえ！ その ほうが あんぜん！"],
    ]),
  ], ["Off you go, little message! Fly to the stars!", "いってらっしゃい、メッセージ！ ほしまで とんで いけ！"]),

  L(504, "birimo", [
    T("Tomorrow I'm going to visit a friend in the next town. Can we talk tomorrow?", "あしたは となりまちの ともだちに あいに いくんだ。あした おはなし できる？", [
      ["Sure! I'll call you tomorrow.", "いいよ！ あした でんわ するね。", "Yay! A video call!", "やった！ ビデオつうわ だね！"],
      ["OK! Let's have a video call!", "いいよ！ ビデオつうわ しよう！", "Yay! That sounds fun!", "やった！ たのしそう！"],
    ]),
    T("Do you promise?", "やくそく する？", [
      ["Yes! I promise.", "うん！ やくそく する。", "Thank you! Hooray!", "ありがとう！ やったー！"],
      ["I promise! Pinky promise!", "やくそく！ ゆびきり！", "Ha ha! Pinky promise!", "あはは！ ゆびきり！"],
    ]),
    T("What time?", "なんじに する？", [
      ["At four o'clock.", "4じ。", "Four o'clock! Got it!", "4じ！ わかった！"],
      ["At five o'clock.", "5じ。", "Five o'clock! OK!", "5じ！ オッケー！"],
    ]),
    T("I'll be by the screen. I'll wait for your call!", "がめんの まえに いるね。でんわ まってるよ！", [
      ["Don't forget!", "わすれないでね！", "I won't! I'll put it on my calendar!", "わすれないよ！ カレンダーに かいて おくね！"],
      ["Great! I can't wait!", "よかった！ たのしみ！", "Me too! It's going to be fun!", "ぼくも！ たのしく なるね！"],
    ]),
    T("And don't you forget, OK?", "きみも わすれないでね、いい？", [
      ["I won't!", "わすれないよ！", "Ha ha! Good!", "あはは！ よかった！"],
      ["Don't worry! I'll remember!", "しんぱい しないで！ おぼえて おくよ！", "Great! I trust you!", "よかった！ しんじてるよ！"],
    ]),
  ], ["Talk to you tomorrow on the screen!", "また あした がめんで はなそうね！"]),

  L(505, "riko", [
    T("Welcome to the Future Fair! Can you start?", "みらい フェアへ ようこそ！ さきに はっぴょう して くれる？", [
      ["Sure! In the future, I'm going to be a vet.", "いいよ！ しょうらい、じゅういさんに なる つもりです。", "A vet! Nice!", "じゅういさん！ いいね！"],
      ["OK! In the future, I'm going to be a baker.", "いいよ！ しょうらい、パンやさんに なる つもりです。", "A baker! Yum!", "パンやさん！ おいしそう！"],
      ["Sure! In the future, I'm going to be a 〇〇.", "いいよ！ しょうらい、〇〇 に なる つもりです。", "Wonderful!", "すてき！"],
    ]),
    T("Why?", "どうして？", [
      ["Because it's my dream!", "それが ゆめ だから！", "What a nice reason!", "すてきな りゆう！"],
      ["Because I like helping people.", "ひとを たすけるのが すき だから。", "That's so kind!", "とても やさしいね！"],
      ["Because it's fun!", "たのしい から！", "Fun is important!", "たのしいって だいじ！"],
    ]),
    T("Now finish your talk! What do you say at the end?", "さあ、はっぴょうを おわらせよう！ さいごに なんて いう？", [
      ["Thank you for listening.", "きいて くれて ありがとう ございました。", "Great! Everyone is clapping!", "いいね！ みんな はくしゅ してるよ！"],
      ["Thank you, everyone!", "みなさん、ありがとう！", "Great! Big clap!", "いいね！ おおきな はくしゅ！"],
    ]),
    T("Now ask everyone for questions!", "こんどは みんなに しつもんを きいてみて！", [
      ["Any questions?", "しつもんは ありますか？", "Yes! I have one!", "はい！ 1つ あります！"],
      ["Ask me anything!", "なんでも きいてね！", "OK! I have one!", "うん！ 1つ あるよ！"],
    ]),
    T("Where are you going to work?", "どこで はたらく よてい？", [
      ["I'm going to work in a big city.", "おおきな まちで はたらく つもりです。", "A big city! Exciting!", "おおきな まち！ わくわく するね！"],
      ["I'm going to work near my home.", "いえの ちかくで はたらく つもりです。", "Near your home! How nice!", "いえの ちかく！ すてき！"],
    ]),
    T("Thank you! Now it's my turn. Ask me a question!", "ありがとう！ こんどは わたしの ばん。わたしに しつもん して！", [
      ["What are you going to be?", "なにに なる つもり？", "I'm going to be a scientist because the stars are beautiful!", "かがくしゃに なる つもりなの。ほしが きれい だから！"],
      ["Riko, what's your dream?", "リコ、ゆめは なに？", "I'm going to study the stars! They're so beautiful!", "ほしの けんきゅうを する つもりなの！ とても きれい だから！"],
    ]),
  ], ["What a great Future Fair!", "すてきな みらい フェア だったね！"]),

  L(506, "haru", [
    T("Let's play bingo! I'll ask first. What are you going to eat tonight?", "ビンゴを しよう！ ぼくから きくね。こんや なにを たべる よてい？", [
      ["I'm going to eat curry and rice.", "カレーライスを たべる よていだよ。", "Curry! I'll mark this box!", "カレー！ この ますに しるしを つけるね！"],
      ["I'm going to eat pizza.", "ピザを たべる よていだよ。", "Pizza! Yum! That's on my card!", "ピザ！ おいしそう！ ぼくの カードに あるよ！"],
      ["I'm going to eat 〇〇.", "〇〇 を たべる よていだよ。", "Yum! Let me check my card!", "おいしそう！ カードを みて みるね！"],
    ]),
    T("Now you ask me! Look at your card!", "こんどは きみが きいて！ カードを みてね！", [
      ["What are you going to do after dinner?", "ばんごはんの あと なにを する よてい？", "I'm going to watch the stars!", "ほしを みる よてい！"],
      ["Are you going to take a bath tonight?", "こんや おふろに はいる？", "Yes, I am! A nice warm bath!", "うん、はいるよ！ あたたかい おふろ！"],
    ]),
    T("Are you going to watch TV tonight?", "こんや テレビを みる？", [
      ["Yes, I am.", "うん、みるよ。", "OK! I'll mark it!", "よし！ しるしを つけるね！"],
      ["No, I'm not. I'm going to read.", "ううん、みない。ほんを よむ よていだよ。", "Reading! That's on my card, too!", "どくしょ！ それも カードに ある！"],
    ]),
    T("Now ask me one more!", "もう 1つ きいて！", [
      ["Are you going to go to bed early?", "はやく ねる？", "No, I'm not! I'm going to look at the moon!", "ううん、ねない！ つきを みる よていだよ！"],
      ["What are you going to do tomorrow?", "あしたは なにを する よてい？", "I'm going to go hiking!", "ハイキングに いく よていだよ！"],
    ]),
    T("Look at your card! Do you have a line?", "カードを みて！ 1れつ そろった？", [
      ["Yes! Bingo!", "うん！ ビンゴ！", "Wow, you got a line!", "すごい！ 1れつ そろったね！"],
      ["No, not yet!", "ううん、まだ！", "So close! Next time!", "おしい！ つぎこそ！"],
    ]),
  ], ["Bingo is so fun! Let's play again!", "ビンゴって たのしい！ また やろう！"]),

  L(507, "kiko", [
    T("What are you going to do this weekend?", "しゅうまつは なにを するの？", [
      ["I'm going to go hiking. How about you?", "ハイキングに いくよ。キコは？", "I'm going to draw pictures of nature!", "わたしは しぜんの えを かくの！"],
      ["I'm going to go to the park. How about you?", "こうえんに いくよ。キコは？", "I'm going to draw some flowers!", "わたしは はなの えを かくの！"],
      ["I'm going to 〇〇. How about you?", "〇〇 を するよ。キコは？", "I'm going to draw pictures!", "わたしは えを かくの！"],
    ]),
    T("I want to go somewhere fun, too!", "わたしも どこか たのしい ところに いきたいな！", [
      ["Why don't we go hiking together?", "いっしょに ハイキングに いかない？", "Yes! I can draw on the hill!", "うん！ おかの うえで えが かける！"],
      ["Why don't we go to the park together?", "いっしょに こうえんに いかない？", "Yes! I can draw the flowers!", "うん！ はなの えが かける！"],
    ]),
    T("And let's take a picnic lunch!", "それに ピクニックの おべんとうも もって いこう！", [
      ["Great idea! We'll have fun.", "いい かんがえ！ たのしく なるね。", "Yay! I'll make sandwiches!", "やった！ サンドイッチを つくるね！"],
      ["Sure! I'll bring juice.", "いいよ！ ジュースを もって いくね。", "Thanks! Picnic time!", "ありがとう！ ピクニックの じかん！"],
    ]),
    T("Riko wants to come, too! Is that OK?", "リコも きたいって！ いい？", [
      ["Yes! Of course!", "うん！ もちろん！", "Yay! Three friends!", "やった！ ともだち 3にん！"],
      ["Yes! Let's all go!", "うん！ みんなで いこう！", "Great! It will be so fun!", "よかった！ すごく たのしく なるね！"],
    ]),
    T("What time should we meet?", "なんじに あう？", [
      ["At nine o'clock.", "9じ。", "Nine! Don't be late!", "9じ！ おくれないでね！"],
      ["At ten o'clock.", "10じ。", "Ten! OK!", "10じ！ わかった！"],
    ]),
  ], ["This weekend is going to be so much fun!", "こんどの しゅうまつは すごく たのしく なるね！"]),

  L(508, "kiko", [
    T("Let's write notes to our future selves! How do we start?", "みらいの じぶんに メモを かこう！ どう はじめる？", [
      ["Dear future me, hello!", "みらいの わたしへ、こんにちは！", "Perfect! A great start!", "ばっちり！ いい はじまり！"],
      ["Dear future me, how are you?", "みらいの わたしへ、げんき？", "Ha ha! Very friendly!", "あはは！ なかよし みたい！"],
    ]),
    T("What will you do from now on?", "これから なにを する？", [
      ["I will keep studying English.", "えいごの べんきょうを つづけます。", "Great! You can do it!", "いいね！ きみなら できる！"],
      ["I will play soccer every day.", "まいにち サッカーを します。", "Wow! You'll be so strong!", "わあ！ すごく つよく なるね！"],
      ["I will 〇〇.", "〇〇 します。", "What a great promise!", "すてきな やくそく！"],
    ]),
    T("What do you hope for future you?", "みらいの じぶんに どんな ことを ねがう？", [
      ["I hope you are happy.", "あなたが しあわせ だと いいな。", "That's so sweet!", "とても やさしいね！"],
      ["I hope you have a dog.", "あなたが いぬを かって いると いいな。", "Ha ha! A cute dog!", "あはは！ かわいい いぬ！"],
    ]),
    T("Now ask future you a question!", "こんどは みらいの じぶんに しつもん して！", [
      ["Are you still drawing?", "まだ えを かいてる？", "Good question! Future you will know!", "いい しつもん！ みらいの きみが しってるね！"],
      ["Are you still playing soccer?", "まだ サッカーを してる？", "Ha ha! Let's find out someday!", "あはは！ いつか わかるね！"],
    ]),
    T("Here's my note. Dear future me, I will keep drawing. Are you a picture book artist now? What do you think?", "わたしの メモ だよ。みらいの わたしへ、えを かきつづけます。いまは えほん さっか ですか？ どう おもう？", [
      ["I think you are!", "きっと そう だよ！", "Thank you! I hope so!", "ありがとう！ そう だと いいな！"],
      ["Yes! I'm sure!", "うん！ ぜったい！", "Yay! Thanks!", "やった！ ありがとう！"],
    ]),
  ], ["Let's put our notes in the time capsule!", "メモを タイムカプセルに いれよう！"]),

  L(509, "riko", [
    T("This is our last night here. Ask me about the sky!", "ここで すごす さいごの よる だね。そらの ことを きいて！", [
      ["Will it be clear tonight?", "こんや はれるかな？", "I think it will! There are no clouds!", "はれると おもう！ くもが ないもん！"],
      ["Will it rain tonight?", "こんや あめ ふるかな？", "I don't think so! The sky is clear!", "ふらないと おもう！ そらが はれてるもん！"],
    ]),
    T("What are you going to do tonight?", "こんや なにを するの？", [
      ["I'm going to find the Sleepy Bear!", "ねむい くまを さがすよ！", "Good idea! Let's find it together!", "いい かんがえ！ いっしょに さがそう！"],
      ["I'm going to look for shooting stars!", "ながれぼしを さがすよ！", "Me too! Let's make wishes!", "わたしも！ おねがい しようね！"],
    ]),
    T("Look! There's the Sleepy Bear! Can you see it?", "みて！ ねむい くまが いる！ みえる？", [
      ["Yes! I can see it!", "うん！ みえる！", "Yay! It's sleeping so well!", "やった！ ぐっすり ねてるね！"],
      ["Yes! It's in the north!", "うん！ きたに いる！", "Yes! Right there, sleeping!", "そう！ あそこで ねてるね！"],
    ]),
    T("We're going to leave soon. What will you miss?", "もうすぐ ここを はなれるね。なにが さびしく なる？", [
      ["I'll miss the observatory.", "てんもんだいと おわかれ するのが さびしいな。", "Me too. It's a special place.", "わたしも。とくべつな ばしょ だもんね。"],
      ["I'll miss the stars here.", "ここの ほしと おわかれ するのが さびしいな。", "Me too. They're so bright here.", "わたしも。ここの ほしは とても あかるいもんね。"],
      ["I'll miss 〇〇.", "〇〇 と おわかれ するのが さびしいな。", "I understand.", "わかるよ。"],
    ]),
    T("Let's take a picture together! Will you smile?", "いっしょに しゃしんを とろう！ わらって くれる？", [
      ["Yes! I'll smile big!", "うん！ にっこり わらうよ！", "Click! What a nice picture!", "カシャ！ いい しゃしん！"],
      ["Sure! I'll make a funny face!", "いいよ！ おもしろい かおを するね！", "Ha ha! Click!", "あはは！ カシャ！"],
    ]),
    T("Let's remember this place forever. Are you going to come back someday?", "この ばしょを ずっと おぼえて いようね。いつか また くる？", [
      ["Yes! I'll come back someday!", "うん！ いつか また くるよ！", "Me too! Let's come together!", "わたしも！ いっしょに こようね！"],
      ["Yes, I am! I'm going to bring my family.", "うん、くるよ！ かぞくを つれて くるね。", "Wow! They'll love it!", "わあ！ きっと よろこぶよ！"],
    ]),
  ], ["Good night, stars! We'll never forget you!", "おやすみ、ほしたち！ ずっと わすれないよ！"]),

  L(510, "birimo", [
    T("Welcome to our star show! Can you say hello to everyone?", "ほしぞら ショーへ ようこそ！ みんなに あいさつ して くれる？", [
      ["Sure! Hello, everyone!", "いいよ！ みなさん、こんにちは！", "Great! Nice and loud!", "いいね！ おおきな こえ！"],
      ["OK! Welcome to our show!", "いいよ！ わたしたちの ショーへ ようこそ！", "Great! Everyone is smiling!", "いいね！ みんな にこにこ してる！"],
    ]),
    T("What are we going to show them tonight?", "こんや みんなに なにを みせるの？", [
      ["We're going to show you the night sky.", "よぞらを おみせ します。", "Yes! Look up, everyone!", "そう！ みんな、うえを みて！"],
      ["We're going to show you our constellations!", "わたしたちの せいざを おみせ します！", "Yes! Kiko's star cat, too!", "そう！ キコの ネコの せいざも！"],
    ]),
    T("Here's the Sleepy Bear! Can you tell its story?", "ねむい くま だよ！ おはなしを して くれる？", [
      ["Sure! Long ago, a little bear climbed up to the sky.", "いいよ！ むかし、ちいさな くまが そらに のぼりました。", "Yes! And it fell asleep up there!", "そう！ そして そこで ねむっちゃったんだ！"],
      ["OK! A little bear fell asleep in the sky.", "いいよ！ ちいさな くまが そらで ねむりました。", "Yes! That's why it's the Sleepy Bear!", "そう！ だから ねむい くま なんだ！"],
    ]),
    T("What will happen in the future? What do you think?", "みらいは どう なるかな？ どう おもう？", [
      ["I think robots will help us.", "ロボットが てつだって くれると おもう。", "Me too! Robot friends!", "ぼくも！ ロボットの ともだち！"],
      ["I think people will live on Mars.", "ひとが かせいに すむと おもう。", "Wow! A house on Mars!", "わあ！ かせいの いえ！"],
    ]),
    T("Why do you think so?", "どうして そう おもうの？", [
      ["Because science is amazing!", "かがくは すごい から！", "Yes! It really is!", "うん！ ほんとうに すごい！"],
      ["Because people are smart!", "ひとは かしこい から！", "Ha ha! That's true!", "あはは！ そのとおり！"],
    ]),
    T("Now let's end the show together! What's our big dream?", "さあ、いっしょに ショーを おわろう！ ぼくたちの おおきな ゆめは？", [
      ["Someday we will travel to the stars!", "いつか ほしへ たびを するよ！", "Yes! To the stars!", "そう！ ほしへ！"],
      ["Someday we will go to the moon!", "いつか つきへ いくよ！", "Yes! Let's go together!", "そう！ いっしょに いこう！"],
    ]),
  ], ["Hooray! What a wonderful star show!", "やったー！ すばらしい ほしぞら ショー！"]),
];
