/**
 * run20 A: ワールド34（L991〜1020・つばさの くうこう）の ロールプレイ台本。
 * L991〜1000 は 小5、L1001〜1020 は 小6（4〜6 ターン）。ほとんど 5 ターン、
 * ふりかえり・はっぴょう・ワールドの おわりの L995・L1000・L1005・L1010・L1015・L1019・L1020 は 6 ターン。
 * 相手の セリフの あとに 子どもが こたえ、相手は その こたえに 反応する。
 * 日本語は ひらがな・カタカナ だけ（ワールド1〜22 と そろえる）。
 */
import { L, T, type LessonRolePlay } from "./helpers";

export const WORLD_34: LessonRolePlay[] = [
  L(991, "kiko", [
    T("Let's pretend I'm Skye. Hello, friends! Welcome to the Airport of Wings!", "わたしは スカイって ことに しよう。こんにちは、みんな！ つばさの くうこうへ ようこそ！", [
      ["Thank you! It's beautiful!", "ありがとう！ すてきな ところだね！", "I'm so glad you like it!", "きに いって くれて うれしいわ！"],
      ["Thank you! It's beautiful! Look at the roof!", "ありがとう！ すてきな ところだね！ やねを みて！", "Yes! The roof looks like two big wings!", "そう！ やねが 2まいの おおきな つばさ みたいでしょ！"],
    ]),
    T("Look at the big board. Planes go to so many places! Can you read the sign?", "おおきな あんないばんを みて。ひこうきは いろんな ところへ いくの！ かんばんを よめる？", [
      ["Sure! Planes leave for every corner of the world.", "いいよ！ ひこうきは せかいの すみずみまで とびたつんだって。", "That's right! North, south, east, and west!", "そのとおり！ きたへも みなみへも、ひがしへも にしへも！"],
      ["Yes! Planes leave for every corner of the world. Wow!", "うん！ ひこうきは せかいの すみずみまで とびたつんだって。すごい！", "Wow is right! Hundreds of planes fly every day.", "ほんとに すごいの！ まいにち なんびゃくも の ひこうきが とぶのよ。"],
    ]),
    T("So, which place would you like to visit someday?", "じゃあ、いつか どこに いって みたい？", [
      ["I'd like to visit Canada. I want to see the snowy mountains.", "カナダに いって みたいな。ゆきの やまが みたいの。", "Canada! Planes fly there every day.", "カナダ！ まいにち ひこうきが とんで いるわ。"],
      ["I'd like to visit Egypt. I want to see the pyramids.", "エジプトに いって みたいな。ピラミッドが みたいの。", "The pyramids! What a big dream!", "ピラミッド！ おおきな ゆめね！"],
      ["I'd like to visit 〇〇.", "〇〇 に いって みたいな。", "Great! A plane from here can take you there.", "すてき！ ここから ひこうきで いけるわよ。"],
    ]),
    T("Oh, here's a gift for you. It's a little blue book. Look at the cover. Do you know what it is?", "あっ、きみに プレゼントが あるの。ちいさな あおい ほんよ。ひょうしを みて。なんだか わかる？", [
      ["Yes! It's the Wing Stamp Book.", "うん！ ウィング・スタンプ帳 だね。", "That's right! It has six empty pages.", "そのとおり！ からっぽの ページが 6まい あるの。"],
      ["No. What's this?", "ううん。これ なあに？", "It's the Wing Stamp Book! It has six empty pages.", "ウィング・スタンプ帳よ！ からっぽの ページが 6まい あるの。"],
    ]),
    T("Now let's switch! You're Skye, and I'm a new traveler. Hello! I just arrived!", "こんどは こうたい！ きみが スカイで、わたしが あたらしい りょこうしゃ。こんにちは！ いま ついたの！", [
      ["Welcome to the Airport of Wings!", "つばさの くうこうへ ようこそ！", "Thank you! It's beautiful!", "ありがとう！ すてきな ところだね！"],
      ["Hello! Welcome to the Airport of Wings!", "こんにちは！ つばさの くうこうへ ようこそ！", "Hello! What a friendly welcome!", "こんにちは！ やさしい おむかえ ありがとう！"],
    ]),
  ], ["Let's fill the Wing Stamp Book together! Our plane is waiting!", "いっしょに ウィング・スタンプ帳を うめようね！ ひこうきが まってるわ！"]),

  L(992, "birimo", [
    T("Let's pretend I'm the check-in clerk. Good morning! How can I help you?", "ぼくは チェックインの かかりの ひとって ことに しよう。おはようございます！ ごようけんを どうぞ。", [
      ["Good morning. I'd like to check in, please.", "おはようございます。チェックインを おねがいします。", "Good morning! Of course. I can help you.", "おはようございます！ もちろん。おてつだい しますね。"],
      ["I'd like to check in, please.", "チェックインを おねがいします。", "Sure! Flight 205 to Skyport. Let me check.", "かしこまりました！ スカイポートゆきの 205びんですね。おしらべ します。"],
    ]),
    T("May I see your passports, please?", "パスポートを みせて いただけますか？", [
      ["Here you are.", "はい、どうぞ。", "Thank you. Everything looks good!", "ありがとう ございます。もんだい ありません！"],
      ["Sure. Here you are.", "はい。どうぞ。", "Thank you. Oh, nice photo!", "ありがとう ございます。わあ、すてきな しゃしん！"],
    ]),
    T("How many bags are you checking?", "あずける にもつは いくつ ですか？", [
      ["Two bags, please.", "2こ おねがいします。", "Two bags. Please put them on the scale.", "2こですね。はかりに のせて ください。"],
      ["Two bags, please. They're a little heavy.", "2こ おねがいします。ちょっと おもいです。", "Let's see. Please put them on the scale.", "どれどれ。はかりに のせて ください。"],
    ]),
    T("Great, they're not too heavy. Here are your baggage tags. Now wave to your bags. Bye, bags!", "よし、おもすぎ ないね。これが にもつの タグだよ。さあ、にもつに てを ふって。バイバイ、にもつ！", [
      ["Bye, bags! See you later!", "バイバイ、にもつ！ また あとでね！", "Ha ha! Your bags will be fine.", "あはは！ にもつは だいじょうぶ だよ。"],
      ["Bye, bags! Have a nice trip!", "バイバイ、にもつ！ よい たびを！", "Ha ha! They'll have a nice trip, too.", "あはは！ にもつも いい たびに なるね。"],
    ]),
    T("Now let's switch! You're the clerk, and my family is checking in. Here are our tickets!", "こんどは こうたい！ きみが かかりの ひとで、ぼくの かぞくが チェックイン するよ。これが ぼくたちの チケット！", [
      ["Thank you. May I see your passports, please?", "ありがとう ございます。パスポートを みせて いただけますか？", "Here you are! Three passports.", "はい、どうぞ！ パスポート 3さつ です。"],
      ["Thank you. How many bags are you checking?", "ありがとう ございます。あずける にもつは いくつ ですか？", "Three bags, please! You're a great clerk.", "3こ おねがいします！ きみは すてきな かかりの ひと だね。"],
    ]),
  ], ["Check-in is all done! Now let's go to the gate!", "チェックインは ぜんぶ おわり！ さあ、ゲートへ いこう！"]),

  L(993, "haru", [
    T("Let's pretend I'm the check-in clerk. Hello! Which seat would you like? Window or aisle?", "ぼくは チェックインの かかりの ひとって ことに しよう。こんにちは！ どの せきに なさいますか？ まどがわと つうろがわ、どちらが よろしいですか？", [
      ["A window seat, please. I want to see the clouds!", "まどがわの せきを おねがいします。くもが みたいの！", "Sure. Your seat is 14A. The clouds look great from there!", "かしこまりました。せきは 14A です。そこから くもが よく みえますよ！"],
      ["An aisle seat, please. Then I can stretch my legs.", "つうろがわの せきを おねがいします。そうすれば あしを のばせるから。", "Sure. Your seat is 14C, next to the aisle.", "かしこまりました。せきは つうろがわの 14C です。"],
    ]),
    T("I can see your friends behind you. Is there anything else?", "うしろに おともだちが いるね。ほかに なにか ありますか？", [
      ["Can we sit together?", "いっしょに すわれますか？", "Of course. You're all in rows 14 and 15.", "もちろん。みなさん 14れつと 15れつ です。"],
      ["Yes. Can we sit together, please?", "はい。いっしょに すわれますか？", "Sure! You're all in rows 14 and 15, close together.", "はい！ みなさん 14れつと 15れつで、ちかくに すわれますよ。"],
    ]),
    T("Here are your boarding passes. What do you want to do on the plane?", "これが とうじょうけん です。ひこうきの なかで なにを したい？", [
      ["I want to read a book.", "ほんを よみたいな。", "Nice! A long flight is perfect for reading.", "いいね！ ながい フライトは ほんを よむのに ぴったり だよ。"],
      ["I want to sleep a little.", "すこし ねたいな。", "Good idea! You can ask for a blanket.", "いい かんがえ！ もうふを たのめるよ。"],
      ["I want to 〇〇.", "〇〇 したいな。", "That sounds fun! Enjoy your flight.", "たのしそう！ フライトを たのしんでね。"],
    ]),
    T("Now let's switch! You're the clerk, and I'm the traveler. Ask me about my seat!", "こんどは こうたい！ きみが かかりの ひとで、ぼくが りょこうしゃ。ぼくに せきの ことを きいて！", [
      ["Would you like a window seat or an aisle seat?", "まどがわの せきと つうろがわの せき、どちらが よろしいですか？", "A window seat, please!", "まどがわの せきを おねがいします！"],
      ["Hello! Would you like a window seat or an aisle seat?", "こんにちは！ まどがわの せきと つうろがわの せき、どちらが よろしいですか？", "Hello! A window seat, please. I love the view!", "こんにちは！ まどがわの せきを おねがいします。けしきが だいすき なんだ！"],
    ]),
    T("Oh, and my family is here, too. Can we sit together?", "あっ、それから ぼくの かぞくも いるんだ。いっしょに すわれますか？", [
      ["Of course. You're all in rows 14 and 15.", "もちろん。みなさん 14れつと 15れつ です。", "Wonderful! Thank you so much.", "よかった！ ほんとうに ありがとう。"],
      ["Sure. Your seat is 14A. Your family is in rows 14 and 15.", "はい。おきゃくさまの せきは 14A です。ごかぞくは 14れつと 15れつ です。", "14A, by the window! Thank you!", "まどがわの 14A！ ありがとう！"],
    ]),
  ], ["You were a great clerk! Let's go to the gate!", "すてきな かかりの ひと だったよ！ ゲートへ いこう！"]),

  L(994, "riko", [
    T("Let's pretend I'm the airport announcer. Ding, dong! Good morning, everyone! I make all the announcements here. Do you have a question?", "わたしは くうこうの アナウンサーって ことに しよう。ピンポーン！ みなさん、おはようございます！ ここの ほうそうは ぜんぶ わたしが して いるの。なにか しつもんは ある？", [
      ["Yes! We're on Flight 205. What time does our flight leave?", "うん！ わたしたち 205びんに のるの。わたしたちの びんは なんじに でるの？", "Flight 205 leaves at 10:45. Listen carefully!", "205びんは 10じ45ふんに でるよ。よく きいててね！"],
      ["Yes! What time does Flight 205 leave?", "うん！ 205びんは なんじに でるの？", "It leaves at 10:45. Listen for the gate number!", "10じ45ふんに でるよ。ゲートの ばんごうを よく きいててね！"],
    ]),
    T("Ding, dong! Flight 318 is now boarding at gate 41C. Is that your flight?", "ピンポーン！ 318びんは ただいま 41Cばん ゲートで とうじょう ちゅう です。きみの びん？", [
      ["No, it isn't. We're on Flight 205.", "ううん、ちがうよ。わたしたちは 205びん。", "OK! Then wait a little longer.", "わかった！ じゃあ もう すこし まってね。"],
      ["No! Ours is Flight 205.", "ちがう！ わたしたちのは 205びん。", "Right! Keep listening.", "そうだね！ きいてて ね。"],
    ]),
    T("Ding, dong! Flight 205 is now boarding at gate 23B. Did you hear that?", "ピンポーン！ 205びんは ただいま 23Bばん ゲートで とうじょう ちゅう です。いまの、きこえた？", [
      ["Yes! That's our flight!", "うん！ わたしたちの びんだ！", "Then hurry to the gate!", "じゃあ いそいで ゲートへ！"],
      ["Yes! That's our flight! Gate 23B!", "うん！ わたしたちの びんだ！ 23Bばん ゲート！", "That's right! Gate 23B!", "そのとおり！ 23Bばん ゲート！"],
    ]),
    T("Oh no, your friends were talking. They didn't hear it! Tell them!", "あらら、おともだちは おしゃべり してて きこえなかったみたい！ おしえて あげて！", [
      ["Did you hear that? Flight 205 is now boarding at gate 23B.", "いまの きこえた？ 205びんは いま 23Bばん ゲートで とうじょう ちゅう だって。", "Perfect! Now they're all heading to the gate!", "ばっちり！ みんな ゲートへ むかって いくよ！"],
      ["Did you hear that? That's our flight! Let's go!", "いまの きこえた？ わたしたちの びんだよ！ いこう！", "Great! Everyone is grabbing their bags!", "いいね！ みんな にもつを もったよ！"],
    ]),
    T("Now let's switch! You're the announcer, and I'm a traveler. Excuse me, what time does Flight 205 leave?", "こんどは こうたい！ きみが アナウンサーで、わたしが りょこうしゃ。すみません、205びんは なんじに でますか？", [
      ["It leaves at 10:45.", "10じ45ふんに でます。", "10:45. Thank you!", "10じ45ふん ですね。ありがとう！"],
      ["It leaves at 10:45. Flight 205 is now boarding at gate 23B.", "10じ45ふんに でます。205びんは ただいま 23Bばん ゲートで とうじょう ちゅう です。", "Now? Thank you! I'll hurry!", "いま？ ありがとう！ いそぐね！"],
    ]),
  ], ["Gate 23B, here we come! Let's go!", "23Bばん ゲートへ しゅっぱつ！ いこう！"]),

  L(995, "kiko", [
    T("Let's pretend I'm a staff member at the airport. Hello! Can I help you?", "わたしは くうこうの スタッフって ことに しよう。こんにちは！ なにか おこまり ですか？", [
      ["Excuse me. Do you know where gate 23B is?", "すみません。23Bばん ゲートが どこか しって いますか？", "Yes! Go up the stairs and turn left.", "はい！ かいだんを あがって、ひだりに まがって ください。"],
      ["Hello! Excuse me. Do you know where gate 23B is?", "こんにちは！ すみません。23Bばん ゲートが どこか しって いますか？", "Of course! Go up the stairs and turn left.", "もちろん！ かいだんを あがって、ひだりに まがって ください。"],
    ]),
    T("Can you say it back to me?", "もう いちど いって みて くれる？", [
      ["Sure. Go up the stairs and turn left.", "うん。かいだんを あがって、ひだりに まがる。", "That's right! You listened well.", "そのとおり！ よく きいて いたね。"],
      ["OK! Go up the stairs and turn left. Thank you so much!", "うん！ かいだんを あがって、ひだりに まがる。ほんとうに ありがとう！", "You're welcome! You listened well.", "どういたしまして！ よく きいて いたね。"],
    ]),
    T("There are two signs here. Can you find the stairs sign?", "ここには かんばんが 2つ あるの。かいだんの かんばんを みつけられる？", [
      ["Yes! It's this one. It says Stairs.", "うん！ これだよ。かいだんって かいて ある。", "Great eyes! Up you go!", "よく みつけたね！ さあ、あがって！"],
      ["Yes! There it is, on the left.", "うん！ あった、ひだりがわに。", "Yes, that's it! Up you go!", "そう、それよ！ さあ、あがって！"],
    ]),
    T("Now let's switch! You're the staff member, and I'm a traveler. Excuse me. Do you know where gate 23B is?", "こんどは こうたい！ きみが スタッフで、わたしが りょこうしゃ。すみません。23Bばん ゲートが どこか しって いますか？", [
      ["Yes! Go up the stairs and turn left.", "はい！ かいだんを あがって、ひだりに まがって ください。", "Thank you so much! Up the stairs, then left.", "ほんとうに ありがとう！ かいだんを あがって、ひだりね。"],
      ["Sure! Go up the stairs and turn left. You can't miss it!", "はい！ かいだんを あがって、ひだりに まがって ください。すぐ わかりますよ！", "Thank you so much! You're very kind.", "ほんとうに ありがとう！ とても しんせつね。"],
    ]),
    T("Now let's switch again! I'm Skye. Here's your first stamp. Goodbye, my friends!", "また こうたい！ わたしは スカイ。はい、1つめの スタンプよ。さようなら、みんな！", [
      ["Goodbye, Skye! Thank you for the stamp!", "さようなら、スカイ！ スタンプ ありがとう！", "Have a great flight! I'll fly to meet you!", "よい フライトを！ わたしも とんで あいに いくね！"],
      ["Goodbye, Skye! See you next time!", "さようなら、スカイ！ また あおうね！", "See you soon! I'll fly to meet you!", "また すぐにね！ とんで あいに いくわ！"],
    ]),
    T("One more switch! You're Skye, and I'm the traveler. Goodbye, Skye!", "もう 1かい こうたい！ きみが スカイで、わたしが りょこうしゃ。さようなら、スカイ！", [
      ["Goodbye! Have a great flight! I'll fly to meet you!", "さようなら！ よい フライトを！ とんで あいに いくね！", "Bye, Skye! See you soon!", "バイバイ、スカイ！ また すぐにね！"],
      ["Bye, friends! Have a great flight! I'll fly to meet you!", "バイバイ、みんな！ よい フライトを！ とんで あいに いくね！", "Thank you, Skye! See you soon!", "ありがとう、スカイ！ また すぐにね！"],
    ]),
  ], ["Our first stamp! Now let's go up the stairs to gate 23B!", "1つめの スタンプ！ さあ、かいだんを あがって 23Bばん ゲートへ いこう！"]),

  L(996, "birimo", [
    T("Let's pretend I'm the flight attendant. Welcome aboard Flight 205! Would you like something to drink?", "ぼくは きゃくしつじょうむいんって ことに しよう。205びんへ ようこそ！ なにか おのみものは いかがですか？", [
      ["Yes. Could I have some water, please?", "はい。おみずを いただけますか？", "Of course. Here you are.", "もちろん。どうぞ。"],
      ["Yes. Could I have some apple juice, please?", "はい。りんごジュースを いただけますか？", "Of course. Here's your apple juice.", "もちろん。りんごジュースを どうぞ。"],
    ]),
    T("Is everything all right? Are you warm enough?", "だいじょうぶ ですか？ じゅうぶん あたたかい ですか？", [
      ["No, it's a little cold. Could I have a blanket, please?", "ううん、ちょっと さむいです。もうふを いただけますか？", "Of course. Here's a warm blanket.", "もちろん。あたたかい もうふを どうぞ。"],
      ["Not really. Could I have a blanket, please?", "あんまり あたたかく ないです。もうふを いただけますか？", "Sure! Here's a soft blue blanket.", "はい！ ふわふわの あおい もうふを どうぞ。"],
    ]),
    T("Oh, the plane is going up. Is everything OK now?", "あっ、ひこうきが のぼって いくよ。いまは だいじょうぶ？", [
      ["My ears feel strange.", "みみが へんな かんじ。", "Oh no! That often happens when a plane goes up.", "あらら！ ひこうきが のぼる とき、よく そう なるんだ。"],
      ["Not really. My ears feel strange.", "あんまり だいじょうぶ じゃ ない。みみが へんな かんじ。", "Oh, I'm sorry! It happens to me, too.", "それは たいへん！ ぼくも そう なるよ。"],
    ]),
    T("Now let's switch! You're the flight attendant, and I'm a passenger. Oh, my ears feel strange!", "こんどは こうたい！ きみが きゃくしつじょうむいんで、ぼくが おきゃくさん。あれっ、みみが へんな かんじ！", [
      ["Try yawning or chewing.", "あくびを したり、なにかを かんだり して みて ください。", "Yawn! Oh, that's better. Thank you!", "ふあ〜！ あっ、らくに なった。ありがとう！"],
      ["Oh no! Try yawning or chewing.", "あらら！ あくびを したり、なにかを かんだり して みて ください。", "Chew, chew! Yes, it works!", "もぐもぐ！ うん、きいた！"],
    ]),
    T("That's better! But it's a little cold. Could I have a blanket, please?", "らくに なった！ でも ちょっと さむいな。もうふを いただけますか？", [
      ["Of course. Here you are.", "もちろん。どうぞ。", "Thank you! Now I'm cozy.", "ありがとう！ これで ぽかぽか。"],
      ["Of course. Here you are. It's nice and warm.", "もちろん。どうぞ。あたたかいですよ。", "Thank you! Wow, so soft!", "ありがとう！ わあ、ふわふわ！"],
    ]),
  ], ["Look, the clouds are below us! Enjoy the flight!", "みて、くもが したに あるよ！ そらの たびを たのしもう！"]),

  L(997, "haru", [
    T("Let's pretend I'm the immigration officer. Hello! Welcome to Skyport. May I see your passport, please?", "ぼくは にゅうこく しんさかんって ことに しよう。こんにちは！ スカイポートへ ようこそ。パスポートを みせて いただけますか？", [
      ["Here you are.", "はい、どうぞ。", "Thank you.", "ありがとう ございます。"],
      ["Here you are. We're traveling together.", "はい、どうぞ。みんなで いっしょに りょこう して います。", "Thank you. I see your group.", "ありがとう ございます。グループ ですね。"],
    ]),
    T("What's the purpose of your visit?", "たびの もくてきは なんですか？", [
      ["Sightseeing.", "かんこう です。", "Sightseeing. Nice!", "かんこう ですね。いいですね！"],
      ["Sightseeing. I want to see the Clock Tower.", "かんこう です。とけいとうが みたいです。", "The Clock Tower is beautiful!", "とけいとうは とても きれい ですよ！"],
    ]),
    T("How long will you stay?", "どのくらい たいざい しますか？", [
      ["For five days.", "いつかかん です。", "Five days. That's a good trip.", "いつかかん ですね。いい りょこう ですね。"],
      ["For five days. I can't wait!", "いつかかん です。たのしみ です！", "Ha ha! I can see you're excited.", "あはは！ わくわく して いるのが わかりますよ。"],
    ]),
    T("And where are you staying?", "それから、どこに とまりますか？", [
      ["At the Seagull Hotel in Brightwater.", "ブライトウォーターの シーガル・ホテル です。", "Brightwater is a lovely town. Enjoy your stay!", "ブライトウォーターは すてきな まち ですよ。たのしんで ください！"],
      ["We're staying at the Seagull Hotel in Brightwater.", "ブライトウォーターの シーガル・ホテルに とまります。", "Good choice! You can see the sea from there.", "いい ところ ですね！ そこから うみが みえますよ。"],
    ]),
    T("Now let's switch! You're the officer, and I'm the traveler. Here's my passport!", "こんどは こうたい！ きみが しんさかんで、ぼくが りょこうしゃ。はい、パスポート！", [
      ["Thank you. What's the purpose of your visit? Sightseeing?", "ありがとう ございます。たびの もくてきは なんですか？ かんこう ですか？", "Yes, sightseeing! I love old castles.", "はい、かんこう です！ ふるい おしろが だいすき なんです。"],
      ["Welcome! How long will you stay? Where are you staying?", "ようこそ！ どのくらい たいざい しますか？ どこに とまりますか？", "For five days, at the Seagull Hotel!", "いつかかん、シーガル・ホテルに とまります！"],
    ]),
  ], ["You were a great officer! Let's find our next flight!", "すてきな しんさかん だったよ！ つぎの ひこうきを さがそう！"]),

  L(998, "riko", [
    T("Let's pretend I'm the clerk at the transfer desk. Hello! Can I help you?", "わたしは のりつぎ カウンターの かかりの ひとって ことに しよう。こんにちは！ なにか おこまり ですか？", [
      ["Excuse me. How do I transfer to my next flight?", "すみません。つぎの ひこうきには どうやって のりつげば いいですか？", "Follow the Connecting Flights signs. They're green.", "のりつぎびんの かんばんに そって いって ください。みどりいろ ですよ。"],
      ["Yes, please. How do I transfer to my next flight?", "はい、おねがいします。つぎの ひこうきには どうやって のりつげば いいですか？", "Just follow the Connecting Flights signs. They're green!", "のりつぎびんの かんばんに そって いけば いいですよ。みどりいろ です！"],
    ]),
    T("Look over there. Can you see the green signs?", "あそこを みて。みどりの かんばんが みえる？", [
      ["Yes! Thank you!", "うん！ ありがとう！", "You're welcome! Follow them all the way.", "どういたしまして！ さいごまで そって いってね。"],
      ["Yes, I can! Thank you so much!", "うん、みえる！ ほんとうに ありがとう！", "My pleasure! They'll take you to the right place.", "どういたしまして！ ただしい ばしょに つれて いって くれるよ。"],
    ]),
    T("Your flight to Brightwater is Flight 1120. What do you want to know?", "ブライトウォーターゆきの びんは 1120びん です。なにが しりたい？", [
      ["Where does Flight 1120 leave from?", "1120びんは どこから でますか？", "It leaves from gate 41C, at 4:20.", "41Cばん ゲートから、4じ20ぷんに でます。"],
      ["What time does Flight 1120 leave?", "1120びんは なんじに でますか？", "It leaves at 4:20, from gate 41C.", "4じ20ぷんに、41Cばん ゲートから でます。"],
    ]),
    T("Now let's switch! You're the clerk, and I'm a traveler. How do I transfer to my next flight?", "こんどは こうたい！ きみが かかりの ひとで、わたしが りょこうしゃ。つぎの ひこうきには どうやって のりつげば いいですか？", [
      ["Follow the Connecting Flights signs.", "のりつぎびんの かんばんに そって いって ください。", "Thank you! Oh, I see them!", "ありがとう！ あっ、みえた！"],
      ["Follow the Connecting Flights signs. They're green!", "のりつぎびんの かんばんに そって いって ください。みどりいろ です！", "Green signs! Thank you!", "みどりの かんばん ですね！ ありがとう！"],
    ]),
    T("And where does Flight 1120 leave from?", "それから、1120びんは どこから でますか？", [
      ["It leaves from gate 41C, at 4:20.", "41Cばん ゲートから、4じ20ぷんに でます。", "Gate 41C at 4:20. Thank you so much!", "41Cばん ゲートで 4じ20ぷん ですね。ほんとうに ありがとう！"],
      ["It leaves from gate 41C. It's that way!", "41Cばん ゲートから でます。あちら ですよ！", "That way? Thank you! I'll hurry.", "あっち ですね？ ありがとう！ いそぎます。"],
    ]),
  ], ["Green signs, this way! Let's go to gate 41C together!", "みどりの かんばんは こっち！ いっしょに 41Cばん ゲートへ いこう！"]),

  L(999, "kiko", [
    T("Let's pretend I'm the clerk at the currency exchange. Hello! How can I help you?", "わたしは りょうがえじょの かかりの ひとって ことに しよう。こんにちは！ ごようけんを どうぞ。", [
      ["Hello. I'd like to change some yen, please.", "こんにちは。えんを りょうがえ したいのですが。", "Sure. Here are your dollars.", "かしこまりました。はい、ドル です。"],
      ["I'd like to change some yen to dollars, please.", "えんを ドルに りょうがえ したいのですが。", "Sure! Here are your dollars.", "かしこまりました！ はい、ドル です。"],
    ]),
    T("Is there anything else?", "ほかに なにか ありますか？", [
      ["Yes. Could we have some coins, too?", "はい。コインも いただけますか？", "Certainly. Here you are.", "かしこまりました。どうぞ。"],
      ["Could we have some coins, too? They're good for the bus.", "コインも いただけますか？ バスに のる とき べんり だから。", "Good idea! Here are some coins.", "いい かんがえ ですね！ はい、コイン です。"],
    ]),
    T("Here's your money. Let's count it together!", "はい、おかね です。いっしょに かぞえましょう！", [
      ["Ten, twenty, thirty dollars!", "10、20、30ドル！", "Perfect counting!", "かんぺきな かぞえかた！"],
      ["OK! Ten, twenty, thirty dollars! It's all here.", "うん！ 10、20、30ドル！ ぜんぶ ある。", "That's right! It's all here.", "そのとおり！ ぜんぶ ありますね。"],
    ]),
    T("Now let's switch! You're the clerk, and I'm the traveler. I'd like to change some yen, please!", "こんどは こうたい！ きみが かかりの ひとで、わたしが りょこうしゃ。えんを りょうがえ したいのですが。", [
      ["Certainly. Here you are.", "かしこまりました。どうぞ。", "Thank you!", "ありがとう！"],
      ["Certainly. Here you are. Here are your dollars.", "かしこまりました。どうぞ。はい、ドル です。", "Thank you! Dollars, at last!", "ありがとう！ やっと ドルだ！"],
    ]),
    T("Hmm, I'm not sure. Is it all here?", "うーん、わからないな。ぜんぶ あるかな？", [
      ["Yes! Let's count it together.", "はい！ いっしょに かぞえましょう。", "Ten, twenty, thirty dollars! It's all here.", "10、20、30ドル！ ぜんぶ ある。"],
      ["I'm sure it is! Let's count it together.", "きっと ありますよ！ いっしょに かぞえましょう。", "OK! Ten, twenty, thirty! Yes, it's all here.", "うん！ 10、20、30！ よかった、ぜんぶ ある。"],
    ]),
  ], ["Ten, twenty, thirty dollars! Now we're ready for Brightwater!", "10、20、30ドル！ これで ブライトウォーターへ いく じゅんびは ばっちり！"]),

  L(1000, "birimo", [
    T("Let's pretend I'm Skye. Hello, my friends! Welcome to Brightwater!", "ぼくは スカイって ことに しよう。こんにちは、みんな！ ブライトウォーターへ ようこそ！", [
      ["Skye! You're here!", "スカイ！ きて くれたんだ！", "Of course! I flew all the way here to meet you.", "もちろん！ みんなに あいたくて、ここまで ずっと とんで きたの。"],
      ["Skye! You're here! Thank you for coming!", "スカイ！ きて くれたんだ！ きて くれて ありがとう！", "My pleasure! I flew all the way here.", "どういたしまして！ ここまで ずっと とんで きたの。"],
    ]),
    T("You're finally here! Tell me your big news!", "やっと ついたね！ おおきな ニュースを おしえて！", [
      ["We've arrived! This is our 1,000th lesson!", "ついたよ！ きょうは 1000かいめの レッスン なんだ！", "One thousand lessons? Wow!", "1000かい？ すごい！"],
      ["Guess what? This is our 1,000th lesson!", "ねえ きいて！ きょうは 1000かいめの レッスン なんだ！", "Wow! That's amazing!", "わあ！ すごいね！"],
    ]),
    T("Look at the arrivals gate! What do you see?", "とうちゃく ロビーの でぐちを みて！ なにが みえる？", [
      ["There's a big 1,000 balloon!", "おおきな 1000の ふうせんが ある！", "Yes! It's for you!", "そう！ みんなの ための ふうせんだよ！"],
      ["I see a big balloon! It says 1,000!", "おおきな ふうせんが みえる！ 1000って かいて ある！", "That's right! It's a celebration balloon!", "そのとおり！ おいわいの ふうせんだよ！"],
    ]),
    T("Congratulations! Here's your second stamp.", "おめでとう！ はい、2つめの スタンプよ。", [
      ["Thank you, Skye!", "ありがとう、スカイ！", "You're welcome! You earned it.", "どういたしまして！ みんなが がんばった からよ。"],
      ["Thank you, Skye! It's a golden balloon!", "ありがとう、スカイ！ きんいろの ふうせんだ！", "Yes! A golden balloon for 1,000 lessons!", "そう！ 1000かいの きんいろの ふうせん！"],
    ]),
    T("What was the most fun at the airport?", "くうこうで いちばん たのしかった ことは なに？", [
      ["The check-in role-play was the most fun!", "チェックインの ロールプレイが いちばん たのしかった！", "Ha ha! You were a great clerk!", "あはは！ すてきな かかりの ひと だったね！"],
      ["Flying above the clouds was the most fun!", "くもの うえを とんだのが いちばん たのしかった！", "I love flying above the clouds, too!", "わたしも くもの うえを とぶのが だいすき！"],
      ["I think 〇〇 was the most fun!", "〇〇 が いちばん たのしかったと おもう！", "That sounds fun! What a great trip!", "たのしそう！ すてきな たびだね！"],
    ]),
    T("Now let's switch! You're Skye, and I'm a traveler. Hello! I just landed in Brightwater!", "こんどは こうたい！ きみが スカイで、ぼくが りょこうしゃ。こんにちは！ いま ブライトウォーターに ついたよ！", [
      ["Welcome to Brightwater!", "ブライトウォーターへ ようこそ！", "Thank you! What a beautiful town!", "ありがとう！ なんて きれいな まち！"],
      ["Welcome to Brightwater! Congratulations! Here's your second stamp.", "ブライトウォーターへ ようこそ！ おめでとう！ はい、2つめの スタンプ。", "Thank you, Skye! A golden balloon stamp!", "ありがとう、スカイ！ きんいろの ふうせんの スタンプだ！"],
    ]),
  ], ["One thousand lessons! Let's keep going, everyone!", "1000かい！ みんな、これからも がんばろう！"]),

  L(1001, "haru", [
    T("Let's pretend I'm Mr. Lee at the front desk. Good evening. Welcome to the Seagull Hotel!", "ぼくは フロントの リーさんって ことに しよう。こんばんは。シーガル・ホテルへ ようこそ！", [
      ["Good evening. I have a reservation under the name Haru.", "こんばんは。ハルの なまえで よやく して います。", "Let me check. Yes, five guests.", "おしらべ します。はい、5めいさま ですね。"],
      ["Hello! I have a reservation under the name Haru.", "こんにちは！ ハルの なまえで よやく して います。", "Let me check. Yes, here it is. Five guests.", "おしらべ します。はい、ありました。5めいさま ですね。"],
    ]),
    T("How many nights are you staying?", "なんぱく されますか？", [
      ["Four nights, please.", "よんぱく おねがいします。", "Four nights. Very good.", "よんぱく ですね。かしこまりました。"],
      ["Four nights. We can't wait to see the town!", "よんぱく です。まちを みるのが たのしみ です！", "Four nights. There's so much to see here!", "よんぱく ですね。ここには みる ところが たくさん ありますよ！"],
    ]),
    T("Here's your room key. You're in Room 512!", "へやの かぎ です。512ごうしつ ですよ！", [
      ["Thank you! Room 512.", "ありがとう！ 512ごうしつ ですね。", "That's right. The elevator is over there.", "そうです。エレベーターは あちら です。"],
      ["Thank you! Is it on the fifth floor?", "ありがとう！ 5かい ですか？", "Yes, it is. The elevator is over there.", "はい、そうです。エレベーターは あちら です。"],
    ]),
    T("Breakfast is from seven to ten. What time will you come?", "ちょうしょくは 7じから 10じまで です。なんじに きますか？", [
      ["At seven! I want to be the first one there.", "7じに！ いちばんのりが したいです。", "Ha ha! I'll have the pancakes ready for you!", "あはは！ パンケーキを よういして おきますね！"],
      ["At eight. I want to sleep a little longer.", "8じに。もう すこし ねたいです。", "Good idea. Sleep well after your long trip!", "いい かんがえ ですね。ながい たびの あとは ゆっくり ねて ください！"],
    ]),
    T("Now let's switch! You're Mr. Lee, and I'm the guest. Good evening!", "こんどは こうたい！ きみが リーさんで、ぼくが おきゃくさん。こんばんは！", [
      ["Good evening! How many nights are you staying?", "こんばんは！ なんぱく されますか？", "Four nights, please!", "よんぱく おねがいします！"],
      ["Good evening. Here's your room key. Breakfast is from seven to ten.", "こんばんは。へやの かぎ です。ちょうしょくは 7じから 10じまで です。", "Seven to ten? I'll be the first one there!", "7じから 10じ？ いちばんのり するぞ！"],
    ]),
  ], ["Room 512, here we come! Let's go up!", "512ごうしつへ しゅっぱつ！ うえに いこう！"]),

  L(1002, "riko", [
    T("Let's pretend I'm Mr. Lee at the front desk. Ring, ring! Hello, front desk. How can I help you?", "わたしは フロントの リーさんって ことに しよう。リン、リン！ はい、フロント です。どう なさいましたか？", [
      ["Hello. Could I have an extra pillow, please?", "もしもし。まくらを もう 1つ もらえますか？", "Of course. I'll bring one right away.", "もちろん。すぐに おもち します。"],
      ["Hi! This is Room 512. Could I have an extra pillow, please?", "もしもし！ 512ごうしつ です。まくらを もう 1つ もらえますか？", "Room 512? Of course! I'll bring one right away.", "512ごうしつ ですね？ もちろん！ すぐに おもち します。"],
    ]),
    T("Is there anything else?", "ほかに なにか ありますか？", [
      ["Yes. Could I have two more towels, please?", "はい。タオルを あと 2まい もらえますか？", "Sure! I'll bring them with the pillow.", "かしこまりました！ まくらと いっしょに おもち しますね。"],
      ["No, thank you. That's all.", "いいえ、だいじょうぶ です。それだけ です。", "All right. I'll be there soon.", "かしこまりました。すぐに うかがいます。"],
    ]),
    T("Knock, knock! I'm here with your pillow. Is everything OK in your room?", "コン、コン！ まくらを おもち しました。おへやは だいじょうぶ ですか？", [
      ["It's a little hot. Would you mind opening the window?", "ちょっと あついです。まどを あけて もらえますか？", "Not at all. There you go! Now you can smell the sea.", "もちろん。どうぞ！ これで うみの においが しますよ。"],
      ["Would you mind opening the window? I can't open it.", "まどを あけて もらえますか？ あけられ ないんです。", "Not at all. It's a little stiff. There you go!", "もちろん。ちょっと かたい ですね。はい、どうぞ！"],
    ]),
    T("Oh, the sun is very bright now. What else can I do?", "あら、ひざしが とても まぶしく なりましたね。ほかに なにを しましょうか？", [
      ["Would you mind closing the curtains?", "カーテンを しめて もらえますか？", "Not at all. There you go.", "もちろん。どうぞ。"],
      ["Would you mind closing the curtains? The sun is in my eyes.", "カーテンを しめて もらえますか？ ひざしが まぶしいんです。", "Not at all. Is that better?", "もちろん。これで どうですか？"],
    ]),
    T("Now let's switch! You're Mr. Lee, and I'm the guest. Would you mind opening the window?", "こんどは こうたい！ きみが リーさんで、わたしが おきゃくさん。まどを あけて もらえますか？", [
      ["No, not at all. There you go.", "ええ、もちろん。どうぞ。", "Thank you! Ah, fresh air!", "ありがとう！ ああ、きもちいい くうき！"],
      ["No, not at all. Can you smell the sea?", "ええ、もちろん。うみの においが しますか？", "Yes! I love the smell of the sea!", "うん！ うみの においって だいすき！"],
    ]),
  ], ["Very polite requests! Have a nice stay in Room 512!", "とても ていねいな たのみかた！ 512ごうしつで ゆっくり してね！"]),

  L(1003, "kiko", [
    T("Let's pretend I'm Mr. Lee at the front desk. Good morning! How can I help you?", "わたしは フロントの リーさんって ことに しよう。おはようございます！ どう なさいましたか？", [
      ["Excuse me. Do you know where the nearest station is?", "すみません。いちばん ちかい えきが どこか しって いますか？", "Yes! It's Clock Tower Station.", "はい！ クロックタワー駅 です。"],
      ["Good morning! Do you know where the nearest station is?", "おはようございます！ いちばん ちかい えきが どこか しって いますか？", "Good morning! Yes, it's Clock Tower Station.", "おはようございます！ はい、クロックタワー駅 です。"],
    ]),
    T("It's not far from here. Anything else?", "ここから とおく ないですよ。ほかには？", [
      ["Could you tell me how to get there?", "そこへの いきかたを おしえて もらえますか？", "Sure. It's a five-minute walk. Go straight and turn right at the bakery.", "はい。あるいて 5ふん です。まっすぐ いって、パンやさんの かどを みぎに まがって ください。"],
      ["Thank you! Could you tell me how to get there?", "ありがとう！ そこへの いきかたを おしえて もらえますか？", "Of course. It's a five-minute walk. Go straight and turn right at the bakery.", "もちろん。あるいて 5ふん です。まっすぐ いって、パンやさんの かどを みぎに まがって ください。"],
    ]),
    T("Can you say it back to me?", "もう いちど いって みて もらえますか？", [
      ["Sure. Go straight and turn right at the bakery.", "はい。まっすぐ いって、パンやさんの かどを みぎ。", "That's right! You listened well.", "そのとおり！ よく きいて いましたね。"],
      ["OK. Go straight and turn right at the bakery. It's a five-minute walk.", "はい。まっすぐ いって、パンやさんの かどを みぎ。あるいて 5ふん ですね。", "Perfect! You won't get lost.", "かんぺき！ これなら まよいませんね。"],
    ]),
    T("By the way, that bakery has great cinnamon rolls. Do you like sweet bread?", "ところで、その パンやさんの シナモンロールは とても おいしいんですよ。あまい パンは すき？", [
      ["Yes! Let's buy some on the way.", "うん！ とちゅうで かおう。", "Good idea! They're still warm in the morning.", "いい かんがえ！ あさは まだ あたたかいですよ。"],
      ["Not really. I like salty bread better.", "あまり。しょっぱい パンの ほうが すき。", "Then try the cheese bread! It's very popular.", "じゃあ チーズパンを ためして みて！ とても にんきが あるの。"],
    ]),
    T("Now let's switch! You're Mr. Lee, and I'm a guest. How far is the station?", "こんどは こうたい！ きみが リーさんで、わたしが おきゃくさん。えきまで どのくらい ですか？", [
      ["It's a five-minute walk.", "あるいて 5ふん です。", "Only five minutes? Thank you!", "たった 5ふん？ ありがとう！"],
      ["It's a five-minute walk. Go straight and turn right at the bakery.", "あるいて 5ふん です。まっすぐ いって、パンやさんの かどを みぎに まがって ください。", "Turn right at the bakery. Got it! Thank you!", "パンやさんの かどを みぎ ですね。わかりました！ ありがとう！"],
    ]),
  ], ["Let's go to Clock Tower Station! Stay close, everyone!", "クロックタワー駅へ いこう！ みんな、はなれないでね！"]),

  L(1004, "birimo", [
    T("Let's pretend I'm Mr. Lee at the front desk. Hello! Are you going out today?", "ぼくは フロントの リーさんって ことに しよう。こんにちは！ きょうは おでかけ ですか？", [
      ["Yes! Could you recommend a good restaurant?", "はい！ いい レストランを おすすめ して もらえますか？", "Of course. What kind of food do you like?", "もちろん。どんな たべものが すき ですか？"],
      ["Yes. We're hungry! Could you recommend a good restaurant?", "はい。おなかが すきました！ いい レストランを おすすめ して もらえますか？", "Hungry? Then let me help! What kind of food do you like?", "おなかが すいたの？ じゃあ まかせて！ どんな たべものが すき ですか？"],
    ]),
    T("Meat, noodles, or fish? Tell me!", "おにく、めん、それとも おさかな？ おしえて！", [
      ["We love fish.", "わたしたちは おさかなが だいすき です。", "Fish! I know a great place.", "おさかな！ すてきな おみせを しってますよ。"],
      ["We love fish. Do you know a good place?", "わたしたちは おさかなが だいすき です。いい おみせを しって いますか？", "Yes, I do! A really good one.", "ええ、しってますよ！ とても いい おみせ です。"],
    ]),
    T("How about the fish restaurant by the river? The fish soup is excellent!", "かわぞいの おさかな レストランは どうですか？ フィッシュスープが さいこう ですよ！", [
      ["That sounds great! Is there a children's menu?", "よさそう！ こどもの メニューは ありますか？", "Yes! Fish and chips and fruit juice.", "はい！ フィッシュ・アンド・チップスと フルーツジュース です。"],
      ["Sounds good! What time does it open?", "いいですね！ なんじに あきますか？", "It opens at eleven. You can go for lunch!", "11じに あきますよ。おひるごはんに いけますね！"],
    ]),
    T("Here's the guidebook. You can see the restaurant on this map. Can you find it?", "これが ガイドブック です。この ちずに レストランが のって いますよ。みつけられますか？", [
      ["Yes! It's right by the river.", "はい！ かわの すぐ そば です。", "That's it! It's a short walk from here.", "それ です！ ここから すこし あるけば つきますよ。"],
      ["Yes! It's next to the bridge.", "はい！ はしの となり です。", "Great eyes! The bridge is easy to find.", "よく みつけましたね！ はしは すぐ わかりますよ。"],
    ]),
    T("Now let's switch! You're Mr. Lee, and I'm a hungry guest. Could you recommend a good restaurant?", "こんどは こうたい！ きみが リーさんで、ぼくが おなかぺこぺこの おきゃくさん。いい レストランを おすすめ して もらえますか？", [
      ["Of course! What kind of food do you like?", "もちろん！ どんな たべものが すき ですか？", "I love fish! And snacks, too!", "おさかなが だいすき！ それに おやつも！"],
      ["Sure! How about the fish restaurant by the river?", "はい！ かわぞいの おさかな レストランは どうですか？", "Fish soup? Yum! Let's go!", "フィッシュスープ？ おいしそう！ いこう！"],
    ]),
  ], ["Fish soup, here we come! I'm so hungry!", "フィッシュスープ、いま いくよ！ おなか ぺこぺこ！"]),

  L(1005, "haru", [
    T("Let's pretend I'm Mr. Lee. Welcome back to the Seagull Hotel! Oh, it's raining outside!", "ぼくは リーさんって ことに しよう。シーガル・ホテルへ おかえりなさい！ あっ、そとは あめ ですね！", [
      ["Hello! It's raining. I'd like to borrow an umbrella. Could you lend me one?", "こんにちは！ あめが ふって います。かさを かりたいです。1ぽん かして もらえますか？", "Sure! Let me look.", "かしこまりました！ さがして みますね。"],
      ["Yes! I'd like to borrow an umbrella. Could you lend me one?", "はい！ かさを かりたいです。1ぽん かして もらえますか？", "Of course! Let me look in the back.", "もちろん！ おくを さがして みますね。"],
    ]),
    T("Would you mind waiting a moment?", "すこし まって いただけますか？", [
      ["No, not at all.", "ぜんぜん かまいませんよ。", "Thank you!", "ありがとう ございます！"],
      ["No, not at all. Take your time.", "ぜんぜん かまいませんよ。ごゆっくり。", "Thank you! I'll be right back.", "ありがとう ございます！ すぐ もどりますね。"],
    ]),
    T("Here you are, a yellow one. Please bring it back before you check out.", "はい、きいろい かさ です。チェックアウトの まえに かえして くださいね。", [
      ["Thank you! I'll bring it back.", "ありがとう！ ちゃんと かえします。", "Thank you. Stay dry!", "ありがとう ございます。ぬれないように ね！"],
      ["OK! Thank you so much. I love yellow!", "わかりました！ ほんとうに ありがとう。きいろ だいすき！", "Ha ha! It's a happy color for a rainy day.", "あはは！ あめの ひに ぴったりの げんきな いろ ですね。"],
    ]),
    T("Where are you going in the rain?", "あめの なか、どこへ いくんですか？", [
      ["To the City Museum. It's near the river.", "シティ・ミュージアム です。かわの ちかく なんです。", "The museum! It's a great place on a rainy day.", "はくぶつかん！ あめの ひに ぴったりの ところ ですね。"],
      ["To the bakery near the station!", "えきの ちかくの パンやさん です！", "Yum! Their cinnamon rolls are the best.", "おいしそう！ あそこの シナモンロールは さいこう ですよ。"],
    ]),
    T("Now let's switch! You're Mr. Lee, and I'm the guest. I'd like to borrow an umbrella. Could you lend me one?", "こんどは こうたい！ きみが リーさんで、ぼくが おきゃくさん。かさを かりたいです。1ぽん かして もらえますか？", [
      ["Of course. Please bring it back before you check out.", "もちろん。チェックアウトの まえに かえして くださいね。", "I will! Thank you!", "はい！ ありがとう！"],
      ["Sure! Would you mind waiting a moment?", "はい！ すこし まって いただけますか？", "No, not at all. I'll wait here.", "ぜんぜん かまいませんよ。ここで まって いますね。"],
    ]),
    T("Look! Skye is here with the Wing Stamp Book! What do you say?", "みて！ スカイが ウィング・スタンプ帳を もって きたよ！ なんて いう？", [
      ["Wow! Our third stamp! Hooray!", "わあ！ 3つめの スタンプ！ やったあ！", "Stamp! It's a little yellow umbrella!", "ポン！ ちいさな きいろい かさの スタンプだ！"],
      ["Skye came all the way here! How nice!", "スカイが ここまで きて くれた！ うれしい！", "She says, “Great job with your hotel English!”", "スカイが「ホテルの えいご、よく できたね！」って いってるよ！"],
    ]),
  ], ["Three stamps now! Let's go out with our yellow umbrella!", "これで スタンプは 3つ！ きいろい かさを もって でかけよう！"]),

  L(1006, "riko", [
    T("Let's pretend I'm a Baggage Service agent. Hello. How can I help you?", "わたしは てにもつ サービスの スタッフって ことに しよう。こんにちは。どう なさいましたか？", [
      ["Hello. My suitcase didn't arrive.", "こんにちは。スーツケースが とどかなかったんです。", "I'm very sorry. Let's find it together.", "たいへん もうしわけ ありません。いっしょに さがしましょう。"],
      ["My suitcase didn't arrive. I was on Flight 1120 from Skyport.", "スーツケースが とどかなかったんです。スカイポートからの 1120びんに のって いました。", "Flight 1120. I'm very sorry. Let's find it.", "1120びん ですね。たいへん もうしわけ ありません。さがしましょう。"],
    ]),
    T("What does it look like?", "どんな スーツケース ですか？", [
      ["It's big and blue, with a yellow ribbon on the handle.", "おおきくて あおくて、とってに きいろい リボンが ついて います。", "A yellow ribbon. That helps a lot!", "きいろい リボン ですね。とても たすかります！"],
      ["It's big and blue. It has a yellow ribbon.", "おおきくて あおい です。きいろい リボンが ついて います。", "Big and blue, with a yellow ribbon. Got it.", "おおきくて あおくて、きいろい リボン。わかりました。"],
    ]),
    T("Could you fill out this form, please?", "この ようしに きにゅう して いただけますか？", [
      ["Sure. Do you have a pen?", "はい。ペンは ありますか？", "Yes. Here's a pen.", "はい。ペンを どうぞ。"],
      ["Of course. I'll fill it out now.", "もちろん。いま かきます。", "Thank you. Take your time.", "ありがとう ございます。ゆっくりで いいですよ。"],
    ]),
    T("Write your hotel name here. Where are you staying?", "ここに ホテルの なまえを かいて ください。どこに とまって いますか？", [
      ["At the Seagull Hotel in Brightwater.", "ブライトウォーターの シーガル・ホテル です。", "Thank you. We'll send your suitcase there.", "ありがとう ございます。スーツケースは そこへ おとどけ します。"],
      ["We're at the Seagull Hotel, near the Clock Tower.", "とけいだいの ちかくの シーガル・ホテル です。", "I know it! We'll bring your suitcase there.", "しって います！ スーツケースを そこへ おとどけ しますね。"],
    ]),
    T("Now let's switch! You're the agent, and I'm the traveler. Oh no, my suitcase didn't arrive!", "こんどは こうたい！ きみが スタッフで、わたしが りょこうしゃ。たいへん、スーツケースが とどかなかったの！", [
      ["I'm very sorry. What does it look like?", "たいへん もうしわけ ありません。どんな スーツケース ですか？", "It's small and red, with a cat sticker.", "ちいさくて あかくて、ねこの シールが はって あるの。"],
      ["Oh no! What does it look like? Could you fill out this form, please?", "たいへん！ どんな スーツケース ですか？ この ようしに きにゅう して いただけますか？", "Sure! It's small and red. I'll write it here.", "はい！ ちいさくて あかい の。ここに かきますね。"],
    ]),
  ], ["You stayed so calm! The suitcase will come soon.", "とても おちついて いたね！ スーツケースは すぐ とどくよ。"]),

  L(1007, "kiko", [
    T("Let's pretend I'm Mr. Lee at the front desk. Ring, ring! Front desk. How can I help you?", "わたしは フロントの リーさんって ことに しよう。リン、リン！ フロント です。どう なさいましたか？", [
      ["Hello, this is Room 512. I'm afraid the air conditioner is broken.", "もしもし、512ごうしつ です。ざんねん ですが、エアコンが こわれて います。", "Room 512? Oh no! I'm sorry to hear that.", "512ごうしつ ですね？ あら！ それは たいへん です。"],
      ["Hello. I'm afraid the air conditioner is broken.", "もしもし。ざんねん ですが、エアコンが こわれて います。", "Oh no! I'm sorry to hear that.", "あら！ それは たいへん です。"],
    ]),
    T("What's the problem?", "どう なって いますか？", [
      ["It's making a strange noise.", "へんな おとが して います。", "A strange noise? That's not good.", "へんな おと？ それは よく ないですね。"],
      ["It's making a strange noise. It's very loud!", "へんな おとが して います。とても うるさいんです！", "A loud noise? Oh dear!", "おおきな おと？ たいへん！"],
    ]),
    T("Is the room very hot?", "おへやは とても あつい ですか？", [
      ["Yes, it's very hot. Could you check it for us, please?", "はい、とても あつい です。しらべて いただけますか？", "Of course.", "もちろん です。"],
      ["Yes. Could you check it for us, please?", "はい。しらべて いただけますか？", "Certainly.", "かしこまりました。"],
    ]),
    T("I'm sorry. We'll send someone right away!", "もうしわけ ありません。すぐに ひとを いかせます！", [
      ["Thank you so much!", "ほんとうに ありがとう ございます！", "You're welcome. Please wait a moment.", "どういたしまして。すこし おまち ください。"],
      ["Thank you! We'll wait in the room.", "ありがとう！ へやで まって います。", "Thank you. Help is on the way!", "ありがとう ございます。いま むかって いますよ！"],
    ]),
    T("Now let's switch! You're Mr. Lee, and I'm the guest. Hello? The air conditioner is making a strange noise!", "こんどは こうたい！ きみが リーさんで、わたしが おきゃくさん。もしもし？ エアコンから へんな おとが するの！", [
      ["I'm sorry. We'll send someone right away.", "もうしわけ ありません。すぐに ひとを いかせます。", "Thank you! That's very kind.", "ありがとう！ とても しんせつ ですね。"],
      ["Oh no! I'm sorry. We'll send someone right away.", "たいへん！ もうしわけ ありません。すぐに ひとを いかせます。", "Thank you so much!", "ほんとうに ありがとう！"],
    ]),
  ], ["Phew! Help is coming. Let's drink some cold water!", "ふう！ しゅうりの 人が きて くれるよ。つめたい おみずを のもう！"]),

  L(1008, "birimo", [
    T("Let's pretend I'm Sam, the repair person. I looked at your air conditioner. I'm sorry, but we can't fix it until tomorrow.", "ぼくは しゅうりの ひと、サムって ことに しよう。エアコンを みたよ。もうしわけ ないけど、あしたまで なおせないんだ。", [
      ["That's OK. Could you give us a different room instead?", "だいじょうぶ です。かわりに ちがう へやに して もらえますか？", "Good idea! Let's ask Mr. Lee at the front desk.", "いい かんがえ！ フロントの リーさんに たのもう。"],
      ["That's OK. But it's going to be a hot night.", "だいじょうぶ です。でも、あつい よるに なりそう。", "I know. Let's ask Mr. Lee for help.", "そうだよね。リーさんに そうだん しよう。"],
    ]),
    T("Now I'm playing Mr. Lee! Good evening. How can I help you?", "こんどは ぼくが リーさんの やく！ こんばんは。どう なさいましたか？", [
      ["Could you give us a different room instead?", "かわりに ちがう へやに して もらえますか？", "Of course.", "もちろん です。"],
      ["The air conditioner is broken. Could you give us a different room instead?", "エアコンが こわれて いるんです。かわりに ちがう へやに して もらえますか？", "I'm so sorry about that. Of course!", "それは もうしわけ ありません。もちろん です！"],
    ]),
    T("Would you like a room with a view of the Clock Tower?", "クロックタワーが みえる へやは いかがですか？", [
      ["Yes! That sounds great!", "はい！ すてき です！", "Wonderful! The tower lights up in gold at night!", "よかった！ よるは クロックタワーが きんいろに ひかるんですよ！"],
      ["Sure! Is it on a high floor?", "はい！ たかい かい ですか？", "Yes, it is! The view is amazing!", "はい、そうです！ ながめが すばらしい ですよ！"],
    ]),
    T("Now let's switch! You're Sam, and I'm the guest. Can you fix the air conditioner today?", "こんどは こうたい！ きみが サムで、ぼくが おきゃくさん。エアコンは きょう なおせますか？", [
      ["No. I'm sorry, but we can't fix it until tomorrow.", "いいえ。もうしわけ ないけど、あしたまで なおせないんです。", "Oh no! It's going to be a hot night.", "そんなあ！ あつい よるに なりそう。"],
      ["No, I'm sorry, but we can't fix it until tomorrow. It needs a new part.", "いいえ、もうしわけ ないけど、あしたまで なおせないんです。あたらしい ぶひんが いるんです。", "A new part? Oh no!", "あたらしい ぶひん？ そんなあ！"],
    ]),
    T("Now you're Mr. Lee! Could you give us a different room instead?", "こんどは きみが リーさん！ かわりに ちがう へやに して もらえますか？", [
      ["Of course. Would you like a room with a view of the Clock Tower?", "もちろん。クロックタワーが みえる へやは いかがですか？", "That sounds great! Thank you so much.", "すてき！ ほんとうに ありがとう。"],
      ["Sure! Would you like a room with a view of the Clock Tower? It lights up at night.", "はい！ クロックタワーが みえる へやは いかがですか？ よるは ひかるんですよ。", "Wow! That sounds great!", "わあ！ すてき！"],
    ]),
  ], ["Thank you for changing rooms so quickly! Let's watch the tower tonight!", "すぐに へやを かえて くれて ありがとう！ こんやは クロックタワーを ながめよう！"]),

  L(1009, "haru", [
    T("Let's pretend I'm Mr. Lee, and you're Ms. Emma. Oh, you look worried. What's wrong?", "ぼくは リーさんで、きみは エマせんせいって ことに しよう。あれ、しんぱい そうな かお ですね。どう しましたか？", [
      ["Excuse me, Mr. Lee. I lost my passport. What should I do?", "すみません、リーさん。パスポートを なくしました。どう したら いいですか？", "Don't worry. We'll find it together.", "しんぱい いりませんよ。いっしょに さがしましょう。"],
      ["I lost my passport. What should I do?", "パスポートを なくしました。どう したら いいですか？", "Oh no! Don't worry. I'll help you.", "それは たいへん！ しんぱい いりません。おてつだい しますね。"],
    ]),
    T("First, did you check your bags?", "まず、かばんは しらべましたか？", [
      ["No, not yet. Let's stay calm and check our bags.", "いいえ、まだ です。おちついて、かばんを しらべましょう。", "Good idea. Take your time.", "いい かんがえ です。ゆっくりで いいですよ。"],
      ["Yes. It's not in my bag.", "はい。かばんには ありません。", "OK. Then let's think together.", "わかりました。じゃあ いっしょに かんがえましょう。"],
    ]),
    T("Where did you last use it?", "さいごに パスポートを つかったのは どこ ですか？", [
      ["At the Baggage Service desk!", "てにもつ サービスの まどぐち です！", "The Baggage Service desk at the airport! Good thinking.", "くうこうの てにもつ サービスの まどぐち ですね！ よく おもいだしました。"],
      ["I think it was at the airport.", "くうこう だったと おもいます。", "At the airport. Maybe they have it!", "くうこう ですね。むこうに あるかも しれません！"],
    ]),
    T("What would you like me to do?", "わたしは なにを しましょうか？", [
      ["Could you call the airport for us, please?", "くうこうに でんわして もらえますか？", "Certainly. Let me call now.", "かしこまりました。いま でんわ しますね。"],
      ["Could you call the Baggage Service desk for us, please?", "てにもつ サービスの まどぐちに でんわして もらえますか？", "Certainly. I'll call them right now.", "かしこまりました。すぐ でんわ しますね。"],
    ]),
    T("Now let's switch! You're Mr. Lee, and I'm the guest. My passport is lost. Please call the airport for me!", "こんどは こうたい！ きみが リーさんで、ぼくが おきゃくさん。パスポートが ないんです。くうこうに でんわして ください！", [
      ["Certainly. Let me call them now.", "かしこまりました。いま でんわ しますね。", "Thank you so much!", "ほんとうに ありがとう！"],
      ["Certainly. Good news! They have it, and it's safe.", "かしこまりました。よい しらせ です！ むこうに あって、ぶじ ですよ。", "Oh, what a relief! Thank you!", "ああ、よかった！ ありがとう！"],
    ]),
  ], ["Good news! The passport is safe. Let's go get it!", "よかった！ パスポートは ぶじ だって。とりに いこう！"]),

  L(1010, "riko", [
    T("Let's pretend I'm Mr. Lee. Ring, ring! Front desk. How can I help you?", "わたしは リーさんって ことに しよう。リン、リン！ フロント です。どう なさいましたか？", [
      ["Hello. I'm afraid the shower is broken.", "もしもし。ざんねん ですが、シャワーが こわれて いるようです。", "I'm so sorry. We'll fix it right away.", "たいへん もうしわけ ありません。すぐに なおします。"],
      ["Hi, I'm calling from our new room. I'm afraid the shower is broken.", "もしもし、あたらしい へやから です。ざんねん ですが、シャワーが こわれて いるようです。", "Your new room? I'm so sorry. We'll fix it right away.", "あたらしい おへや ですね？ たいへん もうしわけ ありません。すぐに なおします。"],
    ]),
    T("The shower works again now. Is there anything else?", "シャワーは もう なおりました。ほかに なにか ありますか？", [
      ["Yes! This card is for you.", "はい！ この カード、リーさんに どうぞ。", "For me? How lovely!", "わたしに？ うれしい！"],
      ["Yes. We made a thank-you card for you!", "はい。おれいの カードを つくったんです！", "A thank-you card? How lovely!", "おれいの カード？ うれしい！"],
    ]),
    T("What does your card say?", "カードには なんて かいて あるの？", [
      ["Thank you for your help. That's very kind of you.", "たすけて くれて ありがとう ございます。とても ごしんせつに。", "Oh, thank you! That makes me so happy.", "まあ、ありがとう！ とても うれしいです。"],
      ["It's from Ms. Emma. Thank you for finding my passport.", "エマせんせい からです。「パスポートを みつけて くれて ありがとう。」", "You're welcome. It was my pleasure.", "どういたしまして。おやくに たてて うれしいです。"],
    ]),
    T("Now let's switch! You're Mr. Lee, and I'm the guest. Thank you for finding my passport!", "こんどは こうたい！ きみが リーさんで、わたしが おきゃくさん。パスポートを みつけて くれて ありがとう！", [
      ["You're welcome. It was my pleasure.", "どういたしまして。おやくに たてて うれしい です。", "You're the best!", "さいこう！"],
      ["You're welcome. It was my pleasure. Have a safe trip!", "どういたしまして。おやくに たてて うれしい です。きを つけて たびを してね！", "Thank you! I will!", "ありがとう！ そうするね！"],
    ]),
    T("Ring, ring! Hello, front desk? I'm afraid the shower is broken again!", "リン、リン！ もしもし、フロント ですか？ ざんねん ですが、また シャワーが こわれた みたい！", [
      ["I'm so sorry. We'll fix it right away.", "たいへん もうしわけ ありません。すぐに なおします。", "Thank you! Problem solved!", "ありがとう！ これで かいけつ！"],
      ["Oh no! I'm so sorry. We'll fix it right away.", "たいへん！ もうしわけ ありません。すぐに なおします。", "Thank you so much! You're a great Mr. Lee.", "ほんとうに ありがとう！ すてきな リーさん だね。"],
    ]),
    T("Look! Skye is here with our fourth stamp! How do you feel?", "みて！ スカイが 4つめの スタンプを もって きたよ！ どんな きもち？", [
      ["I'm so happy! Four stamps now!", "すごく うれしい！ これで スタンプが 4つ！", "Me too! Only two more to go!", "わたしも！ あと 2つ だけ！"],
      ["Great! Only two more stamps to go!", "さいこう！ スタンプは あと 2つ だけ！", "Yes! We're almost there!", "うん！ もう すこしだね！"],
    ]),
  ], ["Problem solved, and four stamps! What a great day!", "もんだいも かいけつ して、スタンプも 4つ！ すてきな 1にち だね！"]),

  L(1011, "kiko", [
    T("Let's pretend I'm a tourist in Clock Tower Square. What a beautiful day! Oh, do you need help?", "わたしは とけいだいの ひろばに いる かんこうきゃくって ことに しよう。いい おてんき！ あら、なにか おこまり？", [
      ["Yes. Excuse me. Could you take our picture?", "はい。すみません。わたしたちの しゃしんを とって いただけますか？", "Sure! I'd love to.", "いいわよ！ よろこんで。"],
      ["Yes, please! Excuse me. Could you take our picture with the Clock Tower?", "はい、おねがいします！ すみません。とけいだいと いっしょに わたしたちの しゃしんを とって いただけますか？", "Of course! The tower looks great today.", "もちろん！ きょうの とけいだいは とても すてきね。"],
    ]),
    T("Which button do I press?", "どの ボタンを おせば いいの？", [
      ["Just press this button, please.", "この ボタンを おして ください。", "OK! Everyone, say cheese! Click!", "わかった！ みんな、はい チーズ！ カシャ！"],
      ["Just press this button, please. It's the big one.", "この ボタンを おして ください。おおきい ボタン です。", "The big one. Got it! Say cheese! Click!", "おおきい ボタンね。わかった！ はい チーズ！ カシャ！"],
    ]),
    T("Here's your camera. How does it look?", "はい、カメラ。どう かしら？", [
      ["Thank you so much! Could you take one more, please?", "ありがとう ございます！ もう 1まい おねがい できますか？", "Of course! Say cheese! Click!", "もちろん！ はい チーズ！ カシャ！"],
      ["It looks great! Thank you so much!", "すごく いい かんじ！ ほんとうに ありがとう！", "You're welcome! You all look so happy.", "どういたしまして！ みんな とても たのしそう。"],
    ]),
    T("Now let's switch! You take the picture, and I'm the traveler. Excuse me. Could you take our picture?", "こんどは こうたい！ きみが しゃしんを とる 人で、わたしが りょこうしゃ。すみません。わたしたちの しゃしんを とって いただけますか？", [
      ["Sure. Which button do I press?", "いいですよ。どの ボタンを おせば いいですか？", "Just press this button, please.", "この ボタンを おして ください。"],
      ["Sure! Which button do I press? This one?", "いいですよ！ どの ボタンを おせば いいですか？ これ？", "Yes, that one. Thank you!", "はい、それ です。ありがとう！"],
    ]),
    T("Ready? We're all smiling!", "じゅんび できた？ みんな にっこり してるよ！", [
      ["Say cheese! Click!", "はい チーズ！ カシャ！", "Thank you so much! Let me see.", "ほんとうに ありがとう！ みせて。"],
      ["OK! One, two, three, cheese! Click!", "うん！ いち、に、さん、チーズ！ カシャ！", "Ha ha! What a fun photographer!", "あはは！ たのしい カメラマンさん！"],
    ]),
  ], ["What a nice picture with the Clock Tower! Let's keep it forever!", "とけいだいと すてきな しゃしんが とれたね！ ずっと たいせつに しよう！"]),

  L(1012, "birimo", [
    T("Let's pretend I'm the waiter. Hello! Welcome to the fish restaurant. Here's your table by the window!", "ぼくは ウェイターって ことに しよう。こんにちは！ おさかな レストランへ ようこそ。まどぎわの おせき です！", [
      ["Thank you. Could we have the menu, please?", "ありがとう。メニューを いただけますか？", "Of course. Here you are.", "もちろん。どうぞ。"],
      ["Wow, a river view! Could we have the menu, please?", "わあ、かわが みえる！ メニューを いただけますか？", "Sure! Here you are. Enjoy the view!", "はい！ どうぞ。けしきも たのしんで ください！"],
    ]),
    T("What would you like?", "なにに なさいますか？", [
      ["I'd like the fish and chips, please.", "フィッシュ・アンド・チップスを おねがいします。", "Great choice! Our fish and chips are nice and crispy.", "いい えらび！ うちの フィッシュ・アンド・チップスは カリカリ ですよ。"],
      ["I'd like the fish soup, please.", "フィッシュスープを おねがいします。", "Our fish soup is the best in town!", "うちの フィッシュスープは まちで いちばん ですよ！"],
      ["I'd like 〇〇, please.", "〇〇 を おねがいします。", "Coming right up!", "すぐに おもち します！"],
    ]),
    T("Would you like something to drink?", "おのみものは いかがですか？", [
      ["Yes. Orange juice, please.", "はい。オレンジジュースを おねがいします。", "One orange juice. Coming right up!", "オレンジジュースを 1つ。すぐ おもち します！"],
      ["No, thank you. Water is fine.", "いいえ、けっこう です。おみずで だいじょうぶ です。", "Sure. Here's some cold water.", "かしこまりました。つめたい おみずを どうぞ。"],
    ]),
    T("Now let's switch! You're the waiter, and I'm the customer. I'm ready to order!", "こんどは こうたい！ きみが ウェイターで、ぼくが おきゃくさん。ちゅうもん したいな！", [
      ["What would you like?", "なにに なさいますか？", "I'd like the fish and chips and a big cookie, please!", "フィッシュ・アンド・チップスと おおきい クッキーを おねがいします！"],
      ["Hello! What would you like?", "こんにちは！ なにに なさいますか？", "I'd like the children's plate, please! With a cookie!", "こどもの プレートを おねがいします！ クッキーも つけて！"],
    ]),
    T("Let's switch back! I'm the waiter again. Did you enjoy your meal?", "また こうたい！ ぼくが ウェイターに もどるね。おしょくじは いかが でしたか？", [
      ["Yes! Could we have the check, please?", "はい！ おかんじょうを おねがい できますか？", "Of course. Here you are.", "もちろん。どうぞ。"],
      ["Yes, it was delicious! Could we have the check, please?", "はい、とても おいしかった です！ おかんじょうを おねがい できますか？", "Thank you! I'll bring it right away.", "ありがとう ございます！ すぐに おもち します。"],
    ]),
  ], ["Thank you for coming! Please come again!", "ごらいてん ありがとう ございました！ また きて くださいね！"]),

  L(1013, "haru", [
    T("Let's pretend I'm Mr. Green, a traveler at the hotel. Ding! Here's the elevator. Which floor are you going to?", "ぼくは ホテルに とまって いる りょこうしゃの グリーンさんって ことに しよう。チン！ エレベーターが きたよ。なんがいに いきますか？", [
      ["The fifth floor, please.", "5かいを おねがいします。", "Sure. I'll press it for you. Beep!", "はい。おして おきますね。ピッ！"],
      ["The fifth floor, please. Thank you!", "5かいを おねがいします。ありがとう！", "You're welcome. Beep!", "どういたしまして。ピッ！"],
    ]),
    T("Oh, someone is coming. It's Mrs. Brown with a big bag!", "あっ、だれか くるよ。おおきな かばんを もった ブラウンさんだ！", [
      ["Could you hold the door, please?", "ドアを おさえて いただけますか？", "Of course. After you, Mrs. Brown!", "もちろん。おさきに どうぞ、ブラウンさん！"],
      ["Wait! Could you hold the door, please?", "まって！ ドアを おさえて いただけますか？", "Sure! There, the door is open.", "いいですよ！ ほら、ドアは あいて います。"],
    ]),
    T("Mrs. Brown is in, too. Can you ask her where she's going?", "ブラウンさんも のったね。どこへ いくか きいて くれる？", [
      ["Sure! Which floor are you going to?", "いいよ！ なんがいに いきますか？", "She says, “The seventh floor, please.”", "ブラウンさんは「7かいを おねがいします」だって。"],
      ["OK! Excuse me, which floor are you going to?", "うん！ すみません、なんがいに いきますか？", "She says, “The seventh floor. Thank you!”", "ブラウンさんは「7かいです。ありがとう！」だって。"],
    ]),
    T("Now let's switch! You're Mr. Green, and I'm a new traveler. The fifth floor, please!", "こんどは こうたい！ きみが グリーンさんで、ぼくが あたらしい りょこうしゃ。5かいを おねがいします！", [
      ["Sure. I'll press it for you.", "はい。おして おきますね。", "Thank you so much!", "ほんとうに ありがとう！"],
      ["Sure. I'll press it for you. Beep!", "はい。おして おきますね。ピッ！", "Ha ha! Beep! Thank you!", "あはは！ ピッ！ ありがとう！"],
    ]),
    T("Oh, a man with a luggage cart is coming. Could you hold the door, please?", "あっ、にもつの カートを おして いる ひとが くるよ。ドアを おさえて いただけますか？", [
      ["Of course. After you!", "もちろん。おさきに どうぞ！", "How kind! He's smiling at you.", "やさしいね！ その ひと、きみに にっこり してるよ。"],
      ["Of course. After you! Take your time.", "もちろん。おさきに どうぞ！ ゆっくりで いいですよ。", "He says, “Thank you! You're very kind.”", "その ひとは「ありがとう！ とても しんせつ ですね」だって。"],
    ]),
  ], ["Ding! Here's the fifth floor. Have a nice day!", "チン！ 5かいに ついたよ。いい 1にちを！"]),

  L(1014, "riko", [
    T("Let's pretend I work at the ticket office. Hello! Welcome to the City Museum! How many tickets would you like?", "わたしは チケット うりばの はくぶつかんの スタッフって ことに しよう。こんにちは！ シティ・ミュージアムへ ようこそ！ チケットは なんまい ですか？", [
      ["One adult and four children, please. Is there a family discount?", "おとな 1まいと こども 4まい おねがいします。ファミリー わりびきは ありますか？", "Yes, there is. A family ticket is thirty dollars.", "はい、あります。ファミリー チケットは 30ドル です。"],
      ["One adult and four children, please.", "おとな 1まいと こども 4まい おねがいします。", "OK! We have a family ticket. It's thirty dollars.", "はい！ ファミリー チケットが ありますよ。30ドル です。"],
    ]),
    T("Is a family ticket OK for you?", "ファミリー チケットで よろしい ですか？", [
      ["Yes, please! Here's thirty dollars.", "はい、おねがいします！ 30ドル です。", "Thank you! Here are your tickets.", "ありがとう ございます！ チケットを どうぞ。"],
      ["Yes! Here you are.", "はい！ どうぞ。", "Thank you! Here are your tickets. Have fun!", "ありがとう ございます！ チケットを どうぞ。たのしんで ください！"],
    ]),
    T("Do you have any questions?", "なにか しつもんは ありますか？", [
      ["Yes. Where can we see the dinosaur?", "はい。きょうりゅうは どこで みられますか？", "It's in the Science Center, on the second floor.", "2かいの サイエンス・センター です。"],
      ["Yes! Where can we see the paintings?", "はい！ えは どこで みられますか？", "They're in the Art Room, on the first floor.", "1かいの びじゅつの へや です。"],
    ]),
    T("Now let's switch! You're the museum staff, and I'm a visitor. One adult and four children, please. Is there a family discount?", "こんどは こうたい！ きみが はくぶつかんの スタッフで、わたしが おきゃくさん。おとな 1まいと こども 4まい おねがいします。ファミリー わりびきは ありますか？", [
      ["Yes, there is. A family ticket is thirty dollars.", "はい、あります。ファミリー チケットは 30ドル です。", "Thirty dollars? That's perfect for us!", "30ドル？ わたしたちに ぴったり！"],
      ["Yes, there is. A family ticket is thirty dollars. Have fun!", "はい、あります。ファミリー チケットは 30ドル です。たのしんで ください！", "Thank you! We will!", "ありがとう！ たのしみます！"],
    ]),
    T("Thank you! Where can we see the dinosaur?", "ありがとう！ きょうりゅうは どこで みられますか？", [
      ["It's in the Science Center, on the second floor.", "2かいの サイエンス・センター です。", "The second floor! Let's go!", "2かい ですね！ いこう！"],
      ["It's in the Science Center, on the second floor. Enjoy!", "2かいの サイエンス・センター です。たのしんで ください！", "Thank you! I can't wait to see it!", "ありがとう！ みるのが まちきれない！"],
    ]),
  ], ["Let's go see the dinosaur! Second floor, here we come!", "きょうりゅうを みに いこう！ 2かいへ しゅっぱつ！"]),

  L(1015, "kiko", [
    T("Let's pretend I'm Skye. Every trip is a story! Tell me about your day!", "わたしは スカイって ことに しよう。たびは どれも 1つの ものがたり！ きょうの こと、おしえて！", [
      ["We visited the Clock Tower. Then, we took a boat on the river.", "とけいだいに いったよ。それから、かわで ボートに のったの。", "A boat on the river! How fun!", "かわで ボート！ たのしそう！"],
      ["First, we visited the Clock Tower. Then, we took a boat on the river.", "まず、とけいだいに いったよ。それから、かわで ボートに のったの。", "The Clock Tower and a boat! Wonderful!", "とけいだいと ボート！ すてき！"],
    ]),
    T("What did you do after that?", "その あとは なにを したの？", [
      ["After that, we had lunch by the river.", "その あと、かわの そばで おひるごはんを たべたよ。", "Lunch by the river! That sounds lovely.", "かわの そばで おひるごはん！ すてきね。"],
      ["After that, we had lunch by the river. The fish and chips were great!", "その あと、かわの そばで おひるごはんを たべたよ。フィッシュ・アンド・チップスが おいしかった！", "Yum! I love fish and chips, too.", "おいしそう！ わたしも フィッシュ・アンド・チップスが すき。"],
    ]),
    T("And what did you do after lunch?", "それで、おひるごはんの あとは なにを したの？", [
      ["Finally, we went to the City Museum. It was a wonderful day!", "さいごに、シティ・ミュージアムに いったよ。すてきな 1にち だった！", "What a wonderful day!", "ほんとうに すてきな 1にち！"],
      ["Finally, we went to the City Museum. We saw a big dinosaur!", "さいごに、シティ・ミュージアムに いったよ。おおきな きょうりゅうを みたの！", "A dinosaur? How exciting!", "きょうりゅう？ わくわく するね！"],
    ]),
    T("What was your favorite part of the day?", "きょう いちばん すきだった ところは どこ？", [
      ["The boat ride was my favorite.", "ボートに のったのが いちばん すきだった。", "I love boats, too! The river is so pretty.", "わたしも ボートが すき！ かわが とても きれい だもの。"],
      ["The dinosaur was my favorite!", "きょうりゅうが いちばん すきだった！", "Dinosaurs are so cool!", "きょうりゅうって かっこいいよね！"],
      ["My favorite part was 〇〇.", "いちばん すきだったのは 〇〇。", "Nice! Thank you for telling me.", "いいね！ おしえて くれて ありがとう。"],
    ]),
    T("Now let's switch! You're Skye, and I'm the traveler. We visited the Clock Tower and took a boat!", "こんどは こうたい！ きみが スカイで、わたしが りょこうしゃ。とけいだいに いって、ボートに のったの！", [
      ["Wow! What did you do after that?", "わあ！ その あとは なにを したの？", "After that, we had lunch by the river!", "その あと、かわの そばで おひるごはんを たべたの！"],
      ["How fun! What did you do after that?", "たのしそう！ その あとは なにを したの？", "We had fish and chips by the river!", "かわの そばで フィッシュ・アンド・チップスを たべたの！"],
    ]),
    T("Let's switch back! I'm Skye again. Here is your fifth stamp!", "また こうたい！ わたしが スカイに もどるね。はい、5つめの スタンプよ！", [
      ["Thank you! It was a wonderful day!", "ありがとう！ すてきな 1にち だった！", "Stamp! Every trip is a story!", "ポン！ たびは どれも 1つの ものがたり！"],
      ["Yay! Our fifth stamp! Thank you!", "やったあ！ 5つめの スタンプ！ ありがとう！", "You're welcome! Only one more to go!", "どういたしまして！ あと 1つ だけね！"],
    ]),
  ], ["You told your day in order. First, then, after that, finally. Wonderful!", "じゅんばんどおりに はなせたね。まず、それから、その あと、さいごに。すばらしい！"]),

  L(1016, "birimo", [
    T("Let's pretend I'm Mr. Lee at the front desk. Ding! A new email! Can you read it to me?", "ぼくは フロントの リーさんって ことに しよう。ピロン！ あたらしい メールだ！ よんで くれる？", [
      ["Sure! Dear Front Desk, I'm writing to ask about the airport bus.", "いいよ！ フロントの みなさまへ。くうこうバスに ついて おたずね したくて メールを かいて います。", "The airport bus. I see!", "くうこうバス ですね。なるほど！"],
      ["OK! Dear Mr. Lee, I'm writing to ask about the airport bus.", "うん！ リーさまへ。くうこうバスに ついて おたずね したくて メールを かいて います。", "Oh, it's for me! The airport bus. I see.", "あっ、ぼくあて だね！ くうこうバス ですね。なるほど。"],
    ]),
    T("What would you like to know about the bus?", "バスの なにが しりたい ですか？", [
      ["Could you tell me what time the bus leaves?", "バスが なんじに でるか おしえて いただけますか？", "Good question! Let me check the schedule.", "いい しつもん！ じこくひょうを みて みますね。"],
      ["Could you tell me what time the bus leaves? We're in the Clock Tower room.", "バスが なんじに でるか おしえて いただけますか？ とけいだいが みえる へや です。", "The Clock Tower room. Got it! Let me check.", "とけいだいが みえる おへや ですね。わかりました！ しらべますね。"],
    ]),
    T("Is that the end of your email?", "メールは それで おわり ですか？", [
      ["No. We look forward to hearing from you.", "いいえ。おへんじを たのしみに して います。", "What a polite ending!", "とても ていねいな おわりかた！"],
      ["Not yet! We look forward to hearing from you. Thank you!", "まだ です！ おへんじを たのしみに して います。よろしく おねがいします！", "Very polite! I'll reply soon.", "とても ていねい！ すぐに おへんじ しますね。"],
    ]),
    T("Ding! Here's my reply. The bus leaves at seven fifteen. Can you read it back?", "ピロン！ ぼくの へんじ だよ。バスは 7じ15ふんに でます。よみあげて くれる？", [
      ["Sure. The bus leaves at seven fifteen.", "いいよ。バスは 7じ15ふんに でます。", "That's right! Don't be late.", "そのとおり！ おくれないでね。"],
      ["Yes! The bus leaves at seven fifteen in the morning.", "うん！ バスは あさの 7じ15ふんに でます。", "Yes, in the morning! Set your alarm.", "そう、あさ だよ！ めざましを かけてね。"],
    ]),
    T("Your email has no home address in it. Is that OK?", "きみの メールには いえの じゅうしょが ないね。それで だいじょうぶ？", [
      ["Yes, it's OK. Our room number is enough.", "うん、だいじょうぶ。へやの ばんごうで じゅうぶん だよ。", "That's right! Stay safe with your emails.", "そのとおり！ メールでは あんぜんに きを つけてね。"],
      ["Yes! We don't need to write it.", "うん！ かく ひつようは ないよ。", "Exactly! Your room number is all I need.", "そのとおり！ へやの ばんごう だけで じゅうぶん だよ。"],
    ]),
  ], ["Seven fifteen! Don't be late for the airport bus!", "7じ15ふん！ くうこうバスに おくれないでね！"]),

  L(1017, "haru", [
    T("Let's pretend I'm the tour guide. Welcome! Here's our brochure. We have three tours. Which tour would you choose?", "ぼくは ツアー ガイドって ことに しよう。ようこそ！ これが パンフレット です。ツアーは 3つ あります。どの ツアーを えらぶ？", [
      ["I'd choose the River Boat Tour because I love boats.", "ボートが だいすき だから、リバー・ボート・ツアーを えらぶよ。", "Great choice! You can see the whole town from the river.", "いい えらび！ かわから まちじゅうが みえるよ。"],
      ["I'd choose the Castle Walk because I love castles.", "おしろが だいすき だから、キャッスル・ウォークを えらぶよ。", "Nice! The castle is on top of the hill.", "いいね！ おしろは おかの うえに あるんだ。"],
      ["I'd choose the Market Food Tour because I love fish soup.", "さかなの スープが だいすき だから、マーケット・フード・ツアーを えらぶよ。", "Yum! The food stalls are so much fun.", "おいしそう！ やたいは すごく たのしいよ。"],
    ]),
    T("Do you have any questions about the tours?", "ツアーに ついて しつもんは ある？", [
      ["Yes. How long is the Castle Walk?", "うん。キャッスル・ウォークは どのくらい かかるの？", "It takes about two hours. The view from the top is the best in town!", "やく 2じかん だよ。てっぺんからの ながめは まちで いちばん！"],
      ["Yes! How long is the River Boat Tour?", "うん！ リバー・ボート・ツアーは どのくらい かかるの？", "It takes about one hour. You can see the whole city!", "やく 1じかん だよ。まちじゅうが みえるよ！"],
    ]),
    T("Here's a fun fact. At the top of the castle, there's a great viewpoint. Do you like high places?", "おもしろい はなしが あるよ。おしろの てっぺんには けしきが よく みえる ばしょが あるんだ。たかい ところは すき？", [
      ["Yes! I love high places.", "うん！ たかい ところ だいすき。", "Then you'll love the view!", "それなら きっと ながめが きに いるよ！"],
      ["Not really. They're a little scary.", "あまり。ちょっと こわいんだ。", "That's OK. There are walls, so it's safe.", "だいじょうぶ。かべが あるから あんぜん だよ。"],
    ]),
    T("Now let's switch! You're the tour guide, and I'm the traveler. Hello! What do you say first?", "こんどは こうたい！ きみが ツアー ガイドで、ぼくが りょこうしゃ。こんにちは！ さいしょに なんて いう？", [
      ["Welcome! Read the brochure. Which tour would you choose?", "ようこそ！ パンフレットを よんで ください。どの ツアーを えらびますか？", "Let me see. I'd choose the Castle Walk because I love great views!", "えーと。ながめが だいすき だから、キャッスル・ウォークに する！"],
      ["Hello! Read the brochure. Which tour would you choose?", "こんにちは！ パンフレットを よんで ください。どの ツアーを えらびますか？", "I'd choose the Castle Walk because I love old castles.", "ふるい おしろが だいすき だから、キャッスル・ウォークに する。"],
    ]),
    T("Wait, how long is the Castle Walk?", "まって、キャッスル・ウォークは どのくらい かかるの？", [
      ["It takes about two hours.", "やく 2じかん です。", "Two hours? That's a long walk! Thank you!", "2じかん？ ながい さんぽ だね！ ありがとう！"],
      ["It takes about two hours. The view from the top is great!", "やく 2じかん です。てっぺんからの ながめが すばらしい ですよ！", "A great view? I can't wait!", "すばらしい ながめ？ まちきれない！"],
    ]),
  ], ["Great guiding! Let's vote on our tour together!", "すてきな ガイド だったよ！ みんなで ツアーを きめよう！"]),

  L(1018, "riko", [
    T("Let's pretend I'm Skye. I love travel journals! Will you read yours to me?", "わたしは スカイって ことに しよう。りょこうきって だいすき！ きみのを よんで くれる？", [
      ["Sure! On the first day, we visited the market. The best part was the boat ride.", "いいよ！ 1にちめは いちばに いったよ。いちばん よかったのは ボートに のった こと。", "The boat ride! I love boats, too.", "ボート！ わたしも ボートが だいすき。"],
      ["Of course! On the first day, we visited the market. The fish smelled so good!", "もちろん！ 1にちめは いちばに いったよ。おさかなが すごく いい におい だったの！", "Yum! Markets are so much fun.", "おいしそう！ いちばって すごく たのしいよね。"],
    ]),
    T("What happened on the second day?", "ふつかめは どう だったの？", [
      ["On the second day, we went to the museum. I was surprised by the dinosaur.", "ふつかめは はくぶつかんに いったよ。きょうりゅうに びっくり したの。", "Surprised? It must be really big!", "びっくり したの？ きっと すごく おおきいのね！"],
      ["On the second day, we went to the museum. The dinosaur was so big!", "ふつかめは はくぶつかんに いったよ。きょうりゅうが すごく おおきかった！", "So big? I want to see it, too!", "そんなに おおきいの？ わたしも みたい！"],
    ]),
    T("Did you draw pictures in your journal, too?", "りょこうきに えも かいたの？", [
      ["Yes! I drew the dinosaur.", "うん！ きょうりゅうを かいたよ。", "Wow! What a cool drawing!", "わあ！ かっこいい え！"],
      ["Yes, and I put stickers in it.", "うん、それに シールも はったよ。", "Stickers make journals so colorful!", "シールが あると りょこうきが カラフルに なるね！"],
      ["No, but I wrote a lot.", "ううん、でも たくさん かいたよ。", "Writing a lot is great, too!", "たくさん かくのも すてき！"],
    ]),
    T("What do you want to do next time?", "つぎは なにを したい？", [
      ["Next time, I want to visit the castle again.", "つぎは、また おしろに いきたいな。", "The castle again! The view is amazing.", "また おしろ！ ながめが すばらしい もんね。"],
      ["Next time, I want to ride the river boat again.", "つぎは、また かわの ボートに のりたいな。", "Me too! Let's ride it together.", "わたしも！ いっしょに のろうね。"],
      ["Next time, I want to 〇〇.", "つぎは、〇〇 したいな。", "That sounds fun! I hope you can.", "たのしそう！ できると いいね。"],
    ]),
    T("Do you write your home address in your journal, too?", "りょこうきには いえの じゅうしょも かくの？", [
      ["No. I just write what I did and how I felt.", "ううん。した ことと かんじた ことだけ かくよ。", "That's right! Your feelings are the best part.", "そのとおり！ きもちが いちばん だいじな ところ だね。"],
      ["No, I don't need to.", "ううん、かかなくて いいの。", "Right! Just write about your trip.", "そうね！ たびの ことだけ かけば いいの。"],
    ]),
  ], ["What a wonderful journal! Read it again at home!", "すてきな りょこうき！ おうちで また よんでね！"]),

  L(1019, "kiko", [
    T("Let's pretend I work at the airport. Hello! Can I help you?", "わたしは くうこうの スタッフって ことに しよう。こんにちは！ なにか おこまり ですか？", [
      ["Yes, please. Would you mind helping us? Do you know where the check-in counter is?", "はい、おねがいします。てつだって いただけますか？ チェックイン カウンターが どこか しって いますか？", "Not at all. It's next to the gift shop.", "もちろん。おみやげやさんの となり ですよ。"],
      ["Excuse me. Would you mind helping us? Do you know where the check-in counter is?", "すみません。てつだって いただけますか？ チェックイン カウンターが どこか しって いますか？", "Not at all! It's next to the gift shop, over there.", "もちろん！ あそこの おみやげやさんの となり ですよ。"],
    ]),
    T("Can you see the gift shop?", "おみやげやさんが みえる？", [
      ["Yes! It's over there.", "うん！ あそこ だね。", "That's right! The counter is next to it.", "そのとおり！ カウンターは その となりよ。"],
      ["Yes, I see it! Thank you so much!", "うん、みえた！ ほんとうに ありがとう！", "You're welcome! Have a safe trip.", "どういたしまして！ きを つけてね。"],
    ]),
    T("Now let's switch! You work at the airport, and I'm a traveler. Would you mind helping me? Where's the check-in counter?", "こんどは こうたい！ きみが スタッフで、わたしが りょこうしゃ。てつだって いただけますか？ チェックイン カウンターは どこ ですか？", [
      ["Not at all. It's next to the gift shop.", "もちろん。おみやげやさんの となり です。", "Thank you so much!", "ほんとうに ありがとう！"],
      ["Not at all. It's next to the gift shop. Have a nice trip!", "もちろん。おみやげやさんの となり です。よい たびを！", "Thank you! You're very kind.", "ありがとう！ とても しんせつ ですね。"],
    ]),
    T("Let's switch back! Now I'm the check-in clerk. Good morning! Do you have a seat request?", "また こうたい！ こんどは わたしが チェックインの かかりの ひと。おはようございます！ せきの ごきぼうは ありますか？", [
      ["Yes. Could I have a window seat, please?", "はい。まどがわの せきに して もらえますか？", "Certainly. Here you are.", "かしこまりました。どうぞ。"],
      ["Yes! Could I have a window seat, please? I want to see Brightwater from the sky.", "はい！ まどがわの せきに して もらえますか？ そらから ブライトウォーターを みたいんです。", "Certainly. Here's your boarding pass. Enjoy the view!", "かしこまりました。とうじょうけん です。けしきを たのしんで ください！"],
    ]),
    T("Now you're the clerk! Could I have a window seat, please?", "こんどは きみが かかりの ひと！ まどがわの せきに して もらえますか？", [
      ["Certainly. Here you are.", "かしこまりました。どうぞ。", "Thank you! A window seat!", "ありがとう！ まどがわの せき！"],
      ["Certainly. Here's your boarding pass.", "かしこまりました。とうじょうけん です。", "Thank you! I'll wave to Brightwater from the window.", "ありがとう！ まどから ブライトウォーターに てを ふるね。"],
    ]),
    T("We still have some time. Let's buy a souvenir for Skye! What should we buy?", "まだ じかんが あるね。スカイに おみやげを かおう！ なにを かう？", [
      ["Let's buy a postcard for Skye.", "スカイに えはがきを かおう。", "Great idea! She can put it on her wall.", "いい かんがえ！ かべに かざれるね。"],
      ["Let's buy a keychain with wings!", "つばさの キーホルダーを かおう！", "Wings for Skye! She'll love it!", "スカイに つばさ！ きっと よろこぶよ！"],
      ["Let's buy 〇〇.", "〇〇 を かおう。", "Nice! Skye will be so happy.", "いいね！ スカイ、すごく よろこぶよ。"],
    ]),
  ], ["What a great trip! Let's go home and tell everyone!", "すてきな たびだったね！ かえって みんなに はなそう！"]),

  L(1020, "birimo", [
    T("Let's pretend I'm Skye. Welcome to the Travel Talk Show on the observation deck! Are you ready?", "ぼくは スカイって ことに しよう。てんぼう デッキの たびの トークショーへ ようこそ！ じゅんびは いい？", [
      ["Yes! I'm ready!", "うん！ じゅんび できたよ！", "Wonderful! Here's the microphone.", "すばらしい！ はい、マイク。"],
      ["Yes! Let's start the show!", "うん！ ショーを はじめよう！", "OK! Here's the microphone.", "よし！ はい、マイク。"],
    ]),
    T("Every trip is a story! What do you think about traveling?", "たびは どれも 1つの ものがたり！ たびの こと、どう おもう？", [
      ["Traveling is the best way to learn!", "たびは いちばん いい まなびかた だよ！", "I think so, too! You learn something new every day.", "わたしも そう おもう！ まいにち あたらしい ことを まなべるね。"],
      ["I think traveling is the best way to learn!", "たびは いちばん いい まなびかた だと おもう！", "Me too! Every trip teaches us something.", "わたしも！ どの たびも なにかを おしえて くれるね。"],
    ]),
    T("Which polite request helped you the most on our trip?", "たびで いちばん やくに たった ていねいな たのみかたは どれ？", [
      ["Could you take our picture? We got a great photo!", "「しゃしんを とって もらえますか？」 すてきな しゃしんが とれたよ！", "Yes! The Clock Tower picture is my favorite.", "そう！ とけいだいの しゃしんは わたしの おきにいり！"],
      ["Could we have the menu, please? I used it at lunch.", "「メニューを もらえますか？」 おひるごはんの ときに つかったよ。", "The fish restaurant! That was delicious.", "おさかな レストラン！ おいしかったね。"],
      ["Could you give us a different room instead? It helped on a hot night.", "「かわりに ちがう へやに して もらえますか？」 あつい よるに たすかったよ。", "Yes! And we got a view of the Clock Tower!", "そう！ それに とけいだいが みえる へやに なったね！"],
    ]),
    T("Now let's switch! You're Skye, and I'm the traveler. I'm ready for my last stamp!", "こんどは こうたい！ きみが スカイで、ぼくが りょこうしゃ。さいごの スタンプ、まってるよ！", [
      ["Congratulations! Here is your sixth stamp!", "おめでとう！ はい、6つめの スタンプ！", "Thank you, Skye! Six stamps!", "ありがとう、スカイ！ スタンプ 6つ！"],
      ["Congratulations! Here is your sixth stamp! You did it!", "おめでとう！ はい、6つめの スタンプ！ やったね！", "Hooray! Thank you, Skye!", "やったあ！ ありがとう、スカイ！"],
    ]),
    T("Look at all six stamps together. What do you see?", "6つの スタンプを ならべて みて。なにが みえる？", [
      ["Look! The stamps make a picture of a big building!", "みて！ スタンプが おおきな たてものの えに なってる！", "Yes! A big, beautiful building!", "そう！ おおきくて きれいな たてもの！"],
      ["Wow! Look! The stamps make a picture of a big building!", "わあ！ みて！ スタンプが おおきな たてものの えに なってる！", "Wow, you're right! What a surprise!", "わあ、ほんとだ！ びっくり！"],
    ]),
    T("What does its roof look like?", "やねは どんな かたち？", [
      ["It has a round roof!", "まるい やねが ある！", "That's right! It's the Hall of Wisdom!", "そのとおり！ ちえの ぎじどうだよ！"],
      ["It has a round roof! Is it the Hall of Wisdom?", "まるい やねが ある！ ちえの ぎじどう かな？", "Yes, it is! The Hall of Wisdom is waiting for you!", "そう！ ちえの ぎじどうが みんなを まってるよ！"],
    ]),
  ], ["Traveling is the best way to learn! Let's go to the Hall of Wisdom together!", "たびは いちばん いい まなびかた！ いっしょに ちえの ぎじどうへ いこう！"]),
];
