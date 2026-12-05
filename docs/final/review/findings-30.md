# world 30: 指摘 141（欄 89・2人 いじょう 33・objective 38）

## L874 phonics.tipJa  votes=3 OBJ
before: automatically は 自動で（-ally で「〜に」）、autonomous は じぶんで きめて うごける、automaton は じぶんで うごく からくり人形。ワールド19 の からくり工房を おもいだそう。
- A* [objective] → automatically は 自動で（-ally で「〜に」）、autonomous は じぶんで きめて うごける、automaton は じぶんで うごく からくり人形。ワールド19 の からくりこうぼうを おもいだそう。
    房 is not an elementary-school kanji; write 工房 in kana for a 5th grader.
- B* [objective] → automatically は 自動で（-ally で「〜に」）、autonomous は じぶんで きめて うごける、automaton は じぶんで うごく からくり人形。ワールド19 の からくりこうぼうを おもいだそう。
    房 is a junior-high kanji, above the grade 1-4 limit for L801-1000; write こうぼう in kana.
- C* [objective] → automatically は 自動で（-ally で「〜に」）、autonomous は じぶんで きめて うごける、automaton は じぶんで うごく からくり人形。ワールド19 の からくり こうぼうを おもいだそう。
    房 is not an elementary kanji; 工房 should be kana for a 5th grader.

## L878 conversation.rolePlay.turns[1].answers[0].reply.en  votes=3 OBJ
before: I built Sprocket two years ago. I was ten!
- A* [objective] → I built Sprocket last year. I was ten!
    Tess is eleven (teacherScript, school.topic) and made it at ten, so it was last year, not two years ago.
- B* [objective] → I built Sprocket last year. I was ten!
    Tess is eleven and made Sprocket at ten, so it was about one year ago, not two. The numbers contradict each other.
- C* [objective] → I built Sprocket last year. I was ten!
    Tess is eleven (teacherScript), so 'two years ago' makes her nine, not ten; contradicts 'I was ten'.

## L878 conversation.rolePlay.turns[1].answers[0].reply.ja  votes=3 OBJ
before: 2ねん まえに スプロケットを つくったの。10さい だったわ！
- A* [objective] → きょねん スプロケットを つくったの。10さい だったわ！
    Match the fixed English: Tess is 11, so she built it last year.
- B* [objective] → きょねん スプロケットを つくったの。10さい だったわ！
    Same age contradiction in the Japanese: Tess is 11 and made it at 10.
- C* [objective] → きょねん スプロケットを つくったの。10さい だったわ！
    Same age contradiction as the EN line (Tess is 11 now).

## L882 teacher.segments[11].subtitleJa  votes=3 OBJ
before: ながい ことばでも きまりは おなじ！ energetic（en・er・「jet」・ic）。energetic！ futuristic（fu・tur・「is」・tic）。futuristic！ あなたの ばん。magnetic。electronic。energetic。futuristic。
- A [consistency] → ながい ことばでも きまりは おなじ！ energetic（en・er・「get」・ic）。energetic！ futuristic（fu・tur・「is」・tic）。futuristic！ あなたの ばん。magnetic。electronic。energetic。futuristic。
    All other breakdowns (and phonics.tipJa) split the spelling: en・er・「get」・ic. 「jet」 is not in the word and confuses kids.
- B* [consistency] → ながい ことばでも きまりは おなじ！ energetic（en・er・「get」・ic）。energetic！ futuristic（fu・tur・「is」・tic）。futuristic！ あなたの ばん。magnetic。electronic。energetic。futuristic。
    Every other syllable split uses the spelling (phonics.tipJa has 「get」). 'jet' isn't in the word and confuses a child matching the parts to the letters.
- C* [consistency] → ながい ことばでも きまりは おなじ！ energetic（en・er・「get」・ic）。energetic！ futuristic（fu・tur・「is」・tic）。futuristic！ あなたの ばん。magnetic。electronic。energetic。futuristic。
    Syllable split shows spelling everywhere else (tipJa uses 「get」); 'jet' is not a part of the written word energetic.

## L885 teacher.segments[8].subtitleJa  votes=3 OBJ
before: ビリモが ピッ。「こんどは ノバの やく！ 雨の 日は どう なるの？」 リコちゃん「かばんは みずに つよいんです。」 ベスト ヘルパー賞を もらったよ！
- A* [objective] → ビリモが「ピッ！」 「こんどは ノバの やく！ 雨の 日は どう なるの？」 リコちゃん「かばんは みずに つよいんです。」 ベスト ヘルパーしょうを もらったよ！
    賞 is a grade-5 kanji (listed in the brief) -> kana; 'ビリモが ピッ。' is also an odd way to write 'Birimo beeps'.
- B* [objective] → ビリモが ピッ。「こんどは ノバの やく！ 雨の 日は どう なるの？」 リコちゃん「かばんは みずに つよいんです。」 ベスト ヘルパーしょうを もらったよ！
    賞 is a grade-5 kanji (the brief lists it), so it should be kana for L801-1000. vocab prize already uses しょう.
- C* [objective] → ビリモが ピッ。「こんどは ノバの やく！ 雨の 日は どう なるの？」 リコちゃん「かばんは みずに つよいんです。」 ベスト ヘルパーしょうを もらったよ！
    賞 is a grade-5 kanji; should be kana for L801-1000 (vocab prize already uses しょう).

## L888 teacher.segments[7].say  votes=3 OBJ
before: Haru says, Think before you post. Keep your personal information private. Birimo says, Oops! I didn't think about that. I'll choose a different photo.
- A* [consistency] → Haru says, Think before you post. Don't share your address or school name online. Birimo says, Oops! I didn't think about that. I'll choose a different photo.
    Quotes Haru with words he does not say in conversation.lines[2]; using his real line also recycles the target expression
- B [consistency] → Haru says, Think before you post. Don't share your address or school name online. Birimo says, Oops! I didn't think about that. I'll choose a different photo.
    Narration should repeat the model dialog line (L888 target expression) instead of a harder new phrase 'personal information private'.
- C* [consistency] → Haru says, Think before you post. Don't share your address or school name online. Birimo says, Oops! I didn't think about that. I'll choose a different photo.
    Haru's quoted line differs from conversation.lines[2]; the lesson's target expression 'Don't share your address or school name online.' is never voiced, and 'personal information private' is harder.

## L888 teacher.segments[7].subtitleEn  votes=3 OBJ
before: Haru says, Think before you post. Keep your personal information private. Birimo says, Oops! I didn't think about that. I'll choose a different photo.
- A* [consistency] → Haru says, Think before you post. Don't share your address or school name online. Birimo says, Oops! I didn't think about that. I'll choose a different photo.
    Match say fix / dialog
- B [consistency] → Haru says, Think before you post. Don't share your address or school name online. Birimo says, Oops! I didn't think about that. I'll choose a different photo.
    Narration should repeat the model dialog line (L888 target expression) instead of a harder new phrase 'personal information private'.
- C* [consistency] → Haru says, Think before you post. Don't share your address or school name online. Birimo says, Oops! I didn't think about that. I'll choose a different photo.
    Keep subtitleEn identical to the fixed say.

## L888 teacher.segments[7].subtitleJa  votes=3 OBJ
before: ハルくん「のせる まえに よく かんがえて。じぶんの ことは ないしょに して おこう。」 ビリモ「おっと！ そこまで かんがえて なかった。べつの しゃしんに するね。」
- A* [consistency] → ハルくん「のせる まえに よく かんがえて。じゅうしょや がっこうの なまえを ネットで おしえないで。」 ビリモ「おっと！ そこまで かんがえて なかった。べつの しゃしんに するね。」
    Match dialog line and target expression
- B [consistency] → ハルくん「のせる まえに よく かんがえて。じゅうしょや がっこうの なまえを ネットで おしえないで。」 ビリモ「おっと！ そこまで かんがえて なかった。べつの しゃしんに するね。」
    Match the say fix / dialog line.
- C* [consistency] → ハルくん「のせる まえに よく かんがえて。じゅうしょや がっこうの なまえを ネットで おしえないで。」 ビリモ「おっと！ そこまで かんがえて なかった。べつの しゃしんに するね。」
    Match conversation.lines[2].ja and the fixed say.

## L890 teacher.segments[10].say  votes=3 OBJ
before: Trans means across. A translator changes words into another language. Auto means self. Automate, machines do jobs by themselves. Your turn! AI. 3D. Robotic. Translator. Automate.
- A* [en] → Trans means across. A translator changes words into another language. Auto means self. Automate means machines do jobs by themselves. Your turn! AI. 3D. Robotic. Translator. Automate.
    'Automate, machines do jobs by themselves' is not a sentence; parallel to the other definitions it needs 'means'
- B* [en] → Trans means across. A translator changes words into another language. Auto means self. Automate means machines do jobs by themselves. Your turn! AI. 3D. Robotic. Translator. Automate.
    Comma splice / ungrammatical; parallel with 'Trans means across', 'Auto means self'.
- C* [en] → Trans means across. A translator changes words into another language. Auto means self. Automate means machines do jobs by themselves. Your turn! AI. 3D. Robotic. Translator. Automate.
    'Automate, machines do jobs...' is a broken join (no verb linking word and meaning); read aloud it sounds like an address. Parallel to 'Trans means across'.

## L890 teacher.segments[10].subtitleEn  votes=3 OBJ
before: Trans means across. A translator changes words into another language. Auto means self. Automate, machines do jobs by themselves. Your turn! AI. 3D. Robotic. Translator. Automate.
- A* [en] → Trans means across. A translator changes words into another language. Auto means self. Automate means machines do jobs by themselves. Your turn! AI. 3D. Robotic. Translator. Automate.
    Match say fix
- B* [en] → Trans means across. A translator changes words into another language. Auto means self. Automate means machines do jobs by themselves. Your turn! AI. 3D. Robotic. Translator. Automate.
    Comma splice / ungrammatical; parallel with 'Trans means across', 'Auto means self'.
- C* [en] → Trans means across. A translator changes words into another language. Auto means self. Automate means machines do jobs by themselves. Your turn! AI. 3D. Robotic. Translator. Automate.
    Keep subtitleEn identical to the fixed say.

## L890 quiz-template  votes=2 OBJ
before: trans は「むこうへ・かわって」と いう いみの パーツ。trans ＋ lator（（late の なかま）＋ する 人）で translator（ほんやくする 人・ほんやくする きかい）。パーツを くみあわせると、ながい ことばも よめるよ。
- A [quiz] → trans は「むこうへ・かわって」と いう いみの パーツ。trans ＋ lator（〜する 人・もの）で translator（ほんやくする 人・ほんやくする きかい）。パーツを くみあわせると、ながい ことばも よめるよ。
    'late の なかま' is confusing (a child knows late = おそい) and the double parentheses are hard to read; just explain -lator as 〜する 人・もの
- B* [quiz] → trans ＋ lator（うつす ＋ する 人）で translator（ほんやくする 人・ほんやくする きかい）
    'late の なかま' makes children think of late (おそい); the part -lator is unrelated to late. Explain it as 'はこぶ・うつす' or drop the part gloss.

## L896 quiz-template  votes=2 OBJ
before: wanna を ふつうの いいかたに すると？ 〔Do you wanna play.（あそびたい？）〕
- A* [quiz] → wanna を ふつうの いいかたに すると？ 〔Do you wanna play?（あそびたい？）〕
    Template adds a period to a question; the explanation in the same quiz says sentences end with . or ?, so a question must end with ?
- B* [quiz] → 〔Do you wanna play?（あそびたい？）〕
    The question phrase is shown with a period; it should end with ?.

## L896 conversation.lines[0].ja  votes=2 OBJ
before: ぼくが テスの やく！ アイム ガナ トライ イット！
- B [consistency] → ぼくが テスの やく！ アイム ゴナ トライ イット！
    gonna is written ゴナ in all role-play lines of this lesson; ガナ here gives the child two different katakana for the same word.
- C* [consistency] → ぼくが テスの やく！ アイム ゴナ トライ イット！
    Same lesson's role-play and closing write gonna as ゴナ; ガナ here is inconsistent.

## L896 conversation.lines[1].ja  votes=2 OBJ
before: ガナ？ gonna って どういう いみ？
- B [consistency] → ゴナ？ gonna って どういう いみ？
    gonna is written ゴナ in all role-play lines of this lesson; ガナ here gives the child two different katakana for the same word.
- C* [consistency] → ゴナ？ gonna って どういう いみ？
    Match ゴナ used in rolePlay of the same lesson.

## L896 teacher.segments[6].subtitleJa  votes=2 OBJ
before: ビリモ「ぼくが テスの やく！ アイム ガナ トライ イット！」 ハルくんは きょとん。「ガナ？ gonna って どういう いみ？」 キコちゃんが にっこり。「I'm gonna try it は I'm going to try it と いう いみだよ。」
- B [consistency] → ビリモ「ぼくが テスの やく！ アイム ゴナ トライ イット！」 ハルくんは きょとん。「ゴナ？ gonna って どういう いみ？」 キコちゃんが にっこり。「I'm gonna try it は I'm going to try it と いう いみだよ。」
    gonna is written ゴナ in all role-play lines of this lesson; ガナ here gives the child two different katakana for the same word.
- C* [consistency] → ビリモ「ぼくが テスの やく！ アイム ゴナ トライ イット！」 ハルくんは きょとん。「ゴナ？ gonna って どういう いみ？」 キコちゃんが にっこり。「I'm gonna try it は I'm going to try it と いう いみだよ。」
    Match ゴナ used in rolePlay of the same lesson.

## L898 teacher.segments[0].say  votes=3 OBJ
before: Hi, inventors! Last time, we read an article about a robot that plants trees. The Expo is coming, so let's write invention proposals!
- A* [level] → Hi, inventors! Last time, we read an article about a robot that plants trees. The Expo is coming, so let's share our invention ideas!
    Brief: no long writing tasks (proposal/80 words) for the child; the lesson actually has the child say/present the invention
- B* [level] → Hi, inventors! Last time, we read an article about a robot that plants trees. The Expo is coming, so let's make invention proposals!
    Brief: long writing tasks for the child (80-word proposal) → say/tell versions; the lesson itself is spoken.
- C* [level] → Hi, inventors! Last time, we read an article about a robot that plants trees. The Expo is coming, so let's make invention proposals!
    5th-grade rule: no long writing tasks for the child (teacherScript asks for about eighty words); the lesson's speaking work is telling the proposal.

## L898 teacher.segments[0].subtitleEn  votes=3 OBJ
before: Hi, inventors! Last time, we read an article about a robot that plants trees. The Expo is coming, so let's write invention proposals!
- A* [level] → Hi, inventors! Last time, we read an article about a robot that plants trees. The Expo is coming, so let's share our invention ideas!
    Match say; no writing task for the child
- B* [level] → Hi, inventors! Last time, we read an article about a robot that plants trees. The Expo is coming, so let's make invention proposals!
    Match the say fix.
- C* [level] → Hi, inventors! Last time, we read an article about a robot that plants trees. The Expo is coming, so let's make invention proposals!
    Keep subtitleEn identical to the fixed say.

## L898 teacher.segments[0].subtitleJa  votes=3 OBJ
before: やあ、はつめいかの みんな！ まえの かいは 木を うえる ロボットの きじを よんだね。はくらんかいが ちかいから、はつめいの きかくしょを かこう！
- A* [level] → やあ、はつめいかの みんな！ まえの かいは 木を うえる ロボットの きじを よんだね。はくらんかいが ちかいから、はつめいの アイデアを はっぴょう しよう！
    Writing a proposal is a long writing task the app cannot check → say/present version
- B* [level] → やあ、はつめいかの みんな！ まえの かいは 木を うえる ロボットの きじを よんだね。はくらんかいが ちかいから、はつめいの きかくしょを つくろう！
    Match the say fix (no long writing task).
- C* [level] → やあ、はつめいかの みんな！ まえの かいは 木を うえる ロボットの きじを よんだね。はくらんかいが ちかいから、はつめいの きかくを かんがえよう！
    Same: say/tell version instead of a writing task.

## L900 school.expressions[2].ja  votes=3 OBJ
before: 見て！ とけいの とびらが ひらいて いる！ ― ときの回廊だ！
- A* [objective] → 見て！ とけいの とびらが ひらいて いる！ ― ときの かいろうだ！
    回廊 (廊 is grade 5+ / non-elementary kanji) must be kana for a 5th grader; world-31 already uses ときの かいろう
- B* [objective] → 見て！ とけいの とびらが ひらいて いる！ ― ときの ろうかだ！
    廊 is not a grade 1-4 kanji (brief lists 廊 as kana); role-play already says ときの ろうか.
- C* [objective] → 見て！ とけいの とびらが ひらいて いる！ ― ときの ろうかだ！
    廊 is above grade 4 (brief lists 廊 as kana); role-play in the same lesson already says ときの ろうか. Also shown in the generated quiz.

## L900 conversation.lines[7].ja  votes=3 OBJ
before: ときの回廊だ！ いこう！
- A* [objective] → ときの かいろうだ！ いこう！
    Kanji 回廊 too hard (廊 not allowed); use kana like world-31
- B* [objective] → ときの ろうかだ！ いこう！
    Kanji 廊 above grade 4; match role-play ときの ろうか.
- C* [objective] → ときの ろうかだ！ いこう！
    Kanji 廊 above grade 4; match rolePlay 'ときの ろうか'.

## L900 teacher.segments[7].subtitleJa  votes=3 OBJ
before: ノバ「900かいの レッスン、おめでとう！」 キコちゃん「見て！ 6つの バッジが ぜんぶ ひかって いる！」 ハルくん「見て！ とけいの とびらが ひらいて いる！」 リコちゃん「ときの回廊だ！」
- A* [objective] → エマせんせい「900かいの レッスン、おめでとう！」 キコちゃん「見て！ 6つの バッジが ぜんぶ ひかって いる！」 ハルくん「見て！ とけいの とびらが ひらいて いる！」 リコちゃん「ときの かいろうだ！」
    Kanji 回廊 → kana; and in the dialog (conversation.lines[4]) Ms. Emma, not Nova, says Congratulations on 900 lessons
- B* [objective] → 900かいの レッスン、おめでとう！ キコちゃん「見て！ 6つの バッジが ぜんぶ ひかって いる！」 ハルくん「見て！ とけいの とびらが ひらいて いる！」 リコちゃん「ときの ろうかだ！」
    Speaker fix (Ms. Emma, not Nova) + kanji 廊 → ときの ろうか.
- C* [objective] → ノバ「900かいの レッスン、おめでとう！」 キコちゃん「見て！ 6つの バッジが ぜんぶ ひかって いる！」 ハルくん「見て！ とけいの とびらが ひらいて いる！」 リコちゃん「ときの ろうかだ！」
    Kanji 廊 above grade 4; match rolePlay 'ときの ろうか'.

## L900 teacher.segments[7].say  votes=2 OBJ
before: Nova says, Congratulations on nine hundred lessons! Kiko shouts, Look! All six badges are shining! Haru says, Look! The clock door is opening! Riko says, It's the Corridor of Time!
- A* [objective] → I say, Congratulations on nine hundred lessons! Kiko shouts, Look! All six badges are shining! Haru says, Look! The clock door is opening! Riko says, It's the Corridor of Time!
    Wrong speaker: in conversation.lines[4] Ms. Emma says the congratulations line, not Nova
- B* [objective] → Congratulations on nine hundred lessons! Kiko shouts, Look! All six badges are shining! Haru says, Look! The clock door is opening! Riko says, It's the Corridor of Time!
    Wrong speaker: in the dialog (lines[4]) Ms. Emma says Congratulations on 900 lessons, not Nova.

## L900 teacher.segments[7].subtitleEn  votes=2 OBJ
before: Nova says, Congratulations on nine hundred lessons! Kiko shouts, Look! All six badges are shining! Haru says, Look! The clock door is opening! Riko says, It's the Corridor of Time!
- A* [objective] → I say, Congratulations on nine hundred lessons! Kiko shouts, Look! All six badges are shining! Haru says, Look! The clock door is opening! Riko says, It's the Corridor of Time!
    Match the say fix; dialog speaker is Ms. Emma
- B* [objective] → Congratulations on nine hundred lessons! Kiko shouts, Look! All six badges are shining! Haru says, Look! The clock door is opening! Riko says, It's the Corridor of Time!
    Match the say fix (speaker is Ms. Emma).

## L900 teacher.segments[20].subtitleJa  votes=3 OBJ
before: 900かいの レッスン！ はつめいを しょうかいして、いい ところと もんだいを いって、よそうも できるね。このあと ビリモと おはなし してね！ それから ワールド31、ときの回廊へ！ バイバイ！
- A* [objective] → 900かいの レッスン！ はつめいを しょうかいして、いい ところと もんだいを いって、よそうも できるね。このあと ビリモと おはなし してね！ それから ワールド31、ときの かいろうへ！ バイバイ！
    Kanji 回廊 → kana for a 5th grader
- B* [objective] → 900かいの レッスン！ はつめいを しょうかいして、いい ところと もんだいを いって、よそうも できるね。このあと ビリモと おはなし してね！ それから ワールド31、ときの ろうかへ！ バイバイ！
    Kanji 廊 above grade 4; match role-play ときの ろうか.
- C* [objective] → 900かいの レッスン！ はつめいを しょうかいして、いい ところと もんだいを いって、よそうも できるね。このあと ビリモと おはなし してね！ それから ワールド31、ときの ろうかへ！ バイバイ！
    Kanji 廊 above grade 4; match rolePlay 'ときの ろうか'.

## L900 conversation.rolePlay.turns[1].partner.en  votes=2 OBJ
before: Look at my lunch box! It sings! Which invention do you like best?
- B [consistency] → Look at Birimo's lunch box! It sings! Which invention do you like best?
    The partner here is Nova (role-play); the singing lunch box is Birimo's invention (lines[2], teacherScript).
- C* [consistency] → Look at Birimo's lunch box! It sings! Which invention do you like best?
    The partner is playing Nova ('Let's pretend I'm Nova'), but the singing lunch box is Birimo's invention; 'my' breaks the role.

## L900 conversation.rolePlay.turns[1].partner.ja  votes=2 OBJ
before: ぼくの おべんとうばこを みて！ うたうんだよ！ どの はつめいが いちばん すき？
- B [consistency] → ビリモの おべんとうばこを みて！ うたうんだよ！ どの はつめいが いちばん すき？
    Match EN fix.
- C* [consistency] → ビリモの おべんとうばこを みて！ うたうんだよ！ どの はつめいが いちばん すき？
    Match the fixed partner.en (Nova is speaking, the lunch box is Birimo's).

## L874 conversation.rolePlay.turns[1].partner.en  votes=2
before: How does it make energy? Look at the solar panels and the windmill!
- A [consistency] → How does it make energy? Look at the solar panels and the wind turbines!
    The tower has twelve small wind turbines (teacherScript, tpr 'Spin like a wind turbine'); 'the windmill' (one, old-style) doesn't match.
- B [consistency] → How does it make energy? Look at the solar panels and the wind turbines!
    The lesson says the tower has small wind turbines (teacherScript, tpr 'Spin like a wind turbine'). A single 'windmill' brings in a new word and doesn't match the story.

## L888 conversation.rolePlay.turns[3].answers[0].reply.en  votes=2
before: Oh! That's scary. Beep!
- A [kid] → Oh! I didn't think of that. Beep!
    In an online-safety lesson a US teacher keeps the tone calm and empowering rather than adding fear
- B [kid] → Oh! Then it's not safe. Beep!
    Keep online-safety calm, not fear-based; 'safe' is the lesson word.

## L888 conversation.rolePlay.turns[3].answers[0].reply.ja  votes=2
before: そうか！ それは こわいね。ピッ！
- A [kid] → そうか！ それは きを つけないとね。ピッ！
    Match the calmer English reply
- B [kid] → そうか！ それは あんぜんじゃ ないね。ピッ！
    Match EN fix.

## L894 teacher.segments[4].subtitleJa  votes=2
before: smoke。ひから 出る はいいろの くうき。ゴホッ、ゴホッ！ smoke！
- B [ja] → smoke。火から 出る はいいろの くうき。ゴホッ、ゴホッ！ smoke！
    ひから is ambiguous (日から? 火から?); 火 is a grade-1 kanji allowed at L801+ and makes 'from a fire' clear.
- C [ja] → smoke。火から 出る はいいろの くうき。ゴホッ、ゴホッ！ smoke！
    'ひから' is easy to misread as 日から (from the sun); 火 is a grade-1 kanji allowed at L801+.

## L898 conversation.sceneJa  votes=2
before: テスの ラボで はつめいの きかくしょを かく
- A [level] → テスの ラボで はつめいの きかくしょを はっぴょうする
    Same as scene: present, not write
- B [level] → テスの ラボで はつめいの きかくしょを つくる
    Child-facing scene text; avoid framing the lesson as a writing task.

## L900 conversation.lines[1].ja  votes=3
before: 見て！ シェルさんが フォロー・ミー・バッグを もってる。かんぺきに うごいて いるよ！
- A [consistency] → 見て！ シェルさんが「ついて くる かばん」を もってる。かんぺきに うごいて いるよ！
    The Follow-Me Bag is called ついて くる かばん everywhere else (L890, this lesson's role-play); katakana name appears only here
- B [consistency] → 見て！ シェルさんが 「ついて くる かばん」を もってる。かんぺきに うごいて いるよ！
    The Follow-Me Bag is called「ついて くる かばん」everywhere else (L890, L899, this lesson's role-play); keep one name.
- C [consistency] → 見て！ シェルさんが「ついて くる かばん」を もってる。かんぺきに うごいて いるよ！
    Everywhere else (L890, L899, this lesson's role-play) the Follow-Me Bag is 「ついて くる かばん」.

## L900 teacher.segments[6].subtitleJa  votes=3
before: ハルくん「見て！ シェルさんが フォロー・ミー・バッグを もってる。」 ビリモ「それに ぼくの おべんとうばこは うたうよ！ ここで いちばんの はつめいだと おもう。」 リコちゃん「いいたい ことは わかるけど、わたしは ぜんぶの はつめいが すき。どれも だれかを たすけて いるもん。」
- A [consistency] → ハルくん「見て！ シェルさんが ついて くる かばんを もってる。」 ビリモ「それに ぼくの おべんとうばこは うたうよ！ ここで いちばんの はつめいだと おもう。」 リコちゃん「いいたい ことは わかるけど、わたしは ぜんぶの はつめいが すき。どれも だれかを たすけて いるもん。」
    Use the same Japanese name for the Follow-Me Bag as in the rest of the world
- B [consistency] → ハルくん「見て！ シェルさんが 「ついて くる かばん」を もってる。」 ビリモ「それに ぼくの おべんとうばこは うたうよ！ ここで いちばんの はつめいだと おもう。」 リコちゃん「いいたい ことは わかるけど、わたしは ぜんぶの はつめいが すき。どれも だれかを たすけて いるもん。」
    The Follow-Me Bag is called「ついて くる かばん」everywhere else (L890, L899, this lesson's role-play); keep one name.
- C [consistency] → ハルくん「見て！ シェルさんが「ついて くる かばん」を もってる。」 ビリモ「それに ぼくの おべんとうばこは うたうよ！ ここで いちばんの はつめいだと おもう。」 リコちゃん「いいたい ことは わかるけど、わたしは ぜんぶの はつめいが すき。どれも だれかを たすけて いるもん。」
    Same name as in the rest of the world: 「ついて くる かばん」.

## L874 quiz-template  votes=1 OBJ
before: じぶんで かんがえて うごく・自律の
- B* [quiz] → じぶんで かんがえて うごく
    The autonomous meaning text (shown in the L874 and L880 quizzes) uses 律 (grade 6) in 自律, a word a 5th grader won't know. Drop it or write it in kana.

## L879 conversation.lines[6].ja  votes=1 OBJ
before: わかるけど、わたしは パンやさんに なりたいな。やきたての パンは おいしいもん！
- B* [ja] → そうだね。でも わたしは パンやさんに なりたいな。やきたての パンは おいしいもん！
    EN/JA mismatch: the English is 'I agree', but 'わかるけど' is this world's set phrase for 'I see your point'. Mixing the two blurs the agree / see-your-point contrast the course teaches.

## L889 teacher.segments[6].say  votes=1 OBJ
before: Kiko does spider homework. I asked the AI Helper. It says spiders have six legs. Haru says, Is that answer right? Let's check it in a book.
- A* [en] → Kiko is doing homework about spiders. She says, I asked the AI Helper. It says spiders have six legs. Haru says, Is that answer right? Let's check it in a book.
    Without 'She says,' the line 'I asked the AI Helper' sounds like Ms. Emma asked; 'does spider homework' is also unnatural

## L889 teacher.segments[6].subtitleEn  votes=1 OBJ
before: Kiko does spider homework. I asked the AI Helper. It says spiders have six legs. Haru says, Is that answer right? Let's check it in a book.
- A* [en] → Kiko is doing homework about spiders. She says, I asked the AI Helper. It says spiders have six legs. Haru says, Is that answer right? Let's check it in a book.
    Match say fix

## L892 phonics.tipJa  votes=1 OBJ
before: gotta は got to（〜しなきゃ）、kinda は kind of（ちょっと・なんだか）を はやく いった かたち。ともだちどうしの はなしことばだよ。かく ときは got to・kind of と かこう。
- B* [en] → gotta は (have) got to（〜しなきゃ）、kinda は kind of（ちょっと・なんだか）を はやく いった かたち。ともだちどうしの はなしことばだよ。かく ときは have got to・kind of と かこう。
    Written 'I got to go now' means 'I was able to go' (past). The full form of gotta is have got to (I've got to go).

## L893 school.expressions[2].ja  votes=1 OBJ
before: あなたの みらいの いえには なにが ある？ ― へやから すべりだいが あるよ！
- B* [ja] → あなたの みらいの いえには なにが ある？ ― じぶんの へやから すべりだいで おりられるよ！
    'へやから すべりだいが ある' is broken Japanese (から needs a destination/verb).

## L894 teacher.segments[19].say  votes=1 OBJ
before: It's B! Smoke makes the air dirty. Sun, wind, and water keep it clean. Great job!
- A* [objective] → It's B! Smoke makes the air dirty. Sun, wind, and water don't make smoke. Great job!
    Factually loose: clean energy does not clean the air, it just makes (almost) no smoke, as the sign in this lesson says

## L894 teacher.segments[19].subtitleEn  votes=1 OBJ
before: It's B! Smoke makes the air dirty. Sun, wind, and water keep it clean. Great job!
- A* [objective] → It's B! Smoke makes the air dirty. Sun, wind, and water don't make smoke. Great job!
    Match say fix

## L894 teacher.segments[19].subtitleJa  votes=1 OBJ
before: こたえは B！ けむりは くうきを よごすね。たいよう、かぜ、みずは くうきを きれいに たもつよ。すばらしい！
- A* [objective] → こたえは B！ けむりは くうきを よごすね。たいよう、かぜ、みずの エネルギーは けむりを 出さないよ。すばらしい！
    Match the corrected fact

## L895 teacher.segments[17].say  votes=1 OBJ
before: Quiz time! How do we read USB? A, Like one word. Usb. B, One letter at a time. U, S, B. Think!
- C* [tts] → Quiz time! How do we read USB? A, Like one word, yoos-bub. B, One letter at a time. U, S, B. Think!
    TTS will almost certainly read 'Usb' as U-S-B, so choices A and B sound identical and the quiz breaks. Spell the wrong reading phonetically (matches ユスブ in subtitleJa).

## L895 teacher.segments[17].subtitleEn  votes=1 OBJ
before: Quiz time! How do we read USB? A, Like one word. Usb. B, One letter at a time. U, S, B. Think!
- C* [tts] → Quiz time! How do we read USB? A, Like one word, yoos-bub. B, One letter at a time. U, S, B. Think!
    Keep subtitleEn identical to the fixed say.

## L898 teacherScript  votes=1 OBJ
before: Hello, everyone! Last time, we said, This article is about a robot that plants trees. Today, we write invention proposals for the Expo. Tess says, A good proposal tells the name, what it does, how it works, who it helps, and one problem. Kiko has an idea. My invention is a pencil that checks spelling. It will help students write better. Say it with me. My invention is a pencil that checks spelling. It will help students write better. Super! Let's read Kiko's proposal. "Invention Proposal: The Spell Pencil. My invention is a pencil that checks spelling. It will help students write better. It has a tiny light that turns red when I make a mistake. A small computer inside the pencil knows many words. It does not fix the mistake for you. You think and fix it yourself, so you learn. One problem is that it might be expensive. We can use cheap parts and share the pencils in class." Who will the Spell Pencil help? Students. When does the light turn red? When you make a mistake. Why doesn't it fix mistakes? Because you learn more when you fix them yourself. Haru wants to make a shoe that cleans the floor. Birimo wants a lunch box that sings! Now it's your turn. Write about eighty words. Tell the name, the job, how it works, who it helps, and one problem. Now, phonics. It's kinda cool. Kinda means kind of. STEM. We say it like one word, STEM. It means science, technology, engineering, and math. Energetic. Say energetic. Translation. Trans means across, from one language to another. Autocorrect. Auto means self. Happy writing, inventors!
- B* [level] → Hello, everyone! Last time, we said, This article is about a robot that plants trees. Today, we write invention proposals for the Expo. Tess says, A good proposal tells the name, what it does, how it works, who it helps, and one problem. Kiko has an idea. My invention is a pencil that checks spelling. It will help students write better. Say it with me. My invention is a pencil that checks spelling. It will help students write better. Super! Let's read Kiko's proposal. "Invention Proposal: The Spell Pencil. My invention is a pencil that checks spelling. It will help students write better. It has a tiny light that turns red when I make a mistake. A small computer inside the pencil knows many words. It does not fix the mistake for you. You think and fix it yourself, so you learn. One problem is that it might be expensive. We can use cheap parts and share the pencils in class." Who will the Spell Pencil help? Students. When does the light turn red? When you make a mistake. Why doesn't it fix mistakes? Because you learn more when you fix them yourself. Haru wants to make a shoe that cleans the floor. Birimo wants a lunch box that sings! Now it's your turn. Tell us about your invention. Say the name, the job, how it works, who it helps, and one problem. Now, phonics. It's kinda cool. Kinda means kind of. STEM. We say it like one word, STEM. It means science, technology, engineering, and math. Energetic. Say energetic. Translation. Trans means across, from one language to another. Autocorrect. Auto means self. Happy writing, inventors!
    'Write about eighty words' is a long writing task the app cannot check; make it a say/tell task.

## L873 tpr[3].action  votes=1
before: 上の つりかわを にぎる まね
- A [consistency] → てすりを しっかり にぎる まね
    tpr ja and subtitles say てすり (handrail), but the action says つりかわ (hanging strap); keep them the same.

## L873 teacher.segments[3].say  votes=1
before: Driver. A driver drives the bus or the car. Hands on the wheel. Turn, turn. Driver!
- A [en] → Driver. A driver drives a bus or a car. Hands on the wheel. Turn, turn. Driver!
    For a general definition a US teacher says 'a bus or a car', not 'the bus or the car'.

## L873 teacher.segments[3].subtitleEn  votes=1
before: Driver. A driver drives the bus or the car. Hands on the wheel. Turn, turn. Driver!
- A [en] → Driver. A driver drives a bus or a car. Hands on the wheel. Turn, turn. Driver!
    Keep subtitle identical to the fixed say.

## L873 teacher.segments[6].say  votes=1
before: Birimo looks at the front. Where is the driver? Nobody is driving! Haru says, There's no driver. It drives itself. Kiko says, We're riding a bus that drives itself! So cool!
- C [tts] → Birimo looks at the front and says, Where is the driver? Nobody is driving! Haru says, There's no driver. It drives itself. Kiko says, We're riding a bus that drives itself! So cool!
    In one TTS voice, 'Where is the driver?' sounds like Ms. Emma asking; add 'and says' to cue Birimo's line (update subtitleEn to match).

## L875 conversation.rolePlay.turns[1].answers[1].en  votes=1
before: This is Solar Tree Park! The trees are made of solar panels.
- A [consistency] → This is Solar Tree Park! Their leaves are solar panels.
    The lesson says the trees' leaves are solar panels (sign, teacherScript), not the whole tree.

## L875 conversation.rolePlay.turns[1].answers[1].ja  votes=1
before: ここは ソーラーツリーこうえんです！ きが ソーラーパネルで できて いるんです。
- A [consistency] → ここは ソーラーツリーこうえんです！ はっぱが ソーラーパネルなんです。
    Match the fixed English: the leaves are solar panels.

## L875 conversation.aiTask.goalJa  votes=1
before: キコが ノバの やくを するよ。ノバに ツアーガイドを しよう。Please follow me. と いい、This is a ～ that has ～. で ばしょを あんないしよう。なぜ すきなの？ と きかれたら りゆうを いおう
- B [ja] → キコが ノバの やくを するよ。ツアーガイドに なって ノバを あんないしよう。Please follow me. と いい、This is a ～ that has ～. で ばしょを あんないしよう。なぜ すきなの？ と きかれたら りゆうを いおう
    'ノバに ツアーガイドを しよう' is unnatural Japanese; 'ツアーガイドに なって ノバを あんないしよう' is natural.

## L875 teacher.segments[6].say  votes=1
before: Riko holds up a yellow flag. Please follow me, everyone. Here we are! Kiko says, This is a park that has solar trees.
- C [tts] → Riko holds up a yellow flag and says, Please follow me, everyone. Here we are! Kiko says, This is a park that has solar trees.
    Without a speaker cue the listener hears Ms. Emma saying 'Please follow me'; add 'and says' (update subtitleEn to match).

## L876 quiz-template  votes=1
before: trans ＋ late（はこばれた（むかしの ことば））で translate（ほかの ことばに なおす・ほんやくする）。
- B [quiz] → trans ＋ late（はこぶ）で translate（ことばを むこうへ はこぶ → ほかの ことばに なおす・ほんやくする）。
    Nested brackets with 'はこばれた（むかしの ことば）' confuse a 10-year-old. A simple 'carry across' link makes the part meaning clear.

## L879 conversation.rolePlay.turns[0].answers[0].reply.en  votes=1
before: Good guess, but no! I put out fires. I'm a firefighter!
- B [kid] → Good guess! Police officers help people, too. But I put out fires. I'm a firefighter!
    The hint (uniform, helps people) fits a police officer too, so a flat 'no' to a correct reading of the clue feels unfair. Accept the logic first, then add the next clue.

## L879 conversation.rolePlay.turns[0].answers[0].reply.ja  votes=1
before: いい よそう、でも ちがうの！ ひを けすのよ。しょうぼうしです！
- B [kid] → いい よそう！ けいさつかんも ひとを たすけるね。でも わたしは ひを けすのよ。しょうぼうしです！
    Japanese to match the softened English reply. The child's guess fit the hint.

## L880 conversation.rolePlay.turns[1].answers[0].reply.ja  votes=1
before: うん！ ロボットにも おいしゃさんが いるね！
- B [ja] → うん！ ロボットにも おいしゃさんが ひつように なるね！
    'いる' can mean 'there is' or 'need'. The English is 'will need', and lines[5] already uses ひつよう.

## L881 teacher.segments[0].subtitleJa  votes=1
before: こんにちは、みんな！ まえの かいは、ロボットの おせわを する ひとたちに 会ったね。きょうは テスと いぬの スプロケットと いっしょに ヒル通りを のぼるよ。はあ、はあ！ どんどん 上に のびて いる！
- B [ja] → こんにちは、みんな！ まえの かいは、ロボットの おせわを する ひとたちに 会ったね。きょうは テスと いぬの スプロケットと いっしょに ヒル通りを のぼるよ。はあ、はあ！ さかが どんどん 上へ つづいて いるよ！
    The sentence has no subject, and 'のびて いる' sounds like something is growing. Name the slope: 'さかが どんどん 上へ つづいて いる'.

## L881 teacher.segments[9].say  votes=1
before: Sound time! Words that end in ic. The strong beat comes right before ic. Electric. Robotic.
- C [tts] → Sound time! Words that end in I C, ick. The strong beat comes right before ick. Electric. Robotic.
    Bare 'ic' may be read by TTS as 'I.C.' or skipped; spell it and say the sound once. Same issue in later 'ic' segments of L882-885.

## L882 teacher.segments[2].subtitleJa  votes=1
before: brainstorm。みんなで たくさんの アイデアを どんどん 出しあう こと。まちがいの アイデアは ないよ。brainstorm！
- A [ja] → brainstorm。みんなで たくさんの アイデアを どんどん 出しあう こと。まちがった アイデアは ないよ。brainstorm！
    'まちがいの アイデア' is unnatural; 'まちがった アイデア' is what a teacher would say for 'No idea is wrong'.

## L882 teacher.segments[21].subtitleJa  votes=1
before: すてきな アイデアだし だったね！ that で アイデアを せつめい できて、「なにか アイデアは ある？」と きけるね。このあと リコちゃんと おはなし してね！ バイバイ！
- B [ja] → アイデアを たくさん 出しあえたね！ that で アイデアを せつめい できて、「なにか アイデアは ある？」と きけるね。このあと リコちゃんと おはなし してね！ バイバイ！
    'アイデアだし' is unclear jargon in kana (だし is ambiguous). Use the same wording as vocab brainstorm (出しあう).

## L882 teacher.segments[7].say  votes=1
before: Birimo says, How about balloons? The bags can fly up the hill! Kiko giggles. That's fun, but I think balloons are a problem on windy days.
- C [tts] → Birimo says, How about balloons? The bags can fly up the hill! Kiko giggles and says, That's fun, but I think balloons are a problem on windy days.
    Read aloud, 'I think balloons are a problem' sounds like Ms. Emma's own opinion; cue Kiko (update subtitleEn to match).

## L883 teacher.segments[8].say  votes=1
before: Haru says, Big wheels are better because the street is bumpy. Good point! Here's the tip. It uses, then the tool. To, then the job.
- C [tts] → Haru says, Big wheels are better because the street is bumpy. Good point! Here's the tip. It uses sensors, that's the tool. To find you, that's the job.
    'To, then the job.' read alone is choppy and 'To' can be heard as 'two'; anchoring it in the target sentence is easier to say and hear (update subtitles to match).

## L884 teacher.segments[8].say  votes=1
before: Kiko says, It didn't work well, so we changed the design. Let's try again. Birimo cheers. This time, it worked! I didn't stop once!
- C [tts] → Kiko says, It didn't work well, so we changed the design. Let's try again. Birimo plays Mr. Shell and cheers, This time, it worked! I didn't stop once!
    'I didn't stop once!' only makes sense as Mr. Shell; the segment drops 'I'm playing Mr. Shell', so the listener hears Birimo (or Emma) claiming it (update subtitles to match).

## L885 teacher.segments[3].subtitleJa  votes=1
before: judge。よく きいて、だれが かちかを きめる ひと。judge！
- B [ja] → judge。よく きいて、だれが かったかを きめる ひと。judge！
    In kana, 'かちか' is hard to parse and looks like 価値か. 'だれが かったかを きめる' is clear.

## L885 teacher.segments[6].say  votes=1
before: Our team is next. Are you ready? Riko stands up. Hello, judges! This is an invention that helps older people carry bags.
- C [tts] → Our team is next. Are you ready? Riko stands up and says, Hello, judges! This is an invention that helps older people carry bags.
    Without a cue the pitch line sounds like Ms. Emma presenting; add 'and says' (update subtitleEn to match).

## L885 teacher.segments[8].say  votes=1
before: Birimo beeps. Now I'm playing Nova! What happens in the rain? Riko says, The bag is waterproof. We win the Best Helper Prize!
- C [tts] → Birimo beeps and says, Now I'm playing Nova! What happens in the rain? Riko says, The bag is waterproof. We win the Best Helper Prize!
    Read in Ms. Emma's voice, 'Now I'm playing Nova!' sounds like the teacher is playing Nova; cue Birimo (update subtitleEn to match).

## L887 conversation.rolePlay.turns[3].answers[0].reply.en  votes=1
before: Not too much! And every twenty minutes, look far away. Beep!
- B [consistency] → Talk with your family and make a plan! And every twenty minutes, look far away. Beep!
    Story/teacherScript says screen time is different for every family; 'Not too much!' gives no real answer and drops the family-plan message.

## L887 conversation.rolePlay.turns[3].answers[0].reply.ja  votes=1
before: みすぎは だめ！ それから 20ぷん ごとに とおくを みてね。ピッ！
- B [consistency] → おうちの ひとと きまりを つくってね！ それから 20ぷん ごとに とおくを みてね。ピッ！
    Match the EN fix (talk with your family and make a plan).

## L889 conversation.rolePlay.turns[2].partner.ja  votes=1
before: それじゃ、AIは まだ つかって いいの かな？
- B [ja] → それでも、AIは つかって いいの かな？
    'still' here means 'even so'; まだ reads as 'yet / still for now' and is confusing. それでも matches the meaning.

## L890 conversation.rolePlay.turns[4].answers[1].ja  votes=1
before: その かんがえも わかるけど、ロボットの ゲームも たのしいよ。
- B [consistency] → いいたい ことは わかるけど、ロボットの ゲームも たのしいよ。
    'I see your point, but' is translated いいたい ことは わかるけど everywhere else in this world; keep one translation for the repeated phrase.

## L890 teacher.segments[9].say  votes=1
before: Sound time! Let's review. A, I. AI. Three D. 3D. Robotic. The strong beat comes before ic.
- C [tts] → Sound time! Let's review. A, I. AI. Three D. 3D. Robotic. The strong beat comes just before the I C ending.
    Bare 'ic' is unreadable for TTS (could come out 'ick' or garbled); L895 already uses 'the I C ending'.

## L890 teacher.segments[9].subtitleEn  votes=1
before: Sound time! Let's review. A, I. AI. Three D. 3D. Robotic. The strong beat comes before ic.
- C [tts] → Sound time! Let's review. A, I. AI. Three D. 3D. Robotic. The strong beat comes just before the I C ending.
    Keep subtitleEn identical to the fixed say.

## L892 teacher.segments[19].say  votes=1
before: It's B! Might is a small maybe. You're kinda amazing. No, really amazing!
- C [tts] → It's B! Might is a small maybe. You're kinda amazing. Actually, really amazing!
    A bare 'No,' right after the answer can sound like Ms. Emma saying 'No' to the child (she never says No); 'Actually,' keeps the joke.

## L892 teacher.segments[19].subtitleEn  votes=1
before: It's B! Might is a small maybe. You're kinda amazing. No, really amazing!
- C [tts] → It's B! Might is a small maybe. You're kinda amazing. Actually, really amazing!
    Keep subtitleEn identical to the fixed say.

## L894 teacher.segments[10].subtitleJa  votes=1
before: outta は out of の こと。「ここから 出よう！」「あめから にげて！」 かく ときは don't know と out of を つかうよ。あなたの ばん！ I dunno。Get outta the rain！
- A [ja] → outta は out of の こと。「ここから 出よう！」「あめに ぬれない ところに 入って！」 かく ときは don't know と out of を つかうよ。あなたの ばん！ I dunno。Get outta the rain！
    'Get outta the rain' means come in out of the rain; あめから にげて is an odd literal translation

## L894 conversation.rolePlay.turns[4].answers[1].en  votes=1
before: We'll save money, too!
- A [kid] → The air will be cleaner, too!
    Brief avoids money topics; a clean-air answer stays on the lesson theme and the reply 'Yes! And we'll need less power.' still fits

## L894 conversation.rolePlay.turns[4].answers[1].ja  votes=1
before: おかねも せつやく できるよ！
- A [kid] → くうきも きれいに なるよ！
    Match the English change

## L895 conversation.lines[5].ja  votes=1
before: さんせい。まちでは だれもが きもちよく すごせる べきだよ。
- B [ja] → さんせい。まちは だれもが きもちよく すごせる ところが いいよね。
    〜べきだよ is stiff for a child; role-play turn 3 already renders the idea as すごせると いいよね.

## L896 conversation.rolePlay.turns[2].partner.en  votes=1
before: I'm done with my test! Do you wanna play a robot game?
- B [level] → I'm done testing my robot arm! Do you wanna play a robot game?
    'my test' / テスト reads as a school test; Tess was testing her robot arm.

## L896 conversation.rolePlay.turns[2].partner.ja  votes=1
before: テスト おわり！ ドゥ ユー ワナ プレイ ア ロボット ゲーム？
- B [level] → ロボットアームの テスト おわり！ ドゥ ユー ワナ プレイ ア ロボット ゲーム？
    Match EN fix; make clear it is the robot-arm test.

## L897 conversation.rolePlay.turns[1].answers[1].ja  votes=1
before: ロボットが ぼくたちの かわりに きを うえて くれるんだ。
- B [consistency] → ロボットが わたしたちの かわりに きを うえて くれるんだ。
    Child answers in this world use わたし/わたしたち (gender-neutral for any child); ぼくたち here is the odd one out.

## L898 conversation.scene  votes=1
before: Writing invention proposals in Tess's lab
- A [level] → Sharing invention proposals in Tess's lab
    The friends talk/present, they do not write; avoid framing as a writing task

## L899 teacher.segments[5].say  votes=1
before: Hallway. A long way inside a building, with doors on both sides. Hallway!
- A [en] → Hallway. A long path inside a building, with doors on both sides. Hallway!
    'A long way' reads as 'far away'; a US teacher would say 'a long path' (or passage)

## L899 teacher.segments[5].subtitleEn  votes=1
before: Hallway. A long way inside a building, with doors on both sides. Hallway!
- A [en] → Hallway. A long path inside a building, with doors on both sides. Hallway!
    Match say fix

## L900 conversation.rolePlay.turns[5].answers[1].ja  votes=1
before: とびらが ひらいた！ ときの ろうか だ！
- A [consistency] → とびらが ひらいた！ ときの かいろう だ！
    Same place name translated two ways in one lesson (ときの回廊 / ときの ろうか); use one name, ときの かいろう as in world-31

## L900 conversation.rolePlay.turns[5].answers[1].reply.ja  votes=1
before: ときの ろうか！ ピッ！
- A [consistency] → ときの かいろう！ ピッ！
    Keep the Corridor of Time name consistent

## L900 conversation.rolePlay.turns[1].answers[0].en  votes=1
before: I like your singing lunch box best!
- B [consistency] → I like the singing lunch box best!
    Follows the partner fix (lunch box is Birimo's, not Nova's).

## L900 conversation.rolePlay.turns[1].answers[0].ja  votes=1
before: きみの うたう おべんとうばこが いちばん すき！
- B [consistency] → うたう おべんとうばこが いちばん すき！
    Match EN fix.
