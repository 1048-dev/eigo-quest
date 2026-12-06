# world 34: 指摘 204（欄 130・2人 いじょう 52・objective 37）

## L994 conversation.aiTask.goalJa  votes=2 OBJ
before: リコが くうこうの アナウンサーの ほうそうの やくを するよ。くうこうの アナウンサーの ほうそうを きいて、Flight 205 is now boarding at gate 23B. の ように じぶんの びんと ゲートを いいなおそう
- B [ja] → リコが くうこうの アナウンサーの やくを するよ。くうこうの アナウンサーの ほうそうを きいて、Flight 205 is now boarding at gate 23B. の ように じぶんの びんと ゲートを いいなおそう
    「アナウンサーの ほうそうの やく」 is broken (the role of an announcement); Riko plays the announcer.
- C* [ja] → リコが くうこうの アナウンサーの やくを するよ。アナウンサーの ほうそうを きいて、Flight 205 is now boarding at gate 23B. の ように じぶんの びんと ゲートを いいなおそう
    'アナウンサーの ほうそうの やく' (the role of an announcement) is broken Japanese. Riko plays the announcer.

## L997 conversation.aiTask.goalJa  votes=3 OBJ
before: ハルが にゅうこくの やくを するよ。にゅうこく しんさかんの しつもんに What's the purpose of your visit? Sightseeing. の ように こたえよう。なんにち いるかと、どこに とまるかも いおう。ほんとうの なまえや じゅうしょは いわなくて いいよ（ものがたりの なまえで いいよ）
- A* [objective] → ハルが にゅうこく しんさかんの やくを するよ。にゅうこく しんさかんの しつもんに What's the purpose of your visit? Sightseeing. の ように こたえよう。なんにち いるかと、どこに とまるかも いおう。ほんとうの なまえや じゅうしょは いわなくて いいよ（ものがたりの なまえで いいよ）
    'にゅうこくの やく' (the role of 'entry') is broken; Haru plays the immigration officer.
- B* [objective] → ハルが にゅうこく しんさかんの やくを するよ。にゅうこく しんさかんの しつもんに What's the purpose of your visit? Sightseeing. の ように こたえよう。なんにち いるかと、どこに とまるかも いおう。ほんとうの なまえや じゅうしょは いわなくて いいよ（ものがたりの なまえで いいよ）
    「にゅうこくの やく」 (the role of immigration) is missing しんさかん; Haru plays the immigration officer.
- C* [ja] → ハルが にゅうこく しんさかんの やくを するよ。にゅうこく しんさかんの しつもんに What's the purpose of your visit? Sightseeing. の ように こたえよう。なんにち いるかと、どこに とまるかも いおう。ほんとうの なまえや じゅうしょは いわなくて いいよ（ものがたりの なまえで いいよ）
    'にゅうこくの やく' (the role of immigration) is broken Japanese. Haru plays the immigration officer.

## L1004 quiz-template  votes=3 OBJ
before: suggest は g が 2つ（su-gg-est）。おなじ 文字が 2つ ならんでも おとは 1つぶん。どこが 2つで どこが 1つかを、ことばの かたまりで おぼえよう。
- A* [quiz] → suggest は g が 2つ（su-gg-est）。この gg は「グ」と「ジュ」の 2つの 音で よむ ことが おおいよ（sug-gest）。どこが 2つで どこが 1つかを、ことばの かたまりで おぼえよう。
    The 'double letters = one sound' line is wrong for suggest: the lesson's own phonics.sounds gives /ɡdʒ/ (two sounds), the usual US pronunciation.
- B* [quiz] → suggest は g が 2つ（su-gg-est）。suggest の gg は「グ＋ジュ」の 2つの 音に なるよ。どこが 2つで どこが 1つかを、ことばの かたまりで おぼえよう。
    The double-letter template says two letters = one sound, but in American English suggest is /səɡˈdʒest/ (gg = two sounds, as phonics.sounds /ɡdʒ/ shows). The template should not add the one-sound line for suggest.
- C* [quiz] → suggest は g が 2つ（su-gg-est）。どこが 2つで どこが 1つかを、ことばの かたまりで おぼえよう。
    In American English the gg in suggest is said /ɡdʒ/ (phonics.sounds says so too), so the template line 'おとは 1つぶん' is wrong for this word. Drop that line when the double letter is not a single sound.

## L1006 phonics.tipJa  votes=2 OBJ
before: ことばの おわりに ize（アイズ）を つけると「～する」と いう 動詞に なるよ。apology（あやまる こと）→ y を とって ize → apologize（あやまる）。real（ほんとうの）＋ ize → realize（気づく）。summary（まとめ）→ y を とって ize → summarize（まとめる）。
- B [level] → ことばの おわりに ize（アイズ）を つけると「～する」と いう うごきの ことばに なるよ。apology（あやまる こと）→ y を とって ize → apologize（あやまる）。real（ほんとうの）＋ ize → realize（気づく）。summary（まとめ）→ y を とって ize → summarize（まとめる）。
    Grammar jargon 動詞 (詞 is grade-6 kanji) in child tip; use child word as in L1010 segments[9]
- C* [objective] → ことばの おわりに ize（アイズ）を つけると「～する」と いう うごきの ことばに なるよ。apology（あやまる こと）→ y を とって ize → apologize（あやまる）。real（ほんとうの）＋ ize → realize（気づく）。summary（まとめ）→ y を とって ize → summarize（まとめる）。
    詞 is a grade-6 kanji and 動詞 is grammar jargon; L1010 already says うごきの ことば.

## L1006 quiz-template  votes=2 OBJ
before: -ize を つけて 動詞に すると？ ただしい つづりは どれ？
- B [quiz] → -ize を つけて うごきの ことばに すると？ ただしい つづりは どれ？
    Grammar jargon 動詞 (grade-6 kanji 詞) in child quiz prompt and its 解説 (〜と いう 動詞に なる); use うごきの ことば
- C* [quiz] → -ize を つけて うごきの ことばに すると？ … -ize を つけると「〜に する・〜する」と いう うごきの ことばに なる。
    詞 is a grade-6 kanji and 動詞 is jargon for L1001+ quiz help (every -ize phonics_sound item).

## L1007 phonics.tipJa  votes=2 OBJ
before: ize で 動詞を つくろう。modern（あたらしい）＋ ize → modernize（あたらしく する）。energy（げんき）→ y を とって ize → energize（げんきに する）。final（さいごの）＋ ize → finalize（さいごまで きめる・しあげる）。
- B [level] → ize で うごきの ことばを つくろう。modern（あたらしい）＋ ize → modernize（あたらしく する）。energy（げんき）→ y を とって ize → energize（げんきに する）。final（さいごの）＋ ize → finalize（さいごまで きめる・しあげる）。
    Grammar jargon 動詞 (grade-6 kanji 詞) in child tip
- C* [objective] → ize で うごきの ことばを つくろう。modern（あたらしい）＋ ize → modernize（あたらしく する）。energy（げんき）→ y を とって ize → energize（げんきに する）。final（さいごの）＋ ize → finalize（さいごまで きめる・しあげる）。
    詞 is a grade-6 kanji and 動詞 is jargon; use うごきの ことば as in L1010.

## L1008 teacherScript  votes=3 OBJ
before: Hello, everyone! Last time, we said, I'm afraid the air conditioner is broken. Sam looks inside the air conditioner for a long time. Then he shakes his head. He says, I'm sorry, but a small part is broken. We can't fix it until tomorrow. Oh no! Tonight will be very hot. I say, When the first plan doesn't work, we can ask for a different one. We use the word instead. Instead means in place of something else. We all go down to the front desk together, and I say, I see. Could you give us a different room instead? Say it with me. Could you give us a different room instead? Fantastic! Mr. Lee smiles and says, Of course. Would you like a room with a view of the Clock Tower? We all say, That sounds great! Mr. Lee gives me a new key and a small card. Let's read the card. "Room Change. Dear Guests, we are very sorry about the air conditioner in Room 512. Your new room is Room 803 on the eighth floor. It has a large window with a view of the Clock Tower. At night, the tower lights up in gold. Our porter will help you carry your bags. Please enjoy a free basket of fruit in your new room. Thank you for your patience." What floor is the new room on? The eighth floor. What color does the tower light up at night? Gold. A friendly porter puts our bags on a luggage cart. Birimo asks, Could I ride on the cart instead? Everyone laughs. The porter smiles and lets him help push it. Now, phonics. Category, drop the y, add ize. Categorize means put things into groups. Special, add ize. Specialize means study or work on one special thing. Personal, add ize. Personalize means make something just for you. Next time, I can't find something very important!
- A* [consistency] → Hello, everyone! Last time, we said, I'm afraid the air conditioner is broken. Sam looks inside the air conditioner for a long time. Then he shakes his head. He says, I'm sorry, but a small part is broken. We can't fix it until tomorrow. Oh no! Tonight will be very hot. I say, When the first plan doesn't work, we can ask for a different one. We use the word instead. Instead means in place of something else. We all go down to the front desk together, and I say, I see. Could you give us a different room instead? Say it with me. Could you give us a different room instead? Fantastic! Mr. Lee smiles and says, Of course. Would you like a room with a view of the Clock Tower? We all say, That sounds great! Mr. Lee gives me a new key and a small card. Let's read the card. "Room Change. Dear Guests, we are very sorry about the air conditioner in Room 512. Your new room is Room 507 on the fifth floor. It has a large window with a view of the Clock Tower. At night, the tower lights up in gold. Our porter will help you carry your bags. Please enjoy a free basket of fruit in your new room. Thank you for your patience." What floor is the new room on? The fifth floor. What color does the tower light up at night? Gold. A friendly porter puts our bags on a luggage cart. Birimo asks, Could I ride on the cart instead? Everyone laughs. The porter smiles and lets him help push it. Now, phonics. Category, drop the y, add ize. Categorize means put things into groups. Special, add ize. Specialize means study or work on one special thing. Personal, add ize. Personalize means make something just for you. Next time, I can't find something very important!
    Story conflict: L1013 says our rooms are on the fifth floor and the hotel sign lists guest rooms only on floors 4-6 (7 = roof garden); L1016's email is signed Room 507. Room 803 on the eighth floor cannot exist. Moving to Room 507 on the same floor keeps L1013/L1016 consistent.
- B* [consistency] → Hello, everyone! Last time, we said, I'm afraid the air conditioner is broken. Sam looks inside the air conditioner for a long time. Then he shakes his head. He says, I'm sorry, but a small part is broken. We can't fix it until tomorrow. Oh no! Tonight will be very hot. I say, When the first plan doesn't work, we can ask for a different one. We use the word instead. Instead means in place of something else. We all go down to the front desk together, and I say, I see. Could you give us a different room instead? Say it with me. Could you give us a different room instead? Fantastic! Mr. Lee smiles and says, Of course. Would you like a room with a view of the Clock Tower? We all say, That sounds great! Mr. Lee gives me a new key and a small card. Let's read the card. "Room Change. Dear Guests, we are very sorry about the air conditioner in Room 512. Your new room is Room 507 on the fifth floor. It has a large window with a view of the Clock Tower. At night, the tower lights up in gold. Our porter will help you carry your bags. Please enjoy a free basket of fruit in your new room. Thank you for your patience." What floor is the new room on? The eighth floor. What color does the tower light up at night? Gold. A friendly porter puts our bags on a luggage cart. Birimo asks, Could I ride on the cart instead? Everyone laughs. The porter smiles and lets him help push it. Now, phonics. Category, drop the y, add ize. Categorize means put things into groups. Special, add ize. Specialize means study or work on one special thing. Personal, add ize. Personalize means make something just for you. Next time, I can't find something very important!
    L1013 says our rooms are on the fifth floor and the hotel sign lists guest rooms only on floors 4-6 (7 = roof garden); L1016 email signs Room 507. An eighth-floor Room 803 contradicts both
- C* [consistency] → Hello, everyone! Last time, we said, I'm afraid the air conditioner is broken. Sam looks inside the air conditioner for a long time. Then he shakes his head. He says, I'm sorry, but a small part is broken. We can't fix it until tomorrow. Oh no! Tonight will be very hot. I say, When the first plan doesn't work, we can ask for a different one. We use the word instead. Instead means in place of something else. We all go down to the front desk together, and I say, I see. Could you give us a different room instead? Say it with me. Could you give us a different room instead? Fantastic! Mr. Lee smiles and says, Of course. Would you like a room with a view of the Clock Tower? We all say, That sounds great! Mr. Lee gives me a new key and a small card. Let's read the card. "Room Change. Dear Guests, we are very sorry about the air conditioner in Room 512. Your new room is Room 507 on the fifth floor. It has a large window with a view of the Clock Tower. At night, the tower lights up in gold. Our porter will help you carry your bags. Please enjoy a free basket of fruit in your new room. Thank you for your patience." What floor is the new room on? The fifth floor. What color does the tower light up at night? Gold. A friendly porter puts our bags on a luggage cart. Birimo asks, Could I ride on the cart instead? Everyone laughs. The porter smiles and lets him help push it. Now, phonics. Category, drop the y, add ize. Categorize means put things into groups. Special, add ize. Specialize means study or work on one special thing. Personal, add ize. Personalize means make something just for you. Next time, I can't find something very important!
    Later lessons say our rooms are on the fifth floor (L1013 'Our rooms are on the fifth floor', target 'The fifth floor, please'), the L1013 hotel sign says guest rooms are floors 4-6 and floor 7 is the top, and L1016 signs the email 'Room 507'. An eighth-floor room cannot exist.

## L1008 phonics.tipJa  votes=2 OBJ
before: ize の 動詞。category（しゅるい）→ y を とって ize → categorize（しゅるいに わける）。special（とくべつな）＋ ize → specialize（せんもんに する）。personal（じぶんの）＋ ize → personalize（じぶん用に する）。
- B [level] → ize の うごきの ことば。category（しゅるい）→ y を とって ize → categorize（しゅるいに わける）。special（とくべつな）＋ ize → specialize（せんもんに する）。personal（じぶんの）＋ ize → personalize（じぶん用に する）。
    Grammar jargon 動詞 (grade-6 kanji 詞) in child tip
- C* [objective] → ize の うごきの ことば。category（しゅるい）→ y を とって ize → categorize（しゅるいに わける）。special（とくべつな）＋ ize → specialize（せんもんに する）。personal（じぶんの）＋ ize → personalize（じぶん用に する）。
    詞 is a grade-6 kanji and 動詞 is jargon; use うごきの ことば as in L1010.

## L1009 teacherScript  votes=3 OBJ
before: Hello, everyone! Last time, we said, Could you give us a different room instead? We love our new room. But this morning, I'm looking through my backpack. Then my jacket. Then my suitcase. I say calmly, Everyone, I can't find my passport. Your passports are safe in the travel pouch, but mine isn't there. Then she adds, Don't worry. When something is lost, the first thing to do is stay calm. If you ever lose something important on a trip, tell an adult right away. I'm the adult, so I'll ask at the front desk. I lost my passport. What should I do? Say it with me. I lost my passport. What should I do? Well done! We check all our bags together, and then we all go down to the lobby. Mr. Lee listens kindly and asks, Where did you last use it? I remember. At the Baggage Service desk at the airport! I showed it there for the form. Mr. Lee says, I'll call the airport for you. While he calls, he gives us a card. Let's read the card. "Lost Your Passport? Don't panic. First, look carefully in your bags and pockets. Next, think about the last place you used it. Then, tell the hotel front desk. We can make phone calls for you. If you still cannot find it, an adult should go to the police and then contact their country's embassy. Children, always keep your passport with a grown-up you trust." Who should go to the embassy? An adult. Who should children keep their passports with? A grown-up they trust. Good news! The airport has it. It's safe at the Baggage Service desk. We all go to the airport together and pick it up. Now, phonics. Memory, drop the y, add ize. Memorize. Sympathy, drop the y, add ize. Sympathize means understand how someone feels. Symbol, add ize. Symbolize. Next time, we will say a big thank you to everyone who helped us!
- A* [objective] → Hello, everyone! Last time, we said, Could you give us a different room instead? We love our new room. But this morning, I'm looking through my backpack. Then my jacket. Then my suitcase. I say calmly, Everyone, I can't find my passport. Your passports are safe in the travel pouch, but mine isn't there. Then I add, Don't worry. When something is lost, the first thing to do is stay calm. If you ever lose something important on a trip, tell an adult right away. I'm the adult, so I'll ask at the front desk. I lost my passport. What should I do? Say it with me. I lost my passport. What should I do? Well done! We check all our bags together, and then we all go down to the lobby. Mr. Lee listens kindly and asks, Where did you last use it? I remember. At the Baggage Service desk at the airport! I showed it there for the form. Mr. Lee says, I'll call the airport for you. While he calls, he gives us a card. Let's read the card. "Lost Your Passport? Don't panic. First, look carefully in your bags and pockets. Next, think about the last place you used it. Then, tell the hotel front desk. We can make phone calls for you. If you still cannot find it, an adult should go to the police and then contact their country's embassy. Children, always keep your passport with a grown-up you trust." Who should go to the embassy? An adult. Who should children keep their passports with? A grown-up they trust. Good news! The airport has it. It's safe at the Baggage Service desk. We all go to the airport together and pick it up. Now, phonics. Memory, drop the y, add ize. Memorize. Sympathy, drop the y, add ize. Sympathize means understand how someone feels. Symbol, add ize. Symbolize. Next time, we will say a big thank you to everyone who helped us!
    Narration is in Ms. Emma's first person ('I say calmly'); 'Then she adds' suddenly switches to third person.
- B* [objective] → Hello, everyone! Last time, we said, Could you give us a different room instead? We love our new room. But this morning, I'm looking through my backpack. Then my jacket. Then my suitcase. I say calmly, Everyone, I can't find my passport. Your passports are safe in the travel pouch, but mine isn't there. Then I add, Don't worry. When something is lost, the first thing to do is stay calm. If you ever lose something important on a trip, tell an adult right away. I'm the adult, so I'll ask at the front desk. I lost my passport. What should I do? Say it with me. I lost my passport. What should I do? Well done! We check all our bags together, and then we all go down to the lobby. Mr. Lee listens kindly and asks, Where did you last use it? I remember. At the Baggage Service desk at the airport! I showed it there for the form. Mr. Lee says, I'll call the airport for you. While he calls, he gives us a card. Let's read the card. "Lost Your Passport? Don't panic. First, look carefully in your bags and pockets. Next, think about the last place you used it. Then, tell the hotel front desk. We can make phone calls for you. If you still cannot find it, an adult should go to the police and then contact their country's embassy. Children, always keep your passport with a grown-up you trust." Who should go to the embassy? An adult. Who should children keep their passports with? A grown-up they trust. Good news! The airport has it. It's safe at the Baggage Service desk. We all go to the airport together and pick it up. Now, phonics. Memory, drop the y, add ize. Memorize. Sympathy, drop the y, add ize. Sympathize means understand how someone feels. Symbol, add ize. Symbolize. Next time, we will say a big thank you to everyone who helped us!
    Script is in Ms. Emma's first person ("I say calmly"); "she adds" is the wrong person
- C* [consistency] → Hello, everyone! Last time, we said, Could you give us a different room instead? We love our new room. But this morning, I'm looking through my backpack. Then my jacket. Then my suitcase. I say calmly, Everyone, I can't find my passport. Your passports are safe in the travel pouch, but mine isn't there. Then I add, Don't worry. When something is lost, the first thing to do is stay calm. If you ever lose something important on a trip, tell an adult right away. I'm the adult, so I'll ask at the front desk. I lost my passport. What should I do? Say it with me. I lost my passport. What should I do? Well done! We check all our bags together, and then we all go down to the lobby. Mr. Lee listens kindly and asks, Where did you last use it? I remember. At the Baggage Service desk at the airport! I showed it there for the form. Mr. Lee says, I'll call the airport for you. While he calls, he gives us a card. Let's read the card. "Lost Your Passport? Don't panic. First, look carefully in your bags and pockets. Next, think about the last place you used it. Then, tell the hotel front desk. We can make phone calls for you. If you still cannot find it, an adult should go to the police and then contact their country's embassy. Children, always keep your passport with a grown-up you trust." Who should go to the embassy? An adult. Who should children keep their passports with? A grown-up they trust. Good news! The airport has it. It's safe at the Baggage Service desk. We all go to the airport together and pick it up. Now, phonics. Memory, drop the y, add ize. Memorize. Sympathy, drop the y, add ize. Sympathize means understand how someone feels. Symbol, add ize. Symbolize. Next time, we will say a big thank you to everyone who helped us!
    Ms. Emma narrates in the first person ('I say calmly'), then suddenly 'she adds'.

## L1009 phonics.tipJa  votes=2 OBJ
before: ize の 動詞。memory（きおく）→ y を とって ize → memorize（おぼえる）。sympathy（おもいやり）→ y を とって ize → sympathize（きもちを わかって あげる）。symbol（しるし）＋ ize → symbolize（あらわす）。
- B [level] → ize の うごきの ことば。memory（きおく）→ y を とって ize → memorize（おぼえる）。sympathy（おもいやり）→ y を とって ize → sympathize（きもちを わかって あげる）。symbol（しるし）＋ ize → symbolize（あらわす）。
    Grammar jargon 動詞 (grade-6 kanji 詞) in child tip
- C* [objective] → ize の うごきの ことば。memory（きおく）→ y を とって ize → memorize（おぼえる）。sympathy（おもいやり）→ y を とって ize → sympathize（きもちを わかって あげる）。symbol（しるし）＋ ize → symbolize（あらわす）。
    詞 is a grade-6 kanji and 動詞 is jargon; use うごきの ことば as in L1010.

## L1010 school.expressions[1].ja  votes=2 OBJ
before: パスポートを 見つけて くれて ありがとう。― どう いたしまして。よろこんで。
- A* [ja] → パスポートを 見つけて くれて ありがとう。― どう いたしまして。おやくに たてて うれしいです。
    'よろこんで' answers a request ('gladly'), not a thank-you; for 'It was my pleasure' a Japanese speaker says 'おやくに たてて うれしいです' (as the role-play already does).
- B* [ja] → パスポートを 見つけて くれて ありがとう。― どう いたしまして。おやくに たてて うれしいです。
    よろこんで means "gladly" (accepting a request), not "It was my pleasure"; the role-play already uses おやくに たてて うれしい

## L1010 conversation.lines[5].ja  votes=2 OBJ
before: どう いたしまして。よろこんで。
- A* [ja] → どう いたしまして。おやくに たてて うれしいです。
    'よろこんで' answers a request ('gladly'), not a thank-you; for 'It was my pleasure' a Japanese speaker says 'おやくに たてて うれしいです' (as the role-play already does).
- B* [ja] → どう いたしまして。おやくに たてて うれしいです。
    Same mistranslation of "It was my pleasure" as expressions[1].ja

## L1010 teacher.segments[7].subtitleJa  votes=2 OBJ
before: わたし「リーさん、パスポートを 見つけて くれて ありがとう ございました。」「どう いたしまして。よろこんで。」 キコちゃんが カードを わたすよ。「たすけて くれて ありがとう ございます。とても ごしんせつに。」
- A* [ja] → わたし「リーさん、パスポートを 見つけて くれて ありがとう ございました。」「どう いたしまして。おやくに たてて うれしいです。」 キコちゃんが カードを わたすよ。「たすけて くれて ありがとう ございます。とても ごしんせつに。」
    'よろこんで' answers a request ('gladly'), not a thank-you; for 'It was my pleasure' a Japanese speaker says 'おやくに たてて うれしいです' (as the role-play already does).
- B* [ja] → わたし「リーさん、パスポートを 見つけて くれて ありがとう ございました。」「どう いたしまして。おやくに たてて うれしいです。」 キコちゃんが カードを わたすよ。「たすけて くれて ありがとう ございます。とても ごしんせつに。」
    Same mistranslation of "It was my pleasure"

## L1011 teacher.segments[3].say  votes=2 OBJ
before: Statue. A person or an animal made of stone. It never moves! Statue!
- A* [objective] → Statue. A person or an animal made of stone or metal. It never moves! Statue!
    vocab.ja is どうぞう (a bronze statue), but the definition says 'made of stone'. Statues are stone or metal; say both so the word and its meaning agree.
- B* [objective] → Statue. A person or an animal made of stone or metal. It never moves! Statue!
    The Japanese word given is どうぞう (bronze statue), but the definition says stone only; EN/JA mismatch

## L1011 teacher.segments[3].subtitleEn  votes=2 OBJ
before: Statue. A person or an animal made of stone. It never moves! Statue!
- A* [objective] → Statue. A person or an animal made of stone or metal. It never moves! Statue!
    vocab.ja is どうぞう (a bronze statue), but the definition says 'made of stone'. Statues are stone or metal; say both so the word and its meaning agree.
- B* [objective] → Statue. A person or an animal made of stone or metal. It never moves! Statue!
    Keep subtitle equal to say (statue definition fix)

## L1011 teacher.segments[3].subtitleJa  votes=2 OBJ
before: statue。いしで できた 人や どうぶつの かたち。ぜったいに うごかないよ！ どうぞう！
- A* [objective] → statue。いしや きんぞくで できた 人や どうぶつの かたち。ぜったいに うごかないよ！ どうぞう！
    vocab.ja is どうぞう (a bronze statue), but the definition says 'made of stone'. Statues are stone or metal; say both so the word and its meaning agree.
- B* [objective] → statue。いしや きんぞくで できた 人や どうぶつの かたち。ぜったいに うごかないよ！ どうぞう！
    どうぞう is a metal statue; "いしで できた … どうぞう" contradicts itself

## L1014 conversation.rolePlay.turns[2].answers[0].reply.ja  votes=2 OBJ
before: かがくセンターの 2かい です。
- B [ja] → 2かいの かがくセンター です。
    "In the Science Center, on the second floor" = the center is on floor 2, not "floor 2 of the center"; matches expressions[2].ja
- C* [objective] → 2かいの かがくセンター です。
    EN says the Science Center is on the second floor; 'かがくセンターの 2かい' means the second floor of the Science Center.

## L1014 conversation.rolePlay.turns[4].answers[0].ja  votes=2 OBJ
before: かがくセンターの 2かい です。
- B [ja] → 2かいの かがくセンター です。
    Same meaning shift as turns[2] reply; matches expressions[2].ja
- C* [objective] → 2かいの かがくセンター です。
    Same EN/JA meaning mismatch (second floor of the center vs. the center on the second floor).

## L1014 conversation.rolePlay.turns[4].answers[1].ja  votes=2 OBJ
before: かがくセンターの 2かい です。たのしんで ください！
- B [ja] → 2かいの かがくセンター です。たのしんで ください！
    Same meaning shift; matches expressions[2].ja
- C* [objective] → 2かいの かがくセンター です。たのしんで ください！
    Same EN/JA meaning mismatch.

## L1020 conversation.rolePlay.turns[5].answers[0].reply.ja  votes=3 OBJ
before: そのとおり！ ちえの やかただよ！
- A* [consistency] → そのとおり！ ちえの ぎじどうだよ！
    The next world's name is ちえの議事堂 / ちえの ぎじどう everywhere else (school.topic, lines[7], seg[8], seg[19]); the role-play alone calls it ちえの やかた.
- B* [consistency] → そのとおり！ ちえの ぎじどうだよ！
    Hall of Wisdom is ちえの議事堂/ちえの ぎじどう everywhere else (topic, lines[7], segments[8], [19])
- C* [consistency] → そのとおり！ ちえの ぎじどうだよ！
    The Hall of Wisdom is ちえの議事堂 / ちえの ぎじどう everywhere else (lines[7], seg 8, seg 19); やかた is a different name.

## L1020 conversation.rolePlay.turns[5].answers[1].ja  votes=3 OBJ
before: まるい やねが ある！ ちえの やかた かな？
- A* [consistency] → まるい やねが ある！ ちえの ぎじどう かな？
    The next world's name is ちえの議事堂 / ちえの ぎじどう everywhere else (school.topic, lines[7], seg[8], seg[19]); the role-play alone calls it ちえの やかた.
- B* [consistency] → まるい やねが ある！ ちえの ぎじどう かな？
    Same name inconsistency (child line)
- C* [consistency] → まるい やねが ある！ ちえの ぎじどう かな？
    Same place-name mismatch (やかた vs ぎじどう).

## L1020 conversation.rolePlay.turns[5].answers[1].reply.ja  votes=3 OBJ
before: そう！ ちえの やかたが みんなを まってるよ！
- A* [consistency] → そう！ ちえの ぎじどうが みんなを まってるよ！
    The next world's name is ちえの議事堂 / ちえの ぎじどう everywhere else (school.topic, lines[7], seg[8], seg[19]); the role-play alone calls it ちえの やかた.
- B* [consistency] → そう！ ちえの ぎじどうが みんなを まってるよ！
    Same name inconsistency
- C* [consistency] → そう！ ちえの ぎじどうが みんなを まってるよ！
    Same place-name mismatch.

## L1020 conversation.rolePlay.closing.ja  votes=3 OBJ
before: たびは いちばん いい まなびかた！ いっしょに ちえの やかたへ いこう！
- A* [consistency] → たびは いちばん いい まなびかた！ いっしょに ちえの ぎじどうへ いこう！
    The next world's name is ちえの議事堂 / ちえの ぎじどう everywhere else (school.topic, lines[7], seg[8], seg[19]); the role-play alone calls it ちえの やかた.
- B* [consistency] → たびは いちばん いい まなびかた！ いっしょに ちえの ぎじどうへ いこう！
    Same name inconsistency
- C* [consistency] → たびは いちばん いい まなびかた！ いっしょに ちえの ぎじどうへ いこう！
    Same place-name mismatch.

## L1020 teacher.segments[16].subtitleJa  votes=3 OBJ
before: あなたの ばん！ たびで いちばん すきだったのは どこ？「いちばん よかったのは ボート。」 こんどは あなたの ばんを おしえて！
- A* [ja] → あなたの ばん！ たびで いちばん すきだったのは どこ？「いちばん よかったのは ボート。」 こんどは あなたのを おしえて！
    'あなたの ばんを おしえて' means 'tell me your turn'; the say is 'Now tell me yours'.
- B* [ja] → あなたの ばん！ たびで いちばん すきだったのは どこ？「いちばん よかったのは ボート。」 こんどは あなたの いちばんを おしえて！
    "あなたの ばんを おしえて" means "tell me your turn"; meant "tell me yours (your favorite)"
- C* [objective] → あなたの ばん！ たびで いちばん すきだったのは どこ？「いちばん よかったのは ボート。」 こんどは あなたのを おしえて！
    'あなたの ばんを おしえて' means 'tell me your turn'; EN is 'tell me yours'.

## L991 conversation.rolePlay.turns[3].answers[0].ja  votes=3
before: うん！ つばさの スタンプちょう だね。
- A [consistency] → うん！ ウィング・スタンプちょう だね。
    The book's name is ウィング・スタンプ帳 everywhere else (expressions, lines, tpr, subtitles); the role-play renames it つばさの スタンプちょう.
- B [consistency] → うん！ ウィング・スタンプちょう だね。
    Book name differs: everywhere else it is ウィング・スタンプ帳; keep one name so the child links it to Wing Stamp Book.
- C [consistency] → うん！ ウィング・スタンプ帳 だね。
    Everywhere else (expressions, tpr, subtitles) the book is called ウィング・スタンプ帳, so the child's answer should use the same name. turns[3].answers[1].reply.ja and closing.ja have the same mismatch.

## L991 conversation.rolePlay.turns[3].answers[1].reply.ja  votes=2
before: つばさの スタンプちょうよ！ からっぽの ページが 6まい あるの。
- A [consistency] → ウィング・スタンプちょうよ！ からっぽの ページが 6まい あるの。
    Same item name as in the rest of the lesson (ウィング・スタンプ帳).
- B [consistency] → ウィング・スタンプちょうよ！ からっぽの ページが 6まい あるの。
    Book name differs: everywhere else it is ウィング・スタンプ帳; keep one name so the child links it to Wing Stamp Book.

## L991 conversation.rolePlay.closing.ja  votes=2
before: いっしょに つばさの スタンプちょうを うめようね！ ひこうきが まってるわ！
- A [consistency] → いっしょに ウィング・スタンプちょうを うめようね！ ひこうきが まってるわ！
    Same item name as in the rest of the lesson (ウィング・スタンプ帳).
- B [consistency] → いっしょに ウィング・スタンプちょうを うめようね！ ひこうきが まってるわ！
    Book name differs: everywhere else it is ウィング・スタンプ帳; keep one name so the child links it to Wing Stamp Book.

## L997 conversation.rolePlay.turns[1].answers[1].ja  votes=2
before: かんこう です。とけいだいが みたいです。
- A [consistency] → かんこう です。とけいとうが みたいです。
    The Clock Tower is とけいとう in L1000 (tpr, lines); とけいだい is a different word.
- B [consistency] → かんこう です。とけいとうが みたいです。
    Clock Tower is とけいとう in L1000 (tpr, dialog, segments); use one word.

## L998 conversation.aiTask.goalJa  votes=3
before: リコが のりつぎ カウンターの やくを するよ。のりつぎ カウンターの 人に How do I transfer to my next flight? と きいて、ブライトウォーター行きの びんの ゲートと じかんを たしかめよう
- A [ja] → リコが のりつぎ カウンターの 人の やくを するよ。のりつぎ カウンターの 人に How do I transfer to my next flight? と きいて、ブライトウォーター行きの びんの ゲートと じかんを たしかめよう
    Riko plays the clerk, not the counter; matches the next sentence and other lessons (〜の 人の やく).
- B [ja] → リコが のりつぎ カウンターの 人の やくを するよ。のりつぎ カウンターの 人に How do I transfer to my next flight? と きいて、ブライトウォーター行きの びんの ゲートと じかんを たしかめよう
    Riko plays the clerk, not the counter itself; same pattern as other lessons (〜の 人の やく).
- C [ja] → リコが のりつぎ カウンターの 人の やくを するよ。のりつぎ カウンターの 人に How do I transfer to my next flight? と きいて、ブライトウォーター行きの びんの ゲートと じかんを たしかめよう
    Riko plays the clerk, not the counter. This matches the wording in L992 (かかりの 人の やく).

## L1003 conversation.rolePlay.turns[0].answers[0].reply.ja  votes=3
before: はい！ とけいだい えき です。
- A [consistency] → はい！ クロックタワー えき です。
    The station is クロックタワー駅 in lines[2].ja and the subtitles; とけいだい えき is a different name.
- B [consistency] → はい！ クロックタワー駅 です。
    Station name is クロックタワー駅 in this lesson's dialog and segment 6 but とけいだい えき in the role-play; とけいだい also clashes with とけいとう (L1000). Use the proper-noun form.
- C [consistency] → はい！ クロックタワー駅 です。
    In lines[2].ja and the segment subtitles the station is クロックタワー駅. Use one name (turns[0].answers[1].reply.ja and closing.ja say とけいだい えき too).

## L1003 conversation.rolePlay.turns[0].answers[1].reply.ja  votes=2
before: おはようございます！ はい、とけいだい えき です。
- A [consistency] → おはようございます！ はい、クロックタワー えき です。
    Same station name as lines[2].ja (クロックタワー駅).
- B [consistency] → おはようございます！ はい、クロックタワー駅 です。
    Station name is クロックタワー駅 in this lesson's dialog and segment 6 but とけいだい えき in the role-play; とけいだい also clashes with とけいとう (L1000). Use the proper-noun form.

## L1003 conversation.rolePlay.closing.ja  votes=2
before: とけいだい えきへ いこう！ みんな、はなれないでね！
- A [consistency] → クロックタワー えきへ いこう！ みんな、はなれないでね！
    Same station name as lines[2].ja (クロックタワー駅).
- B [consistency] → クロックタワー駅へ いこう！ みんな、はなれないでね！
    Station name is クロックタワー駅 in this lesson's dialog and segment 6 but とけいだい えき in the role-play; とけいだい also clashes with とけいとう (L1000). Use the proper-noun form.

## L1005 conversation.rolePlay.turns[5].partner.ja  votes=3
before: みて！ スカイが つばさの スタンプちょうを もって きたよ！ なんて いう？
- A [consistency] → みて！ スカイが ウィング・スタンプちょうを もって きたよ！ なんて いう？
    The book is ウィング・スタンプ帳 in lines[5].ja, tpr[3].ja and the subtitles of this lesson.
- B [consistency] → みて！ スカイが ウィング・スタンプ帳を もって きたよ！ なんて いう？
    Book name differs: everywhere else it is ウィング・スタンプ帳; keep one name so the child links it to Wing Stamp Book.
- C [consistency] → みて！ スカイが ウィング・スタンプ帳を もって きたよ！ なんて いう？
    In this lesson's lines and subtitles the same book is called ウィング・スタンプ帳.

## L1011 conversation.rolePlay.turns[3].partner.en  votes=2
before: Now let's switch! You're the tourist, and I'm the traveler. Excuse me. Could you take our picture?
- A [en] → Now let's switch! You take the picture this time, and I'm the traveler. Excuse me. Could you take our picture?
    'You're the tourist, and I'm the traveler' is confusing: a tourist and a traveler are the same thing to a child. Say what the role is.
- B [level] → Now let's switch! You take the picture, and I'll ask. Excuse me. Could you take our picture?
    "tourist" vs "traveler" are near-synonyms; the child cannot tell which role is which

## L1011 conversation.rolePlay.turns[3].partner.ja  votes=2
before: こんどは こうたい！ きみが かんこうきゃくで、わたしが りょこうしゃ。すみません。しゃしんを とって もらえますか？
- A [ja] → こんどは こうたい！ きみが しゃしんを とる ばんで、わたしが りょこうしゃ。すみません。しゃしんを とって もらえますか？
    Match the EN fix: かんこうきゃく vs りょこうしゃ is a confusing contrast; say the child takes the picture.
- B [level] → こんどは こうたい！ きみが しゃしんを とる 人で、わたしが たのむ 人。すみません。しゃしんを とって もらえますか？
    かんこうきゃく vs りょこうしゃ mean the same; roles are unclear

## L1011 phonics.tipJa  votes=3
before: アメリカ英語では、母音に はさまれた t が やわらかく なって d に ちかい 音に なるよ。city（シディ）、water（ワーダー）、photo（フォウドウ）、beautiful（ビューディフル）。したを 上の はぐきに かるく 1かい あてるだけ！
- A [level] → アメリカ英語では、a・i・u・e・o の ような 音に はさまれた t が やわらかく なって d に ちかい 音に なるよ。city（シディ）、water（ワーダー）、photo（フォウドウ）、beautiful（ビューディフル）。したを 上の はぐきに かるく 1かい あてるだけ！
    Grade-6 rule: 母音 is grammar jargon and should be a child word in tips/subtitles/quiz help.
- B [level] → アメリカ英語では、アイウエオの ような 音に はさまれた t が やわらかく なって d に ちかい 音に なるよ。city（シディ）、water（ワーダー）、photo（フォウドウ）、beautiful（ビューディフル）。したを 上の はぐきに かるく 1かい あてるだけ！
    Jargon 母音 in child tip; rule says child words
- C [level] → アメリカ英語では、ア・イ・ウ・エ・オの ような 音に はさまれた t が やわらかく なって d に ちかい 音に なるよ。city（シディ）、water（ワーダー）、photo（フォウドウ）、beautiful（ビューディフル）。したを 上の はぐきに かるく 1かい あてるだけ！
    母音 is jargon the brief says to replace with child words in tips.

## L1011 teacher.segments[8].subtitleJa  votes=3
before: おとの じかん！ アメリカ英語では、母音に はさまれた t が、すばやい d の ような やわらかい 音に なるよ。city（シディ）。water（ワーダー）。もう いちど。city。water。
- A [level] → おとの じかん！ アメリカ英語では、a・i・u・e・o の ような 音に はさまれた t が、すばやい d の ような やわらかい 音に なるよ。city（シディ）。water（ワーダー）。もう いちど。city。water。
    Grade-6 rule: 母音 is grammar jargon and should be a child word in tips/subtitles/quiz help.
- B [level] → おとの じかん！ アメリカ英語では、アイウエオの ような 音に はさまれた t が、すばやい d の ような やわらかい 音に なるよ。city（シディ）。water（ワーダー）。もう いちど。city。water。
    Jargon 母音 in child subtitle
- C [level] → おとの じかん！ アメリカ英語では、ア・イ・ウ・エ・オの ような 音に はさまれた t が、すばやい d の ような やわらかい 音に なるよ。city（シディ）。water（ワーダー）。もう いちど。city。water。
    母音 is jargon the brief says to replace with child words in subtitles.

## L1011 quiz-template  votes=3
before: 母音に はさまれた t は、したを 上の はぐきに かるく 1かい あてる やわらかい 音に なって、すばやい d の ように きこえるよ。
- A [quiz] → a・i・u・e・o の ような 音に はさまれた t は、したを 上の はぐきに かるく 1かい あてる やわらかい 音に なって、すばやい d の ように きこえるよ。
    Soft-t quiz help (L1011-1019) uses the jargon 母音; grade-6 rule asks for child words in quiz help.
- B [quiz] → アイウエオの ような 音に はさまれた t は、したを 上の はぐきに かるく 1かい あてる やわらかい 音に なって、すばやい d の ように きこえるよ。
    Jargon 母音 in soft-t 解説 shown to the child
- C [quiz] → ア・イ・ウ・エ・オの ような 音に はさまれた t は、したを 上の はぐきに かるく 1かい あてる やわらかい 音に なって、すばやい d の ように きこえるよ。
    母音 is jargon the brief says to avoid in quiz help (every soft-t phonics_sound item).

## L1012 phonics.tipJa  votes=3
before: 母音に はさまれた t は やわらかい d に ちかい 音。butter（バダー）、tomato（トメイドウ）、potato（ポテイドウ）、bottle（バードゥル）。tomato と potato は まんなかの MA・TA を つよく よむよ。
- A [level] → a・i・u・e・o の ような 音に はさまれた t は やわらかい d に ちかい 音。butter（バダー）、tomato（トメイドウ）、potato（ポテイドウ）、bottle（バードゥル）。tomato と potato は まんなかの MA・TA を つよく よむよ。
    Grade-6 rule: 母音 is grammar jargon and should be a child word in tips/subtitles/quiz help.
- B [level] → アイウエオの ような 音に はさまれた t は やわらかい d に ちかい 音。butter（バダー）、tomato（トメイドウ）、potato（ポテイドウ）、bottle（バードゥル）。tomato と potato は まんなかの MA・TA を つよく よむよ。
    Jargon 母音 in child tip
- C [level] → ア・イ・ウ・エ・オの ような 音に はさまれた t は やわらかい d に ちかい 音。butter（バダー）、tomato（トメイドウ）、potato（ポテイドウ）、bottle（バードゥル）。tomato と potato は まんなかの MA・TA を つよく よむよ。
    母音 is jargon; child words in tips.

## L1012 conversation.rolePlay.closing.ja  votes=2
before: ごらいてん ありがとう ございました！ また きてね！
- B [ja] → ごらいてん ありがとう ございました！ また おこし ください！
    Waiter mixes keigo ごらいてん ありがとう ございました with casual また きてね
- C [ja] → ごらいてん ありがとう ございました！ また きて くださいね！
    Staff line mixes polite ごらいてん ありがとう ございました with casual きてね.

## L1013 phonics.tipJa  votes=3
before: 母音に はさまれた t は やわらかい d に ちかい 音。elevator（エレヴェイダー。さいしょの EL を つよく）、waiting（ウェイディング）、getting（ゲディング）、better（ベダー）。
- A [level] → a・i・u・e・o の ような 音に はさまれた t は やわらかい d に ちかい 音。elevator（エレヴェイダー。さいしょの EL を つよく）、waiting（ウェイディング）、getting（ゲディング）、better（ベダー）。
    Grade-6 rule: 母音 is grammar jargon and should be a child word in tips/subtitles/quiz help.
- B [level] → アイウエオの ような 音に はさまれた t は やわらかい d に ちかい 音。elevator（エレヴェイダー。さいしょの EL を つよく）、waiting（ウェイディング）、getting（ゲディング）、better（ベダー）。
    Jargon 母音 in child tip
- C [level] → ア・イ・ウ・エ・オの ような 音に はさまれた t は やわらかい d に ちかい 音。elevator（エレヴェイダー。さいしょの EL を つよく）、waiting（ウェイディング）、getting（ゲディング）、better（ベダー）。
    母音 is jargon; child words in tips.

## L1013 teacher.segments[19].subtitleJa  votes=3
before: こたえは A、better！ t が 母音に はさまれて いるから、やわらかく なるよ。おみごと！
- A [level] → こたえは A、better！ t が e と e の 音に はさまれて いるから、やわらかく なるよ。おみごと！
    Grade-6 rule: 母音 is grammar jargon and should be a child word in tips/subtitles/quiz help.
- B [level] → こたえは A、better！ t が アイウエオの ような 音に はさまれて いるから、やわらかく なるよ。おみごと！
    Jargon 母音 in child subtitle
- C [level] → こたえは A、better！ t が ア・イ・ウ・エ・オの ような 音に はさまれて いるから、やわらかく なるよ。おみごと！
    母音 is jargon; child words in subtitles.

## L1013 conversation.rolePlay.turns[0].answers[0].reply.ja  votes=2
before: いいですよ。おして あげますね。ピッ！
- B [ja] → いいですよ。おしますね。ピッ！
    〜て あげますね to a stranger sounds condescending in Japanese; expressions use おして おきますね
- C [ja] → いいですよ。おしますね。ピッ！
    〜して あげますね sounds condescending; keep consistent with the child's answer fix.

## L1013 conversation.rolePlay.turns[3].answers[0].ja  votes=2
before: いいですよ。おして あげますね。
- B [ja] → いいですよ。おしますね。
    〜て あげますね to a stranger sounds condescending; teach the child the polite form
- C [ja] → いいですよ。おしますね。
    〜して あげますね to a stranger/guest sounds condescending in Japanese; the expression itself uses おして おきますね.

## L1013 conversation.rolePlay.turns[3].answers[1].ja  votes=2
before: いいですよ。おして あげますね。ピッ！
- B [ja] → いいですよ。おしますね。ピッ！
    〜て あげますね to a stranger sounds condescending
- C [ja] → いいですよ。おしますね。ピッ！
    〜して あげますね to a stranger sounds condescending; match the expression's tone.

## L1014 phonics.tipJa  votes=3
before: 母音や r の あとの t は やわらかい d に ちかい 音に なる ことが あるよ。theater（シアダー）、thirty（サーディ）、little（リドゥル）、pretty（プリディ）。thirteen は おわりを つよく よむので t は はっきり。thirty と まちがえないでね。
- A [level] → a・i・u・e・o の ような 音や r の あとの t は やわらかい d に ちかい 音に なる ことが あるよ。theater（シアダー）、thirty（サーディ）、little（リドゥル）、pretty（プリディ）。thirteen は おわりを つよく よむので t は はっきり。thirty と まちがえないでね。
    Grade-6 rule: 母音 is grammar jargon and should be a child word in tips/subtitles/quiz help.
- B [level] → アイウエオの ような 音や r の あとの t は やわらかい d に ちかい 音に なる ことが あるよ。theater（シアダー）、thirty（サーディ）、little（リドゥル）、pretty（プリディ）。thirteen は おわりを つよく よむので t は はっきり。thirty と まちがえないでね。
    Jargon 母音 in child tip
- C [level] → ア・イ・ウ・エ・オの ような 音や r の あとの t は やわらかい d に ちかい 音に なる ことが あるよ。theater（シアダー）、thirty（サーディ）、little（リドゥル）、pretty（プリディ）。thirteen は おわりを つよく よむので t は はっきり。thirty と まちがえないでね。
    母音 is jargon; child words in tips.

## L1016 teacher.segments[1].say  votes=3
before: Today's goal. Write a polite email. Start with Dear, and say why you're writing. I'm writing to ask about the airport bus.
- A [level] → Today's goal. Make a polite email together. Start with Dear, and say why you're writing. I'm writing to ask about the airport bus.
    Grade-6 rule: the child should not be told to produce a letter/email; the lesson is about the story's email, practiced by saying. 'Make ... together' keeps the scene.
- B [level] → Today's goal. Make a polite email together. Start with Dear, and say why you're writing. I'm writing to ask about the airport bus.
    Grade-6 rule: long writing tasks to produce (letter/email) become say/tell; in the lesson the group makes it together and the child says the lines
- C [level] → Today's goal. Learn how a polite email goes. Start with Dear, and say why you're writing. I'm writing to ask about the airport bus.
    Grade-6 rule: letter-type writing the child must produce -> say version; the topic note says story content only (mirror in subtitles).

## L1016 teacher.segments[1].subtitleEn  votes=2
before: Today's goal. Write a polite email. Start with Dear, and say why you're writing. I'm writing to ask about the airport bus.
- A [level] → Today's goal. Make a polite email together. Start with Dear, and say why you're writing. I'm writing to ask about the airport bus.
    Keep identical to say.
- B [level] → Today's goal. Make a polite email together. Start with Dear, and say why you're writing. I'm writing to ask about the airport bus.
    Keep subtitle equal to say

## L1016 teacher.segments[1].subtitleJa  votes=2
before: きょうの ゴール。ていねいな メールを かこう。Dear で はじめて、かく りゆうを いうよ。「くうこう バスに ついて おたずね したくて かいて います。」
- A [level] → きょうの ゴール。いっしょに ていねいな メールを つくろう。Dear で はじめて、かく りゆうを いうよ。「くうこう バスに ついて おたずね したくて かいて います。」
    Match the say fix (no writing task for the child).
- B [level] → きょうの ゴール。みんなで ていねいな メールを つくろう。Dear で はじめて、かく りゆうを いうよ。「くうこう バスに ついて おたずね したくて かいて います。」
    Long writing task -> make together / say

## L1018 teacher.segments[1].say  votes=3
before: Today's goal. Write a travel journal. What did you do, and what was the best part?
- A [level] → Today's goal. Tell about your trip, like a travel journal. What did you do, and what was the best part?
    Grade-6 rule: 'write a diary/journal' is a long writing task the app cannot check; make it a tell version. The characters still write journals in the story.
- B [level] → Today's goal. Tell about your trip, like a travel journal. What did you do, and what was the best part?
    Grade-6 rule: diary/journal writing -> say/tell; the child's tasks in this lesson are spoken
- C [level] → Today's goal. Tell about your trip, like a travel journal. What did you do, and what was the best part?
    Grade-6 rule: producing a diary/journal is a long writing task -> say/tell version; the lesson content is story-only (mirror in subtitles).

## L1018 teacher.segments[1].subtitleEn  votes=2
before: Today's goal. Write a travel journal. What did you do, and what was the best part?
- A [level] → Today's goal. Tell about your trip, like a travel journal. What did you do, and what was the best part?
    Keep identical to say.
- B [level] → Today's goal. Tell about your trip, like a travel journal. What did you do, and what was the best part?
    Keep subtitle equal to say

## L1018 teacher.segments[1].subtitleJa  votes=2
before: きょうの ゴール。りょこうきを かこう。なにを したか、そして いちばん よかったのは なにか。
- A [level] → きょうの ゴール。りょこうきの ように、たびの ことを はなそう。なにを したか、そして いちばん よかったのは なにか。
    Match the say fix (tell, not write).
- B [level] → きょうの ゴール。りょこうきみたいに たびの ことを はなそう。なにを したか、そして いちばん よかったのは なにか。
    Diary writing -> tell version

## L997 conversation.sceneJa  votes=1 OBJ
before: スカイポート国際空港の にゅうこくしんさで ロールプレイ
- C* [objective] → スカイポートこくさい空港の にゅうこくしんさで ロールプレイ
    際 is a grade-5 kanji. L997 is taken by 5th graders, so it should be kana.

## L1001 teacher.segments[8].slide.title  votes=1 OBJ
before: Talk
- A* [consistency] → Point
    This segment is 'Here's the point.'; every point segment in L991-999 is titled Point, and Talk is used for the story segments.

## L1002 teacher.segments[8].slide.title  votes=1 OBJ
before: Talk
- A* [consistency] → Point
    Point segment ('Here's the point.') mislabeled Talk.

## L1003 teacher.segments[8].slide.title  votes=1 OBJ
before: Talk
- A* [consistency] → Point
    Point segment ('Here's the point.') mislabeled Talk.

## L1004 teacher.segments[8].slide.title  votes=1 OBJ
before: Talk
- A* [consistency] → Point
    Point segment ('Here's the point.') mislabeled Talk.

## L1005 teacher.segments[8].slide.title  votes=1 OBJ
before: Talk
- A* [consistency] → Point
    Point segment ('Here's the point.') mislabeled Talk.

## L1013 teacherScript  votes=1 OBJ
before: Hello, everyone! Last time, we said, Could we have the menu, please? After lunch, we go back to the Seagull Hotel. Our rooms are on the fifth floor, so we wait for the elevator in the lobby. Two friendly travelers are waiting, too. Mrs. Brown is holding a little teapot from the market, and Mr. Green is carrying a big map. Ding! The doors open, and we all get in. Mr. Green is next to the buttons. He smiles and asks, Which floor are you going to? Say it with me. Which floor are you going to? Great! It's a kind question in an elevator. Haru answers, The fifth floor, please. Mr. Green says, Sure. I'll press it for you. Just then, Mrs. Brown stops to tie her shoe. Kiko asks, Could you hold the door, please? Riko holds the door, and Haru says, Of course. After you, Mrs. Brown! There is a small sign next to the buttons. Let's read the sign. "Welcome to the Seagull Hotel. Floor 1: Lobby and Front Desk. Floor 2: Restaurant, open from seven to ten in the evening. Floor 3: Pool and Gym. Floors 4 to 6: Guest Rooms. Floor 7: Roof Garden, open until eight at night. In case of fire, do not use the elevator. Please use the stairs." Which floor is the pool on? The third floor. What should we use in case of fire? The stairs. Then Birimo presses the button for floor seven. Up, up, up! We arrive at the roof garden. Wrong floor, Birimo! Everyone laughs, and Mrs. Brown says the view is beautiful anyway. Now, phonics. Today, let's hear the soft t in four more words. Elevator. The first part is strong, and the t is soft. Waiting. We were waiting in the lobby. Getting. We're getting off on the fifth floor. Better. The view is even better up here! Next time, we will go to the City Museum and buy tickets for everyone!
- A* [consistency] → Hello, everyone! Last time, we said, Could we have the menu, please? After lunch, we go back to the Seagull Hotel. Our rooms are on the fifth floor, so we wait for the elevator in the lobby. Two friendly travelers are waiting, too. Mrs. Brown is holding a little teapot from the market, and Mr. Green is carrying a big map. Ding! The doors open, and we all get in. Mr. Green is next to the buttons. He smiles and asks, Which floor are you going to? Say it with me. Which floor are you going to? Great! It's a kind question in an elevator. Kiko answers, The fifth floor, please. Mr. Green says, Sure. I'll press it for you. Just then, Mrs. Brown stops to tie her shoe. Riko asks, Could you hold the door, please? Haru holds the door and says, Of course. After you, Mrs. Brown! There is a small sign next to the buttons. Let's read the sign. "Welcome to the Seagull Hotel. Floor 1: Lobby and Front Desk. Floor 2: Restaurant, open from seven to ten in the evening. Floor 3: Pool and Gym. Floors 4 to 6: Guest Rooms. Floor 7: Roof Garden, open until eight at night. In case of fire, do not use the elevator. Please use the stairs." Which floor is the pool on? The third floor. What should we use in case of fire? The stairs. Then Birimo presses the button for floor seven. Up, up, up! We arrive at the roof garden. Wrong floor, Birimo! Everyone laughs, and Mrs. Brown says the view is beautiful anyway. Now, phonics. Today, let's hear the soft t in four more words. Elevator. The first part is strong, and the t is soft. Waiting. We were waiting in the lobby. Getting. We're getting off on the fifth floor. Better. The view is even better up here! Next time, we will go to the City Museum and buy tickets for everyone!
    Speakers contradict the conversation and seg[6]-[7]: Kiko answers the floor, Riko asks to hold the door, Haru holds it and says 'After you'.

## L1013 conversation.rolePlay.turns[4].partner.ja  votes=1 OBJ
before: あっ、にもつの カートを おした ひとが くるよ。ドアを おさえて もらえますか？
- B* [ja] → あっ、にもつの カートを おして いる ひとが くるよ。ドアを おさえて もらえますか？
    おした (past) means "a person who pushed"; the man is pushing the cart now

## L1015 phonics.tipJa  votes=1 OBJ
before: まとめ。water（t が やわらかい。ワーダー）、little（t が やわらかい。リドゥル）、memorize（memory の y を とって ＋ ize → おぼえる）、necessary（c は 1つ、s は 2つ）、Flight 760（seven sixty。2けたずつ よむ）。
- B* [objective] → まとめ。water（t が やわらかい。ワーダー）、little（t が やわらかい。リドゥル）、memorize（memory の y を とって ＋ ize → おぼえる）、necessary（c は 1つ、s は 2つ）、Flight 760（seven sixty。7 と 60 に わけて よむ）。
    760 is not read "two digits each"; it is 7 / 60 (last two digits together)

## L1015 quiz-template  votes=1 OBJ
before: びんめいは 2けたずつ くぎって よむ（205 = two oh five、1120 = eleven twenty）。
- B* [quiz] → びんめいは うしろから 2けたずつ くぎって よむ（205 = two ／ oh five、1120 = eleven ／ twenty）。
    3-digit numbers (205, 318, 760) split as 1 + 2 digits from the end, not "2 digits each" from the front

## L1019 teacher.segments[8].say  votes=1 OBJ
before: Here's the point. Would you mind means, is it OK with you? The kind answer is, Not at all. That means, Sure!
- B* [objective] → Here's the point. Would you mind means, does it bother you? The kind answer is, Not at all. That means, Sure!
    If "Would you mind" = "is it OK with you?", then "Not at all" would mean "not OK" - the explanation teaches the opposite logic

## L1019 teacher.segments[8].subtitleEn  votes=1 OBJ
before: Here's the point. Would you mind means, is it OK with you? The kind answer is, Not at all. That means, Sure!
- B* [objective] → Here's the point. Would you mind means, does it bother you? The kind answer is, Not at all. That means, Sure!
    Keep subtitle equal to say; same logic error

## L1019 teacher.segments[8].subtitleJa  votes=1 OBJ
before: ポイント。Would you mind は「あなたは かまいませんか？」と いう いみ。やさしい こたえは Not at all。「もちろん！」と いう いみだよ。
- B* [objective] → ポイント。Would you mind は「いやじゃ ないですか？」と いう いみ。やさしい こたえは Not at all（ぜんぜん いやじゃ ないよ）。「もちろん！」と いう いみだよ。
    Make clear mind = いや so that Not at all = OK/sure

## L992 teacher.segments[2].say  votes=1
before: Check-in counter. The long desk where you show your ticket and give your bags. Check-in counter!
- A [en] → Check-in counter. The long desk where you show your ticket and drop off your bags. Check-in counter!
    'give your bags' sounds unfinished to a US ear; 'drop off your bags' is what a teacher would say.

## L992 teacher.segments[2].subtitleEn  votes=1
before: Check-in counter. The long desk where you show your ticket and give your bags. Check-in counter!
- A [en] → Check-in counter. The long desk where you show your ticket and drop off your bags. Check-in counter!
    Keep subtitle identical to say.

## L992 conversation.rolePlay.turns[0].answers[1].reply.en  votes=1
before: Sure! Flight 205 to Skyport. Let me check.
- C [tts] → Sure! Flight two oh five to Skyport. Let me check.
    TTS reads the digits 'Flight 205' as 'two hundred five', which goes against the lesson's point (two oh five). Write the number as words in this spoken partner line (if rolePlay lines are voiced by TTS).

## L993 teacher.segments[17].subtitleJa  votes=1
before: あなたの ばん！ えらんで りゆうも いおう。「つうろがわの せきを おねがいします。そうすれば かんたんに たてるから。」
- B [ja] → あなたの ばん！ えらんで りゆうも いおう。「つうろがわの せきを おねがいします。そうすれば すぐに たてるから。」
    「かんたんに たてる」 is translationese for "stand up easily"; すぐに たてる is the natural child phrasing.

## L993 teacher.segments[1].say  votes=1
before: Today's goal. Answer this question. Would you like a window seat or an aisle seat? Pick one and add please. And we'll read seat numbers!
- C [tts] → Today's goal. Answer this question. Would you like a window seat or an aisle seat? Pick one and add the word please. And we'll read seat numbers!
    Read aloud, 'Pick one and add please.' sounds like Emma pleading 'add, please'. Naming the word makes it clear (mirror the change in subtitleEn).

## L994 conversation.rolePlay.turns[3].answers[0].reply.en  votes=1
before: Perfect! Now they're all running to the gate!
- B [kid] → Perfect! Now they're all heading to the gate!
    Praising kids for running through an airport contradicts the safety message (stay close, walk together).

## L994 conversation.rolePlay.turns[3].answers[0].reply.ja  votes=1
before: ばっちり！ みんな ゲートへ はしって いくよ！
- B [kid] → ばっちり！ みんな ゲートへ むかって いくよ！
    Match the EN fix: avoid running in the airport.

## L994 conversation.rolePlay.turns[0].answers[0].reply.en  votes=1
before: Flight 205 leaves at 10:45. Listen carefully!
- C [tts] → Flight two oh five leaves at 10:45. Listen carefully!
    TTS reads 'Flight 205' as 'two hundred five', which goes against the lesson's 'two oh five'. Write it as words in this voiced partner line.

## L994 conversation.rolePlay.turns[1].partner.en  votes=1
before: Ding, dong! Flight 318 is now boarding at gate 41C. Is that your flight?
- C [tts] → Ding, dong! Flight three eighteen is now boarding at gate 41C. Is that your flight?
    TTS reads 'Flight 318' as 'three hundred eighteen', which goes against the lesson's flight-number reading. Write it as words in this voiced partner line.

## L994 conversation.rolePlay.turns[2].partner.en  votes=1
before: Ding, dong! Flight 205 is now boarding at gate 23B. Did you hear that?
- C [tts] → Ding, dong! Flight two oh five is now boarding at gate 23B. Did you hear that?
    TTS reads 'Flight 205' as 'two hundred five', which goes against the lesson's 'two oh five'. This is the key announcement the child listens for.

## L994 conversation.rolePlay.turns[4].partner.en  votes=1
before: Now let's switch! You're the announcer, and I'm a traveler. Excuse me, what time does Flight 205 leave?
- C [tts] → Now let's switch! You're the announcer, and I'm a traveler. Excuse me, what time does Flight two oh five leave?
    TTS reads 'Flight 205' as 'two hundred five', which goes against the lesson's 'two oh five'.

## L995 teacher.segments[1].subtitleJa  votes=1
before: きょうの ゴール。みちを ていねいに きこう。「すみません。23B ばんゲートが どこか ごぞんじですか？」 Where is it? の やさしい いいかただよ。
- B [ja] → きょうの ゴール。みちを ていねいに きこう。「すみません。23B ばんゲートが どこか ごぞんじですか？」 Where is it? の やわらかくて ていねいな いいかただよ。
    "softer" as やさしい reads as "easier"; L1003 uses やわらかい for the same point.

## L996 conversation.rolePlay.turns[2].answers[1].reply.en  votes=1
before: Poor you! It happens to me, too.
- B [en] → Oh, I'm sorry! It happens to me, too.
    "Poor you!" is British-ish and sounds condescending from a flight attendant; US usage: "Oh, I'm sorry!"

## L996 conversation.rolePlay.turns[2].answers[1].reply.ja  votes=1
before: かわいそうに！ ぼくも そう なるよ。
- B [ja] → たいへん！ ぼくも そう なるよ。
    かわいそうに said to a passenger sounds pitying/condescending; match the EN fix.

## L996 conversation.rolePlay.turns[0].partner.en  votes=1
before: Let's pretend I'm the flight attendant. Welcome aboard Flight 205! Would you like something to drink?
- C [tts] → Let's pretend I'm the flight attendant. Welcome aboard Flight two oh five! Would you like something to drink?
    TTS reads 'Flight 205' as 'two hundred five', which goes against the reading taught in L991-995.

## L997 teacher.segments[1].subtitleJa  votes=1
before: きょうの ゴール。しんさかんに こたえよう。「たびの もくてきは なんですか？ かんこうです。」 purpose は「なぜ」の こと。どうして ここに きたの？
- B [ja] → きょうの ゴール。しんさかんに こたえよう。「たびの もくてきは なんですか？ かんこうです。」 purpose は「もくてき」、つまり「なんの ために」の こと。どうして ここに きたの？
    purpose = なぜ alone is a loose gloss; give もくてき (the word used in the expression ja) and keep the "why" idea.

## L997 conversation.rolePlay.turns[1].answers[1].reply.ja  votes=1
before: とけいだいは とても きれい ですよ！
- B [consistency] → とけいとうは とても きれい ですよ！
    Clock Tower is とけいとう in L1000; use one word.

## L997 teacher.segments[8].say  votes=1
before: Binocular hands again! Vis means see. Visit. You go to see a place. Visitor. The ending o, r means a person. A person who comes to see.
- C [tts] → Binocular hands again! Vis means see. Visit. You go to see a place. Visitor. The ending O-R means a person. A person who comes to see.
    TTS reads 'o, r' as 'oh, are'. Write it O-R, like V-I-S in L996 (mirror the change in subtitleEn).

## L998 conversation.rolePlay.turns[2].partner.en  votes=1
before: Your flight to Brightwater is Flight 1120. What do you want to know?
- C [tts] → Your flight to Brightwater is Flight eleven twenty. What do you want to know?
    TTS reads 'Flight 1120' as 'one thousand one hundred twenty', which goes against the lesson's 'eleven twenty'. Write it as words in this voiced partner line.

## L998 conversation.rolePlay.turns[4].partner.en  votes=1
before: And where does Flight 1120 leave from?
- C [tts] → And where does Flight eleven twenty leave from?
    TTS reads 'Flight 1120' as 'one thousand one hundred twenty', which goes against the lesson's 'eleven twenty'.

## L999 teacherScript  votes=1
before: Hello, everyone! Last time, we said, How do I transfer to my next flight? Our plane to Brightwater leaves at 4:20, so we have some time. I say, In this country, people use dollars, not yen. Different countries use different money. Let's go to the currency exchange counter. A friendly clerk says, Hello! How can I help you? I answer, I'd like to change some yen, please. Say it with me. I'd like to change some yen, please. Great! Before the clerk starts, let's read the sign on the counter. "Currency Exchange. Welcome to Skyport! Here, you can change your money into dollars. Today's exchange rate is on the board above the counter. The rate is a little different every day. Please count your money carefully before you leave the counter, and keep your receipt. If you need small coins for buses or snacks, just ask. Thank you, and have a great stay!" Where is today's exchange rate? On the board above the counter. What should you do before you leave? Count your money carefully. The clerk gives me some bills. I ask, Could we have some coins, too? Certainly. Here you are. Then I say, Let's count it together. Haru counts the bills. Ten, twenty, thirty dollars! Kiko counts the shiny coins. Birimo holds a coin up to the light. It has a seagull on it! I put the money in my pouch and zip it up. Now, phonics. Vis means see. Revise. Re means again. When you revise, you look at your work again and make it better. Riko revises her travel list. Advise means to tell someone what you think they should do. The clerk advises us to count carefully. A supervisor is a person who watches and guides other workers. Next time, we will finally arrive in Brightwater, and it's a very special lesson!
- B [consistency] → Hello, everyone! Last time, we said, How do I transfer to my next flight? Our plane to Brightwater leaves at 4:20, so we have some time. I say, In this country, people use dollars, not yen. Different countries use different money. Let's go to the currency exchange counter. A friendly clerk says, Hello! How can I help you? I answer, I'd like to change some yen, please. Say it with me. I'd like to change some yen, please. Great! Before the clerk starts, let's read the sign on the counter. "Currency Exchange. Welcome to Skyport! Here, you can change your money into dollars. Today's exchange rate is on the board above the counter. The rate is a little different every day. Please count your money carefully before you leave the counter, and keep your receipt. If you need small coins for buses or snacks, just ask. Thank you, and have a great stay!" Where is today's exchange rate? On the board above the counter. What should you do before you leave? Count your money carefully. The clerk gives me some bills. I ask, Could we have some coins, too? Certainly. Here you are. Then I say, Let's count it together. Riko counts the bills. Ten, twenty, thirty dollars! Kiko counts the shiny coins. Birimo holds a coin up to the light. It has a seagull on it! I put the money in my pouch and zip it up. Now, phonics. Vis means see. Revise. Re means again. When you revise, you look at your work again and make it better. Riko revises her travel list. Advise means to tell someone what you think they should do. The clerk advises us to count carefully. A supervisor is a person who watches and guides other workers. Next time, we will finally arrive in Brightwater, and it's a very special lesson!
    Dialog line 6 and segment 6 have Riko counting "Ten, twenty, thirty"; the script says Haru.

## L1000 teacher.segments[3].subtitleJa  votes=1
before: arrivals gate。ついた あとに でて くる でぐち。そこで 人が まって いて「こんにちは」して くれるよ！ とうちゃく ロビーの でぐち！
- B [ja] → arrivals gate。ついた あとに でて くる でぐち。そこで 人が まって いて「こんにちは」って むかえて くれるよ！ とうちゃく ロビーの でぐち！
    「「こんにちは」して くれる」 is unnatural Japanese.

## L1001 teacher.segments[2].say  votes=1
before: Front desk. The table where hotel staff help you. Welcome! Front desk!
- A [en] → Front desk. The counter where hotel staff help you. Welcome! Front desk!
    A hotel front desk is a counter, not a table; a US teacher would say 'counter'.

## L1001 teacher.segments[2].subtitleEn  votes=1
before: Front desk. The table where hotel staff help you. Welcome! Front desk!
- A [en] → Front desk. The counter where hotel staff help you. Welcome! Front desk!
    Keep subtitle identical to say.

## L1001 teacher.segments[2].subtitleJa  votes=1
before: front desk。ホテルの 人が たすけて くれる つくえ。「ようこそ！」 フロント！
- A [ja] → front desk。ホテルの 人が たすけて くれる カウンター。「ようこそ！」 フロント！
    Match 'counter'; つくえ (school desk) is odd for a hotel front desk.

## L1001 teacher.segments[9].say  votes=1
before: Sound time! Double letters. You write two, but you say one sound. Accommodation. A place to stay. a, c c, o, m m, o, dation.
- C [tts] → Sound time! Double letters. You write two, but you say one sound. Accommodation. A place to stay. A, C-C, O, M-M, O, dation.
    TTS reads lowercase spaced letters as words or sounds (a = 'uh'). Capitals with hyphens, like V-I-S in L996, make each letter get spelled out (mirror the change in subtitleEn).

## L1001 teacher.segments[10].say  votes=1
before: Address. Two d's and two s's. a, d d, r e, s s. Necessary. One c, two s's. Your turn! Accommodation. Address. Necessary.
- C [tts] → Address. Two d's and two s's. A, D-D, R-E, S-S. Necessary. One c, two s's. Your turn! Accommodation. Address. Necessary.
    TTS reads 'a' as 'uh' and 'r e' as 're'. Spell the letters as capitals with hyphens (mirror the change in subtitleEn).

## L1002 conversation.rolePlay.turns[3].answers[1].ja  votes=1
before: カーテンを しめて もらえますか？ ひが めに はいるんです。
- A [ja] → カーテンを しめて もらえますか？ ひざしが まぶしいんです。
    'ひが めに はいる' is ambiguous in kana (ひ = fire/day) and unnatural; ひざしが まぶしい matches the partner line and lines[3].ja.

## L1002 teacher.segments[9].say  votes=1
before: Sound time! More double letters. Two letters, one sound. Pillow. p i, l l, o w. Coffee. c o, f f, e e.
- C [tts] → Sound time! More double letters. Two letters, one sound. Pillow. P-I, L-L, O-W. Coffee. C-O, F-F, E-E.
    TTS reads 'p i' as 'pie', 'o w' as 'ow' and 'c o' as 'co'. Spell the letters as capitals with hyphens (mirror the change in subtitleEn).

## L1002 teacher.segments[10].say  votes=1
before: Occupied. Someone is using it, like a seat. Two c's, but one p. o, c c, u, p, ied. Your turn! Pillow. Coffee. Occupied.
- C [tts] → Occupied. Someone is using it, like a seat. Two c's, but one p. O, C-C, U, P, I-E-D. Your turn! Pillow. Coffee. Occupied.
    TTS reads 'u' as 'you', and 'ied' cannot be said as a word. Spell the letters as capitals with hyphens (mirror the change in subtitleEn).

## L1003 teacher.segments[9].say  votes=1
before: Sound time! Which letter is double? Tomorrow. One m, two r's. t o, m, o, r r, o w. Different. Two f's. d i, f f, e r, e n t.
- C [tts] → Sound time! Which letter is double? Tomorrow. One m, two r's. T-O, M, O, R-R, O-W. Different. Two f's. D-I, F-F, E-R, E-N-T.
    TTS reads 't o' as 'to', 'o w' as 'ow' and 'e r' as 'er'. Spell the letters as capitals with hyphens (mirror the change in subtitleEn).

## L1003 teacher.segments[10].say  votes=1
before: Arrive. Two r's. a, r r, i v e. Write two, say one. Your turn! Tomorrow. Different. Arrive.
- C [tts] → Arrive. Two r's. A, R-R, I-V-E. Write two, say one. Your turn! Tomorrow. Different. Arrive.
    TTS reads 'a' as 'uh' and 'i v e' could come out as 'I've'. Spell the letters as capitals with hyphens (mirror the change in subtitleEn).

## L1004 teacherScript  votes=1
before: Hello, everyone! Last time, we said, Do you know where the nearest station is? We spent the day at the harbor, and now we are very hungry! Birimo's tummy rumbles like a little thunderstorm. I say, Let's ask Mr. Lee. He knows the city very well. When you want a good idea from someone who knows a place, you can say, Could you recommend a good restaurant? To recommend something means to say, This one is good. You should try it! Haru tries it. Excuse me. Could you recommend a good restaurant? Say it with me. Could you recommend a good restaurant? Great! Mr. Lee smiles and asks, What kind of food do you like? Riko says, We love fish! Mr. Lee says, Then how about the River Fish Restaurant? It's right by the river. He gives us a page from the hotel's city guide. Let's read the guide. "River Fish Restaurant. This small family restaurant sits right by the river, near the old stone bridge. The fish comes fresh from the harbor every morning. Try the grilled fish with lemon, or the famous fish soup. There is a children's menu with fish and chips and fruit juice. It is open from eleven in the morning to nine at night. Ask for a table by the window and watch the boats go by!" Where is the restaurant? By the river. What time does it open? At eleven in the morning. Kiko says, Thank you for the great idea, Mr. Lee! Mr. Lee says, My pleasure. I'm sure you'll love it. We decide to go there another day. Now, phonics. Recommend has one c and two m's. Excellent has two l's. Suggest has two g's. S, u, g, g, e, s, t. To suggest means to give an idea, like, I suggest the fish soup! Next time, we will practice all our hotel English, and we will need umbrellas!
- A [consistency] → Hello, everyone! Last time, we said, Do you know where the nearest station is? We spent the day at the harbor, and now we are very hungry! Birimo's tummy rumbles like a little thunderstorm. I say, Let's ask Mr. Lee. He knows the city very well. When you want a good idea from someone who knows a place, you can say, Could you recommend a good restaurant? To recommend something means to say, This one is good. You should try it! Haru tries it. Excuse me. Could you recommend a good restaurant? Say it with me. Could you recommend a good restaurant? Great! Mr. Lee smiles and asks, What kind of food do you like? Riko says, We love fish! Mr. Lee says, Then how about the River Fish Restaurant? It's right by the river. He gives us a page from the hotel's city guide. Let's read the guide. "River Fish Restaurant. This small family restaurant sits right by the river, near the old stone bridge. The fish comes fresh from the harbor every morning. Try the grilled fish with lemon, or the famous fish soup. There is a children's menu with fish and chips and fruit juice. It is open from eleven in the morning to nine at night. Ask for a table by the window and watch the boats go by!" Where is the restaurant? By the river. What time does it open? At eleven in the morning. Kiko says, Thank you for the great idea, Mr. Lee! Mr. Lee says, My pleasure. I'm sure you'll love it. We decide to go there for dinner tonight. Now, phonics. Recommend has one c and two m's. Excellent has two l's. Suggest has two g's. S, u, g, g, e, s, t. To suggest means to give an idea, like, I suggest the fish soup! Next time, we will practice all our hotel English, and we will need umbrellas!
    Everyone is 'very hungry', segment 7 says 'That sounds perfect!' and the role-play closing says 'Fish soup, here we come!', so 'go there another day' contradicts the scene.

## L1004 teacher.segments[9].say  votes=1
before: Sound time! Tricky spellings! Recommend. One c, two m's. r e, c, o, m m, e n d. Excellent. Two l's. e x, c e, l l, e n t.
- C [tts] → Sound time! Tricky spellings! Recommend. One c, two m's. R-E, C, O, M-M, E-N-D. Excellent. Two l's. E-X, C-E, L-L, E-N-T.
    TTS reads 'r e' as 're', 'e n d' as 'end' and 'e x' as 'ex'. Spell the letters as capitals with hyphens (mirror the change in subtitleEn).

## L1004 teacher.segments[10].say  votes=1
before: Suggest. Two g's. s u, g g, e s t. It means to give an idea. Your turn! Recommend. Excellent. Suggest.
- C [tts] → Suggest. Two g's. S-U, G-G, E-S-T. It means to give an idea. Your turn! Recommend. Excellent. Suggest.
    TTS reads 's u' as 'sue' and 'e s t' as 'est'. Spell the letters as capitals with hyphens (mirror the change in subtitleEn).

## L1006 conversation.lines[0].en  votes=1
before: I'm playing the Baggage Service staff! Hello. How can I help you?
- A [en] → I'm playing a Baggage Service agent! Hello. How can I help you?
    In US English 'staff' is a group noun; one person is a 'staff member'/'agent'/'clerk' (L1010 teaches staff = the people who work at a place). 'I'm playing the ... staff' sounds off to a US ear.

## L1006 conversation.rolePlay.turns[0].partner.en  votes=1
before: Let's pretend I'm the Baggage Service staff. Hello. How can I help you?
- A [en] → Let's pretend I'm a Baggage Service agent. Hello. How can I help you?
    In US English 'staff' is a group noun; one person is a 'staff member'/'agent'/'clerk' (L1010 teaches staff = the people who work at a place). 'I'm playing the ... staff' sounds off to a US ear.

## L1006 conversation.aiTask.starterEn  votes=1
before: Let's pretend I'm the Baggage Service staff. Hello. How can I help you?
- A [en] → Let's pretend I'm a Baggage Service agent. Hello. How can I help you?
    In US English 'staff' is a group noun; one person is a 'staff member'/'agent'/'clerk' (L1010 teaches staff = the people who work at a place). 'I'm playing the ... staff' sounds off to a US ear. Keep identical to rolePlay turns[0].partner.en.

## L1006 conversation.rolePlay.turns[4].partner.en  votes=1
before: Now let's switch! You're the staff, and I'm the traveler. Oh no, my suitcase didn't arrive!
- A [en] → Now let's switch! You're the agent, and I'm the traveler. Oh no, my suitcase didn't arrive!
    In US English 'staff' is a group noun; one person is a 'staff member'/'agent'/'clerk' (L1010 teaches staff = the people who work at a place). 'I'm playing the ... staff' sounds off to a US ear.

## L1006 conversation.rolePlay.turns[2].answers[1].en  votes=1
before: Of course. I'll write it now.
- A [en] → Of course. I'll fill it out now.
    A US speaker says 'fill it out' about a form; 'I'll write it now' is unnatural and misses the lesson's fill out phrase.

## L1006 teacher.segments[7].say  votes=1
before: I'm very sorry. What does it look like? Riko says, It's big and blue, with a yellow ribbon on the handle. Thank you. Could you fill out this form, please?
- C [tts] → I'm very sorry. What does it look like? Riko says, It's big and blue, with a yellow ribbon on the handle. Birimo says, Thank you. Could you fill out this form, please?
    After Riko's line, 'Thank you. Could you fill out this form' is unattributed and sounds like Riko speaking; name Birimo (mirror in subtitleEn).

## L1007 conversation.rolePlay.closing.ja  votes=1
before: ふう！ たすけが くるよ。つめたい おみずを のもう！
- B [ja] → ふう！ しゅうりの 人が きて くれるよ。つめたい おみずを のもう！
    たすけが くる is translationese for "Help is coming"; name who is coming

## L1007 teacher.segments[7].say  votes=1
before: Riko says, Hello, this is room five twelve. I'm afraid the air conditioner is broken. It's making a strange noise. Could you check it for us, please? I'm sorry. We'll send someone right away.
- C [tts] → Riko says, Hello, this is Room five twelve. I'm afraid the air conditioner is broken. It's making a strange noise. Could you check it for us, please? Birimo plays Mr. Lee. I'm sorry. We'll send someone right away.
    Mr. Lee's reply is never attributed (Birimo/Lee not introduced in seg 6), so the listener hears Riko apologizing to herself; also 'Room' is part of the name (mirror in subtitleEn).

## L1009 teacher.segments[7].say  votes=1
before: Excuse me, Mr. Lee. I lost my passport. What should I do? Don't worry. Where did you last use it? Kiko says, At the Baggage Service desk! Could you call the airport for us, please? Certainly.
- C [tts] → I say, Excuse me, Mr. Lee. I lost my passport. What should I do? Birimo plays Mr. Lee. Don't worry. Where did you last use it? Kiko says, At the Baggage Service desk! Could you call the airport for us, please? Certainly.
    Two speakers back to back with no attribution (Emma's question, then Mr. Lee's answer); read aloud it sounds like one person (mirror in subtitleEn).

## L1010 teacher.segments[6].say  votes=1
before: First, a Problem Solved role-play! Birimo plays Mr. Lee. Haru says, Hello. I'm afraid the shower is broken. I'm so sorry. We'll fix it right away. Riko says, Problem solved!
- C [tts] → First, a Problem Solved role-play! Birimo plays Mr. Lee. Haru says, Hello. I'm afraid the shower is broken. Birimo says, I'm so sorry. We'll fix it right away. Riko says, Problem solved!
    Without attribution, Haru seems to apologize for his own complaint (mirror in subtitleEn).

## L1010 teacher.segments[7].say  votes=1
before: I say, Mr. Lee, thank you for finding my passport. You're welcome. It was my pleasure. Kiko gives a card. Thank you for your help. That's very kind of you.
- C [tts] → I say, Mr. Lee, thank you for finding my passport. Birimo says, You're welcome. It was my pleasure. Kiko gives a card. Thank you for your help. That's very kind of you.
    'You're welcome' right after Emma's thank-you sounds like Emma answering herself (mirror in subtitleEn).

## L1010 teacher.segments[9].say  votes=1
before: Sound time! Let's review. Apologize, realize. Ize makes action words. Luggage. Two g's. l u, g g, a g e. Vision. Vis means see.
- C [tts] → Sound time! Let's review. Apologize, realize. Ize makes action words. Luggage. Two g's. L, U, G, G, A, G, E. Vision. Vis means see.
    Lowercase spaced letters: TTS reads 'a' as the article and may read 'a g e' as 'age'; use capitals as in teacherScript (mirror in subtitleEn).

## L1012 teacher.segments[4].say  votes=1
before: Soup. Hot and yummy. Eat it with a spoon. Blow first. Whoo! Soup!
- A [en] → Soup. Hot and yummy. Eat it with a spoon. Blow on it first. Phew! Soup!
    'Blow first' is missing 'on it'; 'Whoo!' reads as a cheer in English, not a cooling breath.

## L1012 teacher.segments[4].subtitleEn  votes=1
before: Soup. Hot and yummy. Eat it with a spoon. Blow first. Whoo! Soup!
- A [en] → Soup. Hot and yummy. Eat it with a spoon. Blow on it first. Phew! Soup!
    Keep identical to say.

## L1014 conversation.lines[2].en  votes=1
before: I'm playing the museum staff! Yes, there is. A family ticket is thirty dollars.
- A [en] → I'm playing a museum staff member! Yes, there is. A family ticket is thirty dollars.
    In US English 'staff' is a group noun; one person is a 'staff member'/'agent'/'clerk' (L1010 teaches staff = the people who work at a place). 'I'm playing the ... staff' sounds off to a US ear. teacherScript already says 'staff member'.

## L1014 conversation.rolePlay.turns[0].partner.en  votes=1
before: Let's pretend I'm the museum staff at the ticket office. Hello! Welcome to the City Museum! How many tickets would you like?
- A [en] → Let's pretend I work at the ticket office. Hello! Welcome to the City Museum! How many tickets would you like?
    In US English 'staff' is a group noun; one person is a 'staff member'/'agent'/'clerk' (L1010 teaches staff = the people who work at a place). 'I'm playing the ... staff' sounds off to a US ear.

## L1014 conversation.aiTask.starterEn  votes=1
before: Let's pretend I'm the museum staff at the ticket office. Hello! Welcome to the City Museum! How many tickets would you like?
- A [en] → Let's pretend I work at the ticket office. Hello! Welcome to the City Museum! How many tickets would you like?
    In US English 'staff' is a group noun; one person is a 'staff member'/'agent'/'clerk' (L1010 teaches staff = the people who work at a place). 'I'm playing the ... staff' sounds off to a US ear. Keep identical to rolePlay turns[0].partner.en.

## L1014 teacher.segments[7].say  votes=1
before: Riko asks, Where can we see the dinosaur? It's in the Science Center, on the second floor. Haru asks, Does Birimo need a ticket, too? Yes! Birimo counts as a child.
- C [tts] → Riko asks, Where can we see the dinosaur? Birimo says, It's in the Science Center, on the second floor. Haru asks, Does Birimo need a ticket, too? Yes! Birimo counts as a child.
    The staff answer is unattributed and follows Riko's question, so it sounds like Riko answering herself (mirror in subtitleEn).

## L1015 teacher.segments[7].say  votes=1
before: What did you do after that? Riko says, After that, we had lunch by the river. Kiko says, Finally, we went to the City Museum. It was a wonderful day!
- C [tts] → Birimo asks, What did you do after that? Riko says, After that, we had lunch by the river. Kiko says, Finally, we went to the City Museum. It was a wonderful day!
    The segment opens with an unattributed question right after Haru's line in seg 6; naming Birimo (as Skye) keeps the speakers clear (mirror in subtitleEn).

## L1018 teacher.segments[20].say  votes=1
before: Wonderful journals! You can write what you did, the best part, and your feelings. Next, go and talk with Riko! See you!
- B [level] → Wonderful journals! You can tell what you did, the best part, and your feelings. Next, go and talk with Riko! See you!
    Child produced it orally; say/tell version

## L1018 teacher.segments[20].subtitleEn  votes=1
before: Wonderful journals! You can write what you did, the best part, and your feelings. Next, go and talk with Riko! See you!
- B [level] → Wonderful journals! You can tell what you did, the best part, and your feelings. Next, go and talk with Riko! See you!
    Keep subtitle equal to say

## L1018 teacher.segments[20].subtitleJa  votes=1
before: すてきな にっきだね！ した こと、いちばん よかった こと、きもちが かけるね。このあと リコちゃんと おはなし してね！ バイバイ！
- B [level] → すてきな にっきだね！ した こと、いちばん よかった こと、きもちが いえるね。このあと リコちゃんと おはなし してね！ バイバイ！
    Say/tell version

## L1019 conversation.lines[3].en  votes=1
before: I'm playing the airport staff! Not at all. It's next to the gift shop.
- A [en] → I'm playing an airport staff member! Not at all. It's next to the gift shop.
    In US English 'staff' is a group noun; one person is a 'staff member'/'agent'/'clerk' (L1010 teaches staff = the people who work at a place). 'I'm playing the ... staff' sounds off to a US ear.

## L1019 conversation.rolePlay.turns[0].partner.en  votes=1
before: Let's pretend I'm the airport staff. Hello! Can I help you?
- A [en] → Let's pretend I work at the airport. Hello! Can I help you?
    In US English 'staff' is a group noun; one person is a 'staff member'/'agent'/'clerk' (L1010 teaches staff = the people who work at a place). 'I'm playing the ... staff' sounds off to a US ear.

## L1019 conversation.aiTask.starterEn  votes=1
before: Let's pretend I'm the airport staff. Hello! Can I help you?
- A [en] → Let's pretend I work at the airport. Hello! Can I help you?
    In US English 'staff' is a group noun; one person is a 'staff member'/'agent'/'clerk' (L1010 teaches staff = the people who work at a place). 'I'm playing the ... staff' sounds off to a US ear. Keep identical to rolePlay turns[0].partner.en.

## L1019 conversation.rolePlay.turns[2].partner.en  votes=1
before: Now let's switch! You're the staff, and I'm a traveler. Would you mind helping me? Where's the check-in counter?
- A [en] → Now let's switch! You work at the airport, and I'm a traveler. Would you mind helping me? Where's the check-in counter?
    In US English 'staff' is a group noun; one person is a 'staff member'/'agent'/'clerk' (L1010 teaches staff = the people who work at a place). 'I'm playing the ... staff' sounds off to a US ear.

## L1019 teacher.segments[7].say  votes=1
before: Birimo plays the staff. Not at all. It's next to the gift shop. Kiko asks, Could I have a window seat, please? Certainly. Here you are.
- C [tts] → Birimo plays the staff. Not at all. It's next to the gift shop. Kiko asks, Could I have a window seat, please? Now Birimo is the clerk. Certainly. Here you are.
    'Certainly. Here you are.' is unattributed and follows Kiko's request, so it sounds like Kiko; Birimo also switches role here (mirror in subtitleEn).

## L1020 teacher.segments[3].subtitleJa  votes=1
before: talk show。みんなで はなしたり おはなしを したり する ショー。トークショー！
- B [ja] → talk show。人が はなしを したり、おもいでを つたえあったり する ショー。トークショー！
    はなしたり おはなしを したり is redundant; "share stories" not conveyed

## L1020 teacher.segments[7].say  votes=1
before: Then Skye lands with a letter. Congratulations! Here is your sixth stamp! Haru shouts, Look! The stamps make a picture of a big building! Kiko says, It has a round roof!
- C [tts] → Then Skye lands with a letter. She says, Congratulations! Here is your sixth stamp! Haru shouts, Look! The stamps make a picture of a big building! Kiko says, It has a round roof!
    Skye's line is unattributed right after a narration sentence; a short 'She says' gives the voice a clean switch (mirror in subtitleEn).

## L1020 teacher.segments[19].say  votes=1
before: You finished the Airport of Wings! You can ask politely, solve problems calmly, and tell a travel story. Next, go and talk with Birimo! See you! Next is World thirty-five, the Hall of Wisdom!
- C [tts] → You finished the Airport of Wings! You can ask politely, solve problems calmly, and tell a travel story. Next is World thirty-five, the Hall of Wisdom! Now go and talk with Birimo! See you!
    'See you!' is the sign-off but another sentence follows, and 'Next' starts two sentences in a row; reorder so the line ends on See you! (mirror in subtitleEn/subtitleJa).
