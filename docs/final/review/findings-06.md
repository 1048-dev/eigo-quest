# world 06: 指摘 239（欄 136・2人 いじょう 82・objective 63）

## L151 teacherScript  votes=2 OBJ
before: ワールド6「まなびの城」へ ようこそ！ さいしょは こもじ。おおもじの A は こもじで a。「What's this letter?」と きいて「It's a small b.」と こたえよう。マジック e も はじまるよ！
- A* [objective] → ワールド6「まなびのしろ」へ ようこそ！ さいしょは こもじ。おおもじの A は こもじで a。「What's this letter?」と きいて「It's a small b.」と こたえよう。マジック e も はじまるよ！
    Kanji 城 in teacherScript; must be kanji-free (rest of the lesson writes まなびのしろ).
- B* [objective] → ワールド6「まなびの しろ」へ ようこそ！ さいしょは こもじ。おおもじの A は こもじで a。「What's this letter?」と きいて「It's a small b.」と こたえよう。マジック e も はじまるよ！
    Kanji 城 in teacherScript; keep kanji-free.

## L155 teacherScript  votes=3 OBJ
before: きょうは まとめ。城下町の かんばん たんけん！ かんばんを みつけたら「Look at the sign.」、もじを みつけたら「I see a small ～.」。ぜんぶで いくつ みつけられるかな？
- A* [objective] → きょうは まとめ。じょうかまちの かんばん たんけん！ かんばんを みつけたら「Look at the sign.」、もじを みつけたら「I see a small ～.」。ぜんぶで いくつ みつけられるかな？
    Kanji 城下町 in teacherScript; sceneJa already uses じょうかまち.
- B* [objective] → きょうは まとめ。じょうかまちの かんばん たんけん！ かんばんを みつけたら「Look at the sign.」、もじを みつけたら「I see a small ～.」。ぜんぶで いくつ みつけられるかな？
    Kanji 城下町 in teacherScript; keep kanji-free.
- C* [ja] → きょうは まとめ。じょうかまちの かんばん たんけん！ かんばんを みつけたら「Look at the sign.」、もじを みつけたら「I see a small ～.」。ぜんぶで いくつ みつけられるかな？
    Kanji in teacherScript (must be kanji-free); the scene field already uses じょうかまち.

## L161 teacher.segments[0].say  votes=3 OBJ
before: Good morning, everyone! Big news today! まなびの城の がっこうに あたらしい ともだちが きたよ。ビリモの いとこの ピポ！ Pipo is new here. Let's show Pipo our school!
- A* [objective] → Good morning, everyone! Big news today! まなびの しろの がっこうに あたらしい ともだちが きたよ。ビリモの いとこの ピポ！ Pipo is new here. Let's show Pipo our school!
    Kanji 城 in voiced line (TTS may read it じょう); subtitle uses まなびのしろ.
- B* [objective] → Good morning, everyone! Big news today! まなびのしろの がっこうに あたらしい ともだちが きたよ。ビリモの いとこの ピポ！ Pipo is new here. Let's show Pipo our school!
    Kanji 城 in voiced line (TTS may read じょう); subtitle already uses まなびのしろ.
- C* [tts] → Good morning, everyone! Big news today! まなびの おしろの がっこうに あたらしい ともだちが きたよ。ビリモの いとこの ピポ！ Pipo is new here. Let's show Pipo our school!
    Kanji 城 in voiced text: TTS may read まなびのじょう. L151 says まなびの おしろ, and kanji is not allowed anyway.

## L162 conversation.lines[4].ja  votes=2 OBJ
before: もちろん きゅうしょくしつ！
- A [ja] → もちろん ランチルーム！
    きゅうしょくしつ means the school kitchen where lunch is cooked, not where kids eat; a lunchroom in a Japanese school is called ランチルーム.
- B* [objective] → もちろん ランチルーム！
    きゅうしょくしつ is the school kitchen where lunch is cooked; 'lunchroom' is where children eat (ランチルーム／しょくどう).

## L162 teacher.segments[7].subtitleJa  votes=2 OBJ
before: ハルくん「ぼくの おきにいりは こうてい！ サッカーが すき。」 キコちゃん「ビリモの おきにいりの ばしょは どこ？」 ビリモ「もちろん きゅうしょくしつ！」 やっぱり ビリモは たべもの！
- A [ja] → ハルくん「ぼくの おきにいりは こうてい！ サッカーが すき。」 キコちゃん「ビリモの おきにいりの ばしょは どこ？」 ビリモ「もちろん ランチルーム！」 やっぱり ビリモは たべもの！
    Same lunchroom wording fix as conversation.lines[4].ja.
- B* [objective] → ハルくん「ぼくの おきにいりは こうてい！ サッカーが すき。」 キコちゃん「ビリモの おきにいりの ばしょは どこ？」 ビリモ「もちろん ランチルーム！」 やっぱり ビリモは たべもの！
    Same as conversation.lines[4].ja: lunchroom is not きゅうしょくしつ (kitchen).

## L163 teacher.segments[0].say  votes=3 OBJ
before: Hi, everyone! Today Pipo wants to go to the art room. でも、まなびの城は ひろくて、ピポは まいごに なりそう。Let's help Pipo find the way!
- A* [objective] → Hi, everyone! Today Pipo wants to go to the art room. でも、まなびの しろは ひろくて、ピポは まいごに なりそう。Let's help Pipo find the way!
    Kanji 城 in voiced line; subtitle uses まなびのしろ.
- B* [objective] → Hi, everyone! Today Pipo wants to go to the art room. でも、まなびのしろは ひろくて、ピポは まいごに なりそう。Let's help Pipo find the way!
    Kanji 城 in voiced line (TTS may read じょう); subtitle already uses まなびのしろ.
- C* [tts] → Hi, everyone! Today Pipo wants to go to the art room. でも、まなびの おしろは ひろくて、ピポは まいごに なりそう。Let's help Pipo find the way!
    Kanji 城 in voiced text (may be read じょう). Use まなびの おしろ, as in L151.

## L166 teacherScript  votes=3 OBJ
before: きょうから「わたしの 1日」。あさ おきたら なにを する？「I wake up. I wash my face.」 なんじに おきるかも「I wake up at six.」と いえるよ。
- A* [ja] → きょうから「わたしの 1にち」。あさ おきたら なにを する？「I wake up. I wash my face.」 なんじに おきるかも「I wake up at six.」と いえるよ。
    Kanji 日 in teacherScript; keep kanji-free (1にち).
- B* [objective] → きょうから「わたしの 1にち」。あさ おきたら なにを する？「I wake up. I wash my face.」 なんじに おきるかも「I wake up at six.」と いえるよ。
    Kanji 日 in teacherScript; slides/subtitles already use 1にち.
- C* [objective] → きょうから「わたしの 1にち」。あさ おきたら なにを する？「I wake up. I wash my face.」 なんじに おきるかも「I wake up at six.」と いえるよ。
    Kanji in teacherScript (must be kanji-free).

## L166 teacher.segments[0].say  votes=2 OBJ
before: Good morning, sleepyheads! Yawn... きょうから あたらしい テーマ、「わたしの 1日」。まずは あさ！ The sun is up!
- A* [tts] → Good morning, sleepyheads! Yawn... きょうから あたらしい テーマ、「わたしの 1にち」。まずは あさ！ The sun is up!
    Kanji 1日 can be voiced as ついたち; write 1にち as in the subtitle.
- C* [tts] → Good morning, sleepyheads! Yawn... きょうから あたらしい テーマ、「わたしの 1にち」。まずは あさ！ The sun is up!
    Kanji in voiced/child-facing text; '1日' can be read ついたち (1st of the month) by TTS; use 1にち.

## L166 teacher.segments[6].say  votes=2 OBJ
before: 城の しんしつで、ビリモが さけぶよ。Good morning! It's six o'clock. Wake up! キコちゃんは ぱっと おきたよ。I wake up at six. I wash my face. キコちゃん、はやおき だね。
- A* [tts] → しろの しんしつで、ビリモが さけぶよ。Good morning! It's six o'clock. Wake up! キコちゃんは ぱっと おきたよ。I wake up at six. I wash my face. キコちゃん、はやおき だね。
    Kanji 城 (may be voiced じょう); subtitle uses しろ.
- C* [tts] → しろの しんしつで、ビリモが さけぶよ。Good morning! It's six o'clock. Wake up! キコちゃんは ぱっと おきたよ。I wake up at six. I wash my face. キコちゃん、はやおき だね。
    Kanji in voiced/child-facing text; 城 may be read じょう; subtitle has しろ.

## L167 teacher.segments[0].say  votes=2 OBJ
before: Good morning, everyone! Mmm, something smells good. くんくん、いい におい。まえの レッスンでは あさ おきたね。きょうは 城の しょくどうで あさごはん！ Are you hungry?
- A* [tts] → Good morning, everyone! Mmm, something smells good. くんくん、いい におい。まえの レッスンでは あさ おきたね。きょうは しろの しょくどうで あさごはん！ Are you hungry?
    Kanji 城 (may be voiced じょう); subtitle uses しろ.
- C* [tts] → Good morning, everyone! Mmm, something smells good. くんくん、いい におい。まえの レッスンでは あさ おきたね。きょうは しろの しょくどうで あさごはん！ Are you hungry?
    Kanji in voiced/child-facing text; 城 may be read じょう; subtitle has しろ.

## L167 teacher.segments[17].say  votes=2 OBJ
before: Your turn! けさは なにを たべた？ I eat... と I drink... で、じぶんの あさごはんを いってね。
- A* [objective] → Your turn! あさごはんは いつも なにを たべる？ I eat... と I drink... で、じぶんの あさごはんを いってね。
    Asks what you ate this morning (past) but the model answer is habitual present I eat...; ask about usual breakfast.
- B* [level] → Your turn! あさごはんは いつも なにを たべる？ I eat... と I drink... で、じぶんの あさごはんを いってね。
    Asks what you ate THIS MORNING (past) but the model is habitual present I eat; mismatch teaches I eat as past. Ask about usual breakfast.

## L167 teacher.segments[17].subtitleJa  votes=2 OBJ
before: あなたの ばん！ けさは なにを たべた？ I eat ～. と I drink ～. で じぶんの あさごはんを いってね。
- A* [objective] → あなたの ばん！ あさごはんは いつも なにを たべる？ I eat ～. と I drink ～. で じぶんの あさごはんを いってね。
    Same past/present mismatch as the say line.
- B* [level] → あなたの ばん！ あさごはんは いつも なにを たべる？ I eat ～. と I drink ～. で じぶんの あさごはんを いってね。
    Same past/habitual mismatch as say.

## L167 quiz-template  votes=2 OBJ
before: rule は「u_e」。おわりの e は よまないで、u を なまえの「ユー（ウー）」で よむよ。
- A* [quiz] → rule は「u_e」。おわりの e は よまないで、u を ながい「ウー」で よむよ。
    For /uː/ words (rule, June, tune, rude) the u is not its letter name; the tip says ウー. Template should pick ユー or ウー per phonics.sounds.
- B [quiz] → rule は「u_e」。おわりの e は よまないで、u を「ユー」か「ウー」で よむよ。
    ウー is not the letter name; for rule/June/tune/rude/flute the explanation says u is read by its name, which contradicts L167's lesson (u_e can be ウー).

## L168 teacher.segments[6].say  votes=2 OBJ
before: 城の もんの まえで、リコちゃんが とけいを みたよ。It's eight o'clock. I go to school. Haru says, Me too! Let's walk together. ふたりで いっしょに しゅっぱつ！
- A* [tts] → しろの もんの まえで、リコちゃんが とけいを みたよ。It's eight o'clock. I go to school. Haru says, Me too! Let's walk together. ふたりで いっしょに しゅっぱつ！
    Kanji 城 (may be voiced じょう); subtitle uses しろ.
- C* [tts] → しろの もんの まえで、リコちゃんが とけいを みたよ。It's eight o'clock. I go to school. Haru says, Me too! Let's walk together. ふたりで いっしょに しゅっぱつ！
    Kanji in voiced/child-facing text; 城 may be read じょう; subtitle has しろ.

## L169 teacherScript  votes=3 OBJ
before: がっこうの あとは？「I go home at four. I do my homework.」 よるは「I take a bath. I go to bed.」 1日の おわりまで いえるかな？
- A* [ja] → がっこうの あとは？「I go home at four. I do my homework.」 よるは「I take a bath. I go to bed.」 1にちの おわりまで いえるかな？
    Kanji 日 in teacherScript.
- B* [objective] → がっこうの あとは？「I go home at four. I do my homework.」 よるは「I take a bath. I go to bed.」 1にちの おわりまで いえるかな？
    Kanji 日 in teacherScript.
- C* [objective] → がっこうの あとは？「I go home at four. I do my homework.」 よるは「I take a bath. I go to bed.」 1にちの おわりまで いえるかな？
    Kanji in teacherScript.

## L169 teacher.segments[0].say  votes=2 OBJ
before: Good afternoon, everyone! Ding-dong. がっこうが おわったよ。ゆうがたの 城の とう から、オレンジいろの そらが みえるね。What do we do after school?
- A* [tts] → Good afternoon, everyone! Ding-dong. がっこうが おわったよ。ゆうがたの しろの とうから、オレンジいろの そらが みえるね。What do we do after school?
    Kanji 城 (may be voiced じょう); also とう から split oddly.
- C* [tts] → Good afternoon, everyone! Ding-dong. がっこうが おわったよ。ゆうがたの しろの とうから、オレンジいろの そらが みえるね。What do we do after school?
    Kanji in voiced/child-facing text; also 'とう から' split makes TTS pause/misread とう (10); match subtitle.

## L170 teacherScript  votes=3 OBJ
before: きょうは まとめ。「わたしの 1日」を しょうかいしよう。あさ おきて、ごはんを たべて、がっこうへ いって、よる ねる。じこくも つけてみてね。
- A* [ja] → きょうは まとめ。「わたしの 1にち」を しょうかいしよう。あさ おきて、ごはんを たべて、がっこうへ いって、よる ねる。じこくも つけてみてね。
    Kanji 日 in teacherScript.
- B* [objective] → きょうは まとめ。「わたしの 1にち」を しょうかいしよう。あさ おきて、ごはんを たべて、がっこうへ いって、よる ねる。じこくも つけてみてね。
    Kanji 日 in teacherScript.
- C* [objective] → きょうは まとめ。「わたしの 1にち」を しょうかいしよう。あさ おきて、ごはんを たべて、がっこうへ いって、よる ねる。じこくも つけてみてね。
    Kanji in teacherScript.

## L170 teacher.segments[0].say  votes=2 OBJ
before: Hello, everyone! Look, a big clock! きょうは みんなで「わたしの 1日」とけいを つくるよ。あさから よるまで、ぜんぶ つなげよう。Let's start!
- A* [tts] → Hello, everyone! Look, a big clock! きょうは みんなで「わたしの 1にち」とけいを つくるよ。あさから よるまで、ぜんぶ つなげよう。Let's start!
    Kanji 1日 can be voiced ついたち.
- C* [tts] → Hello, everyone! Look, a big clock! きょうは みんなで「わたしの 1にち」とけいを つくるよ。あさから よるまで、ぜんぶ つなげよう。Let's start!
    Kanji in voiced/child-facing text; '1日' can be read ついたち (1st of the month) by TTS; use 1にち.

## L170 teacher.segments[1].say  votes=2 OBJ
before: Today's goal. I wake up at seven. I eat breakfast. I go to school. I go to bed. 1日の ことを じゅんばんに しょうかい できるように なろう。
- A* [tts] → Today's goal. I wake up at seven. I eat breakfast. I go to school. I go to bed. 1にちの ことを じゅんばんに しょうかい できるように なろう。
    Kanji 1日 can be voiced ついたち.
- C* [tts] → Today's goal. I wake up at seven. I eat breakfast. I go to school. I go to bed. 1にちの ことを じゅんばんに しょうかい できるように なろう。
    Kanji in voiced/child-facing text; '1日' can be read ついたち (1st of the month) by TTS; use 1にち.

## L170 teacher.segments[13].say  votes=2 OBJ
before: Speed challenge! 1日を はやおくり！ Wake up! Eat breakfast! Go to school! Go to bed! Wake up! もう あさ！
- A* [tts] → Speed challenge! 1にちを はやおくり！ Wake up! Eat breakfast! Go to school! Go to bed! Wake up! もう あさ！
    Kanji 1日 can be voiced ついたち.
- C* [tts] → Speed challenge! 1にちを はやおくり！ Wake up! Eat breakfast! Go to school! Go to bed! Wake up! もう あさ！
    Kanji in voiced/child-facing text; '1日' can be read ついたち (1st of the month) by TTS; use 1にち.

## L170 teacher.segments[17].say  votes=2 OBJ
before: Your turn! あなたの 1日を おしえて。I wake up at... I go to school. I go to bed at... じぶんの じかんで つなげてね。
- A* [tts] → Your turn! あなたの 1にちを おしえて。I wake up at... I go to school. I go to bed at... じぶんの じかんで つなげてね。
    Kanji 1日 can be voiced ついたち.
- C* [tts] → Your turn! あなたの 1にちを おしえて。I wake up at... I go to school. I go to bed at... じぶんの じかんで つなげてね。
    Kanji in voiced/child-facing text; '1日' can be read ついたち (1st of the month) by TTS; use 1にち.

## L171 teacher.segments[6].say  votes=2 OBJ
before: みんなの ようすを みてみよう。エマ先生が いうよ。Let's make sandwiches! First, wash your hands. ハルくん。First, I wash my hands. Then, I cut the bread. ハルくんは まず てを あらって、それから パンを きったよ。じゅんばん ばっちり！
- A* [tts] → みんなの ようすを みてみよう。エマせんせいが いうよ。Let's make sandwiches! First, wash your hands. ハルくん。First, I wash my hands. Then, I cut the bread. ハルくんは まず てを あらって、それから パンを きったよ。じゅんばん ばっちり！
    Kanji 先生; also Ms. Emma refers to herself as わたし elsewhere, but at least keep it kana.
- C* [tts] → みんなの ようすを みてみよう。わたしが いうよ。Let's make sandwiches! First, wash your hands. ハルくん。First, I wash my hands. Then, I cut the bread. ハルくんは まず てを あらって、それから パンを きったよ。じゅんばん ばっちり！
    Kanji in voiced/child-facing text; Ms. Emma is the speaker; elsewhere she says わたしが (L167/L170). Third-person self-reference sounds odd.

## L173 teacher.segments[5].say  votes=2 OBJ
before: Pan. フライパン。英語では pan だけで いいよ。Hot, hot! Pan!
- A* [tts] → Pan. フライパン。えいごでは pan だけで いいよ。Hot, hot! Pan!
    Kanji 英語 in say; keep kana as in the subtitle.
- C* [tts] → Pan. フライパン。えいごでは pan だけで いいよ。Hot, hot! Pan!
    Kanji in say; subtitle has えいごでは.

## L174 teacherScript  votes=3 OBJ
before: エマ先生の よみきかせ。おはなしは「Once upon a time.」で はじまって「The end.」で おわるよ。きょうは ちいさな くもの おはなし。
- A* [ja] → エマせんせいの よみきかせ。おはなしは「Once upon a time.」で はじまって「The end.」で おわるよ。きょうは ちいさな くもの おはなし。
    Kanji 先生 in teacherScript.
- B* [objective] → エマせんせいの よみきかせ。おはなしは「Once upon a time.」で はじまって「The end.」で おわるよ。きょうは ちいさな くもの おはなし。
    Kanji 先生 in teacherScript.
- C* [objective] → エマせんせいの よみきかせ。おはなしは「Once upon a time.」で はじまって「The end.」で おわるよ。きょうは ちいさな くもの おはなし。
    Kanji in teacherScript.

## L174 teacher.segments[0].say  votes=2 OBJ
before: Come and sit down, everyone. Story time! みんな、すわって。エマ先生の よみきかせの じかん だよ。きょうの えほんは、ちいさな くもの おはなし。
- A* [tts] → Come and sit down, everyone. Story time! みんな、すわって。エマせんせいの よみきかせの じかん だよ。きょうの えほんは、ちいさな くもの おはなし。
    Kanji 先生 in say.
- C* [tts] → Come and sit down, everyone. Story time! みんな、すわって。わたしの よみきかせの じかん だよ。きょうの えほんは、ちいさな くもの おはなし。
    Kanji in voiced/child-facing text; Ms. Emma is speaking about herself.

## L174 teacher.segments[12].say  votes=2 OBJ
before: Make a rainbow. うでで 大きな はんえん。Close the book. ぱたん！ The end.
- A* [tts] → Make a rainbow. うでで おおきな はんえん。Close the book. ぱたん！ The end.
    Kanji 大 in say.
- C* [tts] → Make a rainbow. うでで おおきな はんえん。Close the book. ぱたん！ The end.
    Kanji in say; subtitle has おおきな.

## L175 teacher.segments[12].say  votes=2 OBJ
before: Read with a big voice. むねを はって、くちを 大きく。Bow to the audience. ぺこり。
- A* [tts] → Read with a big voice. むねを はって、くちを おおきく。Bow to the audience. ぺこり。
    Kanji 大 in say.
- C* [tts] → Read with a big voice. むねを はって、くちを おおきく。Bow to the audience. ぺこり。
    Kanji in say; subtitle has おおきく.

## L175 teacher.segments[18].say  votes=2 OBJ
before: Quiz time! ほんの なまえ、だいめいは 英語で どっち？ Title? Or page?
- A* [tts] → Quiz time! ほんの なまえ、だいめいは えいごで どっち？ Title? Or page?
    Kanji 英語 in say.
- C* [tts] → Quiz time! ほんの なまえ、だいめいは えいごで どっち？ Title? Or page?
    Kanji in say; subtitle has えいごで.

## L176 teacherScript  votes=3 OBJ
before: 小4まとめの はじまり！ おきにいりの ばしょ スピーチを つくろう。「This is the music room. I like singing. This is my favorite place.」 さいごは「Thank you for listening.」
- A* [objective] → まとめの はじまり！ おきにいりの ばしょ スピーチを つくろう。「This is the music room. I like singing. This is my favorite place.」 さいごは「Thank you for listening.」
    Kanji 小 and a grade-4 label; our child is in grade 1.
- B* [objective] → まとめの はじまり！ おきにいりの ばしょ スピーチを つくろう。「This is the music room. I like singing. This is my favorite place.」 さいごは「Thank you for listening.」
    Kanji 小4, and calls it 4th-grade review; the child is a 1st grader.
- C* [objective] → ワールド6の まとめの はじまり！ おきにいりの ばしょ スピーチを つくろう。「This is the music room. I like singing. This is my favorite place.」 さいごは「Thank you for listening.」
    Kanji, and our child is a 1st grader: '4th-grade wrap-up' is wrong for the child.

## L176 teacher.segments[0].say  votes=3 OBJ
before: Good morning, speakers! Here's a microphone. マイクを どうぞ。きょうから 小4の まとめ。おきにいりの ばしょの スピーチを つくるよ。Let's go!
- A* [objective] → Good morning, speakers! Here's a microphone. マイクを どうぞ。きょうから まとめの レッスン。おきにいりの ばしょの スピーチを つくるよ。Let's go!
    Tells a 1st grader this is the 4th-grade review (and kanji 小); remove the grade.
- B* [objective] → Good morning, speakers! Here's a microphone. マイクを どうぞ。きょうから まとめの レッスン。おきにいりの ばしょの スピーチを つくるよ。Let's go!
    Tells a 1st grader this is 4th-grade review (school.grade is only the curriculum source).
- C* [objective] → Good morning, speakers! Here's a microphone. マイクを どうぞ。きょうから ワールド6の まとめ。おきにいりの ばしょの スピーチを つくるよ。Let's go!
    Tells a 1st grader this is the 4th-grade wrap-up (brief: wrong); 小4 is also kanji TTS may misread.

## L176 teacher.segments[0].subtitleJa  votes=3 OBJ
before: おはよう、スピーカーの みなさん！ マイクを どうぞ。きょうから 4ねんせいの まとめ。おきにいりの ばしょの スピーチを つくるよ。いこう！
- A* [objective] → おはよう、スピーカーの みなさん！ マイクを どうぞ。きょうから まとめの レッスン。おきにいりの ばしょの スピーチを つくるよ。いこう！
    '4ねんせいの まとめ' is wrong for our grade 1 child.
- B* [objective] → おはよう、スピーカーの みなさん！ マイクを どうぞ。きょうから まとめの レッスン。おきにいりの ばしょの スピーチを つくるよ。いこう！
    Same 4th-grade claim in subtitle.
- C* [objective] → おはよう、スピーカーの みなさん！ マイクを どうぞ。きょうから ワールド6の まとめ。おきにいりの ばしょの スピーチを つくるよ。いこう！
    Child is a 1st grader; must not say 4th grade.

## L176 teacher.segments[6].say  votes=2 OBJ
before: エマ先生から おだい。Let's write a speech about your favorite place. トップバッターは リコちゃん。This is the music room. I like singing. This is my favorite place. ばっちり！
- A* [level] → エマせんせいから おだい。Let's make a speech about your favorite place. トップバッターは リコちゃん。This is the music room. I like singing. This is my favorite place. ばっちり！
    Kanji 先生; also 'write a speech' is a writing task for 1st graders (see conversation.lines[0]).
- C* [tts] → わたしから おだい。Let's write a speech about your favorite place. トップバッターは リコちゃん。This is the music room. I like singing. This is my favorite place. ばっちり！
    Kanji in voiced/child-facing text; Ms. Emma is speaking about herself.

## L176 conversation.rolePlay.turns[0].answers[1].ja  votes=3 OBJ
before: ここは びじゅつしつ。
- A [consistency] → ここは ずこうしつ。
    art room is ずこうしつ in the dialog (Kiko) and teacher lines; びじゅつしつ is a junior-high word.
- B [consistency] → ここは ずこうしつ。
    art room is ずこうしつ in this lesson's dialog/quiz (and in Japanese elementary schools); びじゅつしつ is junior-high.
- C* [consistency] → ここは ずこうしつ。
    'art room' is ずこうしつ in this lesson's dialog/segments (elementary term); びじゅつしつ is junior-high wording.

## L176 conversation.rolePlay.turns[0].answers[1].reply.ja  votes=3 OBJ
before: びじゅつしつ！ カラフルだね！
- A [consistency] → ずこうしつ！ カラフルだね！
    Same term as the dialog: ずこうしつ.
- B [consistency] → ずこうしつ！ カラフルだね！
    Same: ずこうしつ.
- C* [consistency] → ずこうしつ！ カラフルだね！
    Match ずこうしつ used in the same lesson.

## L177 teacherScript  votes=3 OBJ
before: がっこうの 1日を しょうかいしよう。「First, I study math. Then, I eat lunch. I go to the library after lunch.」 ばしょの ことばも つかってね。
- A* [ja] → がっこうの 1にちを しょうかいしよう。「First, I study math. Then, I eat lunch. I go to the library after lunch.」 ばしょの ことばも つかってね。
    Kanji 日 in teacherScript.
- B* [objective] → がっこうの 1にちを しょうかいしよう。「First, I study math. Then, I eat lunch. I go to the library after lunch.」 ばしょの ことばも つかってね。
    Kanji 日 in teacherScript.
- C* [objective] → がっこうの 1にちを しょうかいしよう。「First, I study math. Then, I eat lunch. I go to the library after lunch.」 ばしょの ことばも つかってね。
    Kanji in teacherScript.

## L177 teacher.segments[0].say  votes=2 OBJ
before: Ding-dong! Good morning, class! チャイムが なったね。きょうは みんなの がっこうの 1日を しょうかい しあうよ。What do you do at school?
- A* [tts] → Ding-dong! Good morning, class! チャイムが なったね。きょうは みんなの がっこうの 1にちを しょうかい しあうよ。What do you do at school?
    Kanji 1日 can be voiced ついたち.
- C* [tts] → Ding-dong! Good morning, class! チャイムが なったね。きょうは みんなの がっこうの 1にちを しょうかい しあうよ。What do you do at school?
    Kanji in voiced/child-facing text; '1日' can be read ついたち (1st of the month) by TTS; use 1にち.

## L177 teacher.segments[1].say  votes=2 OBJ
before: Today's goal. First, I study math. Then, I eat lunch. I go to the library after lunch. じゅんばんの ことばと ばしょの ことばで、がっこうの 1日を はなせるように なろう。
- A* [tts] → Today's goal. First, I study math. Then, I eat lunch. I go to the library after lunch. じゅんばんの ことばと ばしょの ことばで、がっこうの 1にちを はなせるように なろう。
    Kanji 1日 can be voiced ついたち.
- C* [tts] → Today's goal. First, I study math. Then, I eat lunch. I go to the library after lunch. じゅんばんの ことばと ばしょの ことばで、がっこうの 1にちを はなせるように なろう。
    Kanji in voiced/child-facing text; '1日' can be read ついたち (1st of the month) by TTS; use 1にち.

## L177 teacher.segments[7].say  votes=2 OBJ
before: キコちゃん。I play on the playground. Let's play chase! ビリモ。I like lunchtime. White rice and miso soup! さいごに エマ先生。What a fun school day!
- A* [consistency] → キコちゃん。I play on the playground. Let's play chase! ビリモ。I like lunchtime. White rice and miso soup! さいごに わたし。What a fun school day!
    Kanji 先生; Ms. Emma speaks the line herself, and elsewhere she says わたし for her own lines.
- C* [tts] → キコちゃん。I play on the playground. Let's play chase! ビリモ。I like lunchtime. White rice and miso soup! さいごに わたし。What a fun school day!
    Kanji in voiced/child-facing text; Ms. Emma is speaking about herself.

## L177 teacher.segments[8].say  votes=2 OBJ
before: Here's the point. I go to the のあとに ばしょ。after lunch を つけると「ひるごはんの あと」。First と Then で つなげれば、1日の ながれが よく わかるね。
- A* [tts] → Here's the point. I go to the の あとに ばしょ。after lunch を つけると「ひるごはんの あと」。First と Then で つなげれば、1にちの ながれが よく わかるね。
    Missing space between 'the' and の (awkward join), and kanji 1日.
- C* [tts] → Here's the point. I go to the... の あとに ばしょ。after lunch を つけると「ひるごはんの あと」。First と Then で つなげれば、1にちの ながれが よく わかるね。
    English 'the' runs straight into のあとに with no pause; TTS joins 'theの'. Add pause and space like the subtitle. Kanji in voiced/child-facing text; '1日' can be read ついたち (1st of the month) by TTS; use 1にち.

## L177 teacher.segments[17].say  votes=2 OBJ
before: Your turn! あなたの がっこうの 1日は？ へやの なまえで いいよ。First, I study... Then, I go to the... で いってみよう。
- A* [tts] → Your turn! あなたの がっこうの 1にちは？ へやの なまえで いいよ。First, I study... Then, I go to the... で いってみよう。
    Kanji 1日 can be voiced ついたち.
- C* [tts] → Your turn! あなたの がっこうの 1にちは？ へやの なまえで いいよ。First, I study... Then, I go to the... で いってみよう。
    Kanji in voiced/child-facing text; '1日' can be read ついたち (1st of the month) by TTS; use 1にち.

## L177 teacher.segments[18].say  votes=2 OBJ
before: Quiz time! たいいくの じかんは 英語で どっち？ Math? Or P.E.?
- A* [tts] → Quiz time! たいいくの じかんは えいごで どっち？ Math? Or P.E.?
    Kanji 英語 in say.
- C* [tts] → Quiz time! たいいくの じかんは えいごで どっち？ Math? Or P.E.?
    Kanji in say; subtitle has えいごで.

## L177 teacher.segments[20].say  votes=2 OBJ
before: What a fun school day! じゅんばんと ばしょの ことばで、がっこうの 1日が しょうかい できたね。shape や white も よめたよ。このあと ハルくんと おはなし してみてね。Ding-dong! See you!
- A* [tts] → What a fun school day! じゅんばんと ばしょの ことばで、がっこうの 1にちが しょうかい できたね。shape や white も いえたよ。このあと ハルくんと おはなし してみてね。Ding-dong! See you!
    Kanji 1日; also no reading tasks (よめた -> いえた).
- C* [tts] → What a fun school day! じゅんばんと ばしょの ことばで、がっこうの 1にちが しょうかい できたね。shape や white も よめたよ。このあと ハルくんと おはなし してみてね。Ding-dong! See you!
    Kanji in voiced/child-facing text; '1日' can be read ついたち (1st of the month) by TTS; use 1にち.

## L179 teacherScript  votes=3 OBJ
before: あしたは 小4 はっぴょうかい！ きょうは れんしゅう。「Let's practice together.」「Speak slowly and clearly.」 ともだちには「You can do it!」と おうえんしよう。
- A* [objective] → あしたは はっぴょうかい！ きょうは れんしゅう。「Let's practice together.」「Speak slowly and clearly.」 ともだちには「You can do it!」と おうえんしよう。
    Kanji 小 and a grade-4 label; our child is in grade 1.
- B* [objective] → あしたは はっぴょうかい！ きょうは れんしゅう。「Let's practice together.」「Speak slowly and clearly.」 ともだちには「You can do it!」と おうえんしよう。
    Kanji 小4 and 4th-grade framing for a 1st grader.
- C* [objective] → あしたは ワールド6の はっぴょうかい！ きょうは れんしゅう。「Let's practice together.」「Speak slowly and clearly.」 ともだちには「You can do it!」と おうえんしよう。
    Kanji; and child is a 1st grader, not 4th.

## L179 teacher.segments[0].say  votes=3 OBJ
before: Hello, stars! Welcome to the castle stage. おしろの ステージに きたよ。あしたは いよいよ 小4の はっぴょうかい。きょうは リハーサル！ Are you excited?
- A* [objective] → Hello, stars! Welcome to the castle stage. おしろの ステージに きたよ。あしたは いよいよ はっぴょうかい。きょうは リハーサル！ Are you excited?
    '4th-grade show' is wrong for our 1st-grade child (and kanji 小).
- B* [objective] → Hello, stars! Welcome to the castle stage. おしろの ステージに きたよ。あしたは いよいよ はっぴょうかい。きょうは リハーサル！ Are you excited?
    Tells a 1st grader it is the 4th-grade recital.
- C* [objective] → Hello, stars! Welcome to the castle stage. おしろの ステージに きたよ。あしたは いよいよ ワールド6の はっぴょうかい。きょうは リハーサル！ Are you excited?
    Tells a 1st grader it is the 4th-grade show; 小4 also TTS-risky kanji.

## L179 teacher.segments[0].subtitleJa  votes=3 OBJ
before: こんにちは、スターの みなさん！ おしろの ステージへ ようこそ。あしたは いよいよ 4ねんせいの はっぴょうかい。きょうは リハーサル！ わくわく してる？
- A* [objective] → こんにちは、スターの みなさん！ おしろの ステージへ ようこそ。あしたは いよいよ はっぴょうかい。きょうは リハーサル！ わくわく してる？
    '4ねんせいの はっぴょうかい' is wrong for our grade 1 child.
- B* [objective] → こんにちは、スターの みなさん！ おしろの ステージへ ようこそ。あしたは いよいよ はっぴょうかい。きょうは リハーサル！ わくわく してる？
    Same 4th-grade claim in subtitle.
- C* [objective] → こんにちは、スターの みなさん！ おしろの ステージへ ようこそ。あしたは いよいよ ワールド6の はっぴょうかい。きょうは リハーサル！ わくわく してる？
    Child is a 1st grader; must not say 4th grade.

## L179 teacher.segments[11].say  votes=2 OBJ
before: Before the show! Take a deep breath. すーっと すって、はーっと はく。Speak slowly. くちを 大きく、ゆっくり。
- A* [tts] → Before the show! Take a deep breath. すーっと すって、はーっと はく。Speak slowly. くちを おおきく、ゆっくり。
    Kanji 大 in say.
- C* [tts] → Before the show! Take a deep breath. すーっと すって、はーっと はく。Speak slowly. くちを おおきく、ゆっくり。
    Kanji in say; subtitle has おおきく.

## L179 conversation.rolePlay.turns[1].answers[0].reply.ja  votes=3 OBJ
before: ここは びじゅつしつ。えを かくのが すき！
- A [consistency] → ここは ずこうしつ。えを かくのが すき！
    Kiko's art room is ずこうしつ in L176 dialog; keep the same word.
- B [consistency] → ここは ずこうしつ。えを かくのが すき！
    Kiko's art room was ずこうしつ in L176; びじゅつしつ is junior-high wording.
- C* [consistency] → ここは ずこうしつ。えを かくのが すき！
    Kiko's art room is ずこうしつ in L176; keep the same word.

## L180 teacherScript  votes=3 OBJ
before: Congratulations! ワールド6 さいごの レッスン！まずは スピード TPR。そのあと 小4 はっぴょうかい。おきにいりの ばしょ、みちあんない、ほしい もの、わたしの 1日、ぜんぶ つかおう！あしたは ボスせんだよ。
- A* [objective] → Congratulations! ワールド6 さいごの レッスン！まずは スピード TPR。そのあと はっぴょうかい。おきにいりの ばしょ、みちあんない、ほしい もの、わたしの 1にち、ぜんぶ つかおう！あしたは ボスせんだよ。
    Kanji (小, 日) and a grade-4 label; our child is in grade 1.
- B* [objective] → Congratulations! ワールド6 さいごの レッスン！まずは スピード TPR。そのあと はっぴょうかい。おきにいりの ばしょ、みちあんない、ほしい もの、わたしの 1にち、ぜんぶ つかおう！あしたは ボスせんだよ。
    Kanji 小4 and 日; 4th-grade framing for a 1st grader.
- C* [objective] → Congratulations! ワールド6 さいごの レッスン！まずは スピード TPR。そのあと ワールド6 はっぴょうかい。おきにいりの ばしょ、みちあんない、ほしい もの、わたしの 1にち、ぜんぶ つかおう！あしたは ボスせんだよ。
    Kanji; child is not a 4th grader. Kanji in teacherScript.

## L180 conversation.sceneJa  votes=3 OBJ
before: まなびのしろの おおひろまで 4ねんせい はっぴょうかい
- A* [objective] → まなびのしろの おおひろまで はっぴょうかい
    '4ねんせい' is wrong for our grade 1 child.
- B* [objective] → まなびのしろの おおひろまで はっぴょうかい
    Calls it the 4th-grade recital; child is a 1st grader.
- C* [objective] → まなびのしろの おおひろまで ワールド6 はっぴょうかい
    Child-facing scene calls it the 4th-grade show; our child is a 1st grader.

## L180 teacher.segments[0].say  votes=3 OBJ
before: Welcome, everyone! It's showtime! まなびの城の 大ひろまへ ようこそ。ワールド6 さいごの レッスンは、小4の はっぴょうかい だよ！
- A* [objective] → Welcome, everyone! It's showtime! まなびのしろの おおひろまへ ようこそ。ワールド6 さいごの レッスンは、はっぴょうかい だよ！
    Kanji 城/大/小 (TTS may misread) and '4th-grade show' is wrong for a 1st grader.
- B* [objective] → Welcome, everyone! It's showtime! まなびの城の 大ひろまへ ようこそ。ワールド6 さいごの レッスンは、はっぴょうかい だよ！
    Tells a 1st grader it is the 4th-grade recital.
- C* [objective] → Welcome, everyone! It's showtime! まなびの しろの おおひろまへ ようこそ。ワールド6 さいごの レッスンは、みんなの はっぴょうかい だよ！
    Kanji (大ひろま may be read だいひろま; 城 じょう), and 小4 tells a 1st grader it is the 4th-grade show.

## L180 teacher.segments[0].subtitleJa  votes=3 OBJ
before: みなさん ようこそ！ はっぴょうかいの はじまり！ まなびのしろの おおひろまへ ようこそ。ワールド6 さいごの レッスンは 4ねんせいの はっぴょうかい！
- A* [objective] → みなさん ようこそ！ はっぴょうかいの はじまり！ まなびのしろの おおひろまへ ようこそ。ワールド6 さいごの レッスンは はっぴょうかい！
    '4ねんせいの はっぴょうかい' is wrong for our grade 1 child.
- B* [objective] → みなさん ようこそ！ はっぴょうかいの はじまり！ まなびのしろの おおひろまへ ようこそ。ワールド6 さいごの レッスンは はっぴょうかい！
    Same 4th-grade claim in subtitle.
- C* [objective] → みなさん ようこそ！ はっぴょうかいの はじまり！ まなびのしろの おおひろまへ ようこそ。ワールド6 さいごの レッスンは みんなの はっぴょうかい！
    Child is a 1st grader; must not say 4th grade.

## L180 teacher.segments[2].say  votes=2 OBJ
before: Castle. おしろ。わたしたちの まなびの城！ Castle!
- A* [tts] → Castle. おしろ。わたしたちの まなびのしろ！ Castle!
    Kanji 城 (may be voiced じょう).
- C* [tts] → Castle. おしろ。わたしたちの まなびの しろ！ Castle!
    Kanji in say; 城 may be read じょう.

## L180 teacher.segments[7].say  votes=2 OBJ
before: キコちゃんは わたしの 1日。First, I wake up. Then, I eat breakfast. I go to school! さいごは ビリモ。What do you want? I want a parfait! Great job, everyone! やっぱり あまい もので おわったね。
- A* [tts] → キコちゃんは わたしの 1にち。First, I wake up. Then, I eat breakfast. I go to school! さいごは ビリモ。What do you want? I want a parfait! Great job, everyone! やっぱり あまい もので おわったね。
    Kanji 1日 can be voiced ついたち.
- C* [tts] → キコちゃんは「わたしの 1にち」。First, I wake up. Then, I eat breakfast. I go to school! さいごは ビリモ。What do you want? I want a parfait! Great job, everyone! やっぱり あまい もので おわったね。
    Kanji in voiced/child-facing text; '1日' can be read ついたち (1st of the month) by TTS; use 1にち. Quote marks make clear it is Kiko's topic, not 'Kiko is my day'.

## L180 teacher.segments[12].say  votes=2 OBJ
before: Go straight! Turn right! Turn left! すばやく むきを かえて。Wake up! Eat breakfast! Go to school! 1日を はやおくりで！
- A* [tts] → Go straight! Turn right! Turn left! すばやく むきを かえて。Wake up! Eat breakfast! Go to school! 1にちを はやおくりで！
    Kanji 1日 can be voiced ついたち.
- C* [tts] → Go straight! Turn right! Turn left! すばやく むきを かえて。Wake up! Eat breakfast! Go to school! 1にちを はやおくりで！
    Kanji in voiced/child-facing text; '1日' can be read ついたち (1st of the month) by TTS; use 1にち.

## L180 teacher.segments[20].say  votes=2 OBJ
before: Congratulations! You did it! ワールド6 クリア！ ばしょ、みちあんない、ほしい もの、1日を はっぴょう できたね。ワールド7では あたらしい ともだちと、なまえの つづり、すきな もの、たんじょうびを はなすよ。このあと ビリモと おはなし してみてね。See you in World 7!
- A* [tts] → Congratulations! You did it! ワールド6 クリア！ ばしょ、みちあんない、ほしい もの、1にちを はっぴょう できたね。ワールド7では あたらしい ともだちと、なまえの つづり、すきな もの、たんじょうびを はなすよ。このあと ビリモと おはなし してみてね。See you in World 7!
    Kanji 1日 can be voiced ついたち.
- C* [tts] → Congratulations! You did it! ワールド6 クリア！ ばしょ、みちあんない、ほしい もの、1にちを はっぴょう できたね。ワールド7では あたらしい ともだちと、なまえの つづり、すきな もの、たんじょうびを はなすよ。このあと ビリモと おはなし してみてね。See you in World 7!
    Kanji in voiced/child-facing text; '1日' can be read ついたち (1st of the month) by TTS; use 1にち.

## L151 quiz-template  votes=2
before: [phonics_sound] きこえた ぼいん（a i u e o）の おとは どれ？ 〔🔊〕 → a / i / u / *a_e
- A [quiz] → きこえた ことばの ぼいんの つづりは どれ？ (or: 「エイ」の おとの つづりは どれ？)
    The question asks for a vowel 'a i u e o' but the answer is the pattern a_e, and plain 'a' is technically in the word too. Confusing for a 6-year-old; the same template repeats in every lesson of this world.
- B [quiz] → きこえた ことばの ぼいんの おとは どれ？ 〔🔊〕 → a / i / u / *a_e
    From L151 the correct choice is a magic-e spelling (a_e/i_e/o_e), which is not one of the listed vowels 'a i u e o'; the prompt should not promise only a i u e o.

## L159 teacher.segments[18].say  votes=2
before: Quiz time! ふたつ つなげる ことばは どっち？ I want cookies and cream. Or I want cookies or cream?
- B [quiz] → Quiz time! クッキーも クリームも、りょうほう ほしい ときは どっち？ Cookies and cream? Or cookies or cream?
    'I want cookies or cream' is also correct English and 'or' also joins two words, so 'ふたつ つなげる ことばは どっち' has two defensible answers; ask about wanting both.
- C [tts] → Quiz time! ふたつ つなげる ことばは どっち？ And? Or?
    Voiced, 'I want cookies and cream. Or I want cookies or cream?' runs the two choices together and the second 'or' blurs which word is being asked about. The subtitleJa already ends with and？ or？.

## L162 tpr[2].ja  votes=2
before: コンピューターで うって。
- A [ja] → キーボードを うって。
    コンピューターで うって sounds odd and leaves out what to hit; キーボードを うって is what a Japanese teacher would say for 'Type on the computer.'
- B [ja] → キーボードを うって。
    'コンピューターで うって' has no object and うつ is ambiguous for a 6-year-old; 'キーボードを うって' matches the カタカタ action.

## L162 conversation.rolePlay.turns[0].partner.ja  votes=2
before: みて！ がっこうの はなだん！ ここが わたしの おきにいりの ばしょ！
- A [consistency] → みて！ がっこうの かだん！ ここが わたしの おきにいりの ばしょ！
    The vocab and the dialog translate school garden as かだん; the role-play suddenly says はなだん.
- B [consistency] → みて！ がっこうの かだん！ ここが わたしの おきにいりの ばしょ！
    school garden is taught as がっこうの かだん; keep the same word.

## L162 conversation.rolePlay.turns[1].answers[0].ja  votes=2
before: ここが おきにいりの ばしょ。うんどうじょうだよ。
- A [consistency] → ここが おきにいりの ばしょ。こうていだよ。
    The vocab, the segments and the dialog translate playground as こうてい; the role-play switches to うんどうじょう.
- B [consistency] → ここが おきにいりの ばしょ。こうていだよ。
    playground is taught as こうてい in vocab/subtitles; keep the same word.

## L162 conversation.rolePlay.turns[1].answers[0].reply.ja  votes=2
before: うんどうじょう！ たのしいよね！
- A [consistency] → こうてい！ たのしいよね！
    Same playground = こうてい consistency.
- B [consistency] → こうてい！ たのしいよね！
    playground is taught as こうてい in vocab/subtitles; keep the same word.

## L163 conversation.rolePlay.turns[0].partner.ja  votes=2
before: びじゅつしつに つれていって！ どっちに いくの？
- A [consistency] → ずこうしつに つれていって！ どっちに いくの？
    Everywhere else in the lesson art room = ずこうしつ (the elementary-school word); the role-play switches to びじゅつしつ.
- B [consistency] → ずこうしつに つれていって！ どっちに いくの？
    art room is ずこうしつ everywhere else in the lesson (and in Japanese elementary schools).

## L163 conversation.rolePlay.turns[3].partner.ja  votes=2
before: ドアが みえる！ ここが びじゅつしつ？
- A [consistency] → ドアが みえる！ ここが ずこうしつ？
    Same art room = ずこうしつ consistency.
- B [consistency] → ドアが みえる！ ここが ずこうしつ？
    art room is ずこうしつ everywhere else in the lesson.

## L163 conversation.rolePlay.turns[3].answers[0].ja  votes=2
before: うん！ ストップ！ ここが びじゅつしつ。
- A [consistency] → うん！ ストップ！ ここが ずこうしつ。
    Same art room = ずこうしつ consistency.
- B [consistency] → うん！ ストップ！ ここが ずこうしつ。
    art room is ずこうしつ everywhere else in the lesson; child answer should match the taught expression.

## L168 teacher.segments[7].say  votes=2
before: キコちゃんも くわわったよ。I walk to school with my friends. It's fun! わたしは しんごうで ひとこと。Look both ways at the crosswalk. みぎと ひだり、ちゃんと みてね。
- A [consistency] → キコちゃんも くわわったよ。I walk to school with my friends. It's fun! わたしは おうだんほどうで ひとこと。Look both ways at the crosswalk. みぎと ひだり、ちゃんと みてね。
    The line is about the crosswalk (the vocab word), not a traffic light; keep the same place.
- B [consistency] → キコちゃんも くわわったよ。I walk to school with my friends. It's fun! わたしは おうだんほどうで ひとこと。Look both ways at the crosswalk. みぎと ひだり、ちゃんと みてね。
    The line is about the crosswalk (new word おうだんほどう); しんごう (traffic light) is a different thing and blurs the new word.

## L169 conversation.rolePlay.turns[2].answers[1].ja  votes=2
before: ぼくも！ 8じに おふろに はいる。
- A [kid] → わたしも！ 8じに おふろに はいる。
    Child's answer uses boy-only ぼく; other child answers in this file use わたし (e.g. L170, L177).
- B [consistency] → わたしも！ 8じに おふろに はいる。
    Child answer uses boy-only ぼく; other child answers in this world use わたしも (L170, L177), so girls are not forced into ぼく.

## L170 teacher.segments[10].say  votes=2
before: Cute. Tune. These. Eve. 4つ れんぞくで いけるかな？ Ready? Your turn! Read them all!
- A [level] → Cute. Tune. These. Eve. 4つ れんぞくで いけるかな？ Ready? Your turn! Say them all!
    No reading tasks for grade 1-2; the child repeats after the audio, so 'Say them all!'.
- B [level] → Cute. Tune. These. Eve. 4つ れんぞくで いけるかな？ Ready? Your turn! Say them all!
    Grade 1-2 rule: no reading-required tasks; the child repeats aloud after the model, so Say them all.

## L170 teacher.segments[10].subtitleJa  votes=2
before: cute、tune、these、eve。4つ れんぞくで いけるかな？ じゅんびは いい？ あなたの ばん！ ぜんぶ よんでみて！
- A [level] → cute、tune、these、eve。4つ れんぞくで いけるかな？ じゅんびは いい？ あなたの ばん！ ぜんぶ いってみて！
    No reading tasks; match 'Say them all!'.
- B [level] → cute、tune、these、eve。4つ れんぞくで いけるかな？ じゅんびは いい？ あなたの ばん！ ぜんぶ いってみて！
    Match say change; avoid a reading task.

## L170 teacher.segments[10].subtitleEn  votes=2
before: Cute. Tune. These. Eve. Ready? Your turn! Read them all!
- A [level] → Cute. Tune. These. Eve. Ready? Your turn! Say them all!
    Match the say fix (no reading task).
- B [level] → Cute. Tune. These. Eve. Ready? Your turn! Say them all!
    Match say change.

## L174 conversation.rolePlay.turns[1].answers[0].en  votes=2
before: First, it flies over the sea.
- A [level] → First, I fly over the sea.
    Third-person -s (it flies) is not taught; the lesson target is 'First, I fly over the sea.' (child plays the cloud).
- B [level] → First, I fly over the sea.
    Third-person -s (flies/makes) is untaught for 1st graders; the lesson target is First, I fly over the sea. (child tells the story as the cloud, like Riko in the dialog). ja needs no change.

## L174 conversation.rolePlay.turns[1].answers[1].en  votes=2
before: First, it flies over the town.
- A [level] → First, I fly over the town.
    Avoid untaught third-person -s; match target 'First, I ...'.
- B [level] → First, I fly over the town.
    Same: avoid untaught 3rd-person -s, keep target First, I ~.

## L174 conversation.rolePlay.turns[2].answers[0].en  votes=2
before: Then, it makes rain.
- A [level] → Then, I make rain.
    Matches the lesson target 'Then, I make rain.'; avoids third-person -s.
- B [level] → Then, I make rain.
    Same: target expression is Then, I make rain.

## L174 conversation.rolePlay.turns[2].answers[1].en  votes=2
before: Then, it makes a rainbow.
- A [level] → Then, I make a rainbow.
    Avoid untaught third-person -s; same pattern as the model dialog.
- B [level] → Then, I make a rainbow.
    Same: avoid untaught 3rd-person -s (Kiko says I make a rainbow in the dialog).

## L175 teacher.segments[1].say  votes=2
before: Today's goal. Once upon a time. First, then. The end. これまでの ことばを ぜんぶ つかって、じぶんの おはなしを さいごまで よめるように なろう。
- A [level] → Today's goal. Once upon a time. First, then. The end. これまでの ことばを ぜんぶ つかって、じぶんの おはなしを さいごまで いえるように なろう。
    Grade 1-2 children don't read; the goal is to tell the story aloud.
- B [level] → Today's goal. Once upon a time. First, then. The end. これまでの ことばを ぜんぶ つかって、じぶんの おはなしを さいごまで いえるように なろう。
    Grade 1-2 rule: no reading-required goal; the child tells the story orally.

## L175 conversation.rolePlay.turns[2].answers[0].en  votes=2
before: First, it plays tag.
- A [level] → First, I play tag.
    Third-person -s not taught; target is 'First, I ...' (child is the animal, like Kiko's 'I'm a little cat').
- B [level] → First, I play tag.
    Third-person -s is untaught; target is First, I go to the park. Then, I play tag. (child is the animal, as in Kiko's I'm a little cat). ja unchanged.

## L175 conversation.rolePlay.turns[2].answers[1].en  votes=2
before: First, it sings a song.
- A [level] → First, I sing a song.
    Avoid untaught third-person -s; match target 'First, I ...'.
- B [level] → First, I sing a song.
    Same: keep First, I ~ form.

## L175 conversation.rolePlay.turns[3].answers[0].en  votes=2
before: Then, it takes a nap. The end!
- A [level] → Then, I take a nap. The end!
    Avoid untaught third-person -s; same as Kiko's model 'Then, I go home and take a nap.'
- B [level] → Then, I take a nap. The end!
    Same: Then, I ~ (matches L172 Then, I take a nap.).

## L175 conversation.rolePlay.turns[3].answers[1].en  votes=2
before: Then, it runs home. The end!
- A [level] → Then, I run home. The end!
    Avoid untaught third-person -s; match target 'Then, I ...'.
- B [level] → Then, I run home. The end!
    Same: avoid untaught 3rd-person -s.

## L176 conversation.lines[0].en  votes=2
before: Let's write a speech about your favorite place.
- A [level] → Let's make a speech about your favorite place.
    Product rule: no writing tasks for grade 1-2; the children build and say the speech. (Subtitles of seg 6 should follow.)
- B [level] → Let's make a speech about your favorite place.
    Grade 1-2 rule: no writing tasks; the speech is oral (segments[6] say/subtitles would follow).

## L176 conversation.lines[0].ja  votes=2
before: おきにいりの ばしょの スピーチを かこう。
- A [level] → おきにいりの ばしょの スピーチを つくろう。
    No writing tasks; matches sceneJa スピーチづくり.
- B [level] → おきにいりの ばしょの スピーチを つくろう。
    Match en change; no writing task for 1st graders.

## L176 conversation.rolePlay.turns[3].partner.ja  votes=2
before: ぼくの スピーチを きいて！ ここは しょくどう。たべるのが すき！
- A [consistency] → ぼくの スピーチを きいて！ ここは きゅうしょくしつ。たべるのが すき！
    Birimo's same speech in the dialog translates lunchroom as きゅうしょくしつ.
- B [consistency] → ぼくの スピーチを きいて！ ここは きゅうしょくしつ。たべるのが すき！
    Birimo's lunchroom is きゅうしょくしつ in the dialog and segment 7; keep the same word.

## L177 conversation.rolePlay.turns[1].answers[1].ja  votes=2
before: それから、うんどうじょうで あそぶ。
- A [consistency] → それから、こうていで あそぶ。
    playground is こうてい in the expressions, dialog and TPR of this lesson.
- B [consistency] → それから、こうていで あそぶ。
    playground is こうてい in the expression, dialog, TPR and quiz of this lesson.

## L160 teacher.segments[10].say  votes=1 OBJ
before: How are you? I'm fine! この fine も i_e だよ。おわりの e は よまないでね。Bite, mile, side, fine. Your turn!
- C* [tts] → How are you? I'm fine! この fine も マジック e の ことば だよ。おわりの e は よまないでね。Bite, mile, side, fine. Your turn!
    'i_e' in voiced text: TTS reads the underscore ('i underscore e') or says 'アイ イー'. Keep i_e on screen only.

## L160 teacher.segments[20].say  votes=1 OBJ
before: The parfait shop was a big hit! You can order with "I want" and "please." かずも つたえられたし、i_e の ふりかえりも ばっちり。このあと ビリモと おはなし してみてね。Bye-bye!
- C* [tts] → The parfait shop was a big hit! You can order with "I want" and "please." かずも つたえられたし、マジック e の ふりかえりも ばっちり。このあと ビリモと おはなし してみてね。Bye-bye!
    'i_e' is read aloud with the underscore symbol. L155 seg20 says マジック e の ふりかえり.

## L161 teacher.segments[8].say  votes=1 OBJ
before: Here's the point. This is the... は「ここは ～ だよ」。What's this room? は「なんの へや？」。こたえは It's the... And when someone knocks, say, Come in! はいって、だよ。
- C* [tts] → Here's the point. This is the... は「ここは なになに だよ」。What's this room? は「なんの へや？」。こたえは It's the... And when someone knocks, say, Come in! はいって、だよ。
    The '～' symbol in voiced text gets read as 'から' or skipped, leaving 'ここは だよ'. なになに is what a teacher would actually say.

## L164 teacher.segments[8].say  votes=1 OBJ
before: ポイント！ Where is the... で「～は どこ？」と きけるよ。こたえは and で ふたつを つなげる。Go straight and turn left. まっすぐ いって、それから ひだり。さいごに わたしが ばんそうこうを はったよ。Are you OK, Birimo?
- C* [tts] → ポイント！ Where is the... で「なになには どこ？」と きけるよ。こたえは and で ふたつを つなげる。Go straight and turn left. まっすぐ いって、それから ひだり。さいごに わたしが ばんそうこうを はったよ。Are you OK, Birimo?
    The '～' symbol in voiced text gets read as 'から' or dropped ('は どこ？').

## L169 phonics.sounds  votes=1 OBJ
before: /uː/ | /iː/
- B* [objective] → /juː/ /uː/ | /iː/
    Word list includes use (/juːz/), and segment 9 says u_e is ユー or ウー; sounds list only has /uː/.

## L170 phonics.sounds  votes=1 OBJ
before: /juː/ | /iː/
- B* [objective] → /juː/ /uː/ | /iː/
    tune is /uː/ (L167 taught it as ウー); sounds list only has /juː/.

## L180 conversation.scene  votes=1 OBJ
before: The fourth-grade show in the great hall of the Castle of Learning
- C* [objective] → The World 6 show in the great hall of the Castle of Learning
    Same: not a 4th-grade show for our child.

## L180 teacher.segments[17].say  votes=1 OBJ
before: Your turn! あなたの はっぴょう。なまえは ニックネームでも いいよ。Welcome to my favorite place! で はじめて、First と Then で あなたの 1日も いってみよう。
- C* [tts] → Your turn! あなたの はっぴょう。なまえは ニックネームでも いいよ。Welcome to my favorite place! で はじめて、First と Then で あなたの 1にちも いってみよう。
    Kanji in voiced/child-facing text; '1日' can be read ついたち (1st of the month) by TTS; use 1にち.

## L153 conversation.rolePlay.turns[1].answers[1].ja  votes=1
before: とまれの かんばんだよ。
- B [ja] → 「とまれ」の ひょうしきだよ。
    A stop sign is a road ひょうしき in Japanese, not a かんばん; quoting とまれ also makes it read naturally.

## L154 teacher.segments[4].say  votes=1
before: Post office. Letters go here. post office は ゆうびんきょく。てがみを だす ところ。Post office!
- B [level] → Post office. Letters go here. post office は ゆうびんきょく。てがみを だす ところ。letter は「てがみ」の ことでも あるよ。Post office!
    'letter' was taught as もじ in L151; here (Letters go here / Mail a letter / I have a letter) it suddenly means てがみ with no help. One short note avoids confusion in a letter-themed world.

## L155 teacher.segments[8].say  votes=1
before: Here's the point. みせる ときは Look at the sign. もじは I see a small。おみせは It's a で いうよ。みっつ つなげると、りっぱな あんない だね。
- C [tts] → Here's the point. みせる ときは Look at the sign. もじは I see a small... おみせは It's a... で いうよ。みっつ つなげると、りっぱな あんない だね。
    'I see a small。' makes TTS land a full stop on 'small', and 'It's a で' tends to come out as 'イッツ エー'. A trailing '...' (the style used in L161-165) reads as an unfinished frame.

## L156 teacher.segments[13].say  votes=1
before: Speed challenge! ウェイターの まねも してね。Open the menu! Raise your hand! Point to the hamburger! Rub your tummy! Yum!
- B [ja] → Speed challenge! おきゃくさんに なりきってね。Open the menu! Raise your hand! Point to the hamburger! Rub your tummy! Yum!
    The actions (open menu, raise hand, point, rub tummy) are what a customer does, not a waiter.

## L156 teacher.segments[0].say  votes=1
before: Hi, everyone! Grrr... Oh, sorry! That's my tummy. I'm so hungry! Let's have lunch at the castle cafe! おなかが なっちゃった。おしろの カフェで、おひるごはんに しよう！
- C [tts] → Hi, everyone! Rumble, rumble... Oh, sorry! That's my tummy. I'm so hungry! Let's have lunch at the castle cafe! おなかが なっちゃった。おしろの カフェで、おひるごはんに しよう！
    TTS reads 'Grrr' as an angry growl or spells it out; a tummy noise in English is 'rumble' (the subtitle has ぐうう). Change subtitleEn to match.

## L157 vocab[3].en  votes=1
before: jelly
- A [en] → gelatin
    In American English 'jelly' means jam (grape jelly); a wobbly ゼリー dessert is 'gelatin' (or the brand Jell-O, which we can't use). US kids would picture a jam jar. Changing it would also mean changing tpr 'Shake the jelly.' and segments 5/7/12/13; decide globally.

## L157 quiz-template  votes=1
before: [listen_choose] きこえた ことばの えを えらんでね → 🍮 / 🍨 / 🖍️ / *🍦 ／ 解説: 「ice cream」は「アイスクリーム」だよ。
- A [quiz] → Don't put 🍨 (the parfait picture, which is really the ice cream emoji) and 🍦 (ice cream) in the same choice set; also 🍮 is used for both pudding and jelly in this lesson.
    A child who hears 'ice cream' can fairly pick 🍨, which is a bowl of ice cream, and gets marked wrong. The 'parfait' item has the same problem the other way around.

## L157 teacher.segments[8].say  votes=1
before: Here's the point. パフェは ひとつ だから a parfait。プリンは かぞえないから a は いらない。I want pudding で オッケー。
- B [level] → Here's the point. パフェは ひとつ だから a parfait。プリンは a を つけないで いうよ。I want pudding で オッケー。
    'Not countable' is abstract and contradicts the child's experience (プリン 1こ、2こ). Just model the form without the grammar reason.

## L158 teacher.segments[2].say  votes=1
before: Cherry. Two little red balls. cherry は さくらんぼ。ふたつ くっついて かわいいね。Cherry!
- A [level] → Cherry. A little red fruit. cherry は さくらんぼ。あかくて まるくて かわいいね。Cherry!
    This lesson's point is one = cherry, two or more = cherries; describing singular 'cherry' as two balls contradicts it and confuses kids.

## L158 teacher.segments[2].subtitleEn  votes=1
before: Cherry. Two little red balls. Cherry!
- A [level] → Cherry. A little red fruit. Cherry!
    Match the say fix (singular cherry = one fruit).

## L158 teacher.segments[2].subtitleJa  votes=1
before: cherry は「さくらんぼ」。あかくて ちいさい まるが ふたつ。
- A [level] → cherry は「さくらんぼ」。あかくて ちいさい くだもの。
    Match the say fix; avoid 'two' for singular cherry in the cherry/cherries lesson.

## L158 teacher.segments[19].say  votes=1
before: How many cherries? many で かずを きくんだね。Perfect!
- B [ja] → How many cherries? How many で かずを きくんだね。Perfect!
    It is 'How many' (not 'many' alone) that asks the number; matches seg[8] 'How many は いくつ'.

## L158 teacher.segments[18].say  votes=1
before: Quiz time! かずを きく ときは どっち？ How many cherries? Or what do you want?
- C [tts] → Quiz time! かずを きく ときは どっち？ How many cherries? Or, What do you want?
    Read straight through, 'Or what do you want?' sounds like a real question to the child, not the second choice. A comma and a capital give a pause so each option sounds quoted.

## L159 teacher.segments[8].say  votes=1
before: Here's the point. and は と。I want の あとに、ほしい ものを and で つなげるよ。しょうかい する ときは This is my。
- C [tts] → Here's the point. and は と。I want の あとに、ほしい ものを and で つなげるよ。しょうかい する ときは This is my... で いうよ。
    Ending on 'This is my。' cuts the line off with a stressed 'my' and no Japanese verb, so it sounds broken off. Same frame style as the other lessons.

## L160 tpr[0].action  votes=1
before: チン！と ベルを おす まね
- A [kid] → ディン！と ベルを おす まね
    Same issue fixed in World 5 (チン→ディン): チン has a crude slang meaning kids giggle at; keep the bell sound consistent.

## L160 teacher.segments[11].say  votes=1
before: Let's move! Ring the bell. Pay with coins. チン！と ベルを おして。コインを 1まい、2まい、どうぞ。
- A [kid] → Let's move! Ring the bell. Pay with coins. ディン！と ベルを おして。コインを 1まい、2まい、どうぞ。
    Same チン→ディン fix as World 5.

## L160 teacher.segments[11].subtitleJa  votes=1
before: からだで やってみよう！ ベルを ならして。チン！ コインで はらって。1まい、2まい。
- A [kid] → からだで やってみよう！ ベルを ならして。ディン！ コインで はらって。1まい、2まい。
    Same チン→ディン fix as World 5.

## L160 teacher.segments[18].say  votes=1
before: Quiz time! How many? と きかれたよ。こたえは どっち？ Two, please. Or here you are.
- C [tts] → Quiz time! How many? と きかれたよ。こたえは どっち？ Two, please? Or, Here you are?
    The two choices read as one flat sentence ('Or here you are.'), so it does not sound like a choice. Use question intonation on each, as in L153-157 ('Open? Or closed?').

## L161 teacherScript  votes=1
before: きょうから がっこうの ばしょ。としょしつ、おんがくしつ、たいいくかん。「This is the library.」と しょうかいしよう。ほんとうの じぶんの する ことで いってね。
- B [consistency] → きょうから がっこうの ばしょ。としょしつ、おんがくしつ、たいいくかん。「This is the library.」と しょうかいしよう。
    'ほんとうの じぶんの する ことで いってね' does not fit introducing school rooms (looks copied from another lesson).

## L162 teacher.segments[12].subtitleJa  votes=1
before: こんどは なか。コンピューターで うって。ゆびで カタカタ。けんびきょうを のぞいて。かたほうの めを とじて のぞいてね。
- A [ja] → こんどは なか。キーボードを うって。ゆびで カタカタ。けんびきょうを のぞいて。かたほうの めを とじて のぞいてね。
    Same as the tpr[2].ja fix.

## L163 teacher.segments[8].say  votes=1
before: Kiko finishes. Now turn left. Stop. This is the art room! さいごは Stop. で とめて、This is the... で ばしょを つたえる。かんぺきな あんない だね。
- C [tts] → Kiko finishes. Now turn left. Stop. This is the art room! さいごは Stop で とめて、This is the... で ばしょを つたえる。かんぺきな あんない だね。
    The period after 'Stop' makes TTS pause before 'で', so the join sounds broken.

## L164 teacher.segments[18].say  votes=1
before: Quiz time! ばしょを きく ときは どっち？ Where is the nurse's office? Or here it is!
- C [tts] → Quiz time! ばしょを きく ときは どっち？ Where is the nurse's office? Or, Here it is?
    'Or here it is!' runs on as an exclamation and does not sound like the second choice. Give each choice question intonation, as in L153-157.

## L165 conversation.rolePlay.turns[0].partner.en  votes=1
before: Welcome to our school! You're the guide today. Show me a room!
- A [objective] → Hi! You're the guide today. Show me a room!
    Haru welcomes the child to 'our school' and then asks the child to guide him around it, which doesn't add up; the guide is the one who says Welcome (that's the child's target line).

## L165 conversation.rolePlay.turns[0].partner.ja  votes=1
before: ぼくたちの がっこうへ ようこそ！ きょうは きみが ガイドだよ。へやを あんないして！
- A [objective] → やあ！ きょうは きみが ガイドだよ。へやを あんないして！
    Match the partner.en fix.

## L165 teacher.segments[18].say  votes=1
before: Quiz time! ピポに「ようこそ」と いいたいな。どっちを いう？ Welcome to our school! Or follow me.
- C [tts] → Quiz time! ピポに「ようこそ」と いいたいな。どっちを いう？ Welcome to our school? Or, Follow me?
    Read flat, 'Or follow me.' sounds like an instruction to follow, not the second choice. Use question intonation on each choice.

## L169 teacher.segments[18].say  votes=1
before: Quiz time! ねる ときに いう ことばは どっち？ I go home. Or I go to bed.
- B [ja] → Quiz time!「ねる」は えいごで どっち？ I go home. Or I go to bed.
    ねる ときに いう ことば suggests a bedtime greeting (Good night), not the meaning of I go to bed; ask for the meaning directly.

## L169 teacher.segments[18].subtitleJa  votes=1
before: クイズ！ ねる ときの ことばは どっち？ I go home. / I go to bed.
- B [ja] → クイズ！「ねる」は えいごで どっち？ I go home. / I go to bed.
    Same ambiguity as say.

## L171 conversation.rolePlay.turns[2].answers[1].en  votes=1
before: Ham and cheese!
- B [level] → Then, put on ham and cheese!
    Answer drops the lesson target Then, ~.; every other answer in this turn practices it.

## L171 conversation.rolePlay.turns[2].answers[1].ja  votes=1
before: ハムと チーズ！
- B [level] → それから、ハムと チーズを のせよう。
    Match the en change (keep target Then, ~.).

## L172 tpr[2].ja  votes=1
before: いっぱいの おなかを ぽんぽん して。
- A [ja] → いっぱい たべた おなかを ぽんぽん して。
    いっぱいの おなか is unnatural Japanese; いっぱい たべた おなか is what a teacher would say.

## L174 teacher.segments[7].say  votes=1
before: つぎは ハルくん。Then, I make rain. Drip, drop! あめが ぽつぽつ。そして キコちゃん。Look! The sun! I make a rainbow! あめの あとに にじが でたよ。
- A [consistency] → つぎは ハルくんが くもの やく。Then, I make rain. Drip, drop! あめが ぽつぽつ。そして キコちゃんも くもに なって。Look! The sun! I make a rainbow! あめの あとに にじが でたよ。
    Riko was introduced as the cloud, then Haru and Kiko also say 'I make rain / a rainbow'; say that they take turns being the cloud so 'I' makes sense.

## L175 teacher.segments[20].say  votes=1
before: Bravo! じぶんたちの えほんを さいごまで よめたね。マジック e 5つも ぜんぶ よめたよ。このあと キコちゃんと おはなし してみてね。Thank you for listening! Bye-bye!
- A [level] → Bravo! じぶんたちの えほんを さいごまで よめたね。マジック e 5つも ぜんぶ いえたよ。このあと キコちゃんと おはなし してみてね。Thank you for listening! Bye-bye!
    No reading tasks; the phonics words were said after the audio, not read.

## L175 recap.highlightsJa[2]  votes=1
before: マジック e 5つ ぜんぶ よめたよ
- A [level] → マジック e 5つ ぜんぶ いえたよ
    No reading tasks for grade 1-2.

## L175 conversation.rolePlay.turns[1].partner.en  votes=1
before: Turn the page! What's the first line?
- A [level] → Turn the page! How does it start?
    'First line' / なんて かいてある implies reading text; ask how the story starts.

## L175 conversation.rolePlay.turns[1].partner.ja  votes=1
before: ページを めくって！ さいしょは なんて かいてある？
- A [level] → ページを めくって！ さいしょは どう はじまる？
    Avoid a reading-required question; match the en fix.

## L175 teacher.segments[1].subtitleJa  votes=1
before: きょうの ゴール：Once upon a time. で はじめて、First・Then で つないで、The end. で おしまい。じぶんの おはなしを さいごまで よもう。
- B [level] → きょうの ゴール：Once upon a time. で はじめて、First・Then で つないで、The end. で おしまい。じぶんの おはなしを さいごまで はなそう。
    Match say; oral goal instead of reading.

## L175 teacher.segments[7].say  votes=1
before: First, I go to the park. Then, I play tag with a dog. ハルくんが わくわく。Turn the page! What's next? Then, I go home and take a nap. The end! ねこは おうちで おひるね。
- C [tts] → First, I go to the park. Then, I play tag with a dog. ハルくんが わくわく。Turn the page! What's next? キコちゃん。Then, I go home and take a nap. The end! ねこは おうちで おひるね。
    Without a speaker cue, the listener hears Haru's line flow straight into Kiko's 'Then, I go home...' as if Haru said it; other segments name each speaker.

## L176 teacher.segments[20].say  votes=1
before: Great speeches! ばしょと すきな わけを つなげて、スピーチが つくれたね。plane や flute も よめたよ。このあと ビリモと おはなし してみてね。Thank you for listening! See you!
- A [level] → Great speeches! ばしょと すきな わけを つなげて、スピーチが つくれたね。plane や flute も いえたよ。このあと ビリモと おはなし してみてね。Thank you for listening! See you!
    No reading tasks; the words were said, not read.

## L177 recap.highlightsJa[2]  votes=1
before: shape、white、those、chase も よめたよ
- A [level] → shape、white、those、chase も いえたよ
    No reading tasks for grade 1-2.

## L177 teacher.segments[9].say  votes=1
before: Sound time! 2もじで 1つの おと、それに マジック e。Sh, a, p, e. Shape! Wh, i, t, e. White!
- C [tts] → Sound time! 2もじで 1つの おと、それに マジック e。Sh-a-p-e. Shape! Wh-i-t-e. White!
    Comma-split chunks: 'Sh,' read as 'shh', 'Wh,' as letters or 'what'; use the hyphen style of the subtitles/W4.

## L177 teacher.segments[10].say  votes=1
before: Th, o, s, e. Those! Ch, a, s, e. Chase! Your turn! Shape, white, those, chase!
- C [tts] → Th-o-s-e. Those! Ch-a-s-e. Chase! Your turn! Shape, white, those, chase!
    'Th,'/'Ch,' as separate tokens get spelled or expanded by TTS; use hyphen style as in subtitles.

## L178 teacher.segments[20].say  votes=1
before: What a quiz show! こもじの もんだいに すばやく こたえて、ほしい ものも いえたね。cakes や bones も よめたよ。このあと リコちゃんと おはなし してみてね。You're all winners! Bye-bye!
- A [level] → What a quiz show! こもじの もんだいに すばやく こたえて、ほしい ものも いえたね。cakes や bones も いえたよ。このあと リコちゃんと おはなし してみてね。You're all winners! Bye-bye!
    No reading tasks; the words were said after the audio.

## L178 recap.highlightsJa[2]  votes=1
before: cakes、bikes、bones、cubes も よめたよ
- A [level] → cakes、bikes、bones、cubes も いえたよ
    No reading tasks for grade 1-2.

## L179 teacher.segments[20].say  votes=1
before: Wonderful rehearsal! ともだちと いっしょに れんしゅうして、おうえんの ことばも いえたね。cupcake や trombone も 2つに わけて よめたよ。このあと キコちゃんと おはなし してみてね。You can do it! See you!
- A [level] → Wonderful rehearsal! ともだちと いっしょに れんしゅうして、おうえんの ことばも いえたね。cupcake や trombone も 2つに わけて いえたよ。このあと キコちゃんと おはなし してみてね。You can do it! See you!
    No reading tasks; the child says the words in two parts.

## L179 conversation.rolePlay.turns[0].partner.ja  votes=1
before: あしたは おおきな ショー。すごく どきどきする！
- B [ja] → あしたは はっぴょうかい。すごく どきどきする！
    おおきな ショー is translationese; the dialog translates the big show as はっぴょうかい.

## L180 recap.highlightsJa[2]  votes=1
before: マジック e 5つを よみわけられたよ。ワールド7では ぼいんチームを ならうよ！
- A [level] → マジック e 5つを ききわけられたよ。ワールド7では ぼいんチームを ならうよ！
    No reading tasks for grade 1-2; the quiz is listening.
