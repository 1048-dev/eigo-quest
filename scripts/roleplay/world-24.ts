/**
 * run20 A: ワールド24（L691〜720・くもの うえの てつどう）の ロールプレイ だいほん。
 * しょう4（4〜6 ターン）。ほとんど 5 ターン、ふりかえり・はっぴょうの L695・L700・L705・L710・L715・L719・L720 と
 * やくを かわる L692・L709 は 6 ターン。
 * あいての セリフの あとに こどもが こたえ、あいては その こたえに はんのう する。
 * にほんごは ひらがな・カタカナ だけ（ワールド1〜22 と そろえる）。
 */
import { L, T, type LessonRolePlay } from "./helpers";

export const WORLD_24: LessonRolePlay[] = [
  L(691, "kiko", [
    T("Wow! There's a station on the roof! Look at that train! What kind of train is it?", "わあ！ おくじょうに えきが ある！ あの れっしゃを みて！ どんな れっしゃ なの？", [
      ["This train runs above the clouds!", "この れっしゃは くもの うえを はしるんだよ！", "Above the clouds? Amazing!", "くもの うえ？ すごい！"],
      ["It's a cloud train. It floats in the sky!", "くもの れっしゃ だよ。そらに うかんで いるの！", "In the sky? Wow!", "そらに？ わあ！"],
    ]),
    T("Where does this train go?", "この れっしゃは どこへ いくの？", [
      ["It stops at Cloud Junction first.", "さいしょは クラウド・ジャンクションに とまるよ。", "Cloud Junction! I can't wait!", "クラウド・ジャンクション！ たのしみ！"],
      ["The first stop is Cloud Junction. It's on the ticket!", "さいしょの えきは クラウド・ジャンクション。きっぷに かいて あるよ！", "Oh, I see it on my ticket, too!", "あ、わたしの きっぷにも かいて ある！"],
    ]),
    T("Listen! The bell is ringing! What does the conductor say?", "きいて！ ベルが なってる！ しゃしょうさんは なんて いってる？", [
      ["All aboard! The train is leaving.", "ごじょうしゃ ください！ れっしゃが でますよ。", "Oh! We have to get on now!", "あっ！ もう のらなくちゃ！"],
      ["The train is moving soon! Hurry up!", "れっしゃが もうすぐ うごくよ！ いそいで！", "OK! Let's jump on!", "うん！ とびのろう！"],
    ]),
    T("We're on the train! It's so crowded. What should we do now?", "れっしゃに のれた！ すごく こんでるね。これから どう する？", [
      ["Let's find our seats.", "じぶんたちの せきを さがそう。", "OK! Look, two seats by the window!", "うん！ みて、まどの そばに せきが 2つ！"],
      ["We can sit over there!", "あそこに すわれるよ！", "Yes! Two seats by the window!", "ほんとだ！ まどの そばに せきが 2つ！"],
    ]),
    T("Here we are! Look out the window! What can you see?", "すわれた！ まどの そとを みて！ なにが みえる？", [
      ["I can see clouds below us!", "したに くもが みえる！", "It's like a white sea!", "しろい うみ みたい！"],
      ["I can see the lab roof! It's so small now!", "けんきゅうじょの おくじょうが みえる！ もう すごく ちいさい！", "We're so high up!", "すごく たかい ところに いるんだね！"],
      ["I can see 〇〇!", "〇〇 が みえる！", "Oh, I see it, too!", "あ、わたしにも みえる！"],
    ]),
  ], ["What a wonderful train ride!", "すてきな れっしゃの たび だね！"]),

  L(692, "birimo", [
    T("Let's pretend I'm a ticket clerk at Cloud Junction. Hello! How can I help you?", "ぼくが クラウド・ジャンクションの えきいんさんって ことに しよう。こんにちは！ どう しましたか？", [
      ["A ticket to Star Station, please.", "スター・ステーションまで きっぷを 1まい ください。", "Star Station. Sure!", "スター・ステーション ですね。わかりました！"],
      ["Hi! I want to go to Star Station.", "こんにちは！ スター・ステーションに いきたいです。", "Star Station. Sure!", "スター・ステーション ですね。わかりました！"],
    ]),
    T("How many tickets do you need?", "きっぷは なんまい いりますか？", [
      ["One ticket, please.", "1まい ください。", "OK, one ticket.", "はい、1まい ですね。"],
      ["Just one. It's for me.", "1まい だけ。わたしの ぶん です。", "OK, one ticket for you.", "はい、あなたの ぶんを 1まい ですね。"],
    ]),
    T("When do you want to go?", "いつ いきたい ですか？", [
      ["Today, please. How much is it?", "きょう です。いくら ですか？", "It's eight coins. But children pay half!", "コイン 8まい です。でも こどもは はんぶん！"],
      ["Right now! How much is it?", "いますぐ です！ いくら ですか？", "Eight coins. But children pay half!", "コイン 8まい。でも こどもは はんぶん！"],
    ]),
    T("So it's four coins for you!", "だから あなたは コイン 4まい です！", [
      ["Here are four coins.", "はい、コイン 4まい です。", "Thank you! Here's your ticket.", "ありがとう ございます！ はい、きっぷ です。"],
      ["Sure! Here's the money.", "はい！ おかね です。", "Thank you! Here's your ticket.", "ありがとう ございます！ はい、きっぷ です。"],
    ]),
    T("Now let's switch! You're the clerk. How much is a ticket to Star Station?", "こんどは こうたい しよう！ きみが えきいんさん。スター・ステーションまで いくら ですか？", [
      ["It's eight coins.", "コイン 8まい です。", "Eight coins? But I'm a child!", "8まい？ でも ぼく、こども だよ！"],
      ["Adults pay eight. Children pay four.", "おとなは 8まい。こどもは 4まい です。", "I'm a child! So I pay half.", "ぼくは こども！ だから はんぶん だね。"],
    ]),
    T("Here are four coins! Can I have my ticket?", "はい、コイン 4まい！ きっぷを もらえますか？", [
      ["Thank you! Here you are. Have a nice trip!", "ありがとう ございます！ はい、どうぞ。よい たびを！", "Thanks! I'm so excited!", "ありがとう！ すごく わくわく する！"],
      ["Here's your ticket. Enjoy Star Station!", "はい、きっぷ です。スター・ステーションを たのしんで！", "Thanks! I will!", "ありがとう！ たのしむね！"],
    ]),
  ], ["You're a great ticket clerk!", "きみは すてきな えきいんさん だね！"]),

  L(693, "haru", [
    T("Let's pretend I'm a ticket clerk. Next, please! How can I help you?", "ぼくが えきいんさんって ことに しよう。つぎの かた、どうぞ！ どう しましたか？", [
      ["A ticket to Moon Lake, please.", "ムーン・レイクまで きっぷを 1まい ください。", "Moon Lake. OK!", "ムーン・レイク ですね。わかりました！"],
      ["I'd like to go to Moon Lake.", "ムーン・レイクに いきたいです。", "Moon Lake. OK!", "ムーン・レイク ですね。わかりました！"],
    ]),
    T("One way or round trip?", "かたみち ですか？ おうふく ですか？", [
      ["Round trip, please.", "おうふくで おねがいします。", "Round trip. Sure!", "おうふく ですね。わかりました！"],
      ["One way, please.", "かたみちで おねがいします。", "One way. Sure!", "かたみち ですね。わかりました！"],
    ]),
    T("By the way, can you tell me what round trip means?", "ところで、おうふくって どういう いみか いえる？", [
      ["Sure! Round trip means you go there and come back.", "いいよ！ おうふくは いって、もどって くる ことだよ。", "That's right!", "そのとおり！"],
      ["Yes! You go to a place and come back home.", "うん！ ある ところへ いって、いえに もどって くるの。", "Yes, exactly!", "うん、そのとおり！"],
    ]),
    T("Now let's switch! You're the clerk, and I'm a traveler. A ticket to Moon Lake, please!", "こんどは こうたい しよう！ きみが えきいんさんで、ぼくが おきゃくさん。ムーン・レイクまで 1まい ください！", [
      ["One way or round trip?", "かたみち ですか？ おうふく ですか？", "Round trip, please! I want to come back.", "おうふくで おねがいします！ もどって きたいので。"],
      ["Sure! Do you want to come back?", "はい！ もどって きますか？", "Yes! A round-trip ticket, please.", "はい！ おうふくの きっぷを ください。"],
    ]),
    T("Let's switch back! I'm the clerk again. Your whole group is here now. How many tickets do you need?", "また こうたい！ ぼくが えきいんさんに もどるね。グループの みんなが きたね。きっぷは なんまい いりますか？", [
      ["Five one-way tickets to Star Station, please.", "スター・ステーションまで かたみちの きっぷを 5まい ください。", "Five tickets. Here you are!", "5まい ですね。はい、どうぞ！"],
      ["We need five one-way tickets, please.", "かたみちの きっぷを 5まい おねがいします。", "Five one-way tickets. Here you are!", "かたみちで 5まい ですね。はい、どうぞ！"],
    ]),
  ], ["Thank you! Have a great trip!", "ありがとう ございました！ よい たびを！"]),

  L(694, "riko", [
    T("Let's pretend I'm the station staff. Hello! Where are you going today?", "わたしが えきいんさんって ことに しよう。こんにちは！ きょうは どこへ いきますか？", [
      ["We're going to Star Station. Our train is at 10:15.", "スター・ステーションに いきます。れっしゃは 10じ15ふん です。", "Star Station. I see.", "スター・ステーション ですね。なるほど。"],
      ["To Star Station. The train leaves at 10:15.", "スター・ステーションまで。れっしゃは 10じ15ふんに でます。", "The 10:15 train. I see.", "10じ15ふんの れっしゃ ですね。なるほど。"],
    ]),
    T("What do you want to know?", "なにが しりたい ですか？", [
      ["Which platform does the train leave from?", "その れっしゃは なんばんせんから でますか？", "The Cloud Express leaves from platform 3.", "クラウド・エクスプレスは 3ばんせんから でます。"],
      ["Where is the Cloud Express?", "クラウド・エクスプレスは どこ ですか？", "The Cloud Express leaves from platform 3.", "クラウド・エクスプレスは 3ばんせんから でます。"],
    ]),
    T("It's up the stairs!", "かいだんを のぼった ところ です！", [
      ["It leaves from platform 3. Thank you!", "3ばんせんから でるんですね。ありがとう！", "You're welcome!", "どういたしまして！"],
      ["Up the stairs. Got it!", "かいだんを のぼるんですね。わかりました！", "Yes, that's right!", "はい、そのとおり です！"],
    ]),
    T("Now you're on the platform. But there are two trains here! Ask me to check!", "ホームに ついたね。でも れっしゃが 2つ ある！ わたしに たしかめて！", [
      ["Is this the right platform for Star Station?", "ここは スター・ステーションへ いく ホームで あって いますか？", "Yes, it is! The Cloud Express is on this side.", "はい、あって います！ クラウド・エクスプレスは こちらがわ です。"],
      ["Excuse me. Is this the train to Star Station?", "すみません。これは スター・ステーションへ いく れっしゃ ですか？", "Yes, it is! This is the Cloud Express.", "はい、そう です！ これが クラウド・エクスプレス です。"],
    ]),
    T("Always check the board, too. What does the board say?", "あんないばんも いつも みてね。あんないばんには なんて かいて ある？", [
      ["It says Cloud Express, 10:15, platform 3.", "クラウド・エクスプレス、10じ15ふん、3ばんせん って かいて あるよ。", "Perfect! You're ready to go!", "ばっちり！ これで じゅんび OK！"],
      ["It leaves from platform 3 at 10:15!", "10じ15ふんに 3ばんせんから でる！", "Right! Now you know for sure!", "そのとおり！ これで あんしん だね！"],
    ]),
  ], ["Have a nice trip on the Cloud Express!", "クラウド・エクスプレスで よい たびを！"]),

  L(695, "kiko", [
    T("Let's pretend I'm a traveler, and you're the station staff. Here I come! Say hello!", "わたしが りょこうしゃで、きみが えきの あんないがかりって ことに しよう。いくよ！ あいさつ して！", [
      ["Welcome to Cloud Junction! How can I help you?", "クラウド・ジャンクションへ ようこそ！ どう しましたか？", "Hi! I have a question.", "こんにちは！ ききたい ことが あるの。"],
      ["Hello! Welcome! Can I help you?", "こんにちは！ ようこそ！ なにか おこまり ですか？", "Hi! Yes, I have a question.", "こんにちは！ はい、ききたい ことが あるの。"],
    ]),
    T("When does the next train to Star Station leave?", "スター・ステーションへ いく つぎの れっしゃは いつ でますか？", [
      ["The next train leaves at 10:15 from platform 3.", "つぎの れっしゃは 10じ15ふんに 3ばんせんから でます。", "10:15, platform 3. Thank you!", "10じ15ふん、3ばんせん ですね。ありがとう！"],
      ["It leaves at 10:15. It's on platform 3.", "10じ15ふんに でます。3ばんせん です。", "Platform 3 at 10:15. Thank you!", "3ばんせんで 10じ15ふん ですね。ありがとう！"],
    ]),
    T("And the train to Rainbow Falls? Which platform?", "それと、レインボー・フォールズへ いく れっしゃは？ なんばんせん？", [
      ["It leaves from platform 5 at 10:30.", "10じ30ぷんに 5ばんせんから でます。", "Platform 5. Got it!", "5ばんせん ですね。わかりました！"],
      ["Platform 5. It leaves at 10:30.", "5ばんせん です。10じ30ぷんに でます。", "10:30. Got it!", "10じ30ぷん ですね。わかりました！"],
    ]),
    T("Now let's switch! I'm the station staff. Welcome! How can I help you?", "こんどは こうたい しよう！ わたしが あんないがかり。ようこそ！ どう しましたか？", [
      ["Excuse me. When does the next train to Star Station leave?", "すみません。スター・ステーションへ いく つぎの れっしゃは いつ でますか？", "It leaves at 10:15 from platform 3.", "10じ15ふんに 3ばんせんから でます。"],
      ["Excuse me. Which platform is the train to Rainbow Falls?", "すみません。レインボー・フォールズへ いく れっしゃは なんばんせん ですか？", "Platform 5! It leaves at 10:30.", "5ばんせん です！ 10じ30ぷんに でます。"],
    ]),
    T("Do you have any other questions?", "ほかに しつもんは ありますか？", [
      ["No, that's all. Thank you!", "いいえ、それだけ です。ありがとう！", "You're welcome!", "どういたしまして！"],
      ["Yes. Where can I buy a snack?", "はい。おやつは どこで かえますか？", "There's a shop next to platform 3!", "3ばんせんの よこに おみせが あります！"],
    ]),
    T("Let's switch back! I'm a traveler again. Excuse me! Is this Cloud Junction?", "また こうたい！ わたしが りょこうしゃに もどるね。すみません！ ここは クラウド・ジャンクション ですか？", [
      ["Yes, it is! Welcome to Cloud Junction! How can I help you?", "はい、そう です！ クラウド・ジャンクションへ ようこそ！ どう しましたか？", "You sound like real station staff!", "ほんものの あんないがかりさん みたい！"],
      ["Yes! This is Cloud Junction. Do you need help?", "はい！ ここは クラウド・ジャンクション です。おてつだい しましょうか？", "Wow! You sound like real station staff!", "わあ！ ほんものの あんないがかりさん みたい！"],
    ]),
  ], ["Thank you for your help! You're a great station helper!", "たすけて くれて ありがとう！ きみは すてきな あんないがかり だね！"]),

  L(696, "birimo", [
    T("Look at this magazine! The Rainbow Train runs only once a month. Ask me something about it!", "この ざっしを みて！ にじいろの れっしゃは 1かげつに 1かい しか はしらないんだって。この れっしゃの こと、ぼくに なにか きいて！", [
      ["Have you ever seen a rainbow train?", "にじいろの れっしゃを みた ことが ある？", "No, never! It only runs once a month.", "ううん、いちども ない！ 1かげつに 1かい だけ だもん。"],
      ["Is it really rainbow colored?", "ほんとうに にじいろ なの？", "Yes! It has seven colors!", "うん！ 7しょくも あるんだ！"],
    ]),
    T("What about you? Have you ever seen a rainbow train?", "きみは どう？ にじいろの れっしゃを みた ことが ある？", [
      ["No, I haven't. I want to see it!", "ううん、ない。みて みたい！", "Me too! Let's watch out the window!", "ぼくも！ まどの そとを みて いよう！"],
      ["Yes, I have. I saw it two years ago.", "うん、あるよ。2ねん まえに みたの。", "Two years ago? Wow, lucky you!", "2ねん まえ？ わあ、いいなあ！"],
    ]),
    T("Have you ever seen Mount Fuji?", "ふじさんを みた ことは ある？", [
      ["Yes, I have! I saw it last summer.", "うん、あるよ！ この まえの なつに みたの。", "Last summer! How lucky!", "この まえの なつ！ ラッキー だね！"],
      ["No, I haven't. I want to see it!", "ううん、ない。みて みたい！", "I hope you see it soon!", "はやく みられると いいね！"],
    ]),
    T("Now ask me about something else!", "こんどは ほかの ことを ぼくに きいて！", [
      ["Have you ever seen a shooting star?", "ながれぼしを みた ことが ある？", "Yes, I have! It was so pretty!", "うん、あるよ！ すごく きれい だった！"],
      ["Have you ever seen a whale?", "クジラを みた ことが ある？", "No, I haven't. I want to see one!", "ううん、ない。みて みたいな！"],
      ["Have you ever seen 〇〇?", "〇〇 を みた ことが ある？", "Good question! Let me think!", "いい しつもん！ かんがえさせて！"],
    ]),
    T("Wait! Look out the window! What's that?", "まって！ まどの そとを みて！ あれは なに？", [
      ["It's the Rainbow Train! Seven colors!", "にじいろの れっしゃ だ！ 7しょく ある！", "Yes! We're so lucky!", "ほんとだ！ すごく ラッキー！"],
      ["It's a rainbow train! So beautiful!", "にじいろの れっしゃ！ すごく きれい！", "So beautiful! I can't believe it!", "すごく きれい！ しんじられない！"],
    ]),
  ], ["Now we've seen the Rainbow Train together!", "これで いっしょに にじいろの れっしゃを みたね！"]),

  L(697, "haru", [
    T("Have you ever been to Hokkaido? I haven't!", "ほっかいどうに いった ことが ある？ ぼくは ないんだ！", [
      ["Yes! I've been to Hokkaido.", "うん！ ほっかいどうに いった ことが あるよ。", "Really? Wow!", "ほんと？ わあ！"],
      ["No, but I've been to Okinawa.", "ううん、でも おきなわには いった ことが あるよ。", "Okinawa? Wow!", "おきなわ？ わあ！"],
    ]),
    T("When did you go?", "いつ いったの？", [
      ["I went there last winter.", "この まえの ふゆに いったよ。", "Last winter! Cool.", "この まえの ふゆ！ いいね。"],
      ["I went there last summer.", "この まえの なつに いったよ。", "Last summer! Nice.", "この まえの なつ！ いいね。"],
    ]),
    T("How was it?", "どう だった？", [
      ["It was really cold, but fun!", "すごく さむかった けど、たのしかった！", "Cold but fun! I love snow!", "さむいけど たのしい！ ぼく、ゆきが だいすき！"],
      ["It was really hot, but fun!", "すごく あつかった けど、たのしかった！", "Hot but fun! I love summer!", "あついけど たのしい！ ぼく、なつが だいすき！"],
    ]),
    T("I've been to Kyoto! Ask me a question!", "ぼくは きょうとに いった ことが あるよ！ ぼくに しつもん して！", [
      ["When did you go?", "いつ いったの？", "I went there last spring!", "この まえの はるに いったよ！"],
      ["How was it?", "どう だった？", "It was beautiful! I saw a lot of old temples.", "きれい だった！ ふるい おてらを たくさん みたよ。"],
    ]),
    T("Where do you want to go next?", "つぎは どこに いきたい？", [
      ["I want to go to Hokkaido. I want to make a snowman there!", "ほっかいどうに いきたい。そこで ゆきだるまを つくりたい！", "A snowman! Fun!", "ゆきだるま！ たのしそう！"],
      ["I want to go to Okinawa. I want to swim in the sea!", "おきなわに いきたい。うみで およぎたい！", "Swimming in the sea! Nice!", "うみで すいえい！ いいね！"],
      ["I want to go to 〇〇. I want to see everything there!", "〇〇 に いきたい。そこで ぜんぶ みて みたい！", "That sounds great!", "すごく よさそう！"],
    ]),
  ], ["Let's share more travel stories later!", "また たびの はなしを しようね！"]),

  L(698, "kiko", [
    T("Let's pretend I'm the cart seller. Snacks! Drinks! Cloud buns! Look at my cart!", "わたしが しゃないはんばいの うりこさんって ことに しよう。おやつ！ のみもの！ くもパン！ わたしの カートを みて！", [
      ["What's this? It looks like a little cloud.", "これ なに？ ちいさな くもみたい。", "It's a cloud bun! It's soft and sweet.", "くもパン だよ！ ふわふわで あまいの。"],
      ["What's this? It's so round!", "これ なに？ すごく まるい！", "It's a cloud bun! It's soft and sweet.", "くもパン だよ！ ふわふわで あまいの。"],
    ]),
    T("Have you ever eaten one?", "たべた ことは ある？", [
      ["I've never eaten it. Is it good?", "たべた ことが ないよ。おいしい？", "Yes! It's delicious!", "うん！ とっても おいしいよ！"],
      ["No, I haven't. Is it sweet?", "ううん、ない。あまいの？", "Yes! Very sweet!", "うん！ とっても あまいよ！"],
    ]),
    T("Have you ever tried thunder chips? They're spicy!", "かみなりチップスを たべて みた ことは ある？ からいよ！", [
      ["No, never. Are they very spicy?", "ううん、いちども ない。すごく からいの？", "Yes! Super spicy!", "うん！ ものすごく からいよ！"],
      ["Yes, I have! I love spicy snacks!", "うん、あるよ！ からい おやつ だいすき！", "Wow! You're brave!", "わあ！ ゆうき あるね！"],
    ]),
    T("So, what do you want? A cloud bun or thunder chips?", "それで、どれに する？ くもパン？ かみなりチップス？", [
      ["A cloud bun, please!", "くもパンを ください！", "Here you are! Enjoy!", "はい、どうぞ！ めしあがれ！"],
      ["Thunder chips, please!", "かみなりチップスを ください！", "Here you are! Be careful!", "はい、どうぞ！ きを つけてね！"],
    ]),
    T("Now let's switch! You're the seller. I'm a traveler. What's this?", "こんどは こうたい しよう！ きみが うりこさん。わたしは りょこうしゃ。これ なに？", [
      ["It's a cloud bun. It's soft and sweet.", "くもパン です。ふわふわで あまいですよ。", "I've never eaten it. I'll try one!", "たべた ことが ないの。1つ ためして みる！"],
      ["It's a cloud cookie! It's crunchy.", "くもクッキー です！ サクサク ですよ。", "Cookies! They look good!", "クッキー！ おいしそう！"],
    ]),
    T("What else do you have?", "ほかには なにが ある？", [
      ["Have you ever tried thunder chips?", "かみなりチップスを たべて みた ことは ありますか？", "No, never! I'll try them, too!", "ううん、いちども ない！ それも ためして みる！"],
      ["We have orange juice, too!", "オレンジジュースも ありますよ！", "Orange juice! One, please!", "オレンジジュース！ 1つ ください！"],
    ]),
  ], ["Snacks on a train are the best!", "れっしゃの なかで たべる おやつって さいこう！"]),

  L(699, "kiko", [
    T("The conductor has crossed the Cloud Bridge more than a thousand times! Have you ridden this train before?", "しゃしょうさんは クラウド・ブリッジを 1000かい いじょう わたったんだって！ きみは この れっしゃに のった こと ある？", [
      ["Yes! I've ridden this train once. Today!", "うん！ この れっしゃには 1かい のった ことが あるよ。きょう！", "Ha ha! Me too! Just today!", "あはは！ わたしも！ きょう だけ！"],
      ["No! This is my first ride!", "ううん！ これが はじめて！", "Me too! My first ride!", "わたしも！ はじめて のったよ！"],
    ]),
    T("How many times have you been to the sea?", "うみには なんかい いった ことが ある？", [
      ["Many times! Maybe ten times!", "なんかいも！ たぶん 10かいくらい！", "Ten times! You must love the sea!", "10かい！ うみが だいすき なんだね！"],
      ["Just one time. I want to go again!", "1かい だけ。また いきたい！", "I hope you can go again soon!", "また すぐ いけると いいね！"],
    ]),
    T("I've been to Okinawa once. Have you ever been to Okinawa?", "わたしは おきなわに 1かい いった ことが あるよ。きみは おきなわに いった ことが ある？", [
      ["Yes! I've been there twice.", "うん！ 2かい いった ことが あるよ。", "Twice! Lucky you!", "2かい！ いいなあ！"],
      ["No, I haven't. But I want to go!", "ううん、ない。でも いって みたい！", "I hope you can go someday!", "いつか いけると いいね！"],
    ]),
    T("Your turn! Ask me how many times!", "きみの ばん！ わたしに なんかいか きいて！", [
      ["How many times have you been to the sea?", "うみには なんかい いった ことが ある？", "Many times! I go every summer!", "なんかいも！ まいとし なつに いくの！"],
      ["How many times have you seen the Rainbow Train?", "にじいろの れっしゃは なんかい みた ことが ある？", "Just once! It was so pretty!", "1かい だけ！ すごく きれい だった！"],
    ]),
    T("Once, twice, three times! How many times have you eaten ice cream this week?", "1かい、2かい、3かい！ こんしゅう アイスは なんかい たべた？", [
      ["Three times! I love ice cream!", "3かい！ アイス だいすき！", "Three times? Wow!", "3かい？ すごい！"],
      ["Zero times. I want some now!", "0かい。いま たべたい！", "Me too! Let's get some later!", "わたしも！ あとで たべよう！"],
    ]),
  ], ["Counting is fun! Once, twice, three times!", "かぞえるのって たのしいね！ 1かい、2かい、3かい！"]),

  L(700, "birimo", [
    T("Let's play Experience Bingo! Ask me the question in the first box!", "けいけん ビンゴを しよう！ 1つめの マスの しつもんを ぼくに きいて！", [
      ["Have you ever ridden a horse?", "うまに のった ことは ある？", "No, I haven't. Horses are too big for me!", "ううん、ない。うまは ぼくには おおきすぎるよ！"],
      ["Have you ever swum in the sea?", "うみで およいだ ことは ある？", "No, I haven't. I can't swim yet!", "ううん、ない。まだ およげないんだ！"],
    ]),
    T("Now I'll ask you. Have you ever ridden a horse?", "こんどは ぼくが きくね。うまに のった ことは ある？", [
      ["Yes, I have. I rode one at a farm.", "うん、あるよ。ぼくじょうで のったの。", "At a farm! Cool!", "ぼくじょうで！ かっこいい！"],
      ["No, I haven't. I want to try!", "ううん、ない。のって みたい！", "Me too! Someday!", "ぼくも！ いつか のろうね！"],
    ]),
    T("Next box! Ask me another question!", "つぎの マス！ ほかの しつもんを して！", [
      ["Have you ever climbed a mountain?", "やまに のぼった ことは ある？", "Yes, I have! I climbed a big mountain last year.", "うん、あるよ！ きょねん おおきな やまに のぼったんだ。"],
      ["Have you ever eaten a cloud bun?", "くもパンを たべた ことは ある？", "Yes, I have! I ate one on this train!", "うん、あるよ！ この れっしゃで 1つ たべたんだ！"],
    ]),
    T("Ask me more about it!", "その ことを もっと きいて！", [
      ["How was it?", "どう だった？", "It was great! I want to do it again!", "さいこう だった！ また やりたいな！"],
      ["When did you do that?", "それは いつ したの？", "Not long ago! It was so much fun!", "ついこの まえ だよ！ すごく たのしかった！"],
    ]),
    T("Have you ever slept on a train?", "れっしゃで ねた ことは ある？", [
      ["No, I haven't. I want to try it!", "ううん、ない。やって みたい！", "Me too! Maybe tonight!", "ぼくも！ こんや かも！"],
      ["Yes, I have! It was fun!", "うん、あるよ！ たのしかった！", "Lucky you!", "いいなあ！"],
    ]),
    T("Look at your card! Do you have five in a row?", "きみの カードを みて！ 5つ ならんだ？", [
      ["Yes! Bingo! I got five in a row!", "うん！ ビンゴ！ 5つ ならんだよ！", "You did it! Hooray!", "やったね！ ばんざい！"],
      ["No, not yet. Just four in a row.", "ううん、まだ。4つ だけ ならんでる。", "So close! Next time!", "おしい！ つぎは きっと！"],
    ]),
  ], ["Experience Bingo is so fun! Let's play again!", "けいけん ビンゴって すごく たのしいね！ また やろう！"]),

  L(701, "haru", [
    T("Let's pretend I'm the station staff at Sky Harbor. Hello! Do you need help?", "ぼくが スカイ・ハーバーの えきいんさんって ことに しよう。こんにちは！ おこまり ですか？", [
      ["Yes. Excuse me. I'm lost. Could you help me?", "はい。すみません。まいごに なりました。たすけて もらえますか？", "Of course!", "もちろん！"],
      ["Yes, please. I can't find my train.", "はい、おねがいします。のる れっしゃが みつからないんです。", "Don't worry. I can help!", "だいじょうぶ。おてつだい しますよ！"],
    ]),
    T("Where do you want to go?", "どこに いきたい ですか？", [
      ["I want to go to the Rainbow Line. How can I get there?", "レインボー・ラインに いきたいです。どうやって いけますか？", "Go up those stairs. It's platform 12.", "あの かいだんを のぼって ください。12ばんせん です。"],
      ["I want to go to Rainbow Falls. Which train goes there?", "レインボー・フォールズに いきたいです。どの れっしゃが いきますか？", "Take the Rainbow Line on platform 12.", "12ばんせんの レインボー・ラインに のって ください。"],
    ]),
    T("Now let's switch! You're the staff. Excuse me. I'm lost!", "こんどは こうたい しよう！ きみが えきいんさん。すみません。まいごに なりました！", [
      ["Don't worry. Where do you want to go?", "だいじょうぶ ですよ。どこに いきたい ですか？", "I want to go to the Rainbow Line.", "レインボー・ラインに いきたいです。"],
      ["Stay calm. How can I help you?", "おちついて。どう しましたか？", "I can't find the Rainbow Line.", "レインボー・ラインが みつからないんです。"],
    ]),
    T("Let's switch back! I'm the staff again. Here's a quiz! What should you do if you're lost?", "また こうたい！ ぼくが えきいんさんに もどるね。クイズ だよ！ まいごに なったら どう する？", [
      ["If you're lost, stay calm and ask the station staff.", "まいごに なったら、おちついて えきいんさんに きこう。", "That's right!", "そのとおり！"],
      ["Stay calm and go to the information desk.", "おちついて、あんないじょに いく。", "Yes! That's a good idea, too!", "うん！ それも いい かんがえ だね！"],
    ]),
    T("Should you tell strangers your home address?", "しらない ひとに じゅうしょを いう？", [
      ["No! I just say where I want to go.", "いわない！ いきたい ところ だけ いうよ。", "Good! Stay safe!", "いいね！ きを つけようね！"],
      ["No. I only talk to the station staff.", "いわない。えきいんさん だけと はなすよ。", "Good! The staff can help you.", "いいね！ えきいんさんが たすけて くれるよ。"],
    ]),
  ], ["Now you know what to do if you're lost!", "これで まいごに なっても だいじょうぶ だね！"]),

  L(702, "riko", [
    T("Oh no! The doors closed! Our train is leaving!", "たいへん！ ドアが しまった！ わたしたちの れっしゃが いっちゃう！", [
      ["I missed the train! When's the next one?", "のりおくれちゃった！ つぎの れっしゃは いつ？", "Don't worry! There's always another train.", "だいじょうぶ！ つぎの れっしゃが ちゃんと あるよ。"],
      ["Oh no! Wait for us!", "まって！ おいて いかないで！", "Too late! It's gone.", "もう おそい！ いっちゃった。"],
    ]),
    T("Look at the schedule. Trains come every twenty minutes. So when's the next one?", "じこくひょうを みて。れっしゃは 20ぷん ごとに くるよ。じゃあ、つぎの れっしゃは いつ？", [
      ["The next one comes in twenty minutes.", "つぎの れっしゃは 20ぷんごに くるよ。", "Twenty minutes. Not too bad!", "20ぷん。そんなに ながく ないね！"],
      ["In twenty minutes, I think.", "20ぷんご だと おもう。", "Right! Not too long!", "そうだね！ そんなに ながく ないね！"],
    ]),
    T("What should we do for twenty minutes?", "20ぷん、なにを して いようか？", [
      ["Let's wait on the bench.", "ベンチで まとう。", "Good idea! My feet are tired.", "いい かんがえ！ あしが つかれちゃった。"],
      ["Let's eat our snacks!", "おやつを たべよう！", "Yes! I'm hungry!", "うん！ おなか すいた！"],
    ]),
    T("I have some cloud cookies. Do you want one?", "くもクッキーが あるよ。1つ たべる？", [
      ["Yes, please! Thank you!", "うん、ちょうだい！ ありがとう！", "Here you are!", "はい、どうぞ！"],
      ["No, thanks. I'm full.", "ううん、だいじょうぶ。おなか いっぱい。", "OK! Maybe later.", "わかった！ また あとでね。"],
    ]),
    T("Next time, what can we do so we don't miss the train?", "つぎは のりおくれない ように、どう したら いいかな？", [
      ["We can come to the platform early!", "はやめに ホームに くれば いいよ！", "Yes! Early is always better.", "うん！ はやめが いちばん だね。"],
      ["We can check the schedule first!", "さきに じこくひょうを みれば いいよ！", "Yes! Then we won't be late.", "うん！ そう すれば おくれないね。"],
    ]),
  ], ["Look! The next train is coming!", "みて！ つぎの れっしゃが きたよ！"]),

  L(703, "kiko", [
    T("Let's pretend I'm the staff at the lost and found. Hello! How can I help you?", "わたしが わすれもの センターの かかりの ひとって ことに しよう。こんにちは！ どう しましたか？", [
      ["I left my bag on the train.", "れっしゃに かばんを わすれました。", "Oh no! Don't worry. We can find it.", "あらら！ だいじょうぶ。きっと みつかりますよ。"],
      ["I left my umbrella on the train.", "れっしゃに かさを わすれました。", "Oh no! Don't worry. We can find it.", "あらら！ だいじょうぶ。きっと みつかりますよ。"],
    ]),
    T("Which train were you on?", "どの れっしゃに のって いましたか？", [
      ["The 11:20 train to Rainbow Falls.", "11じ20ぷんの レインボー・フォールズいきの れっしゃ です。", "The 11:20 train. OK.", "11じ20ぷんの れっしゃ ですね。わかりました。"],
      ["The train to Moon Lake. It left at noon.", "ムーン・レイクいきの れっしゃ です。おひるに でました。", "The Moon Lake train. OK.", "ムーン・レイクいきの れっしゃ ですね。わかりました。"],
    ]),
    T("Which car were you in?", "なんごうしゃに のって いましたか？", [
      ["I was in car 4.", "4ごうしゃ でした。", "Car 4. I'll call the train now.", "4ごうしゃ ですね。いま れっしゃに でんわ します。"],
      ["I sat near the door. It was the fourth car.", "ドアの ちかくに すわって いました。4ばんめの しゃりょう です。", "The fourth car. I'll call the train now.", "4ばんめの しゃりょう ですね。いま れっしゃに でんわ します。"],
    ]),
    T("Now let's switch! I'm a traveler, and you're my friend. Oh no! I left my hat on the train!", "こんどは こうたい しよう！ わたしが りょこうしゃで、きみは わたしの ともだち。たいへん！ れっしゃに ぼうしを わすれちゃった！", [
      ["Don't worry. Let's go to the lost and found.", "だいじょうぶ。わすれもの センターに いこう。", "OK! Thank you!", "うん！ ありがとう！"],
      ["Oh no! Which train were you on?", "たいへん！ どの れっしゃに のって いたの？", "The 11:20 train to Rainbow Falls!", "11じ20ぷんの レインボー・フォールズいきの れっしゃ！"],
    ]),
    T("Let's switch back! I'm the staff again. Good news! They found something in car 4!", "また こうたい！ わたしが かかりの ひとに もどるね。いい しらせ です！ 4ごうしゃで わすれものが みつかりました！", [
      ["Really? Thank you so much!", "ほんとう ですか？ ほんとうに ありがとう！", "You're welcome! It's coming back on the next train.", "どういたしまして！ つぎの れっしゃで もどって きますよ。"],
      ["Yay! Can I get it today?", "やったあ！ きょう うけとれますか？", "Yes! It's coming back on the next train.", "はい！ つぎの れっしゃで もどって きますよ。"],
    ]),
  ], ["I'm so glad they found it!", "みつかって ほんとうに よかったね！"]),

  L(704, "riko", [
    T("Let's pretend I'm the staff at the lost and found. We found two blue bags. What does your bag look like?", "わたしが わすれもの センターの かかりの ひとって ことに しよう。あおい かばんが 2つ みつかったの。あなたの かばんは どんな かばん？", [
      ["It's a small blue bag with a star on it.", "ほしが ついた ちいさな あおい かばん です。", "A star! Let me check the list.", "ほし ですね！ リストを みて みます。"],
      ["It's a big blue bag with a moon on it.", "つきが ついた おおきな あおい かばん です。", "A moon! Let me check the list.", "つき ですね！ リストを みて みます。"],
    ]),
    T("What's inside your bag?", "かばんの なかには なにが はいって いますか？", [
      ["My notebook and a camera.", "ノートと カメラ です。", "A notebook and a camera. OK!", "ノートと カメラ ですね。わかりました！"],
      ["My lunch box and a picture book.", "おべんとうばこと えほん です。", "A lunch box and a picture book. OK!", "おべんとうばこと えほん ですね。わかりました！"],
    ]),
    T("Here it is. Is this your bag?", "これ ですね。これは あなたの かばん ですか？", [
      ["Yes, it is! Thank you!", "はい、そう です！ ありがとう！", "You're welcome!", "どういたしまして！"],
      ["Yes! That's mine! I'm so happy!", "はい！ わたしのです！ すごく うれしい！", "I'm happy, too!", "わたしも うれしい！"],
    ]),
    T("Now let's switch! You're the staff. I lost my bag! It's small and red!", "こんどは こうたい しよう！ あなたが かかりの ひと。かばんを なくしちゃった！ ちいさくて あかい かばん なの！", [
      ["What's inside?", "なかには なにが はいって いますか？", "My pencil case and a hat!", "ふでばこと ぼうし！"],
      ["Don't worry. Which train were you on?", "だいじょうぶ ですよ。どの れっしゃに のって いましたか？", "The train to Moon Lake!", "ムーン・レイクいきの れっしゃ！"],
    ]),
    T("Did you find it?", "みつかった？", [
      ["Yes! Here it is. Is this your bag?", "はい！ これ です。これは あなたの かばん ですか？", "Yes, it is! Thank you so much!", "うん、そう！ ほんとうに ありがとう！"],
      ["Yes. Is this your bag? It's small and red.", "はい。これは あなたの かばん ですか？ ちいさくて あかいですよ。", "Yes! That's my bag! Thank you!", "うん！ わたしの かばん！ ありがとう！"],
    ]),
  ], ["The lost and found is a great place!", "わすれもの センターって すてきな ところ だね！"]),

  L(705, "haru", [
    T("Let's pretend I'm a traveler at the station. Oh no! Oh no! My train! My ticket!", "ぼくが えきに いる りょこうしゃって ことに しよう。どうしよう！ どうしよう！ れっしゃが！ きっぷが！", [
      ["Are you OK? You look worried.", "だいじょうぶ？ こまって いる みたい だね。", "I lost my ticket! My train leaves soon!", "きっぷを なくしたんだ！ もうすぐ れっしゃが でちゃう！"],
      ["Excuse me. Are you all right?", "すみません。だいじょうぶ ですか？", "No! I lost my ticket! My train leaves soon!", "だいじょうぶ じゃない！ きっぷを なくしたんだ！ もうすぐ れっしゃが でちゃう！"],
    ]),
    T("What should I do?", "どう したら いい？", [
      ["Don't worry. I'll help you.", "しんぱい しないで。わたしが てつだうよ。", "Thank you! You're so kind.", "ありがとう！ やさしいね。"],
      ["Don't worry. Let's look for it together.", "しんぱい しないで。いっしょに さがそう。", "Thank you! You're so kind.", "ありがとう！ やさしいね。"],
    ]),
    T("Where did I put it? I can't find it anywhere!", "どこに いれたかな？ どこにも ない！", [
      ["Let's look in your bag.", "かばんの なかを みて みよう。", "It's not in my bag!", "かばんの なかには ない！"],
      ["Is it in your pocket?", "ポケットの なかに ある？", "It's not in my pocket!", "ポケットには ない！"],
    ]),
    T("Oh no! What can we do now?", "ああ、どう しよう？", [
      ["Let's ask the station staff together.", "いっしょに えきいんさんに きこう。", "Good idea! Thank you!", "いい かんがえ！ ありがとう！"],
      ["Let's go to the information desk together.", "いっしょに あんないじょに いこう。", "OK! Thank you!", "うん！ ありがとう！"],
    ]),
    T("Wait! Look at my hat! Is that my ticket?", "まって！ ぼくの ぼうしを みて！ あれ、ぼくの きっぷ？", [
      ["Yes! Your ticket is in your hat!", "うん！ きっぷが ぼうしの なかに ある！", "There it is! Thank you!", "あった！ ありがとう！"],
      ["Yes, it is! It's on your hat!", "うん、そうだよ！ ぼうしに ついてる！", "There it is! Thank you!", "あった！ ありがとう！"],
    ]),
    T("You're a great helper! How do you feel now?", "きみは すごい おてつだいさん だね！ いま どんな きもち？", [
      ["I'm happy I could help!", "てつだえて うれしい！", "Thanks again! Have a good day!", "ほんとうに ありがとう！ いい 1にちを！"],
      ["I'm glad! Have a nice trip!", "よかった！ よい たびを！", "Thanks! I will!", "ありがとう！ たのしんで くるね！"],
    ]),
  ], ["Helping people is wonderful!", "ひとを たすけるって すてきな ことだね！"]),

  L(706, "riko", [
    T("This car is so crowded. I can't see outside! What should we do?", "この しゃりょう、すごく こんでる。そとが みえない！ どう しよう？", [
      ["Let's go to the observation car.", "てんぼうしゃに いこう。", "Good idea! It has glass walls!", "いい かんがえ！ ガラスの かべ なんだよ！"],
      ["Let's find a window over there!", "あっちで まどを さがそう！", "The windows are full. But the observation car has glass walls!", "まどの ところは いっぱい。でも てんぼうしゃは ガラスの かべ だよ！"],
    ]),
    T("Here we are! The walls are all glass! What do you think?", "ついた！ かべが ぜんぶ ガラス！ どう？", [
      ["What a view! I can see the mountains.", "なんて いい ながめ！ やまが みえる。", "Me too! They're so tall!", "わたしも！ すごく たかいね！"],
      ["What a view! I can see the clouds below us!", "なんて いい ながめ！ したに くもが みえる！", "It's like a sea of clouds!", "くもの うみ みたい！"],
    ]),
    T("Look down there! What's that blue thing?", "したの ほうを みて！ あの あおい ものは なに？", [
      ["It's a lake! What a beautiful lake!", "みずうみ だ！ なんて きれいな みずうみ！", "Yes! It looks like a mirror!", "うん！ かがみ みたい！"],
      ["It's a big lake! It's shining!", "おおきな みずうみ だ！ きらきら してる！", "Yes! It looks like a mirror!", "うん！ かがみ みたい！"],
    ]),
    T("That's Mist Mountain over there. What else can you see?", "あそこが ミスト・マウンテン だよ。ほかに なにが みえる？", [
      ["I can see a green valley!", "みどりの たにが みえる！", "So green and pretty!", "みどりで きれい！"],
      ["I can see a little village!", "ちいさな むらが みえる！", "It looks like a toy village!", "おもちゃの むら みたい！"],
      ["I can see 〇〇!", "〇〇 が みえる！", "Oh, I see it, too!", "あ、わたしにも みえる！"],
    ]),
    T("This view is amazing! I don't want to forget it!", "この ながめ、すごい！ わすれたくない！", [
      ["Let's take a picture of this view!", "この ながめの しゃしんを とろう！", "Good idea! Smile!", "いい かんがえ！ はい、わらって！"],
      ["Let's draw a picture of the lake!", "みずうみの えを かこう！", "Good idea! I have my colored pencils!", "いい かんがえ！ いろえんぴつ もってるよ！"],
    ]),
  ], ["What a wonderful view! I'll remember it forever.", "すてきな ながめ！ ずっと わすれないよ。"]),

  L(707, "kiko", [
    T("I'm a little bored. Is there anything interesting outside?", "ちょっと たいくつ。そとに なにか おもしろい もの ある？", [
      ["Look out the window! There's a castle.", "まどの そとを みて！ おしろが あるよ。", "A castle? I can't see it!", "おしろ？ みえないよ！"],
      ["Look! There's a castle outside!", "みて！ そとに おしろが ある！", "A castle? I can't see it!", "おしろ？ みえないよ！"],
    ]),
    T("Where is it?", "どこに あるの？", [
      ["It's on top of a hill.", "おかの うえに あるよ。", "On top of a hill? Oh, I see it now!", "おかの うえ？ あ、いま みえた！"],
      ["On the left! Look up there!", "ひだりだよ！ あの うえを みて！", "On the left? Oh, I see it now!", "ひだり？ あ、いま みえた！"],
    ]),
    T("What else? Tell me more!", "ほかには？ もっと おしえて！", [
      ["Next to the castle, there's a big waterfall.", "おしろの となりに、おおきな たきが あるよ。", "A big waterfall! So pretty!", "おおきな たき！ すごく きれい！"],
      ["There's a small rainbow under the waterfall.", "たきの したに ちいさな にじが あるよ。", "A rainbow! So pretty!", "にじ！ すごく きれい！"],
    ]),
    T("Is the castle big or small?", "おしろは おおきい？ ちいさい？", [
      ["It's big! It has four towers.", "おおきいよ！ とうが 4つ ある。", "Four towers! Like a fairy tale!", "とうが 4つ！ おとぎばなし みたい！"],
      ["It's small. It looks like a toy!", "ちいさいよ。おもちゃ みたい！", "A toy castle! So cute!", "おもちゃの おしろ！ かわいい！"],
    ]),
    T("What else can you see out the window?", "まどの そとに ほかに なにが みえる？", [
      ["There's a red bridge on the right.", "みぎに あかい はしが あるよ。", "Oh, I see it! It's so long!", "あ、みえた！ すごく ながいね！"],
      ["There are some cows on the hill!", "おかの うえに ウシが いるよ！", "Cows! They look so small from here!", "ウシ！ ここから だと すごく ちいさく みえる！"],
      ["There's 〇〇.", "〇〇 が あるよ。", "Oh, I see it, too!", "あ、わたしにも みえる！"],
    ]),
  ], ["You're great at describing! I can see it all now!", "せつめいが じょうず！ ぜんぶ みえたよ！"]),

  L(708, "birimo", [
    T("Let's pretend I'm a passenger on a crowded train. There's an empty seat next to me! Ask me!", "ぼくが こんだ れっしゃの じょうきゃくって ことに しよう。ぼくの となりの せきが あいてるよ！ きいて みて！", [
      ["Excuse me. Is this seat taken?", "すみません。この せき、だれか すわって いますか？", "No, it isn't. Please sit down.", "いいえ、だれも すわって いませんよ。どうぞ すわって ください。"],
      ["Excuse me. Can I sit here?", "すみません。ここに すわっても いいですか？", "Sure! Go ahead.", "もちろん！ どうぞ。"],
    ]),
    T("Oh, you have a big bag. Where will you put it?", "あ、おおきな かばんを もってるね。どこに おく？", [
      ["Can I put my bag up there?", "かばんを あそこの うえに おいても いいですか？", "Sure. Here, let me help.", "いいですよ。ほら、てつだいますね。"],
      ["I'll put it under the seat.", "せきの したに おきます。", "OK! There's space under the seat.", "うん！ せきの したに すきまが あるね。"],
    ]),
    T("Now let's switch! You're sitting, and I'm the new passenger. Excuse me. Is this seat taken?", "こんどは こうたい しよう！ きみが すわって いて、ぼくが あとから きた じょうきゃく。すみません。この せき、だれか すわって いますか？", [
      ["No, it isn't. Please sit down.", "いいえ、だれも すわって いませんよ。どうぞ すわって ください。", "Thank you!", "ありがとう ございます！"],
      ["No, it's free. Go ahead!", "いいえ、あいて いますよ。どうぞ！", "Thanks a lot!", "どうも ありがとう！"],
    ]),
    T("Can I put my bag up there?", "かばんを あそこの うえに おいても いいですか？", [
      ["Sure. Here, let me help.", "いいですよ。ほら、てつだいますね。", "Thank you so much!", "ほんとうに ありがとう ございます！"],
      ["Of course! The rack is right above you.", "もちろん！ たなは ちょうど うえに ありますよ。", "Oh, I see it! Thanks!", "あ、ほんとだ！ ありがとう！"],
    ]),
    T("Let's switch back! I'm the passenger again. Look! An older man is standing! What can you say?", "また こうたい！ ぼくが じょうきゃくに もどるね。みて！ おじいさんが たって いるよ！ なんて いう？", [
      ["Excuse me. Please take this seat.", "すみません。この せきに どうぞ。", "He's smiling! That was so kind!", "にっこり してるよ！ やさしいね！"],
      ["Excuse me. Would you like to sit here?", "すみません。ここに すわりませんか？", "He's sitting down! That was so kind!", "すわったよ！ やさしいね！"],
    ]),
  ], ["Being kind on the train makes everyone happy!", "れっしゃで やさしく すると、みんなが うれしく なるね！"]),

  L(709, "haru", [
    T("Let's pretend I'm the waiter in the dining car. Welcome! Are you ready to order?", "ぼくが しょくどうしゃの ウェイターって ことに しよう。いらっしゃいませ！ ごちゅうもんは おきまり ですか？", [
      ["Yes. I'll have the sandwich set, please.", "はい。サンドイッチセットに します。", "The sandwich set. Sure!", "サンドイッチセット ですね。かしこまりました！"],
      ["Yes. I'll have the cloud curry, please.", "はい。クラウドカレーに します。", "The cloud curry. Sure!", "クラウドカレー ですね。かしこまりました！"],
    ]),
    T("Would you like something to drink?", "なにか おのみものは いかが ですか？", [
      ["Yes! Orange juice, please.", "はい！ オレンジジュースを ください。", "Orange juice. OK!", "オレンジジュース ですね。わかりました！"],
      ["Yes. Apple juice, please.", "はい。りんごジュースを ください。", "Apple juice. OK!", "りんごジュース ですね。わかりました！"],
    ]),
    T("Anything else?", "ほかに なにか ありますか？", [
      ["Can I have some water, please?", "おみずを もらえますか？", "Of course! Here you are.", "もちろん！ どうぞ。"],
      ["No, thank you. That's all.", "いいえ、けっこう です。それで ぜんぶ です。", "OK! Your food is coming soon.", "わかりました！ もうすぐ おりょうりが きますよ。"],
    ]),
    T("Here's your lunch! How is it?", "おまたせ しました！ おあじは いかが ですか？", [
      ["It's delicious! Thank you!", "とっても おいしい です！ ありがとう！", "I'm glad you like it!", "きに いって もらえて うれしい です！"],
      ["It's really good! I love it!", "すごく おいしい！ だいすき！", "Great! Enjoy the view, too!", "よかった！ けしきも たのしんでね！"],
    ]),
    T("Now let's switch! You're the waiter. I'm a hungry passenger!", "こんどは こうたい しよう！ きみが ウェイター。ぼくは おなかが すいた おきゃくさん！", [
      ["Welcome! Would you like something to drink?", "いらっしゃいませ！ なにか おのみものは いかが ですか？", "Yes! Milk, please.", "はい！ ミルクを ください。"],
      ["Welcome! Are you ready to order?", "いらっしゃいませ！ ごちゅうもんは おきまり ですか？", "Yes! I'll have the curry and the noodles!", "はい！ カレーと めんに します！"],
    ]),
    T("Let's switch back! I'm the waiter again. Would you like some dessert?", "また こうたい！ ぼくが ウェイターに もどるね。デザートは いかが ですか？", [
      ["Yes, please! Can I have some ice cream?", "はい、おねがいします！ アイスクリームを もらえますか？", "Sure! Here you are.", "もちろん！ どうぞ。"],
      ["No, thank you. I'm full!", "いいえ、けっこう です。おなか いっぱい！", "OK! Thank you for coming!", "わかりました！ ありがとう ございました！"],
    ]),
  ], ["Lunch in the dining car is so much fun!", "しょくどうしゃの ランチって すごく たのしいね！"]),

  L(710, "riko", [
    T("Let's pretend I'm a passenger on this train. Hello! Nice day, isn't it?", "わたしが この れっしゃの じょうきゃくって ことに しよう。こんにちは！ いい てんき ですね？", [
      ["Yes, it is! Where are you going?", "はい、そう ですね！ どこへ いくんですか？", "I'm going to the sea. I love fishing!", "うみに いくの。つりが だいすき なの！"],
      ["Hello! It's sunny! Where are you going?", "こんにちは！ はれて いますね！ どこへ いくんですか？", "I'm going to the sea. I love fishing!", "うみに いくの。つりが だいすき なの！"],
    ]),
    T("Ask me one more question!", "もう 1つ しつもん して！", [
      ["Have you ever caught a big fish?", "おおきな さかなを つった ことは ありますか？", "Yes, I have! Last year, I caught a fish as big as me!", "ええ、あるわよ！ きょねん、わたしと おなじくらい おおきな さかなを つったの！"],
      ["Why do you like fishing?", "どうして つりが すき なんですか？", "Because the sea is so beautiful!", "うみが とても きれい だから！"],
    ]),
    T("Oh, my stop is next! I can't wait to go fishing!", "あ、つぎで おりるの！ つりが たのしみ！", [
      ["That sounds fun! Have a nice trip!", "たのしそう！ よい たびを！", "Thank you! You too!", "ありがとう！ あなたもね！"],
      ["Good luck with your fishing! Bye!", "つり、がんばってね！ さようなら！", "Thanks! Bye!", "ありがとう！ さようなら！"],
    ]),
    T("Now let's switch! I'm a kid on the train, and you're the passenger. Hello! Where are you going?", "こんどは こうたい しよう！ わたしが れっしゃに のって いる こどもで、あなたが じょうきゃく。こんにちは！ どこへ いくんですか？", [
      ["I'm going to the sea. I love fishing there!", "うみに いくの。そこで つりを するのが だいすき！", "The sea! That's so cool!", "うみ！ すごく いいね！"],
      ["I'm going to the mountains. I love hiking there!", "やまに いくの。そこで ハイキングを するのが だいすき！", "The mountains! That's so cool!", "やま！ すごく いいね！"],
    ]),
    T("Have you ever been there before?", "まえにも そこへ いった ことは ありますか？", [
      ["Yes, I have! I go every summer.", "うん、あるよ！ まいとし なつに いくの。", "Every summer! Lucky you!", "まいとし なつに！ いいなあ！"],
      ["No, this is my first time!", "ううん、こんかいが はじめて！", "Your first time! How exciting!", "はじめて！ わくわく するね！"],
    ]),
    T("That sounds really fun! Have a nice trip!", "すごく たのしそう！ よい たびを！", [
      ["Thank you! You too!", "ありがとう！ あなたもね！", "Thanks!", "ありがとう！"],
      ["Thanks! Enjoy your trip, too!", "ありがとう！ あなたも たびを たのしんでね！", "I will!", "うん、たのしむね！"],
    ]),
  ], ["Let's switch back! I'm Riko again. That was great train talk!", "もとに もどろう！ わたしは リコに もどるね。すてきな れっしゃの おしゃべり だったね！"]),

  L(711, "kiko", [
    T("Let's look at the route map. We're at Mist Mountain now. Our next stop is Moon Lake! Ask me something!", "ろせんずを みよう。いまは ミスト・マウンテン。つぎの えきは ムーン・レイク！ なにか きいて！", [
      ["How long does it take?", "どのくらい かかるの？", "Good question! Let's look at the map together.", "いい しつもん！ いっしょに ちずを みよう。"],
      ["What time is it now?", "いま なんじ？", "It's four o'clock now.", "いまは 4じ だよ。"],
    ]),
    T("Look at the map. How long does it take to Moon Lake?", "ちずを みて。ムーン・レイクまで どのくらい かかる？", [
      ["It takes two hours.", "2じかん かかるよ。", "Two hours? That's a long time!", "2じかん？ ながいね！"],
      ["About two hours, I think.", "だいたい 2じかん だと おもう。", "Two hours? That's a long time!", "2じかん？ ながいね！"],
    ]),
    T("We're leaving at four. What time will we arrive?", "4じに でるよ。なんじに つく？", [
      ["It takes two hours. We'll arrive at Moon Lake at six.", "2じかん かかるよ。ムーン・レイクには 6じに つくよ。", "Six! Just in time for dinner!", "6じ！ ちょうど ばんごはんの じかん！"],
      ["We'll arrive at six o'clock.", "6じに つくよ。", "Six! Just in time for dinner!", "6じ！ ちょうど ばんごはんの じかん！"],
    ]),
    T("Then we'll take the overnight train to Crystal City. From there, how long does it take to Star Station?", "それから よるの れっしゃで クリスタル・シティへ。そこから スター・ステーションまで どのくらい かかる？", [
      ["It takes about thirty minutes by subway.", "ちかてつで 30ぷん くらい かかるよ。", "Only thirty minutes! That's short!", "たった 30ぷん！ みじかいね！"],
      ["About thirty minutes by subway, I think.", "ちかてつで だいたい 30ぷん だと おもう。", "Only thirty minutes! That's short!", "たった 30ぷん！ みじかいね！"],
    ]),
    T("Now you ask me! Pick a place on the map!", "こんどは きみが きいて！ ちずで ばしょを えらんでね！", [
      ["How long does it take to the Ice Palace?", "こおりの きゅうでんまで どのくらい かかる？", "From Crystal City, it takes ten minutes on foot!", "クリスタル・シティから あるいて 10ぷん だよ！"],
      ["How long does it take to Rainbow Falls?", "レインボー・フォールズまで どのくらい かかる？", "It takes about one hour!", "だいたい 1じかん かかるよ！"],
    ]),
  ], ["Our trip plan is ready! I can't wait!", "たびの けいかくが できた！ たのしみ！"]),

  L(712, "birimo", [
    T("Tonight is special! What are we doing tonight?", "こんやは とくべつ！ こんや なにを するんだっけ？", [
      ["We're taking the overnight train.", "しんだい れっしゃに のるんだよ。", "Yay! I've never slept on a train!", "やったあ！ れっしゃで ねた こと ないんだ！"],
      ["We're sleeping on a train tonight!", "こんやは れっしゃで ねるんだよ！", "Yay! I've never done that!", "やったあ！ はじめて だよ！"],
    ]),
    T("Look! Our room has four beds! Ask me something!", "みて！ へやに ベッドが 4つ ある！ なにか きいて！", [
      ["Which bed is mine?", "どの ベッドが わたしの？", "That one, by the window!", "あれ だよ、まどの そばの！"],
      ["Wow! Is there a ladder?", "わあ！ はしごは ある？", "Yes! It goes up to the top bunk!", "うん！ うえの だんに のぼれるよ！"],
    ]),
    T("Now tell me! Which bed is mine?", "こんどは おしえて！ ぼくの ベッドは どれ？", [
      ["You're on the top bunk.", "きみは うえの だんだよ。", "The top bunk? Yay! I love high places!", "うえの だん？ やったあ！ たかい ところ だいすき！"],
      ["You're on the bottom bunk.", "きみは したの だんだよ。", "The bottom bunk? OK! It's cozy!", "したの だん？ いいよ！ おちつくね！"],
    ]),
    T("The lights go off at nine. What time is it now?", "でんきは 9じに きえるよ。いま なんじ？", [
      ["It's eight thirty. Thirty minutes to go!", "8じ30ぷん。あと 30ぷん！", "Time to get ready for bed!", "ねる じゅんびを しなくちゃ！"],
      ["It's almost nine!", "もうすぐ 9じ だよ！", "Time to brush our teeth!", "はを みがく じかん だ！"],
    ]),
    T("Look out the window! The moon is shining on the lake. Good night!", "まどの そとを みて！ つきが みずうみを てらしてる。おやすみ！", [
      ["Good night! See you in the morning.", "おやすみ！ また あしたの あさね。", "Sleep well!", "ぐっすり ねてね！"],
      ["Good night! Sleep well!", "おやすみ！ ぐっすり ねてね！", "You too!", "きみもね！"],
    ]),
  ], ["Sweet dreams on the overnight train!", "しんだい れっしゃで いい ゆめを！"]),

  L(713, "haru", [
    T("Good morning! We're in Crystal City. I want to go to the museum. How do I get there?", "おはよう！ クリスタル・シティに ついたよ。はくぶつかんに いきたいな。どうやって いけば いい？", [
      ["Take the underground line to the museum.", "ちかてつで はくぶつかんへ いってね。", "The underground line! OK!", "ちかてつ だね！ わかった！"],
      ["Take the subway. Here's the map!", "ちかてつに のって。はい、ちず だよ！", "The subway! OK!", "ちかてつ だね！ わかった！"],
    ]),
    T("Which line do I take first?", "さいしょに どの せんに のれば いい？", [
      ["First, take the Blue Line.", "まず、ブルー・ラインに のって。", "The Blue Line. Got it!", "ブルー・ライン だね。わかった！"],
      ["The Blue Line. It's over there!", "ブルー・ライン。あそこだよ！", "I see it! Got it!", "みえた！ わかった！"],
    ]),
    T("Then what?", "それから？", [
      ["Change trains at Crystal Square.", "クリスタル・スクエアで のりかえて。", "Crystal Square. OK!", "クリスタル・スクエア だね。わかった！"],
      ["Then, take the Green Line.", "それから、グリーン・ラインに のって。", "The Green Line. OK!", "グリーン・ライン だね。わかった！"],
    ]),
    T("Where do I get off?", "どこで おりれば いい？", [
      ["Get off at the second stop.", "2つめの えきで おりて。", "The second stop. Easy!", "2つめの えき。かんたん だね！"],
      ["At Museum Park!", "ミュージアム・パークだよ！", "Museum Park. Easy!", "ミュージアム・パーク。かんたん だね！"],
    ]),
    T("Which exit should we use?", "どの でぐちを つかえば いい？", [
      ["Use Exit 4. Let's stay together!", "4ばん でぐちを つかって。みんなで いっしょに いようね！", "OK! Thanks for your help!", "うん！ おしえて くれて ありがとう！"],
      ["Exit 4! It's near the stairs.", "4ばん でぐち！ かいだんの ちかく だよ。", "Exit 4. Thanks for your help!", "4ばん でぐち だね。おしえて くれて ありがとう！"],
    ]),
  ], ["Now I can get to the museum!", "これで はくぶつかんに いけるね！"]),

  L(714, "riko", [
    T("I want to see five places today! The museum, the tower, the garden, the palace and the market!", "きょう 5かしょ いきたい！ はくぶつかんと タワーと ガーデンと きゅうでんと マーケット！", [
      ["It's impossible to see everything in one day.", "1にちで ぜんぶ みるのは むりだよ。", "Oh no, you're right.", "あーあ、そのとおり だね。"],
      ["That's too many! We don't have time!", "おおすぎるよ！ じかんが ないよ！", "Oh no, you're right.", "あーあ、そのとおり だね。"],
    ]),
    T("Our train leaves at four. What should we do?", "わたしたちの れっしゃは 4じに でるの。どう しよう？", [
      ["Let's choose three places.", "3かしょ えらぼう。", "OK! Three places.", "わかった！ 3かしょ ね。"],
      ["Let's pick the best three!", "いちばん いい ところを 3つ えらぼう！", "OK! The best three.", "わかった！ いちばん いい 3つ ね。"],
    ]),
    T("Which place do you want to go to the most?", "どこに いちばん いきたい？", [
      ["I want to go to the museum the most.", "はくぶつかんに いちばん いきたい。", "The museum! Good choice!", "はくぶつかん！ いいね！"],
      ["I want to go to the Ice Palace the most.", "こおりの きゅうでんに いちばん いきたい。", "The Ice Palace! Good choice!", "こおりの きゅうでん！ いいね！"],
    ]),
    T("Why do you want to go there?", "どうして そこに いきたいの？", [
      ["Because I love crystals!", "すいしょうが だいすき だから！", "Me too! They're so pretty!", "わたしも！ すごく きれい だよね！"],
      ["Because it's made of ice!", "こおりで できて いる から！", "Wow! I want to see that, too!", "わあ！ わたしも みたい！"],
      ["Because 〇〇!", "〇〇 だから！", "That's a great reason!", "すてきな りゆう だね！"],
    ]),
    T("OK! And for lunch? I want to go to the market!", "いいね！ それで おひるごはんは？ わたしは マーケットに いきたい！", [
      ["Good idea! Let's go to the market for lunch!", "いい かんがえ！ おひるは マーケットに いこう！", "Yay! Our plan is ready!", "やったあ！ けいかくが できた！"],
      ["Sounds good! I want to eat noodles there.", "いいね！ そこで めんが たべたい。", "Yum! Our plan is ready!", "おいしそう！ けいかくが できた！"],
    ]),
  ], ["We can't see everything, but this will be fun!", "ぜんぶは みられない けど、きっと たのしいよ！"]),

  L(715, "kiko", [
    T("It's presentation time! Tell me your travel plan. What will you do first?", "はっぴょうの じかん だよ！ たびの けいかくを おしえて。まず なにを する？", [
      ["First, we'll take the train. It takes twenty minutes.", "まず、れっしゃに のります。20ぷん かかります。", "OK! A short ride!", "うん！ すぐ つくね！"],
      ["First, we'll take the subway. It takes ten minutes.", "まず、ちかてつに のります。10ぷん かかります。", "OK! A short ride!", "うん！ すぐ つくね！"],
    ]),
    T("What will you do then?", "つぎに なにを する？", [
      ["Then, we'll visit the Ice Palace.", "つぎに、こおりの きゅうでんに いきます。", "The Ice Palace! Bring a warm jacket!", "こおりの きゅうでん！ あたたかい ジャケットを もって いってね！"],
      ["Then, we'll visit the Crystal Museum.", "つぎに、クリスタル・ミュージアムに いきます。", "The Crystal Museum! I love crystals!", "クリスタル・ミュージアム！ クリスタル だいすき！"],
    ]),
    T("And finally?", "そして さいごは？", [
      ["Finally, we'll have lunch at the market.", "さいごに、マーケットで おひるを たべます。", "Lunch at the market! Yum!", "マーケットで おひるごはん！ おいしそう！"],
      ["Finally, we'll go up the tower.", "さいごに、タワーに のぼります。", "The tower! What a view!", "タワー！ ながめが よさそう！"],
    ]),
    T("I have a question! How long does it take from there to the station?", "しつもん です！ そこから えきまで どのくらい かかりますか？", [
      ["It takes thirty minutes by subway.", "ちかてつで 30ぷん かかります。", "Thirty minutes. Good!", "30ぷん ですね。いいですね！"],
      ["It takes about fifteen minutes on foot.", "あるいて だいたい 15ふん です。", "Fifteen minutes. Good!", "15ふん ですね。いいですね！"],
    ]),
    T("What time does our train leave?", "わたしたちの れっしゃは なんじに でますか？", [
      ["It leaves at four. We won't miss it!", "4じに でます。のりおくれませんよ！", "Perfect! You planned well!", "ばっちり！ よく かんがえたね！"],
      ["At four o'clock!", "4じ です！", "Great! We have lots of time!", "いいね！ じかんは たっぷり ある！"],
    ]),
    T("Thank you for your presentation! How do you finish?", "はっぴょう ありがとう！ さいごは どう しめくくる？", [
      ["Thank you for listening!", "きいて くれて ありがとう ございました！", "Wow! Everyone is clapping!", "わあ！ みんな はくしゅ してるよ！"],
      ["Thank you! Any questions?", "ありがとう ございました！ しつもんは ありますか？", "Me! I want to go on your trip, too!", "はい！ わたしも その たびに いきたい！"],
    ]),
  ], ["What a great travel plan!", "すてきな たびの けいかく だね！"]),

  L(716, "birimo", [
    T("Let's write a travel blog! How should we start?", "たびの ブログを かこう！ どうやって はじめる？", [
      ["Day 1: I've arrived at Star Station!", "1にちめ：スター・ステーションに ついたよ！", "Great start! Let's add a photo of the glass roof!", "いい はじまり！ ガラスの やねの しゃしんを のせよう！"],
      ["Hello, everyone! We're at Star Station!", "みなさん、こんにちは！ スター・ステーションに います！", "Nice! Let's add a photo of the glass roof!", "いいね！ ガラスの やねの しゃしんを のせよう！"],
    ]),
    T("Can we put a photo of our faces on the blog, too?", "ぼくたちの かおの しゃしんも ブログに のせて いい？", [
      ["No! Don't put your face or your school's name online.", "だめ！ かおや がっこうの なまえは ネットに のせないで。", "Oh, OK! No faces!", "そっか、わかった！ かおは なし！"],
      ["No. Let's ask our family first.", "だめ。まず おうちの ひとに きこう。", "Oh, OK! I'll ask first!", "そっか、わかった！ さきに きくね！"],
    ]),
    T("I'll post a photo of the stars instead. What did you do today?", "かわりに ほしの しゃしんを のせるね。きょうは なにを した？", [
      ["Today, I visited the Crystal Museum.", "きょうは クリスタル ミュージアムに いったよ。", "The Crystal Museum! Cool!", "クリスタル・ミュージアム！ いいね！"],
      ["Today, I visited the Ice Palace.", "きょうは こおりの きゅうでんに いったよ。", "The Ice Palace! Cool!", "こおりの きゅうでん！ いいね！"],
    ]),
    T("Now let's add something exciting! What's new for you on this trip?", "こんどは わくわく する ことを かこう！ この たびで はじめての ことは なに？", [
      ["I've never seen so many crystals!", "こんなに たくさんの クリスタルは みた ことが ない！", "Me neither! They were so shiny!", "ぼくも！ すごく ぴかぴか だった！"],
      ["I've never seen a palace made of ice!", "こおりで できた きゅうでんは みた ことが ない！", "Me neither! It was so cold!", "ぼくも！ すごく つめたかった！"],
      ["I've never seen 〇〇!", "〇〇 は みた ことが ない！", "Wow! That's exciting!", "わあ！ わくわく するね！"],
    ]),
    T("How should we end the blog?", "ブログの さいごは どう する？", [
      ["Thanks for reading! See you on Day 2!", "よんで くれて ありがとう！ ふつかめも みてね！", "Perfect ending!", "ばっちりな おわりかた！"],
      ["Tomorrow, I'll visit the tower!", "あしたは タワーに いきます！", "Good! Now they'll want to read more!", "いいね！ みんな つづきを よみたく なるよ！"],
    ]),
  ], ["Our travel blog looks great!", "ぼくたちの たびの ブログ、すてきだね！"]),

  L(717, "haru", [
    T("Let's pretend I'm the shop clerk. Welcome! What are you looking for today?", "ぼくが おみせの ひとって ことに しよう。いらっしゃいませ！ きょうは なにを おさがし ですか？", [
      ["I want to buy souvenirs for my family.", "かぞくに おみやげを かいたいです。", "Great! We have lots of souvenirs.", "いいですね！ おみやげは たくさん ありますよ。"],
      ["I'm looking for a gift for my sister.", "いもうとへの プレゼントを さがして います。", "Great! We have lots of gifts.", "いいですね！ プレゼントは たくさん ありますよ。"],
    ]),
    T("We have keychains and cookies. Do you like this star keychain?", "キーホルダーと クッキーが ありますよ。この ほしの キーホルダーは いかが ですか？", [
      ["Yes! I'll buy this for my sister.", "はい！ これを いもうとに かいます。", "Great choice! It's three coins.", "いい えらびかた ですね！ コイン 3まい です。"],
      ["Yes, it's cute! I'll buy this for my brother.", "はい、かわいい！ これを おとうとに かいます。", "Great choice! It's three coins.", "いい えらびかた ですね！ コイン 3まい です。"],
    ]),
    T("Here you are. Anything else?", "はい、どうぞ。ほかに なにか ありますか？", [
      ["Yes. Could you wrap it, please?", "はい。つつんで もらえますか？", "Sure! The wrapping is free.", "いいですよ！ ラッピングは むりょう です。"],
      ["Yes. Do you have cloud cookies?", "はい。くもクッキーは ありますか？", "Yes! They're five coins.", "はい！ コイン 5まい です。"],
    ]),
    T("Now let's switch! You're the clerk. I want a gift for my mom!", "こんどは こうたい しよう！ きみが おみせの ひと。ぼくは おかあさんへの プレゼントが ほしい！", [
      ["How about this star keychain?", "この ほしの キーホルダーは どう ですか？", "Nice! She loves stars!", "いいね！ おかあさんは ほしが すき なんだ！"],
      ["How about these cloud cookies?", "この くもクッキーは どう ですか？", "Good idea! She loves sweets!", "いい かんがえ！ おかあさんは あまい ものが すき なんだ！"],
    ]),
    T("I'll take it! Could you wrap it, please?", "それに します！ つつんで もらえますか？", [
      ["Sure! Here you are.", "いいですよ！ はい、どうぞ。", "Thank you! It looks so nice!", "ありがとう！ すごく すてき！"],
      ["Of course! It's free.", "もちろん！ むりょう ですよ。", "Thank you! My mom will be so happy!", "ありがとう！ おかあさん、きっと よろこぶよ！"],
    ]),
  ], ["These souvenirs will make everyone happy!", "この おみやげで みんな にっこり するね！"]),

  L(718, "riko", [
    T("Let's pretend I'm Marco, a traveler from Italy. Hello! Is this your first trip on this railway?", "わたしが イタリアから きた りょこうしゃの マルコって ことに しよう。こんにちは！ この てつどうは はじめて ですか？", [
      ["Yes, it is! Have you ever been abroad?", "はい、そう です！ がいこくに いった ことは ありますか？", "Yes, many times! I've been to Japan three times.", "ええ、なんども！ にほんには 3かい きた ことが あります。"],
      ["Yes! Where are you from?", "はい！ どこから きたんですか？", "I'm from Italy! This is my third trip to Japan.", "イタリアから です！ にほんは これで 3かいめ です。"],
    ]),
    T("Now I'll ask you. Have you ever been abroad?", "こんどは わたしが ききますね。あなたは がいこくに いった ことが ありますか？", [
      ["Yes! I've been to Canada once. It was amazing.", "はい！ カナダに 1かい いった ことが あります。すばらしかった です。", "Canada! Wonderful!", "カナダ！ すてき！"],
      ["No, I haven't been abroad yet.", "いいえ、まだ がいこくには いった ことが ありません。", "That's OK! You have lots of time!", "だいじょうぶ！ じかんは たくさん ありますよ！"],
    ]),
    T("Ask me more about my trips!", "わたしの たびの こと、もっと きいて ください！", [
      ["When did you first come to Japan?", "はじめて にほんに きたのは いつ ですか？", "Ten years ago! I loved it!", "10ねん まえ です！ だいすきに なりました！"],
      ["How was Japan?", "にほんは どう でしたか？", "It was amazing! The food is so good!", "すばらしかった です！ たべものが とても おいしい！"],
    ]),
    T("Which country do you want to visit someday?", "いつか どの くにに いって みたい ですか？", [
      ["I want to visit Italy someday!", "いつか イタリアに いって みたい です！", "Italy! My home! Please come!", "イタリア！ わたしの くに です！ ぜひ きて ください！"],
      ["I want to visit France someday.", "いつか フランスに いって みたい です。", "France! It's very beautiful!", "フランス！ とても きれいな くに ですよ！"],
      ["I want to visit 〇〇 someday.", "いつか 〇〇 に いって みたい です。", "That sounds wonderful!", "すてき ですね！"],
    ]),
    T("Your turn! Ask me the same question!", "あなたの ばん です！ おなじ しつもんを して ください！", [
      ["Which country do you want to visit someday?", "いつか どの くにに いって みたい ですか？", "I want to visit Argentina! I've never been there.", "アルゼンチンに いって みたい です！ いった ことが ないので。"],
      ["How about you? Which country do you want to go to?", "あなたは？ どの くにに いきたい ですか？", "Argentina! I want to see the mountains there.", "アルゼンチン！ そこの やまを みたい です。"],
    ]),
  ], ["Thank you! It was so nice talking with you!", "ありがとう！ おはなし できて とても たのしかった です！"]),

  L(719, "kiko", [
    T("This is the last stop! What can you say about our trip?", "ここが さいごの えき！ わたしたちの たびの こと、なんて いえる？", [
      ["We traveled a long way on the Cloudtop Railway.", "くもの うえの てつどうで とおくまで たびを したね。", "Yes! So many stations!", "うん！ えきが たくさん あったね！"],
      ["It was a long trip! I loved it!", "ながい たび だった！ だいすき だった！", "Me too! So many stations!", "わたしも！ えきが たくさん あったね！"],
    ]),
    T("What do you remember the most?", "いちばん おぼえて いる ことは なに？", [
      ["The ticket office! A ticket to Star Station, please!", "きっぷうりば！ スター・ステーションまで 1まい ください！", "Ha ha! That was our first stop!", "あはは！ あれが さいしょの えき だったね！"],
      ["Your lost bag! You were so worried!", "きみの かばんが なくなった こと！ すごく しんぱい してたね！", "Oh, I've never been so worried!", "ああ、あんなに しんぱい したのは はじめて！"],
      ["The overnight train! It was so fun!", "しんだい れっしゃ！ すごく たのしかった！", "I slept so well on it!", "わたし、ぐっすり ねむれたよ！"],
    ]),
    T("Back home, friends will ask you. Have you ever ridden a cloud train?", "おうちに かえったら、ともだちに きかれるよ。くもの れっしゃに のった ことが ある？", [
      ["Yes, I have! It runs above the clouds!", "うん、あるよ！ くもの うえを はしるんだよ！", "They'll be so surprised!", "みんな すごく びっくり するね！"],
      ["Yes, I have! I slept on it, too!", "うん、あるよ！ その なかで ねたんだよ！", "They won't believe it!", "みんな しんじて くれないかも！"],
    ]),
    T("Now you ask me! Ask about the train!", "こんどは きみが きいて！ れっしゃの ことを きいて！", [
      ["Have you ever ridden a cloud train?", "くもの れっしゃに のった ことが ある？", "Yes, I have! It was the best!", "うん、あるよ！ さいこう だった！"],
      ["Did you like the cloud train?", "くもの れっしゃは すき だった？", "Yes! I loved the observation car!", "うん！ てんぼうしゃが だいすき だった！"],
    ]),
    T("I miss home a little. Ask me about the trip home!", "ちょっと おうちが こいしいな。かえりの たびの こと、きいて！", [
      ["How long does it take to go home?", "おうちに かえるのに どのくらい かかるの？", "Good question! I'm not sure.", "いい しつもん！ わからないな。"],
      ["When do we go home?", "いつ おうちに かえるの？", "I don't know yet! Let's look at the map.", "まだ わからない！ ちずを みて みよう。"],
    ]),
    T("Here's the map. Can you guess how long it takes to go home?", "ちずが あるよ。おうちに かえるのに どのくらい かかるか あてられる？", [
      ["Yes! It takes one day.", "うん！ 1にち かかるよ。", "Yes! Just one day!", "そう！ たった 1にち！"],
      ["Sure! It takes about two days.", "いいよ！ だいたい ふつか かかるよ。", "Almost! It's just one day!", "おしい！ たった 1にち だよ！"],
    ]),
  ], ["We traveled so far together! What a trip!", "いっしょに とおくまで たびを したね！ すごい たび だった！"]),

  L(720, "birimo", [
    T("Welcome to our travel show! Tell us about your trip!", "たびの はっぴょうかいへ ようこそ！ きみの たびの こと、おしえて！", [
      ["I've had the best trip ever!", "いままでで いちばん いい たび だった！", "The best trip ever! Me too!", "いままでで いちばん いい たび！ ぼくも！"],
      ["It was so much fun! I loved every day!", "すごく たのしかった！ まいにち だいすき だった！", "Every day was fun for me, too!", "ぼくも まいにち たのしかった！"],
    ]),
    T("What was your favorite part?", "いちばん すきな ところは どこ だった？", [
      ["My favorite part was the observation car.", "いちばん すきな ところは てんぼうしゃ だった。", "The view was amazing!", "ながめが すごかった よね！"],
      ["My favorite part was the dining car.", "いちばん すきな ところは しょくどうしゃ だった。", "The curry was so good!", "カレーが すごく おいしかった よね！"],
      ["My favorite part was 〇〇.", "いちばん すきな ところは 〇〇 だった。", "Oh, that sounds great!", "わあ、すてき！"],
    ]),
    T("What have you done for the first time on this trip?", "この たびで はじめて した ことは なに？", [
      ["I've slept on a train!", "れっしゃで ねたよ！", "Me too! It was my first time!", "ぼくも！ はじめて だった！"],
      ["I've eaten cloud buns!", "くもパンを たべたよ！", "They're so soft!", "すごく ふわふわ だよね！"],
      ["I've seen the Rainbow Train!", "にじいろの れっしゃを みたよ！", "It was beautiful!", "きれい だった よね！"],
    ]),
    T("Which station did you like the best?", "どの えきが いちばん よかった？", [
      ["I liked Star Station the best. The glass roof is beautiful!", "スター・ステーションが いちばん。ガラスの やねが きれい！", "It shines like the stars!", "ほしみたいに ひかってる よね！"],
      ["I liked Cloud Junction. It's so big!", "クラウド・ジャンクションが よかった。すごく おおきい！", "It's so big and busy!", "おおきくて にぎやか だよね！"],
    ]),
    T("What do you want to do next time?", "つぎは なにを したい？", [
      ["Next time, I want to ride the Rainbow Train.", "つぎは にじいろの れっしゃに のりたい。", "Me too! Seven colors!", "ぼくも！ 7しょくの れっしゃ！"],
      ["Next time, I want to sleep on the top bunk!", "つぎは うえの だんで ねたい！", "Ha ha! Me too!", "あはは！ ぼくも！"],
      ["Next time, I want to 〇〇.", "つぎは 〇〇 したい。", "That sounds fun!", "たのしそう！"],
    ]),
    T("Oh, look! The old map is glowing! What does it say?", "あっ、みて！ ふるい ちずが ひかってる！ なんて かいて ある？", [
      ["The path starts behind Star Station!", "みちは スター・ステーションの うしろから はじまってる！", "Behind Star Station? Let's go and see!", "スター・ステーションの うしろ？ みに いこう！"],
      ["It goes to the Cave of Riddles!", "なぞときの どうくつに つづいてる！", "The Cave of Riddles? Let's go!", "なぞときの どうくつ？ いこう！"],
    ]),
  ], ["Our next adventure is waiting!", "つぎの ぼうけんが まって いるよ！"]),
];
