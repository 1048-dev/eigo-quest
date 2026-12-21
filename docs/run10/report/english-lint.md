# English lint: all

- 日付: 2026-12-20
- はんい: レッスン 1〜1200 ＋ としょかん ＋ 力だめし ＋ アプリの 文字（src・worksheets。フレーズブックだけ）（`npm run english:lint -- --all --strict --out C:\Users\EMICLE\eigo-quest-night\docs\run10\report\english-lint.md`）
- しらべた 文字列: 198615（1755 ユニット）
- 結果: **error 64 / warn 527 / info 713**

ルールの いみは docs/english-style-guide.md §11。

| rule | error | warn | info |
|---|---:|---:|---:|
| capitalization | 0 | 3 | 0 |
| contraction | 0 | 0 | 75 |
| grammar-habit | 0 | 8 | 0 |
| inconsistent-form | 0 | 46 | 0 |
| lets-overuse | 0 | 0 | 450 |
| near-duplicate | 0 | 0 | 33 |
| please-command | 0 | 0 | 18 |
| punctuation | 0 | 321 | 0 |
| sentence-length | 0 | 58 | 0 |
| spelling | 64 | 0 | 0 |
| stiff-phrase | 0 | 15 | 115 |
| uk-word | 0 | 74 | 22 |
| wasei-eigo | 0 | 2 | 0 |

## ユニットごと

### L0009 — Let's Count to Ten!
- **warn** sentence-length `conversation.rolePlay.turns[2].answers[0].en` — 10 words > 8 (stage 1): "One, two, three, four, five, six, seven, eight, nine, ten!"  
  > One, two, three, four, five, six, seven, eight, nine, ten!
- **info** lets-overuse `(lesson)` — 5 "Let's" in one lesson (aim ≤ 3)

### L0070 — At the Nurse's Office (Review)
- **info** stiff-phrase `teacher.segments[12].say` — "Very, very" → OK in storytelling; don't overuse (really ~ / so ~)  
  > Slow-motion challenge! Lie down. Close your eyes. Sit up slowly. Drink some water. Very, very slowly!
- **info** stiff-phrase `teacher.segments[12].subtitleEn` — "Very, very" → OK in storytelling; don't overuse (really ~ / so ~)  
  > Slow-motion challenge! Lie down. Close your eyes. Sit up slowly. Drink some water. Very, very slowly!
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0111 — It's Long!
- **info** stiff-phrase `conversation.rolePlay.turns[2].answers[1].en` — "very, very" → OK in storytelling; don't overuse (really ~ / so ~)  
  > It's very, very long!

### L0112 — It's Big! It's Small!
- **info** stiff-phrase `conversation.lines[4].en` — "Very, very" → OK in storytelling; don't overuse (really ~ / so ~)  
  > No! It's small. Very, very small!
- **info** stiff-phrase `conversation.rolePlay.turns[1].answers[0].reply.en` — "Very, very" → OK in storytelling; don't overuse (really ~ / so ~)  
  > Right! Very, very small!
- **info** stiff-phrase `teacher.segments[7].say` — "Very, very" → OK in storytelling; don't overuse (really ~ / so ~)  
  > Kiko says, Look at the sloth. It's small. It's slow. なまけものは ちいさくて ゆっくり。せんせいが ねずみは おおきい？ って きくと、ビリモが No! It's small. Very, very small!
- **info** stiff-phrase `teacher.segments[7].subtitleEn` — "Very, very" → OK in storytelling; don't overuse (really ~ / so ~)  
  > Look at the sloth. It's small. It's slow. / No! It's small. Very, very small!
- **info** stiff-phrase `teacher.segments[7].slide.items[1]` — "Very, very" → OK in storytelling; don't overuse (really ~ / so ~)  
  > No! It's small. Very, very small!

### L0194 — My Favorite Subject
- **info** contraction `conversation.lines[4].en` — "is not" → "isn't"?

### L0217 — I'd Like Spaghetti
- **info** stiff-phrase `teacher.segments[0].say` — "very, very" → OK in storytelling; don't overuse (really ~ / so ~)  
  > Welcome back to the Road Cafe! Today Kiko is the waiter, and Haru is very, very hungry. Slurp! きょうは ランチと のみものを ちゅうもん するよ。
- **info** stiff-phrase `teacher.segments[0].subtitleEn` — "very, very" → OK in storytelling; don't overuse (really ~ / so ~)  
  > Welcome back to the Road Cafe! Today Kiko is the waiter, and Haru is very, very hungry. Slurp!

### L0224 — It's Delicious
- **info** stiff-phrase `teacher.segments[2].say` — "Very, very" → OK in storytelling; don't overuse (really ~ / so ~)  
  > Delicious. Very, very yummy! Rub your tummy. delicious は おいしい。Delicious!
- **info** stiff-phrase `teacher.segments[2].subtitleEn` — "Very, very" → OK in storytelling; don't overuse (really ~ / so ~)  
  > Delicious. Very, very yummy! Rub your tummy. Delicious!
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0232 — We Don't Have a Zoo
- **warn** sentence-length `school.expressions[2].en` — 10 words > 8 (stage 1): "We have a station, but we don't have an airport."  
  > We have a station, but we don't have an airport.
- **warn** sentence-length `conversation.lines[2].en` — 10 words > 8 (stage 1): "We have a station, but we don't have an airport."  
  > We have a station, but we don't have an airport.
- **warn** sentence-length `conversation.aiTask.starterEn` — 10 words > 8 (stage 1): "We have a station, but we don't have an airport."  
  > We have a station, but we don't have an airport. Do you have an aquarium in your town?
- **warn** sentence-length `conversation.rolePlay.turns[0].partner.en` — 10 words > 8 (stage 1): "We have a station, but we don't have an airport."  
  > We have a station, but we don't have an airport. Do you have an aquarium in your town?
- **warn** sentence-length `conversation.rolePlay.turns[4].partner.en` — 10 words > 8 (stage 1): "We have a station, but we don't have an airport."  
  > We have a station, but we don't have an airport. Say it like me!
- **warn** sentence-length `conversation.rolePlay.turns[4].answers[0].en` — 10 words > 8 (stage 1): "We have a park, but we don't have a zoo."  
  > We have a park, but we don't have a zoo.
- **warn** sentence-length `conversation.rolePlay.turns[4].answers[1].en` — 10 words > 8 (stage 1): "We have a school, but we don't have a pool."  
  > We have a school, but we don't have a pool.

### L0235 — Town Guidebook
- **warn** sentence-length `school.expressions[1].en` — 10 words > 8 (stage 1): "We don't have a zoo, but we have a farm."  
  > We don't have a zoo, but we have a farm.
- **warn** sentence-length `conversation.lines[1].en` — 10 words > 8 (stage 1): "We don't have a zoo, but we have a farm."  
  > We don't have a zoo, but we have a farm.

### L0248 — A Day at Sky School
- **warn** sentence-length `conversation.lines[2].en` — 9 words > 8 (stage 1): "I sometimes read books in the library after lunch."  
  > I sometimes read books in the library after lunch.

### L0250 — Schools Around the World
- **warn** sentence-length `conversation.rolePlay.turns[4].answers[0].en` — 9 words > 8 (stage 1): "In Japan, we take off our shoes at school."  
  > In Japan, we take off our shoes at school.

### L0252 — I Want to See the Pyramids
- **warn** sentence-length `conversation.lines[0].en` — 9 words > 8 (stage 1): "Why do you want to go to Egypt, Haru?"  
  > Why do you want to go to Egypt, Haru?
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0254 — It's a Beautiful Country
- **info** contraction `conversation.aiTask.starterEn` — "What is" → "what's"?

### L0266 — My Memory Speech
- **error** spelling `teacher.segments[9].say` — unknown word "Thirs"  
  > Sound review! Long words, cut in two. Star, fish. Short, cut. Sun, burn. Thirs, tee. 2つに わけて よもう。r の ある ところを さがしてね！
- **warn** sentence-length `conversation.lines[0].en` — 9 words > 8 (stage 1): "Start with: Let me tell you about my summer."  
  > Let's make memory speeches. Start with: Let me tell you about my summer.
- **info** stiff-phrase `teacher.segments[3].say` — "Very, very" → OK in storytelling; don't overuse (really ~ / so ~)  
  > Wonderful. Very, very good! Sparkle your fingers. Wonderful!
- **info** stiff-phrase `teacher.segments[3].subtitleEn` — "Very, very" → OK in storytelling; don't overuse (really ~ / so ~)  
  > Wonderful. Very, very good! Sparkle your fingers. Wonderful!

### L0275 — Sea Creature Quiz
- **error** spelling `teacher.segments[10].say` — unknown word "kuh"  
  > Soft or hard? Listen. City, sss! Cat, kuh! Ice, sss! Cup, kuh! Your turn. City, cat, ice, cup.
- **error** spelling `teacher.segments[10].subtitleEn` — unknown word "kuh"  
  > Soft or hard? Listen. City, sss! Cat, kuh! Ice, sss! Cup, kuh! Your turn. City, cat, ice, cup.

### L0280 — School Lunch Detectives
- **error** spelling `teacher.segments[10].say` — unknown word "juh"  
  > Soft or hard? Listen. Giant, juh! Goat, guh! Page, juh! Bag, guh! Your turn. Giant, goat, page, bag.
- **error** spelling `teacher.segments[10].say` — unknown word "guh"  
  > Soft or hard? Listen. Giant, juh! Goat, guh! Page, juh! Bag, guh! Your turn. Giant, goat, page, bag.
- **error** spelling `teacher.segments[10].subtitleEn` — unknown word "juh"  
  > Soft or hard? Listen. Giant, juh! Goat, guh! Page, juh! Bag, guh! Your turn. Giant, goat, page, bag.
- **error** spelling `teacher.segments[10].subtitleEn` — unknown word "guh"  
  > Soft or hard? Listen. Giant, juh! Goat, guh! Page, juh! Bag, guh! Your turn. Giant, goat, page, bag.

### L0286 — I Recommend This Book
- **error** spelling `teacher.segments[9].say` — unknown word "ull"  
  > Sound time! L E at the end says ull. The E is quiet. Apple. Little. Table. Bubble. さいごの e は よまないよ。

### L0287 — My Recommended Food
- **error** spelling `teacher.segments[9].say` — unknown word "ull"  
  > Sound time! L E at the end says ull again. Candle. Puzzle. Bottle. Simple. おわりの le は ル。
- **info** uk-word `conversation.rolePlay.turns[1].answers[2].reply.en` — "sweets" → candy (sweets is OK for 'sweet things')  
  > Nice! It's good with sweets!
- **info** lets-overuse `(lesson)` — 5 "Let's" in one lesson (aim ≤ 3)

### L0288 — A Great Place in Our Town
- **error** spelling `teacher.segments[9].say` — unknown word "ull"  
  > Sound time! More L E words. It says ull. Turtle. Purple. Jungle. Eagle. おわりの le は ル。

### L0289 — Why Do You Recommend It?
- **error** spelling `teacher.segments[9].say` — unknown word "ull"  
  > Sound time! L E at the end says ull. Uncle. Tickle. Giggle. Needle. おわりの le は ル。
- **error** spelling `teacher.segments[10].say` — unknown word "ull"  
  > Tick, ull, tickle! Gig, gle, giggle! My uncle tickles me, and I giggle! Your turn. Uncle, tickle, giggle, needle. わらわないで いえるかな？
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0290 — Our Recommendation Book
- **error** spelling `teacher.segments[9].say` — unknown word "ull"  
  > Sound review! Candy, the Y says ee. Sky, the Y says eye. Little and purple, the L E says ull. y と le の ふりかえり！
- **error** spelling `teacher.segments[18].say` — unknown word "ull"  
  > Quiz time! Which word has the ull sound at the end? A, purple. Or B, candy. どっちかな？
- **error** spelling `teacher.segments[19].say` — unknown word "ull"  
  > It's A! Purple. The L E says ull. Candy ends with ee. Super reader! すごい！
- **info** please-command `conversation.lines[4].en` — "Please read our book, everyone." → Can you ~? / Let's ~. / plain imperative  
  > What a wonderful book! Please read our book, everyone.
- **info** lets-overuse `(lesson)` — 5 "Let's" in one lesson (aim ≤ 3)

### L0292 — Let's Save Water
- **warn** sentence-length `conversation.lines[1].en` — 11 words > 8 (stage 1): "We can turn off the water when we brush our teeth."  
  > Oops! We can turn off the water when we brush our teeth.
- **info** lets-overuse `(lesson)` — 6 "Let's" in one lesson (aim ≤ 3)

### L0297 — Earth Quiz Show
- **error** spelling `teacher.segments[9].say` — unknown word "ull"  
  > Sound review! Sunny, the Y says ee. Cry, the Y says eye. Puzzle and eagle, L E says ull. おわりの y と le だよ。
- **info** contraction `conversation.lines[4].en` — "What is" → "what's"?

### L0299 — Ocean of Life Review
- **error** spelling `teacher.segments[9].say` — unknown word "ull"  
  > Sound review! Rice, C says ス. Gem, G says ジ. Baby, Y says ee. Bubble, L E says ull. 4つの おとを ふりかえろう。
- **error** spelling `teacher.segments[18].say` — unknown word "ull"  
  > Quiz time! Bubble. What do the letters L E say? A, ull? Or B, lee? どっち？
- **error** spelling `teacher.segments[19].say` — unknown word "ull"  
  > It's A, ull! Bubble, puzzle, eagle. Wonderful ears! せいかい！
- **info** lets-overuse `(lesson)` — 10 "Let's" in one lesson (aim ≤ 3)

### L0300 — World 10 Grand Review
- **error** spelling `teacher.segments[9].say` — unknown word "ull"  
  > Grand sound review! C says ス. G says ジ. Y says ee or eye. L E says ull. A W and A U say aw. E W says oo. ワールド10の おと ぜんぶ！
- **info** lets-overuse `(lesson)` — 8 "Let's" in one lesson (aim ≤ 3)

### L0312 — Because I Like Bread
- **warn** sentence-length `school.expressions[0].en` — 10 words > 8 (stage 1): "I want to be a baker because I like bread."  
  > I want to be a baker because I like bread.
- **warn** sentence-length `school.expressions[2].en` — 10 words > 8 (stage 1): "I want to be a writer because I like stories."  
  > I want to be a writer because I like stories.
- **warn** sentence-length `conversation.lines[4].en` — 10 words > 8 (stage 1): "I want to be a writer because I like stories."  
  > I want to be a writer because I like stories.
- **warn** sentence-length `conversation.rolePlay.turns[4].answers[0].en` — 10 words > 8 (stage 1): "I want to be a writer because I like stories."  
  > I want to be a writer because I like stories.
- **warn** sentence-length `conversation.rolePlay.turns[4].answers[1].en` — 10 words > 8 (stage 1): "I want to be a baker because I like bread."  
  > I want to be a baker because I like bread.

### L0314 — When I'm Older
- **warn** sentence-length `school.expressions[1].en` — 9 words > 8 (stage 1): "When I'm older, I want to be a teacher."  
  > When I'm older, I want to be a teacher.
- **warn** sentence-length `conversation.lines[2].en` — 9 words > 8 (stage 1): "When I'm older, I want to be a teacher."  
  > When I'm older, I want to be a teacher.
- **warn** sentence-length `conversation.rolePlay.turns[1].partner.en` — 9 words > 8 (stage 1): "When you're older, what do you want to be?"  
  > When you're older, what do you want to be?
- **warn** sentence-length `conversation.rolePlay.turns[1].answers[0].en` — 9 words > 8 (stage 1): "When I'm older, I want to be a teacher."  
  > When I'm older, I want to be a teacher.
- **warn** sentence-length `conversation.rolePlay.turns[1].answers[1].en` — 9 words > 8 (stage 1): "When I'm older, I want to be a doctor."  
  > When I'm older, I want to be a doctor.
- **warn** sentence-length `conversation.rolePlay.turns[4].answers[0].en` — 9 words > 8 (stage 1): "When I'm older, I want to be a pilot."  
  > When I'm older, I want to be a pilot.
- **info** lets-overuse `(lesson)` — 7 "Let's" in one lesson (aim ≤ 3)

### L0315 — Dream Radio Interview
- **warn** sentence-length `school.expressions[0].en` — 10 words > 8 (stage 1): "I want to be a singer because I like music."  
  > I want to be a singer because I like music.
- **warn** sentence-length `conversation.rolePlay.turns[3].answers[0].reply.en` — 10 words > 8 (stage 1): "I want to be a singer because I love music!"  
  > I want to be a singer because I love music!
- **warn** sentence-length `conversation.rolePlay.turns[4].answers[1].en` — 10 words > 8 (stage 1): "I want to be a singer because I like music."  
  > I want to be a singer because I like music.

### L0317 — In Junior High School
- **warn** sentence-length `conversation.lines[0].en` — 10 words > 8 (stage 1): "I want to study English hard in junior high school."  
  > I want to study English hard in junior high school.
- **warn** sentence-length `conversation.rolePlay.turns[1].partner.en` — 9 words > 8 (stage 1): "What do you want to do in junior high?"  
  > What do you want to do in junior high?
- **info** lets-overuse `(lesson)` — 5 "Let's" in one lesson (aim ≤ 3)

### L0318 — The Biggest Club
- **warn** sentence-length `conversation.lines[1].en` — 9 words > 8 (stage 1): "They practice after school, even on the hottest days!"  
  > They practice after school, even on the hottest days!

### L0320 — Club Posters
- **warn** sentence-length `school.expressions[0].en` — 11 words > 8 (stage 1): "I want to join the tennis team because I like tennis."  
  > I want to join the tennis team because I like tennis.
- **warn** sentence-length `conversation.lines[1].en` — 11 words > 8 (stage 1): "I want to join the tennis team because I like tennis."  
  > I want to join the tennis team because I like tennis.
- **warn** sentence-length `conversation.rolePlay.turns[5].answers[0].en` — 11 words > 8 (stage 1): "I want to join the tennis team because I like tennis."  
  > I want to join the tennis team because I like tennis.
- **warn** sentence-length `conversation.rolePlay.turns[5].answers[1].en` — 11 words > 8 (stage 1): "I want to join the art club because I like drawing."  
  > I want to join the art club because I like drawing.
- **info** lets-overuse `(lesson)` — 6 "Let's" in one lesson (aim ≤ 3)

### L0323 — Because You Were Kind
- **warn** sentence-length `conversation.lines[2].en` — 10 words > 8 (stage 1): "Because you were kind to me on my first day."  
  > Because you were kind to me on my first day.
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0326 — My Dream Speech
- **warn** sentence-length `conversation.lines[2].en` — 13 words > 8 (stage 1): "My dream is to be a teacher because I want to teach children."  
  > My dream is to be a teacher because I want to teach children.
- **warn** sentence-length `conversation.rolePlay.turns[3].answers[0].reply.en` — 13 words > 8 (stage 1): "My dream is to be a teacher because I want to teach children."  
  > My dream is to be a teacher because I want to teach children.
- **warn** sentence-length `conversation.rolePlay.turns[4].answers[0].en` — 11 words > 8 (stage 1): "My dream is to be a vet because I love animals."  
  > My dream is to be a vet because I love animals.
- **warn** sentence-length `conversation.rolePlay.turns[4].answers[1].en` — 11 words > 8 (stage 1): "My dream is to be a teacher because I like children."  
  > My dream is to be a teacher because I like children.
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0329 — City of Dreams Review
- **warn** sentence-length `conversation.lines[3].en` — 11 words > 8 (stage 1): "I want to join the art club in junior high school."  
  > I want to join the art club in junior high school.
- **warn** sentence-length `conversation.rolePlay.turns[3].answers[1].en` — 10 words > 8 (stage 1): "I want to be a baker because I like bread."  
  > I want to be a baker because I like bread.

### L0331 — I Am a New Student.
- **info** contraction `conversation.lines[1].en` — "I am" → "I'm"?
- **info** contraction `conversation.lines[3].en` — "I am" → "I'm"?
- **info** contraction `conversation.lines[4].en` — "I am" → "I'm"?
- **info** contraction `conversation.aiTask.starterEn` — "I am" → "I'm"?

### L0332 — He Is My Friend.
- **info** contraction `conversation.lines[5].en` — "I am" → "I'm"?

### L0334 — My Friend Poster
- **warn** sentence-length `conversation.lines[1].en` — 9 words > 8 (stage 1): "He can run fast because he practices every day."  
  > Thank you, Riko! This is Haru. He can run fast because he practices every day.
- **info** lets-overuse `(lesson)` — 7 "Let's" in one lesson (aim ≤ 3)

### L0335 — Hello, Junior High!
- **info** contraction `conversation.lines[1].en` — "I am" → "I'm"?
- **info** contraction `conversation.lines[2].en` — "I am" → "I'm"?
- **info** contraction `conversation.lines[3].en` — "I am" → "I'm"?
- **info** contraction `conversation.lines[4].en` — "I am" → "I'm"?

### L0338 — I Want a New Racket.
- **error** spelling `teacher.segments[9].say` — unknown word "ih"  
  > Big words today! Four claps each. Wa, ter, mel, on. Hel, ih, cop, ter. てを 4かい たたこう！
- **info** lets-overuse `(lesson)` — 5 "Let's" in one lesson (aim ≤ 3)

### L0339 — I Like It and I Can Do It!
- **error** spelling `teacher.segments[9].say` — unknown word "sil"  
  > Count the parts! Pen, sil. Two. Fan, tas, tic. Three. Byoo, ti, ful. Three. El, e, vay, tor. Four! ことばで かずが ちがうよ。
- **error** spelling `teacher.segments[9].say` — unknown word "Byoo"  
  > Count the parts! Pen, sil. Two. Fan, tas, tic. Three. Byoo, ti, ful. Three. El, e, vay, tor. Four! ことばで かずが ちがうよ。
- **error** spelling `teacher.segments[9].say` — unknown word "vay"  
  > Count the parts! Pen, sil. Two. Fan, tas, tic. Three. Byoo, ti, ful. Three. El, e, vay, tor. Four! ことばで かずが ちがうよ。
- **error** spelling `teacher.segments[9].subtitleEn` — unknown word "sil"  
  > Count the parts! Pen, sil. Two. Fan, tas, tic. Three. Byoo, ti, ful. Three. El, e, vay, tor. Four!
- **error** spelling `teacher.segments[9].subtitleEn` — unknown word "Byoo"  
  > Count the parts! Pen, sil. Two. Fan, tas, tic. Three. Byoo, ti, ful. Three. El, e, vay, tor. Four!
- **error** spelling `teacher.segments[9].subtitleEn` — unknown word "vay"  
  > Count the parts! Pen, sil. Two. Fan, tas, tic. Three. Byoo, ti, ful. Three. El, e, vay, tor. Four!

### L0343 — My Day at Junior High
- **warn** sentence-length `conversation.lines[4].en` — 10 words > 8 (stage 1): "After school, I want to go to the club room!"  
  > After school, I want to go to the club room!

### L0345 — My Day Speech
- **warn** sentence-length `conversation.lines[4].en` — 10 words > 8 (stage 1): "I eat snacks at noon, at three, and at night!"  
  > I eat snacks at noon, at three, and at night!
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0351 — Who and What Questions
- **info** contraction `conversation.lines[3].en` — "What is" → "what's"?

### L0353 — Why Do You Like It?
- **warn** sentence-length `conversation.lines[1].en` — 9 words > 8 (stage 1): "Because I can ski and play in the snow!"  
  > Because I can ski and play in the snow!

### L0356 — Welcome to the Party!
- **warn** sentence-length `conversation.lines[3].en` — 9 words > 8 (stage 1): "Kiko said, "I want to sing at the party!""  
  > Kiko said, "I want to sing at the party!"
- **info** contraction `conversation.lines[4].en` — "I am" → "I'm"?
- **info** lets-overuse `(lesson)` — 8 "Let's" in one lesson (aim ≤ 3)

### L0357 — I Can Speak English!
- **warn** sentence-length `conversation.lines[2].en` — 9 words > 8 (stage 1): "I want to talk with friends around the world!"  
  > I can speak English now. I want to talk with friends around the world!
- **info** lets-overuse `(lesson)` — 5 "Let's" in one lesson (aim ≤ 3)

### L0360 — World 12 Grand Finale
- **info** contraction `conversation.lines[1].en` — "I am" → "I'm"?

### L0361 — A New Map
- **info** contraction `conversation.lines[3].en` — "are not" → "aren't"?

### L0377 — She Works at the Bakery
- **info** please-command `conversation.lines[0].en` — "Please put on your aprons." → Can you ~? / Let's ~. / plain imperative  
  > I'm the baker today. Good morning, helpers! Please put on your aprons.

### L0384 — Sorry? One More Time, Please.
- **warn** sentence-length `conversation.lines[4].en` — 15 words > 12 (stage 2): "The hedgehog eats porridge from the fridge, and the badger eats fudge on the br…"  
  > The hedgehog eats porridge from the fridge, and the badger eats fudge on the bridge!

### L0393 — Some Bread, Please
- **warn** grammar-habit `teacherScript` — "breads" → uncountable: no -s (teacher script: intentional?)  
  > Good morning, everyone! Mmm, can you smell that? It's the market bakery! Birimo is very hungry and wants some bread. Today's sentence is: C…
- **warn** grammar-habit `teacher.segments[18].say` — "a bread" → uncountable: no a/an (some ~ / a piece of ~) (teacher script: intentional?)  
  > Quiz time! Which one is right? A, Can I have a bread? Or B, Can I have some bread? Think!
- **warn** grammar-habit `teacher.segments[18].subtitleEn` — "a bread" → uncountable: no a/an (some ~ / a piece of ~) (teacher script: intentional?)  
  > Quiz time! Which one is right? A, Can I have a bread? Or B, Can I have some bread? Think!
- **warn** grammar-habit `teacher.segments[19].say` — "a bread" → uncountable: no a/an (some ~ / a piece of ~) (teacher script: intentional?)  
  > It's B! We don't say a bread. Some bread, please. You're a top baker's helper!
- **warn** grammar-habit `teacher.segments[19].subtitleEn` — "a bread" → uncountable: no a/an (some ~ / a piece of ~) (teacher script: intentional?)  
  > It's B! We don't say a bread. Some bread, please. You're a top baker's helper!
- **warn** grammar-habit `teacher.segments[20].say` — "a bread" → uncountable: no a/an (some ~ / a piece of ~) (teacher script: intentional?)  
  > Nice work! You can ask, Can I have some bread? You know we don't say a bread. And you can say, Here you go. Next, talk with Birimo! ビリモ と お…
- **warn** grammar-habit `teacher.segments[20].subtitleEn` — "a bread" → uncountable: no a/an (some ~ / a piece of ~) (teacher script: intentional?)  
  > Nice work! You can ask, Can I have some bread? You know we don't say a bread. And you can say, Here you go. Next, talk with Birimo! He's th…

### L0406 — Try This!
- **info** contraction `conversation.lines[1].en` — "What is" → "what's"?

### L0414 — Healthy Lunch Box
- **info** uk-word `school.expressions[2].en` — "sweets" → candy (sweets is OK for 'sweet things')  
  > Don't eat too many sweets.
- **info** uk-word `teacherScript` — "Sweets" → candy (sweets is OK for 'sweet things')  
  > Hello, everyone! Tomorrow there's a lunch box contest at the market. Let's make a healthy lunch box! Healthy food helps your body grow. Tod…
- **info** uk-word `conversation.lines[4].en` — "sweets" → candy (sweets is OK for 'sweet things')  
  > Good ideas. You can have a little cake. Don't eat too many sweets.
- **info** uk-word `conversation.rolePlay.turns[4].answers[0].en` — "sweets" → candy (sweets is OK for 'sweet things')  
  > Yes, just a little. Don't eat too many sweets!
- **info** uk-word `teacher.segments[1].say` — "sweets" → candy (sweets is OK for 'sweet things')  
  > Today's goal. Say why food is good for you. Vegetables are good for you. Rice gives you energy. And a kind tip, Don't eat too many sweets.
- **info** uk-word `teacher.segments[1].subtitleEn` — "sweets" → candy (sweets is OK for 'sweet things')  
  > Today's goal. Say why food is good for you. Vegetables are good for you. Rice gives you energy. And a kind tip, Don't eat too many sweets.
- **info** uk-word `teacher.segments[7].say` — "sweets" → candy (sweets is OK for 'sweet things')  
  > Kiko says, Rice gives you energy. And fish makes you strong! I say, You can have a little cake. Don't eat too many sweets. Birimo begs, One…
- **info** uk-word `teacher.segments[7].subtitleEn` — "sweets" → candy (sweets is OK for 'sweet things')  
  > Kiko says, Rice gives you energy. And fish makes you strong! I say, You can have a little cake. Don't eat too many sweets. Birimo begs, One…
- **info** uk-word `teacher.segments[7].slide.items[1]` — "sweets" → candy (sweets is OK for 'sweet things')  
  > Good ideas. You can have a little cake. Don't eat too many sweets.
- **info** uk-word `teacher.segments[16].say` — "sweets" → candy (sweets is OK for 'sweet things')  
  > Don't eat too many sweets.
- **info** uk-word `teacher.segments[16].subtitleEn` — "sweets" → candy (sweets is OK for 'sweet things')  
  > Don't eat too many sweets.
- **info** uk-word `teacher.segments[16].slide.items[0]` — "sweets" → candy (sweets is OK for 'sweet things')  
  > Don't eat too many sweets.
- **info** lets-overuse `(lesson)` — 8 "Let's" in one lesson (aim ≤ 3)

### L0415 — Lunch Box Contest
- **info** please-command `conversation.lines[4].en` — "Please try it!" → Can you ~? / Let's ~. / plain imperative  
  > Mine has one sandwich and fifteen cookies. Please try it!

### L0416 — Market Riddles
- **info** contraction `conversation.lines[1].en` — "What is" → "what's"?

### L0429 — What Is the Dog Doing?
- **info** contraction `conversation.lines[0].en` — "What is" → "what's"?

### L0443 — Sunflower Field
- **info** stiff-phrase `conversation.rolePlay.turns[2].answers[1].en` — "very, very" → OK in storytelling; don't overuse (really ~ / so ~)  
  > They're very, very tall!

### L0462 — I Thought It Was a Ghost!
- **info** contraction `conversation.aiTask.starterEn` — "What is" → "what's"?
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0466 — Once Upon a Time
- **warn** sentence-length `conversation.lines[3].en` — 13 words > 12 (stage 2): "He had a big castle and lots of gold, but he was lonely."  
  > He had a big castle and lots of gold, but he was lonely.

### L0467 — First, Then, After That
- **info** please-command `conversation.lines[0].en` — "Please read more!" → Can you ~? / Let's ~. / plain imperative  
  > What happened next? Please read more!

### L0481 — The Observatory on the Hill
- **info** contraction `conversation.aiTask.starterEn` — "What is" → "what's"?

### L0485 — Our Plan for Tonight
- **warn** sentence-length `conversation.lines[2].en` — 13 words > 12 (stage 2): "Then, we're going to put on our jackets and go to the roof."  
  > Then, we're going to put on our jackets and go to the roof.
- **info** lets-overuse `(lesson)` — 5 "Let's" in one lesson (aim ≤ 3)

### L0501 — Night Sky Story
- **warn** sentence-length `conversation.lines[3].en` — 16 words > 12 (stage 2): "One night, the stars said, “Come up and sleep with us!” So the bear climbed up."  
  > One night, the stars said, “Come up and sleep with us!” So the bear climbed up.

### L0503 — A Message to Space
- **info** please-command `conversation.lines[4].en` — "Please write back to us!" → Can you ~? / Let's ~. / plain imperative  
  > Please write back to us! From the children of Earth.

### L0513 — The Longest River
- **info** stiff-phrase `teacherScript` — "very, very" → OK in storytelling; don't overuse (really ~ / so ~)  
  > Hello, everyone! Listen. Can you hear the water? We're walking along the river. This river is very, very long. It's the longest river in th…
- **info** lets-overuse `(lesson)` — 6 "Let's" in one lesson (aim ≤ 3)

### L0515 — Valley Record Book
- **info** stiff-phrase `teacher.segments[4].say` — "very, very" → OK in storytelling; don't overuse (really ~ / so ~)  
  > Giraffe. A very, very long neck. It eats leaves from tall trees. Giraffe!
- **info** stiff-phrase `teacher.segments[4].subtitleEn` — "very, very" → OK in storytelling; don't overuse (really ~ / so ~)  
  > Giraffe. A very, very long neck. It eats leaves from tall trees. Giraffe!

### L0516 — More Beautiful
- **info** stiff-phrase `teacherScript` — "very, very" → OK in storytelling; don't overuse (really ~ / so ~)  
  > Hi, everyone! Wow, look at this flower field! There are so many flowers. This flower is pretty. And this flower is very, very pretty. This …
- **info** stiff-phrase `teacher.segments[3].say` — "Very, very" → OK in storytelling; don't overuse (really ~ / so ~)  
  > Beautiful. Very, very pretty. Wow, so beautiful! beautiful は うつくしい. Beautiful!
- **info** stiff-phrase `teacher.segments[3].subtitleEn` — "Very, very" → OK in storytelling; don't overuse (really ~ / so ~)  
  > Beautiful. Very, very pretty. Wow, so beautiful! Beautiful!

### L0522 — Not as Fast as a Horse
- **info** contraction `conversation.lines[4].en` — "is not" → "isn't"?

### L0532 — Which Is Older?
- **info** stiff-phrase `conversation.rolePlay.turns[0].answers[0].reply.en` — "very, very" → OK in storytelling; don't overuse (really ~ / so ~)  
  > Right! It's very, very old.

### L0535 — Echo Valley Quiz Show
- **info** contraction `conversation.lines[0].en` — "What is" → "what's"?
- **info** contraction `conversation.lines[2].en` — "What is" → "what's"?
- **info** contraction `conversation.lines[4].en` — "What is" → "what's"?
- **info** contraction `conversation.aiTask.starterEn` — "What is" → "what's"?

### L0537 — Thank You, Echo
- **info** stiff-phrase `teacher.segments[12].say` — "Very, very" → OK in storytelling; don't overuse (really ~ / so ~)  
  > Whisper thank you. Very, very softly. Now, wave goodbye. Big waves!
- **info** stiff-phrase `teacher.segments[12].subtitleEn` — "Very, very" → OK in storytelling; don't overuse (really ~ / so ~)  
  > Whisper thank you. Very, very softly. Now, wave goodbye. Big waves!

### L0541 — Tick, Tock, Click!
- **info** please-command `conversation.lines[5].en` — "Please use my tools and make something wonderful." → Can you ~? / Let's ~. / plain imperative  
  > Here's a note. "Welcome to my workshop! Please use my tools and make something wonderful. — The Inventor"
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0545 — Tool Quiz
- **info** contraction `conversation.aiTask.starterEn` — "What is" → "what's"?
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0552 — You Must Not Touch It
- **info** stiff-phrase `teacher.segments[2].say` — "Very, very" → OK in storytelling; don't overuse (really ~ / so ~)  
  > Hot. Very, very warm. Don't touch! hot は あつい. Hot!
- **info** stiff-phrase `teacher.segments[2].subtitleEn` — "Very, very" → OK in storytelling; don't overuse (really ~ / so ~)  
  > Hot. Very, very warm. Don't touch! Hot!

### L0556 — You Should Rest
- **error** spelling `teacher.segments[9].say` — unknown word "kwuh"  
  > Sound time! Q never goes alone. Q always brings U. Round your lips and say kwuh. Quick. Quiet. Quiz. Queen.
- **error** spelling `teacher.segments[9].subtitleEn` — unknown word "kwuh"  
  > Sound time! Q never goes alone. Q always brings U. Round your lips and say kwuh. Quick. Quiet. Quiz. Queen.

### L0557 — Game Rules
- **error** spelling `teacher.segments[9].say` — unknown word "kwuh"  
  > Sound time! Q and U again, kwuh. Round your lips. Question. Quilt. Quit. Quack.
- **error** spelling `teacher.segments[9].subtitleEn` — unknown word "kwuh"  
  > Sound time! Q and U again, kwuh. Round your lips. Question. Quilt. Quit. Quack.

### L0558 — It's Your Turn
- **error** spelling `teacher.segments[9].say` — unknown word "skwuh"  
  > Sound time! S plus Q U makes skwuh. Smile, then round your lips. Square. Squeeze. Squid. Squash.
- **error** spelling `teacher.segments[9].subtitleEn` — unknown word "skwuh"  
  > Sound time! S plus Q U makes skwuh. Smile, then round your lips. Square. Squeeze. Squid. Squash.
- **info** lets-overuse `(lesson)` — 5 "Let's" in one lesson (aim ≤ 3)

### L0559 — That's Not Fair!
- **error** spelling `teacher.segments[9].say` — unknown word "kwuh"  
  > Sound time! Q U can hide in the middle of a word, kwuh. Liquid. Equal. And S Q U, skwuh. Squeak. Squirrel.
- **error** spelling `teacher.segments[9].say` — unknown word "skwuh"  
  > Sound time! Q U can hide in the middle of a word, kwuh. Liquid. Equal. And S Q U, skwuh. Squeak. Squirrel.
- **error** spelling `teacher.segments[9].subtitleEn` — unknown word "kwuh"  
  > Sound time! Q U can hide in the middle of a word, kwuh. Liquid. Equal. And S Q U, skwuh. Squeak. Squirrel.
- **error** spelling `teacher.segments[9].subtitleEn` — unknown word "skwuh"  
  > Sound time! Q U can hide in the middle of a word, kwuh. Liquid. Equal. And S Q U, skwuh. Squeak. Squirrel.
- **info** lets-overuse `(lesson)` — 13 "Let's" in one lesson (aim ≤ 3)

### L0560 — Our Original Game
- **error** spelling `teacher.segments[9].say` — unknown word "kwuh"  
  > Sound review! Q always brings U. Q U says kwuh. Quiz. Question. Add S, and it says skwuh. Square. Squeeze.
- **error** spelling `teacher.segments[9].say` — unknown word "skwuh"  
  > Sound review! Q always brings U. Q U says kwuh. Quiz. Question. Add S, and it says skwuh. Square. Squeeze.
- **error** spelling `teacher.segments[9].subtitleEn` — unknown word "kwuh"  
  > Sound review! Q always brings U. Q U says kwuh. Quiz. Question. Add S, and it says skwuh. Square. Squeeze.
- **error** spelling `teacher.segments[9].subtitleEn` — unknown word "skwuh"  
  > Sound review! Q always brings U. Q U says kwuh. Quiz. Question. Add S, and it says skwuh. Square. Squeeze.
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0566 — Squeeze, Turn, Pull
- **error** spelling `teacher.segments[9].say` — unknown word "skwuh"  
  > Sound review! S Q U says skwuh, squeeze. R E means again, rewind. In wrench, the W is silent. Shh!
- **error** spelling `teacher.segments[9].subtitleEn` — unknown word "skwuh"  
  > Sound review! S Q U says skwuh, squeeze. R E means again, rewind. In wrench, the W is silent. Shh!

### L0568 — How-To Card
- **error** spelling `teacher.segments[9].say` — unknown word "kwuh"  
  > Sound review! Reuse, R E again. Stapler, E R at the end. Thumb, the B is silent. Quick, Q U says kwuh.
- **error** spelling `teacher.segments[9].subtitleEn` — unknown word "kwuh"  
  > Sound review! Reuse, R E again. Stapler, E R at the end. Thumb, the B is silent. Quick, Q U says kwuh.
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0570 — World 19 Grand Review
- **error** spelling `teacher.segments[9].say` — unknown word "kwuh"  
  > Final sound review! Remake, R E. Inventor, O R. Whistle, the T is silent. Question, Q U says kwuh.
- **error** spelling `teacher.segments[9].subtitleEn` — unknown word "kwuh"  
  > Final sound review! Remake, R E. Inventor, O R. Whistle, the T is silent. Question, Q U says kwuh.

### L0577 — Color Festival
- **info** uk-word `teacherScript` — "sweets" → candy (sweets is OK for 'sweet things')  
  > Hello, everyone! The island has a small festival museum. Let's learn about festivals around the world. Look at this picture. It's a color f…

### L0579 — Winter Lights
- **info** contraction `conversation.aiTask.starterEn` — "What is" → "what's"?

### L0581 — Welcome to My House
- **info** please-command `conversation.lines[2].en` — "Please take off your shoes here." → Can you ~? / Let's ~. / plain imperative  
  > My aunt says, make yourself at home. Please take off your shoes here.

### L0582 — Would You Like Some Tea?
- **info** stiff-phrase `teacher.segments[4].say` — "Very, very" → OK in storytelling; don't overuse (really ~ / so ~)  
  > Delicious. Very, very good to eat. Yum! Delicious.
- **info** stiff-phrase `teacher.segments[4].subtitleEn` — "Very, very" → OK in storytelling; don't overuse (really ~ / so ~)  
  > Delicious. Very, very good to eat. Yum! Delicious.

### L0583 — Thank You for Having Me
- **info** stiff-phrase `teacher.segments[3].say` — "Very, very" → OK in storytelling; don't overuse (really ~ / so ~)  
  > Great. Very, very good! Thumbs up! Great.
- **info** stiff-phrase `teacher.segments[3].subtitleEn` — "Very, very" → OK in storytelling; don't overuse (really ~ / so ~)  
  > Great. Very, very good! Thumbs up! Great.

### L0600 — World 20 Grand Festival
- **info** please-command `conversation.lines[2].en` — "Please clap with us!" → Can you ~? / Let's ~. / plain imperative  
  > Next, we're going to sing a song. Please clap with us!

### L0601 — The Tower of Messages
- **info** stiff-phrase `teacher.segments[6].say` — "Very, very" → OK in storytelling; don't overuse (really ~ / so ~)  
  > Far away. Not near. Over the sea. Very, very far. Far away!
- **info** stiff-phrase `teacher.segments[6].subtitleEn` — "Very, very" → OK in storytelling; don't overuse (really ~ / so ~)  
  > Far away. Not near. Over the sea. Very, very far. Far away!
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0623 — Best Wishes
- **warn** punctuation `school.expressions[0].en` — missing end mark (. ! ?)  
  > See you soon. Best wishes, Riko
- **warn** punctuation `school.expressions[2].en` — missing end mark (. ! ?)  
  > Love, Kiko

### L0636 — The Main Character
- **info** stiff-phrase `teacher.segments[5].say` — "Very, very" → OK in storytelling; don't overuse (really ~ / so ~)  
  > Mountain. Very, very high land. Up, up, to the top! Mountain!
- **info** stiff-phrase `teacher.segments[5].subtitleEn` — "Very, very" → OK in storytelling; don't overuse (really ~ / so ~)  
  > Mountain. Very, very high land. Up, up, to the top! Mountain!

### L0644 — What Happened Next?
- **warn** stiff-phrase `conversation.lines[6].en` — "that's all for today" → That's it for today! / Great job today!  
  > He opened it very slowly. But that's all for today!
- **warn** stiff-phrase `teacher.segments[7].say` — "that's all for today" → That's it for today! / Great job today!  
  > Riko leans in. Can you tell me more? I say, The door was very small, and the cat was waiting there. Haru asks, And then? He opened it very …
- **warn** stiff-phrase `teacher.segments[7].subtitleEn` — "that's all for today" → That's it for today! / Great job today!  
  > Riko leans in. Can you tell me more? I say, The door was very small, and the cat was waiting there. Haru asks, And then? He opened it very …
- **warn** stiff-phrase `teacher.segments[7].slide.items[3]` — "that's all for today" → That's it for today! / Great job today!  
  > He opened it very slowly. But that's all for today!
- **warn** stiff-phrase `teacher.segments[18].say` — "That's all for today" → That's it for today! / Great job today!  
  > Quiz time! Your friend tells a story. You want more details. What do you say? A, Can you tell me more? B, That's all for today. Think!
- **warn** stiff-phrase `teacher.segments[18].subtitleEn` — "That's all for today" → That's it for today! / Great job today!  
  > Quiz time! Your friend tells a story. You want more details. What do you say? A, Can you tell me more? B, That's all for today. Think!

### L0651 — "Help!" Shouted the Boy
- **info** stiff-phrase `teacher.segments[2].say` — "very, very" → OK in storytelling; don't overuse (really ~ / so ~)  
  > Shout. Say it very, very loud. Hands around your mouth. Hey! Shout!
- **info** stiff-phrase `teacher.segments[2].subtitleEn` — "very, very" → OK in storytelling; don't overuse (really ~ / so ~)  
  > Shout. Say it very, very loud. Hands around your mouth. Hey! Shout!

### L0661 — The Green Laboratory
- **info** contraction `conversation.lines[4].en` — "do not" → "don't"?
- **info** lets-overuse `(lesson)` — 5 "Let's" in one lesson (aim ≤ 3)

### L0663 — Look Through the Microscope
- **info** stiff-phrase `teacher.segments[2].say` — "Very, very" → OK in storytelling; don't overuse (really ~ / so ~)  
  > Tiny. Very, very small. Smaller than an ant! Tiny!
- **info** stiff-phrase `teacher.segments[2].subtitleEn` — "Very, very" → OK in storytelling; don't overuse (really ~ / so ~)  
  > Tiny. Very, very small. Smaller than an ant! Tiny!

### L0665 — My Lab Notebook
- **info** stiff-phrase `teacher.segments[2].say` — "very, very" → OK in storytelling; don't overuse (really ~ / so ~)  
  > Observe. Look very, very carefully. Hmm! Observe!
- **info** stiff-phrase `teacher.segments[2].subtitleEn` — "very, very" → OK in storytelling; don't overuse (really ~ / so ~)  
  > Observe. Look very, very carefully. Hmm! Observe!
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0669 — Why Did It Happen?
- **info** stiff-phrase `teacherScript` — "very, very" → OK in storytelling; don't overuse (really ~ / so ~)  
  > Hello, everyone! Last time, the egg floated in salt water. But why did it happen? Scientists always ask why. Dr. Moss has two cups of water…
- **info** stiff-phrase `teacher.segments[5].say` — "very, very" → OK in storytelling; don't overuse (really ~ / so ~)  
  > The Dead Sea. A real lake with very, very salty water. People float there easily! The Dead Sea!
- **info** stiff-phrase `teacher.segments[5].subtitleEn` — "very, very" → OK in storytelling; don't overuse (really ~ / so ~)  
  > The Dead Sea. A real lake with very, very salty water. People float there easily! The Dead Sea!

### L0672 — When Water Freezes
- **error** spelling `teacher.segments[10].say` — unknown word "ick"  
  > A tip. The part just before the ick ending is strong. Scientific. Energetic. Stamp on the strong part. Scientist. Scientific. Energy. Energ…
- **error** spelling `teacher.segments[10].subtitleEn` — unknown word "ick"  
  > A tip. The part just before the ick ending is strong. Scientific. Energetic. Stamp on the strong part. Scientist. Scientific. Energy. Energ…

### L0677 — Paper Is Made from Trees
- **info** contraction `conversation.lines[3].en` — "What is" → "what's"?
- **info** lets-overuse `(lesson)` — 6 "Let's" in one lesson (aim ≤ 3)

### L0680 — What Is It Made Of?
- **info** contraction `conversation.lines[1].en` — "What is" → "what's"?

### L0706 — What a View!
- **info** stiff-phrase `teacher.segments[3].say` — "Very, very" → OK in storytelling; don't overuse (really ~ / so ~)  
  > Mountain. Very, very tall land. Up, up, up to the top! Mountain!
- **info** stiff-phrase `teacher.segments[3].subtitleEn` — "Very, very" → OK in storytelling; don't overuse (really ~ / so ~)  
  > Mountain. Very, very tall land. Up, up, up to the top! Mountain!
- **info** lets-overuse `(lesson)` — 6 "Let's" in one lesson (aim ≤ 3)

### L0708 — Is This Seat Taken?
- **info** please-command `conversation.lines[2].en` — "Please sit down." → Can you ~? / Let's ~. / plain imperative  
  > No, it isn't! Sorry, that's my bag. Please sit down.

### L0714 — It's Impossible!
- **warn** sentence-length `conversation.lines[0].en` — 16 words > 15 (stage 3): "I want to go to the museum, the tower, the garden, the palace and the market!"  
  > I want to go to the museum, the tower, the garden, the palace and the market!
- **info** lets-overuse `(lesson)` — 5 "Let's" in one lesson (aim ≤ 3)

### L0717 — Souvenir Shopping
- **info** uk-word `teacherScript` — "sweets" → candy (sweets is OK for 'sweet things')  
  > Hello, everyone! Before we leave Star Station, let's buy souvenirs. A souvenir is something you buy on a trip to remember it. Many people b…
- **info** uk-word `conversation.lines[3].en` — "sweets" → candy (sweets is OK for 'sweet things')  
  > I'll buy cloud cookies for my grandparents. They love sweets.
- **info** uk-word `conversation.rolePlay.turns[3].answers[1].reply.en` — "sweets" → candy (sweets is OK for 'sweet things')  
  > Good idea! She loves sweets!
- **info** uk-word `teacher.segments[7].slide.items[0]` — "sweets" → candy (sweets is OK for 'sweet things')  
  > I'll buy cloud cookies for my grandparents. They love sweets.

### L0727 — It Must Be a Key
- **info** contraction `conversation.lines[1].en` — "What is" → "what's"?
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0728 — It Can't Be a Ghost
- **info** stiff-phrase `teacher.segments[9].say` — "very, very" → OK in storytelling; don't overuse (really ~ / so ~)  
  > Sound time! More I, V, E words. Protect, protective. Mass, massive. Just add I, V, E. Massive means very, very big!
- **info** stiff-phrase `teacher.segments[9].subtitleEn` — "very, very" → OK in storytelling; don't overuse (really ~ / so ~)  
  > Sound time! More I, V, E words. Protect, protective. Mass, massive. Just add I, V, E. Massive means very, very big!

### L0738 — Huge, Tiny, Giant
- **info** stiff-phrase `teacherScript` — "very, very" → OK in storytelling; don't overuse (really ~ / so ~)  
  > Hello, everyone! Last time, we said, The more you take, the more you leave behind. Footsteps! The Riddle Door opened, and now we're in a ne…
- **info** stiff-phrase `teacher.segments[18].say` — "very, very" → OK in storytelling; don't overuse (really ~ / so ~)  
  > Quiz time! An ant is very, very small. An ant is A, huge. Or B, tiny. Think!
- **info** stiff-phrase `teacher.segments[18].subtitleEn` — "very, very" → OK in storytelling; don't overuse (really ~ / so ~)  
  > Quiz time! An ant is very, very small. An ant is A, huge. Or B, tiny. Think!
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0744 — The Answer Is…
- **warn** punctuation `title` — "…" → "..."  
  > The Answer Is…
- **warn** punctuation `teacher.segments[0].slide.items[0]` — "…" → "..."  
  > The Answer Is…

### L0751 — The Theater of Echoes
- **warn** punctuation `phonics.words[0]` — use one ! or ?  
  > Really?!
- **warn** punctuation `phonics.words[1]` — "…" → "..."  
  > Oh, really…
- **warn** punctuation `phonics.words[3]` — "…" → "..."  
  > Well, OK…
- **warn** punctuation `conversation.lines[1].en` — "…" → "..."  
  > It's a theater! Hello! … Did you hear that? The echo said hello, too.
- **warn** punctuation `conversation.lines[3].en` — use one ! or ?  
  > Really?! A show? Where do we sit?
- **warn** punctuation `teacher.segments[6].slide.items[0]` — "…" → "..."  
  > It's a theater! Hello! … Did you hear that? The echo said hello, too.
- **warn** punctuation `teacher.segments[7].subtitleEn` — use one ! or ?  
  > Riko jumps. Really?! Where do we sit? Mr. Hoot says, Sit in the front row. That's the first line of seats!
- **warn** punctuation `teacher.segments[7].slide.items[0]` — use one ! or ?  
  > Really?! A show? Where do we sit?
- **warn** punctuation `teacher.segments[9].subtitleEn` — use one ! or ?  
  > Sound time! Today, it's your voice! Really?! Up, up, up. I'm surprised! Oh, really... Down, down. I'm a little sad.
- **warn** punctuation `teacher.segments[9].slide.items[2]` — use one ! or ?  
  > Really?!
- **warn** punctuation `teacher.segments[9].slide.items[3]` — "…" → "..."  
  > Oh, really…
- **warn** punctuation `teacher.segments[10].subtitleEn` — use one ! or ?  
  > OK! Up and happy. Well, OK... Down and slow. Draw the arrow with your hand. Your turn! Really?! Oh, really... OK! Well, OK...
- **warn** punctuation `teacher.segments[10].slide.items[2]` — "…" → "..."  
  > Well, OK…
- **warn** punctuation `teacher.segments[10].slide.items[3]` — use one ! or ?  
  > Really?!
- **warn** punctuation `teacher.segments[10].slide.items[4]` — "…" → "..."  
  > Oh, really…
- **warn** punctuation `teacher.segments[18].subtitleEn` — use one ! or ?  
  > Quiz time! A friend says, We can watch a show! You're so happy. Which voice? A, Really?! going up. B, Oh, really... going down. Think!
- **warn** punctuation `teacher.segments[18].slide.items[0]` — use one ! or ?  
  > Really?!
- **warn** punctuation `teacher.segments[18].slide.items[1]` — "…" → "..."  
  > Oh, really…
- **warn** punctuation `teacher.segments[19].subtitleEn` — use one ! or ?  
  > It's A! Really?! Up, up, up! You sound so happy. Great listening!
- **warn** punctuation `teacher.segments[19].slide.items[0]` — use one ! or ?  
  > Really?!
- **warn** punctuation `teacher.segments[20].slide.items[2]` — use one ! or ?  
  > Really?!
- **info** lets-overuse `(lesson)` — 5 "Let's" in one lesson (aim ≤ 3)

### L0752 — I Enjoy Acting
- **warn** punctuation `phonics.words[1]` — "…" → "..."  
  > Yes… I think so.
- **warn** punctuation `phonics.words[3]` — "…" → "..."  
  > Thank you… goodbye.
- **warn** punctuation `teacher.segments[9].slide.items[3]` — "…" → "..."  
  > Yes… I think so.
- **warn** punctuation `teacher.segments[10].slide.items[3]` — "…" → "..."  
  > Thank you… goodbye.
- **info** lets-overuse `(lesson)` — 7 "Let's" in one lesson (aim ≤ 3)

### L0753 — I Want to Be the Dragon
- **warn** punctuation `phonics.words[1]` — "…" → "..."  
  > Oh no… I forgot my lines.
- **warn** punctuation `phonics.words[3]` — "…" → "..."  
  > I'm so sleepy…
- **warn** punctuation `teacher.segments[9].slide.items[3]` — "…" → "..."  
  > Oh no… I forgot my lines.
- **warn** punctuation `teacher.segments[10].slide.items[2]` — "…" → "..."  
  > I'm so sleepy…
- **warn** punctuation `teacher.segments[18].slide.items[1]` — "…" → "..."  
  > Oh no… I forgot my lines.
- **warn** punctuation `teacher.segments[19].slide.items[0]` — "…" → "..."  
  > Oh no… I forgot my lines.
- **info** stiff-phrase `conversation.rolePlay.turns[4].answers[2].reply.en` — "Do your best" → You can do it! (Do your best is OK)  
  > OK! Do your best!
- **info** lets-overuse `(lesson)` — 6 "Let's" in one lesson (aim ≤ 3)

### L0754 — Audition Day
- **warn** punctuation `phonics.words[2]` — "…" → "..."  
  > I can't do it…
- **warn** punctuation `phonics.words[3]` — "…" → "..."  
  > It's raining again…
- **warn** punctuation `teacher.segments[9].slide.items[5]` — "…" → "..."  
  > I can't do it…
- **warn** punctuation `teacher.segments[9].slide.items[6]` — "…" → "..."  
  > It's raining again…
- **warn** punctuation `teacher.segments[10].slide.items[2]` — "…" → "..."  
  > I can't do it…
- **warn** punctuation `teacher.segments[10].slide.items[3]` — "…" → "..."  
  > It's raining again…

### L0755 — Who Plays Which Role?
- **warn** punctuation `phonics.words[0]` — use one ! or ?  
  > Really?!
- **warn** punctuation `phonics.words[1]` — "…" → "..."  
  > Oh, really…
- **warn** punctuation `phonics.words[3]` — "…" → "..."  
  > Oh no… I forgot my lines.
- **warn** punctuation `conversation.lines[1].en` — use one ! or ?  
  > Really?! Riko plays the princess. That's me!
- **warn** punctuation `conversation.lines[3].en` — "…" → "..."  
  > Oh, really… Who plays the knight? … Oh, I do!
- **warn** punctuation `teacher.segments[6].subtitleEn` — use one ! or ?  
  > Riko reads the list. Really?! Riko plays the princess. That's me! Birimo shouts, And Birimo plays the dragon! I can't wait!
- **warn** punctuation `teacher.segments[6].slide.items[0]` — use one ! or ?  
  > Really?! Riko plays the princess. That's me!
- **warn** punctuation `teacher.segments[7].slide.items[0]` — "…" → "..."  
  > Oh, really… Who plays the knight? … Oh, I do!
- **warn** punctuation `teacher.segments[9].subtitleEn` — use one ! or ?  
  > Sound review! Our feeling voices. Really?! Up, surprised. Oh, really... Down, a little sad. I can't wait! Up, so happy!
- **warn** punctuation `teacher.segments[9].slide.items[3]` — use one ! or ?  
  > Really?!
- **warn** punctuation `teacher.segments[9].slide.items[4]` — "…" → "..."  
  > Oh, really…
- **warn** punctuation `teacher.segments[10].subtitleEn` — use one ! or ?  
  > And, Oh no... I forgot my lines. Down and soft. Now you be the actor! Really?! Oh, really... I can't wait! Oh no... I forgot my lines.
- **warn** punctuation `teacher.segments[10].slide.items[1]` — use one ! or ?  
  > Really?!
- **warn** punctuation `teacher.segments[10].slide.items[2]` — "…" → "..."  
  > Oh, really…
- **warn** punctuation `teacher.segments[10].slide.items[4]` — "…" → "..."  
  > Oh no… I forgot my lines.
- **info** lets-overuse `(lesson)` — 5 "Let's" in one lesson (aim ≤ 3)

### L0756 — I'm Nervous
- **warn** punctuation `conversation.lines[3].en` — "…" → "..."  
  > OK. Who is that? Is it the dragon? … I did it!
- **info** stiff-phrase `teacherScript` — "do your best" → You can do it! (Do your best is OK)  
  > Hello, everyone! Last time, we said, Riko plays the princess. Birimo plays the dragon. Today is our first practice. Riko holds the script. …
- **info** lets-overuse `(lesson)` — 7 "Let's" in one lesson (aim ≤ 3)

### L0758 — Bored or Boring?
- **info** stiff-phrase `teacher.segments[18].say` — "very, very" → OK in storytelling; don't overuse (really ~ / so ~)  
  > Quiz! The king's speech is very, very long. A, The speech is boring. B, The speech is bored. Think!
- **info** stiff-phrase `teacher.segments[18].subtitleEn` — "very, very" → OK in storytelling; don't overuse (really ~ / so ~)  
  > Quiz! The king's speech is very, very long. A, The speech is boring. B, The speech is bored. Think!
- **info** lets-overuse `(lesson)` — 8 "Let's" in one lesson (aim ≤ 3)

### L0759 — How Do You Feel Now?
- **warn** punctuation `conversation.lines[5].en` — use one ! or ?  
  > Really?! Maybe the echoes are coming back!

### L0760 — Feelings Charades
- **warn** punctuation `conversation.lines[3].en` — "…" → "..."  
  > Now Birimo. Hmm… you look bored.
- **warn** punctuation `teacher.segments[7].slide.items[0]` — "…" → "..."  
  > Now Birimo. Hmm… you look bored.

### L0761 — I Decided to Write a Play
- **warn** punctuation `teacher.segments[5].subtitleEn` — "…" → "..."  
  > Narrator. The narrator tells the story. Once upon a time… Narrator!
- **info** lets-overuse `(lesson)` — 9 "Let's" in one lesson (aim ≤ 3)

### L0762 — Suddenly…
- **warn** punctuation `title` — "…" → "..."  
  > Suddenly…
- **warn** punctuation `teacher.segments[0].subtitleEn` — "…" → "..."  
  > Hi, story makers! Last time, we decided to write our own play. Today, our story needs a big surprise. Shh… are you ready?
- **warn** punctuation `teacher.segments[0].slide.items[0]` — "…" → "..."  
  > Suddenly…
- **warn** punctuation `teacher.segments[2].subtitleEn` — "…" → "..."  
  > Suddenly. All at once, with no warning. I'm walking, walking… boom! Suddenly!
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0763 — Luckily…
- **warn** punctuation `title` — "…" → "..."  
  > Luckily…
- **warn** punctuation `phonics.words[0]` — "…" → "..."  
  > "I'm… I'm scared," whispered the princess.
- **warn** punctuation `phonics.words[1]` — "…" → "..."  
  > "Wait… what's that sound?" asked the knight.
- **warn** punctuation `phonics.words[2]` — "…" → "..."  
  > "The door is… locked!" said the bird.
- **warn** punctuation `conversation.lines[0].en` — "…" → "..."  
  > The princess is in the dark. I'm… I'm scared!
- **warn** punctuation `conversation.lines[4].en` — "…" → "..."  
  > Wait… what's that sound? Tweet, tweet! It's the bird!
- **warn** punctuation `teacher.segments[0].slide.items[0]` — "…" → "..."  
  > Luckily…
- **warn** punctuation `teacher.segments[6].subtitleEn` — "…" → "..."  
  > Riko says in a tiny voice, The princess is in the dark. I'm… I'm scared! Kiko says, Luckily, a little bird helped them. That's me!
- **warn** punctuation `teacher.segments[6].slide.items[0]` — "…" → "..."  
  > The princess is in the dark. I'm… I'm scared!
- **warn** punctuation `teacher.segments[7].subtitleEn` — "…" → "..."  
  > Haru asks, How did the bird help them? Kiko says, The bird found the key and brought a light. Birimo says, Wait… what's that sound? Tweet, …
- **warn** punctuation `teacher.segments[7].slide.items[2]` — "…" → "..."  
  > Wait… what's that sound? Tweet, tweet! It's the bird!
- **warn** punctuation `teacher.segments[9].subtitleEn` — "…" → "..."  
  > Sound time! See these three dots? They mean wait. A longer pause. Listen. I'm… I'm scared, whispered the princess. Wait… what's that sound?
- **warn** punctuation `teacher.segments[9].slide.items[4]` — "…" → "..."  
  > "I'm… I'm scared," whispered the princess.
- **warn** punctuation `teacher.segments[9].slide.items[5]` — "…" → "..."  
  > "Wait… what's that sound?" asked the knight.
- **warn** punctuation `teacher.segments[10].subtitleEn` — "…" → "..."  
  > A comma is a short pause. Three dots are a long pause. Your turn! The door is… locked! said the bird. Luckily, I have a key, said the bird.
- **warn** punctuation `teacher.segments[10].slide.items[2]` — "…" → "..."  
  > "The door is… locked!" said the bird.
- **warn** punctuation `teacher.segments[19].subtitleEn` — "…" → "..."  
  > It's B! Three dots. Wait… what's that sound? You've got it!
- **warn** punctuation `teacher.segments[19].slide.items[1]` — "…" → "..."  
  > "Wait… what's that sound?" asked the knight.
- **warn** punctuation `teacher.segments[20].slide.items[2]` — "…" → "..."  
  > "Wait… what's that sound?" asked the knight.
- **info** stiff-phrase `teacher.segments[3].say` — "very, very" → OK in storytelling; don't overuse (really ~ / so ~)  
  > Whisper. Speak very, very quietly. Like this. Hello, friends. Whisper!
- **info** stiff-phrase `teacher.segments[3].subtitleEn` — "very, very" → OK in storytelling; don't overuse (really ~ / so ~)  
  > Whisper. Speak very, very quietly. Like this. Hello, friends. Whisper!

### L0764 — They Tried to Escape
- **warn** punctuation `phonics.words[2]` — "…" → "..."  
  > "Oh… thank you," said the dragon.
- **warn** punctuation `conversation.lines[4].en` — "…" → "..."  
  > Oh… you were lonely? Then come with us!
- **warn** punctuation `teacher.segments[7].subtitleEn` — "…" → "..."  
  > Kiko says, Click! The gate is open. Then Birimo, the dragon, says softly, Please stay. I took the music box because I was lonely. Riko says…
- **warn** punctuation `teacher.segments[7].slide.items[1]` — "…" → "..."  
  > Oh… you were lonely? Then come with us!
- **warn** punctuation `teacher.segments[10].subtitleEn` — "…" → "..."  
  > Three dots, a long pause. Oh… thank you, said the dragon. Said comes first? The comma goes before the quotation marks. The dragon said, Ple…
- **warn** punctuation `teacher.segments[10].slide.items[4]` — "…" → "..."  
  > "Oh… thank you," said the dragon.
- **info** lets-overuse `(lesson)` — 5 "Let's" in one lesson (aim ≤ 3)

### L0765 — Our Story Outline
- **warn** punctuation `phonics.words[2]` — "…" → "..."  
  > "The door is… locked!" said the bird.
- **warn** punctuation `teacher.segments[2].subtitleEn` — "…" → "..."  
  > Beginning. The start. The first part. Once upon a time… Beginning!
- **warn** punctuation `teacher.segments[9].subtitleEn` — "…" → "..."  
  > Sound time! Let's review our marks. Help! shouted the princess. Strong feeling! Let's write a play, said Riko. Short pause. The door is… lo…
- **warn** punctuation `teacher.segments[9].slide.items[5]` — "…" → "..."  
  > "The door is… locked!" said the bird.

### L0766 — Say It with Feeling
- **warn** punctuation `conversation.lines[4].en` — "…" → "..."  
  > Listen! The echo said, “Free… free…” It's a little louder now!
- **warn** punctuation `teacher.segments[7].subtitleEn` — "…" → "..."  
  > Kiko says, She feels really happy. She was in the dark tower for a long time! Riko tries again. I'm free! I'm free! Listen. The echo says, …
- **warn** punctuation `teacher.segments[7].slide.items[2]` — "…" → "..."  
  > Listen! The echo said, “Free… free…” It's a little louder now!
- **warn** punctuation `teacher.segments[11].subtitleEn` — "…" → "..."  
  > Let's move! Say, I'm free! Jump up high. Now, say it again in a sad voice. I'm free… Oh.
- **warn** punctuation `teacher.segments[12].subtitleEn` — use one ! or ?  
  > Say it in a surprised voice. I'm free?! Now, put your hand on your heart.
- **info** lets-overuse `(lesson)` — 6 "Let's" in one lesson (aim ≤ 3)

### L0767 — Speak Louder, Please
- **warn** punctuation `tpr[3].en` — "…" → "..."  
  > Now say it slowly. Hel… lo…
- **warn** punctuation `teacher.segments[4].subtitleEn` — "…" → "..."  
  > Slowly. Not fast. Like a turtle. Walk… slowly. Slowly!
- **warn** punctuation `teacher.segments[12].slide.items[1]` — "…" → "..."  
  > Now say it slowly. Hel… lo…
- **warn** punctuation `teacher.segments[13].slide.items[3]` — "…" → "..."  
  > Now say it slowly. Hel… lo…
- **info** stiff-phrase `teacher.segments[18].say` — "very, very" → OK in storytelling; don't overuse (really ~ / so ~)  
  > Quiz time! Your friend talks very, very fast. What do you say? A, Speak louder, please. B, Speak more slowly. Think!
- **info** stiff-phrase `teacher.segments[18].subtitleEn` — "very, very" → OK in storytelling; don't overuse (really ~ / so ~)  
  > Quiz time! Your friend talks very, very fast. What do you say? A, Speak louder, please. B, Speak more slowly. Think!

### L0768 — Which Word Is Important?
- **warn** punctuation `conversation.lines[4].en` — "…" → "..."  
  > I ate MY cake! The strawberry one. But… I ate the LAST cookie, too.
- **warn** punctuation `teacher.segments[7].subtitleEn` — "…" → "..."  
  > Riko says, Which word is important? YOUR is important. Kiko asks, So whose cake did you eat? Birimo says, I ate MY cake! But… I ate the LAS…
- **warn** punctuation `teacher.segments[7].slide.items[2]` — "…" → "..."  
  > I ate MY cake! The strawberry one. But… I ate the LAST cookie, too.
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0769 — Stage Directions
- **warn** punctuation `conversation.lines[2].en` — "…" → "..."  
  > OK. I'm walking to the center… and I'm looking up. The dragon must be up there!
- **warn** punctuation `teacher.segments[7].subtitleEn` — "…" → "..."  
  > Haru says, OK. I'm walking to the center… and I'm looking up. The dragon must be up there! Birimo says, Haru, you exit to the right. Not th…
- **warn** punctuation `teacher.segments[7].slide.items[0]` — "…" → "..."  
  > OK. I'm walking to the center… and I'm looking up. The dragon must be up there!
- **warn** punctuation `teacher.segments[12].subtitleEn` — "…" → "..."  
  > Kneel down slowly. Slowly… Now stand up, and exit to the right.
- **info** lets-overuse `(lesson)` — 8 "Let's" in one lesson (aim ≤ 3)

### L0770 — Scene Practice
- **warn** punctuation `phonics.words[3]` — "…" → "..."  
  > "Oh… thank you," said the dragon.
- **warn** punctuation `conversation.lines[2].en` — "…" → "..."  
  > Oh… thank you.
- **warn** punctuation `conversation.lines[5].en` — "…" → "..."  
  > Listen! The echoes said, “Friend… friend…” They're getting louder!
- **warn** punctuation `teacher.segments[6].subtitleEn` — "…" → "..."  
  > Knock, knock. Birimo, the friendly dragon, says, Someone is knocking. Who's there? Riko says, It's me, your friend! We brought the music bo…
- **warn** punctuation `teacher.segments[6].slide.items[2]` — "…" → "..."  
  > Oh… thank you.
- **warn** punctuation `teacher.segments[10].subtitleEn` — "…" → "..."  
  > Now, the marks. Who's there? asked the dragon. The question mark goes inside. Oh… thank you, said the dragon. A long pause. Your turn!
- **warn** punctuation `teacher.segments[10].slide.items[5]` — "…" → "..."  
  > "Oh… thank you," said the dragon.
- **info** lets-overuse `(lesson)` — 8 "Let's" in one lesson (aim ≤ 3)

### L0774 — Showtime!
- **warn** punctuation `conversation.lines[4].en` — "…" → "..."  
  > I'm playing the dragon. Oh… please stay. I was so lonely.
- **warn** punctuation `teacher.segments[11].subtitleEn` — "…" → "..."  
  > Roar like a lonely dragon. Roar… so sad. Now bow to the audience. Thank you!

### L0775 — You Were Amazing!
- **warn** punctuation `conversation.lines[3].en` — use one ! or ?  
  > Really?! Thank you so much! I was a little scared.
- **warn** punctuation `teacher.segments[7].subtitleEn` — use one ! or ?  
  > Haru says, Birimo, your roar was so loud! My favorite part was the dark scene. Birimo jumps. Really?! Thank you so much! Tip: say one speci…
- **warn** punctuation `teacher.segments[7].slide.items[1]` — use one ! or ?  
  > Really?! Thank you so much! I was a little scared.
- **info** stiff-phrase `teacher.segments[2].say` — "Very, very" → OK in storytelling; don't overuse (really ~ / so ~)  
  > Amazing. Very, very good! Wow! It surprises you. Amazing!
- **info** stiff-phrase `teacher.segments[2].subtitleEn` — "Very, very" → OK in storytelling; don't overuse (really ~ / so ~)  
  > Amazing. Very, very good! Wow! It surprises you. Amazing!

### L0776 — Review the Play
- **warn** punctuation `phonics.words[0]` — use one ! or ?  
  > Really?!
- **warn** punctuation `teacher.segments[7].subtitleEn` — "…" → "..."  
  > Kiko says, Next time, we should speak more slowly. The point? Say the good part first. Then say, Next time, we should… Kind and helpful!
- **warn** punctuation `teacher.segments[8].subtitleEn` — use one ! or ?  
  > Sound review! Voice up for surprise. Really?! Can you OPEN the door? Make OPEN strong! And R. Riko rolls a round red rug.
- **warn** punctuation `teacher.segments[8].slide.items[1]` — use one ! or ?  
  > Really?!
- **info** lets-overuse `(lesson)` — 5 "Let's" in one lesson (aim ≤ 3)

### L0777 — My Short Script
- **warn** punctuation `teacher.segments[3].subtitleEn` — "…" → "..."  
  > Narrator. The storyteller. Once upon a time… Narrator!
- **warn** punctuation `teacher.segments[10].subtitleEn` — "…" → "..."  
  > Let's move! Pick up your pencil. Now write the narrator's line. One day…
- **warn** punctuation `teacher.segments[18].subtitleEn` — "…" → "..."  
  > It's A! The narrator tells the story. Hats can't talk… unless they're magic! Great job!

### L0778 — Story Circle
- **warn** punctuation `school.expressions[1].en` — "…" → "..."  
  > Once… upon… a… time…
- **warn** punctuation `school.expressions[1].en` — missing end mark (. ! ?)  
  > Once… upon… a… time…
- **warn** punctuation `phonics.words[0]` — "…" → "..."  
  > Well, OK…
- **warn** punctuation `phonics.words[2]` — "…" → "..."  
  > "Wait… what's that sound?" asked the knight.
- **warn** punctuation `conversation.lines[0].en` — "…" → "..."  
  > Let's make a story one word at a time. I'll start. Once…
- **warn** punctuation `conversation.lines[0].en` — missing end mark (. ! ?)  
  > Let's make a story one word at a time. I'll start. Once…
- **warn** punctuation `conversation.lines[1].en` — "…" → "..."  
  > upon…
- **warn** punctuation `conversation.lines[1].en` — missing end mark (. ! ?)  
  > upon…
- **warn** capitalization `conversation.lines[1].en` — sentence starts lowercase  
  > upon…
- **warn** punctuation `conversation.lines[2].en` — "…" → "..."  
  > a…
- **warn** punctuation `conversation.lines[2].en` — missing end mark (. ! ?)  
  > a…
- **warn** capitalization `conversation.lines[2].en` — sentence starts lowercase  
  > a…
- **warn** punctuation `conversation.lines[3].en` — "…" → "..."  
  > time… It's your turn, Birimo!
- **warn** capitalization `conversation.lines[3].en` — sentence starts lowercase  
  > time… It's your turn, Birimo!
- **warn** punctuation `conversation.lines[4].en` — "…" → "..."  
  > OK. Dragon! A dragon ate a… banana!
- **warn** punctuation `conversation.aiTask.targetExpressions[1]` — "…" → "..."  
  > Once… upon… a… time…
- **warn** punctuation `teacher.segments[6].subtitleEn` — "…" → "..."  
  > I start. Let's make a story one word at a time. Once… Haru says, upon… Riko says, a… Kiko says, time… It's your turn, Birimo!
- **warn** punctuation `teacher.segments[6].slide.items[0]` — "…" → "..."  
  > Let's make a story one word at a time. I'll start. Once…
- **warn** punctuation `teacher.segments[6].slide.items[1]` — "…" → "..."  
  > Once… upon… a… time…
- **warn** punctuation `teacher.segments[6].slide.items[2]` — "…" → "..."  
  > time… It's your turn, Birimo!
- **warn** punctuation `teacher.segments[7].subtitleEn` — "…" → "..."  
  > Birimo says, OK. Dragon! A dragon ate a… banana! Haru laughs. That's silly! But it's fun. Let's keep going! Silly ideas are welcome here.
- **warn** punctuation `teacher.segments[7].slide.items[0]` — "…" → "..."  
  > OK. Dragon! A dragon ate a… banana!
- **warn** punctuation `teacher.segments[8].subtitleEn` — "…" → "..."  
  > Sound review! Voice down means not so happy. Well, OK… Dots mean a long pause. Wait… what's that sound? asked the knight. Spooky!
- **warn** punctuation `teacher.segments[8].slide.items[1]` — "…" → "..."  
  > Well, OK…
- **warn** punctuation `teacher.segments[8].slide.items[4]` — "…" → "..."  
  > "Wait… what's that sound?" asked the knight.
- **warn** punctuation `teacher.segments[14].subtitleEn` — "…" → "..."  
  > Once… upon… a… time…
- **warn** punctuation `teacher.segments[14].slide.items[0]` — "…" → "..."  
  > Once… upon… a… time…
- **warn** punctuation `teacher.segments[16].subtitleEn` — "…" → "..."  
  > Your turn! Once upon a time, a dragon ate a… What? Say one silly word!
- **warn** punctuation `teacher.segments[19].slide.items[1]` — "…" → "..."  
  > Once… upon… a… time…
- **info** lets-overuse `(lesson)` — 9 "Let's" in one lesson (aim ≤ 3)

### L0779 — Theater of Echoes Review
- **warn** punctuation `teacher.segments[3].subtitleEn` — "…" → "..."  
  > Decide. You think, then you choose. Hmm… this one! Decide!

### L0780 — World 26 Grand Review
- **warn** punctuation `conversation.lines[2].en` — "…" → "..."  
  > Listen! The theater is saying it, too. Play… play… play!
- **warn** punctuation `teacher.segments[4].subtitleEn` — "…" → "..."  
  > Echo. Your voice comes back. Hello… hello… hello! Echo!
- **warn** punctuation `teacher.segments[6].subtitleEn` — "…" → "..."  
  > The curtain closes. Haru steps out. Thank you for watching our play! Riko says, We hope you enjoyed it! Kiko says, Listen! The theater is s…
- **warn** punctuation `teacher.segments[6].slide.items[2]` — "…" → "..."  
  > Listen! The theater is saying it, too. Play… play… play!

### L0783 — My Stomach Hurts
- **warn** punctuation `conversation.lines[3].en` — "…" → "..."  
  > Five rice balls and three cakes! And some soup…
- **warn** punctuation `conversation.lines[3].en` — missing end mark (. ! ?)  
  > Five rice balls and three cakes! And some soup…
- **info** lets-overuse `(lesson)` — 5 "Let's" in one lesson (aim ≤ 3)

### L0784 — At the Clinic
- **warn** punctuation `conversation.lines[3].en` — "…" → "..."  
  > Ahhh…
- **warn** punctuation `conversation.lines[3].en` — missing end mark (. ! ?)  
  > Ahhh…
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0792 — Since I Was Five
- **warn** punctuation `conversation.lines[4].en` — "…" → "..."  
  > And I've cooked since… since I was hungry! So, forever!
- **warn** punctuation `teacher.segments[7].slide.items[2]` — "…" → "..."  
  > And I've cooked since… since I was hungry! So, forever!
- **info** lets-overuse `(lesson)` — 5 "Let's" in one lesson (aim ≤ 3)

### L0795 — My Long-Time Hobby
- **warn** stiff-phrase `conversation.aiTask.starterEn` — "What's your hobby" → What do you like to do for fun?  
  > Let's pretend I'm Toto. Welcome to Hobby Night! What's your hobby?
- **warn** stiff-phrase `conversation.rolePlay.turns[0].partner.en` — "What's your hobby" → What do you like to do for fun?  
  > Let's pretend I'm Toto. Welcome to Hobby Night! What's your hobby?

### L0796 — You Should Drink Water
- **warn** punctuation `conversation.lines[5].en` — "…" → "..."  
  > Good idea. Water, a hat, some shade… and one cookie!
- **info** lets-overuse `(lesson)` — 5 "Let's" in one lesson (aim ≤ 3)

### L0798 — Why Don't You Take a Break?
- **warn** punctuation `conversation.lines[3].en` — "…" → "..."  
  > But I'm not finished yet…
- **warn** punctuation `conversation.lines[3].en` — missing end mark (. ! ?)  
  > But I'm not finished yet…
- **warn** punctuation `teacher.segments[7].slide.items[0]` — "…" → "..."  
  > But I'm not finished yet…
- **info** lets-overuse `(lesson)` — 7 "Let's" in one lesson (aim ≤ 3)

### L0802 — Deep Breaths
- **warn** punctuation `conversation.lines[4].en` — "…" → "..."  
  > Ahh… I feel calm now. Thank you.
- **warn** punctuation `conversation.lines[5].en` — "…" → "..."  
  > Me too! But my nose smells cake. Breathe in… cake!
- **warn** punctuation `teacher.segments[7].slide.items[2]` — "…" → "..."  
  > Ahh… I feel calm now. Thank you.
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0805 — My Calm-Down Plan
- **warn** punctuation `conversation.lines[4].en` — "…" → "..."  
  > When I'm hungry, I… eat! Is that a calm-down plan?
- **warn** punctuation `teacher.segments[7].slide.items[1]` — "…" → "..."  
  > When I'm hungry, I… eat! Is that a calm-down plan?
- **info** lets-overuse `(lesson)` — 7 "Let's" in one lesson (aim ≤ 3)

### L0808 — A Letter of Advice
- **warn** punctuation `school.expressions[2].en` — missing end mark (. ! ?)  
  > Your friend, Kiko

### L0816 — It's a Kind of Rice Ball
- **warn** punctuation `conversation.lines[5].en` — "…" → "..."  
  > Mmm! One more… and one more… and one more!

### L0817 — It's Used for Wrapping
- **info** contraction `conversation.lines[0].en` — "What is" → "what's"?
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0821 — I Think… Because…
- **warn** punctuation `title` — "…" → "..."  
  > I Think… Because…
- **warn** punctuation `teacher.segments[0].slide.items[0]` — "…" → "..."  
  > I Think… Because…

### L0822 — In My Opinion
- **info** stiff-phrase `teacher.segments[5].say` — "Very, very" → OK in storytelling; don't overuse (really ~ / so ~)  
  > Delicious. Very, very tasty! Mmm, yum! Delicious!
- **info** stiff-phrase `teacher.segments[5].subtitleEn` — "Very, very" → OK in storytelling; don't overuse (really ~ / so ~)  
  > Delicious. Very, very tasty! Mmm, yum! Delicious!
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0824 — Two Reasons
- **warn** punctuation `conversation.lines[5].en` — "…" → "..."  
  > OK, I agree! Tomorrow, I'll walk… to the snack shop.
- **warn** punctuation `teacher.segments[7].subtitleEn` — "…" → "..."  
  > Birimo asks, Do you have another reason? Riko says, Yes. We can talk with friends on the way. Birimo says, OK, I agree! Tomorrow, I'll walk…
- **warn** punctuation `teacher.segments[7].slide.items[2]` — "…" → "..."  
  > OK, I agree! Tomorrow, I'll walk… to the snack shop.
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0825 — Opinion Corner
- **warn** punctuation `conversation.lines[4].en` — "…" → "..."  
  > My turn! I think snacks are important. First, they're tasty. Second… they're tasty!
- **warn** punctuation `teacher.segments[7].subtitleEn` — "…" → "..."  
  > Haru says, That's a good point! Kiko says, Thank you. Then Birimo says, I think snacks are important. First, they're tasty. Second… they're…
- **warn** punctuation `teacher.segments[7].slide.items[1]` — "…" → "..."  
  > My turn! I think snacks are important. First, they're tasty. Second… they're tasty!

### L0827 — A Gift from Japan
- **info** contraction `conversation.lines[1].en` — "What is" → "what's"?
- **info** lets-overuse `(lesson)` — 6 "Let's" in one lesson (aim ≤ 3)

### L0830 — Stage 3 Review: Explain and Advise
- **warn** punctuation `conversation.lines[5].en` — "…" → "..."  
  > OK! I'll practice for ten minutes every day… after snacks.

### L0832 — Things I Can Do Now
- **warn** punctuation `conversation.lines[3].en` — "…" → "..."  
  > I can tell stories in English. Once upon a time…
- **warn** punctuation `conversation.lines[3].en` — missing end mark (. ! ?)  
  > I can tell stories in English. Once upon a time…
- **info** lets-overuse `(lesson)` — 5 "Let's" in one lesson (aim ≤ 3)

### L0833 — A Speech About Friendship
- **warn** punctuation `conversation.lines[4].en` — "…" → "..."  
  > Jambo! Jambo! Wait… does it mean jam?

### L0834 — Rehearsal on the Bridge
- **warn** punctuation `conversation.lines[0].en` — "…" → "..."  
  > Hello, everyone. My speech is about… um… friendship.
- **info** lets-overuse `(lesson)` — 5 "Let's" in one lesson (aim ≤ 3)

### L0836 — Letters Across the Bridge
- **warn** punctuation `school.expressions[2].en` — missing end mark (. ! ?)  
  > Please write back soon. ― Your friend, Haru
- **info** please-command `conversation.lines[3].en` — "Please write back soon." → Can you ~? / Let's ~. / plain imperative  
  > Don't forget the ending. Please write back soon.

### L0842 — I Think So Because…
- **warn** punctuation `title` — "…" → "..."  
  > I Think So Because…
- **warn** punctuation `teacher.segments[0].slide.items[0]` — "…" → "..."  
  > I Think So Because…

### L0847 — I See Your Point, But…
- **warn** punctuation `title` — "…" → "..."  
  > I See Your Point, But…
- **warn** punctuation `teacher.segments[0].slide.items[0]` — "…" → "..."  
  > I See Your Point, But…
- **info** lets-overuse `(lesson)` — 7 "Let's" in one lesson (aim ≤ 3)

### L0857 — So You Mean…
- **warn** punctuation `title` — "…" → "..."  
  > So You Mean…
- **warn** punctuation `teacher.segments[0].slide.items[0]` — "…" → "..."  
  > So You Mean…

### L0859 — Good Question!
- **warn** punctuation `conversation.lines[6].en` — "…" → "..."  
  > Hmm, give me a second… Because the sea is very dark at night!
- **warn** punctuation `teacher.segments[7].slide.items[1]` — "…" → "..."  
  > Hmm, give me a second… Because the sea is very dark at night!
- **info** contraction `conversation.lines[0].en` — "What is" → "what's"?
- **info** contraction `conversation.aiTask.starterEn` — "What is" → "what's"?

### L0860 — Interview with Follow-Ups
- **warn** punctuation `conversation.lines[5].en` — "…" → "..."  
  > Anchor waits at the door for me every day. He loves bones… and cake!

### L0868 — My Opinion Paragraph
- **warn** punctuation `conversation.lines[4].en` — "…" → "..."  
  > I think we should eat cake every day. First, it's sweet. Second, it's… sweet!
- **warn** punctuation `teacher.segments[7].slide.items[0]` — "…" → "..."  
  > I think we should eat cake every day. First, it's sweet. Second, it's… sweet!

### L0874 — The Building Which Makes Energy
- **info** contraction `conversation.lines[0].en` — "What is" → "what's"?

### L0881 — What's the Problem?
- **error** spelling `teacher.segments[9].say` — unknown word "ick"  
  > Sound time! Words with the ick ending. The strong beat comes right before ick. Electric. Robotic.
- **error** spelling `teacher.segments[9].subtitleEn` — unknown word "ick"  
  > Sound time! Words with the ick ending. The strong beat comes right before ick. Electric. Robotic.
- **info** lets-overuse `(lesson)` — 7 "Let's" in one lesson (aim ≤ 3)

### L0882 — An Idea That Helps
- **error** spelling `teacher.segments[10].say` — unknown word "ick"  
  > Sound time! More words with the ick ending. The strong beat is right before ick. Magnetic. Electronic.
- **error** spelling `teacher.segments[10].subtitleEn` — unknown word "ick"  
  > Sound time! More words with the ick ending. The strong beat is right before ick. Magnetic. Electronic.
- **info** lets-overuse `(lesson)` — 9 "Let's" in one lesson (aim ≤ 3)

### L0883 — How Does It Work?
- **error** spelling `teacher.segments[9].say` — unknown word "ick"  
  > Sound time! The beat before ick is strong. The last ick is short and soft. Artistic. Athletic.
- **error** spelling `teacher.segments[9].subtitleEn` — unknown word "ick"  
  > Sound time! The beat before ick is strong. The last ick is short and soft. Artistic. Athletic.
- **info** lets-overuse `(lesson)` — 6 "Let's" in one lesson (aim ≤ 3)

### L0884 — Test and Improve
- **error** spelling `teacher.segments[10].say` — unknown word "ick"  
  > Sound time! More words with the ick ending. Find the strong beat before ick. Realistic. Historic.
- **error** spelling `teacher.segments[10].subtitleEn` — unknown word "ick"  
  > Sound time! More words with the ick ending. Find the strong beat before ick. Realistic. Historic.
- **info** lets-overuse `(lesson)` — 7 "Let's" in one lesson (aim ≤ 3)

### L0890 — Technology Talk
- **error** spelling `teacher.segments[9].say` — unknown word "ick"  
  > Sound time! Let's review. A, I. AI. Three D. 3D. Robotic. The strong beat comes just before the ick ending.
- **error** spelling `teacher.segments[9].subtitleEn` — unknown word "ick"  
  > Sound time! Let's review. A, I. AI. Three D. 3D. Robotic. The strong beat comes just before the ick ending.

### L0891 — In 2050…
- **warn** punctuation `title` — "…" → "..."  
  > In 2050…
- **warn** punctuation `teacher.segments[0].slide.items[0]` — "…" → "..."  
  > In 2050…
- **info** lets-overuse `(lesson)` — 6 "Let's" in one lesson (aim ≤ 3)

### L0895 — Future City Plan
- **error** spelling `teacher.segments[17].say` — unknown word "yoos"  
  > Quiz time! How do we read USB? A, Like one word, yoos-bub. B, One letter at a time. U, S, B. Think!
- **error** spelling `teacher.segments[17].subtitleEn` — unknown word "yoos"  
  > Quiz time! How do we read USB? A, Like one word, yoos-bub. B, One letter at a time. U, S, B. Think!

### L0899 — City of Tomorrow Review
- **warn** punctuation `conversation.lines[5].en` — "…" → "..."  
  > I'm playing Nova! Beep… I'm not sure. It has a big clock on it.
- **info** contraction `conversation.aiTask.starterEn` — "What is" → "what's"?
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0907 — It Was Invented by…
- **warn** punctuation `title` — "…" → "..."  
  > It Was Invented by…
- **warn** punctuation `teacher.segments[0].slide.items[0]` — "…" → "..."  
  > It Was Invented by…
- **info** lets-overuse `(lesson)` — 7 "Let's" in one lesson (aim ≤ 3)

### L0908 — It Was Found Under the Sea
- **info** contraction `conversation.lines[0].en` — "it is" → "it's"?

### L0912 — When She Was Ten
- **info** contraction `conversation.lines[0].en` — "What is" → "what's"?
- **info** contraction `conversation.aiTask.starterEn` — "What is" → "what's"?

### L0922 — I Respect Her Because…
- **warn** punctuation `title` — "…" → "..."  
  > I Respect Her Because…
- **warn** punctuation `teacher.segments[0].slide.items[0]` — "…" → "..."  
  > I Respect Her Because…

### L0926 — A Biography to Read
- **info** contraction `conversation.lines[4].en` — "What is" → "what's"?

### L0931 — The Desert of the Sun
- **info** stiff-phrase `teacher.segments[2].say` — "very, very" → OK in storytelling; don't overuse (really ~ / so ~)  
  > Desert. A very, very dry place. Lots of sun, very little rain. Desert!
- **info** stiff-phrase `teacher.segments[2].subtitleEn` — "very, very" → OK in storytelling; don't overuse (really ~ / so ~)  
  > Desert. A very, very dry place. Lots of sun, very little rain. Desert!
- **info** lets-overuse `(lesson)` — 5 "Let's" in one lesson (aim ≤ 3)

### L0938 — Cactus Secrets
- **warn** grammar-habit `teacherScript` — "a rain" → uncountable: no a/an (some ~ / a piece of ~) (teacher script: intentional?)  
  > Hello, everyone! Last time, we said, Desert foxes have big ears so that they can stay cool. Today, Fen takes us to a cactus garden. Some ca…

### L0943 — Continents and Oceans
- **info** stiff-phrase `teacher.segments[3].say` — "very, very" → OK in storytelling; don't overuse (really ~ / so ~)  
  > Ocean. A very, very big sea. Deep, blue, and wide. Ocean!
- **info** stiff-phrase `teacher.segments[3].subtitleEn` — "very, very" → OK in storytelling; don't overuse (really ~ / so ~)  
  > Ocean. A very, very big sea. Deep, blue, and wide. Ocean!

### L0946 — The Graph Shows…
- **warn** punctuation `title` — "…" → "..."  
  > The Graph Shows…
- **warn** punctuation `teacher.segments[0].slide.items[0]` — "…" → "..."  
  > The Graph Shows…

### L0949 — Half, a Quarter, Thirty Percent
- **info** stiff-phrase `teacherScript` — "very, very" → OK in storytelling; don't overuse (really ~ / so ~)  
  > Hello, everyone! Last time, we said, There are twice as many camels as horses. Today, Dr. Mira draws a big circle on the whiteboard and cut…
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0954 — How Much Water Do We Use?
- **info** uk-word `teacherScript` — "toilet" → bathroom / restroom  
  > Hello, everyone! Last time, we said, People planted trees. As a result, the village became green again. Today, we are back at our camp. Dr.…
- **info** uk-word `teacher.segments[5].say` — "toilet" → bathroom / restroom  
  > Flush. Push the button, and the toilet water goes whoosh! Flush!
- **info** uk-word `teacher.segments[5].subtitleEn` — "toilet" → bathroom / restroom  
  > Flush. Push the button, and the toilet water goes whoosh! Flush!
- **info** lets-overuse `(lesson)` — 10 "Let's" in one lesson (aim ≤ 3)

### L0956 — A Desert Story
- **info** contraction `conversation.lines[6].en` — "What is" → "what's"?
- **info** lets-overuse `(lesson)` — 6 "Let's" in one lesson (aim ≤ 3)

### L0962 — Inside the Earth
- **info** contraction `conversation.lines[2].en` — "What is" → "what's"?
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0963 — When a Volcano Erupts
- **info** contraction `conversation.lines[2].en` — "What is" → "what's"?
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0965 — Earth Science Show
- **info** stiff-phrase `teacherScript` — "very, very" → OK in storytelling; don't overuse (really ~ / so ~)  
  > Hello, everyone! Last time, we said, Volcanoes make hot springs and new islands. Today is the Earth Science Show at the museum! Dr. Mori, E…
- **info** stiff-phrase `teacher.segments[19].say` — "Very, very" → OK in storytelling; don't overuse (really ~ / so ~)  
  > It's B! Very, very slowly. Only a few centimeters a year. Bravo!
- **info** stiff-phrase `teacher.segments[19].subtitleEn` — "Very, very" → OK in storytelling; don't overuse (really ~ / so ~)  
  > It's B! Very, very slowly. Only a few centimeters a year. Bravo!
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0968 — Tsunami Warnings
- **info** contraction `conversation.lines[0].en` — "what is" → "what's"?
- **info** lets-overuse `(lesson)` — 5 "Let's" in one lesson (aim ≤ 3)

### L0972 — Make Sure You…
- **warn** punctuation `title` — "…" → "..."  
  > Make Sure You…
- **warn** punctuation `teacher.segments[0].slide.items[0]` — "…" → "..."  
  > Make Sure You…
- **info** lets-overuse `(lesson)` — 6 "Let's" in one lesson (aim ≤ 3)

### L0973 — A Family Meeting Place
- **info** contraction `conversation.lines[1].en` — "that is" → "that's"?
- **info** lets-overuse `(lesson)` — 9 "Let's" in one lesson (aim ≤ 3)

### L0980 — Evacuation Drill
- **info** please-command `conversation.lines[1].en` — "Please listen carefully." → Can you ~? / Let's ~. / plain imperative  
  > Good morning, everyone. This is a drill. Please listen carefully.
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0983 — Helping People Who Don't Speak Japanese
- **info** contraction `conversation.lines[0].en` — "What is" → "what's"?
- **info** lets-overuse `(lesson)` — 6 "Let's" in one lesson (aim ≤ 3)

### L1000 — Lesson 1000 Welcome!
- **info** stiff-phrase `teacher.segments[0].say` — "very, very" → OK in storytelling; don't overuse (really ~ / so ~)  
  > Hello, everyone! Last time, we said, I'd like to change some yen, please. Today is a very, very special day. Lesson one thousand! Flight el…
- **info** stiff-phrase `teacher.segments[0].subtitleEn` — "very, very" → OK in storytelling; don't overuse (really ~ / so ~)  
  > Hello, everyone! Last time, we said, I'd like to change some yen, please. Today is a very, very special day. Lesson one thousand! Flight el…
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L1002 — Would You Mind…?
- **warn** punctuation `title` — "…" → "..."  
  > Would You Mind…?
- **warn** punctuation `teacher.segments[0].slide.items[0]` — "…" → "..."  
  > Would You Mind…?

### L1003 — Do You Know Where…?
- **warn** punctuation `title` — "…" → "..."  
  > Do You Know Where…?
- **warn** punctuation `teacher.segments[0].slide.items[0]` — "…" → "..."  
  > Do You Know Where…?
- **info** lets-overuse `(lesson)` — 5 "Let's" in one lesson (aim ≤ 3)

### L1004 — Could You Recommend…?
- **warn** punctuation `title` — "…" → "..."  
  > Could You Recommend…?
- **warn** punctuation `teacher.segments[0].slide.items[0]` — "…" → "..."  
  > Could You Recommend…?

### L1032 — We Are Responsible For…
- **warn** punctuation `title` — "…" → "..."  
  > We Are Responsible For…
- **warn** uk-word `teacherScript` — "Biscuit" → cookie(s)  
  > Hello, everyone! Last time, we said, Children have the right to learn and play. Today, Amara brings her drawing book to the Children's Coun…
- **warn** uk-word `conversation.lines[0].en` — "Biscuit" → cookie(s)  
  > I'm playing Amara! This is Biscuit, and this is Pepper. Who is responsible for feeding the cat?
- **warn** uk-word `conversation.lines[5].en` — "Biscuit" → cookie(s)  
  > I see your point. Amara walks Biscuit with her dad, right?
- **warn** uk-word `conversation.aiTask.starterEn` — "Biscuit" → cookie(s)  
  > Let's pretend I'm Amara. This is Biscuit, my dog, and this is Pepper, my cat. What do pet owners need to do?
- **warn** uk-word `conversation.rolePlay.turns[0].partner.en` — "Biscuit" → cookie(s)  
  > Let's pretend I'm Amara. This is Biscuit, my dog, and this is Pepper, my cat. What do pet owners need to do?
- **warn** uk-word `conversation.rolePlay.turns[1].answers[1].reply.en` — "Biscuit" → cookie(s)  
  > My dad and I! We walk Biscuit every morning.
- **warn** uk-word `conversation.rolePlay.turns[2].answers[1].reply.en` — "Biscuit" → cookie(s)  
  > Exercise is important for dogs. Biscuit loves his walks!
- **warn** uk-word `conversation.rolePlay.closing.en` — "Biscuit" → cookie(s)  
  > What a responsible council! Biscuit and Pepper say thank you!
- **warn** punctuation `teacher.segments[0].slide.items[0]` — "…" → "..."  
  > We Are Responsible For…
- **warn** uk-word `teacher.segments[6].say` — "Biscuit" → cookie(s)  
  > Birimo plays Amara. This is Biscuit the dog, and this is Pepper the cat. Who is responsible for feeding the cat? Kiko says, Amara is. She f…
- **warn** uk-word `teacher.segments[6].subtitleEn` — "Biscuit" → cookie(s)  
  > Birimo plays Amara. This is Biscuit the dog, and this is Pepper the cat. Who is responsible for feeding the cat? Kiko says, Amara is. She f…
- **warn** uk-word `teacher.segments[6].slide.items[0]` — "Biscuit" → cookie(s)  
  > I'm playing Amara! This is Biscuit, and this is Pepper. Who is responsible for feeding the cat?

### L1033 — Helping at Home
- **warn** uk-word `teacher.segments[0].say` — "Biscuit" → cookie(s)  
  > Hi, team! Last time, we took care of Biscuit and Pepper. Today, Olive asks a new question. What jobs do you do at home?
- **warn** uk-word `teacher.segments[0].subtitleEn` — "Biscuit" → cookie(s)  
  > Hi, team! Last time, we took care of Biscuit and Pepper. Today, Olive asks a new question. What jobs do you do at home?
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L1036 — I Suggest That We…
- **warn** punctuation `title` — "…" → "..."  
  > I Suggest That We…
- **warn** punctuation `teacher.segments[0].slide.items[0]` — "…" → "..."  
  > I Suggest That We…

### L1040 — Children's Proposal
- **info** contraction `conversation.aiTask.starterEn` — "What is" → "what's"?

### L1050 — World 35 Grand Review
- **error** spelling `teacher.segments[9].say` — unknown word "kwal"  
  > Review time! Equality. Make kwal strong. Equality! International, inter means between, between countries.

### L1051 — Down to Deep Sea City
- **info** contraction `conversation.lines[1].en` — "it is" → "it's"?
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L1054 — Life Under Pressure
- **info** stiff-phrase `teacherScript` — "very, very" → OK in storytelling; don't overuse (really ~ / so ~)  
  > Hello, everyone! Last time, we said, The reason why it's dark is that sunlight can't reach this deep. Today, Dr. Vale shows us something we…

### L1056 — My Research Question
- **warn** wasei-eigo `teacher.segments[5].say` — "white board" → whiteboard  
  > Whiteboard. A big white board you write on with a marker. Squeak, squeak! Whiteboard!
- **warn** wasei-eigo `teacher.segments[5].subtitleEn` — "white board" → whiteboard  
  > Whiteboard. A big white board you write on with a marker. Squeak, squeak! Whiteboard!
- **info** lets-overuse `(lesson)` — 6 "Let's" in one lesson (aim ≤ 3)

### L1062 — The Main Point Is…
- **warn** punctuation `title` — "…" → "..."  
  > The Main Point Is…
- **warn** punctuation `teacher.segments[0].slide.items[0]` — "…" → "..."  
  > The Main Point Is…

### L1063 — Summarize in Three Sentences
- **info** contraction `conversation.lines[4].en` — "what is" → "what's"?
- **info** stiff-phrase `teacher.segments[3].say` — "very, very" → OK in storytelling; don't overuse (really ~ / so ~)  
  > Tiny bit. A very, very small piece. This small! Tiny bit!
- **info** stiff-phrase `teacher.segments[3].subtitleEn` — "very, very" → OK in storytelling; don't overuse (really ~ / so ~)  
  > Tiny bit. A very, very small piece. This small! Tiny bit!

### L1066 — Today, I'd Like to Talk About…
- **warn** punctuation `title` — "…" → "..."  
  > Today, I'd Like to Talk About…
- **warn** punctuation `teacher.segments[0].slide.items[0]` — "…" → "..."  
  > Today, I'd Like to Talk About…
- **info** lets-overuse `(lesson)` — 5 "Let's" in one lesson (aim ≤ 3)

### L1067 — First, Second, Finally
- **info** contraction `conversation.lines[5].en` — "it is" → "it's"?
- **info** lets-overuse `(lesson)` — 9 "Let's" in one lesson (aim ≤ 3)

### L1070 — Practice Presentation
- **info** stiff-phrase `teacherScript` — "very, very" → OK in storytelling; don't overuse (really ~ / so ~)  
  > Hello, everyone! Last time, we said, In conclusion, the deep sea is full of surprises. Today is rehearsal day in the Great Dome. Lumi, Dr. …
- **info** contraction `conversation.lines[3].en` — "it is" → "it's"?

### L1072 — I'm Not Sure, But…
- **warn** punctuation `title` — "…" → "..."  
  > I'm Not Sure, But…
- **warn** punctuation `teacher.segments[0].slide.items[0]` — "…" → "..."  
  > I'm Not Sure, But…
- **info** lets-overuse `(lesson)` — 6 "Let's" in one lesson (aim ≤ 3)

### L1073 — Asking Good Questions
- **info** stiff-phrase `teacher.segments[4].say` — "Very, very" → OK in storytelling; don't overuse (really ~ / so ~)  
  > Giant. Very, very big! Stretch up tall. Giant!
- **info** stiff-phrase `teacher.segments[4].subtitleEn` — "Very, very" → OK in storytelling; don't overuse (really ~ / so ~)  
  > Giant. Very, very big! Stretch up tall. Giant!

### L1074 — I'll Look It Up
- **info** stiff-phrase `teacherScript` — "very, very" → OK in storytelling; don't overuse (really ~ / so ~)  
  > Hello, everyone! Last time, we said, I have a question about the giant squid. Today, it's Birimo's turn. His research question is, Do deep-…
- **info** stiff-phrase `teacher.segments[7].say` — "very, very" → OK in storytelling; don't overuse (really ~ / so ~)  
  > At the Coral Library, Mr. Oswin opens a big encyclopedia, very, very slowly. Birimo copies the old turtle. Check your sources, young one!
- **info** stiff-phrase `teacher.segments[7].subtitleEn` — "very, very" → OK in storytelling; don't overuse (really ~ / so ~)  
  > At the Coral Library, Mr. Oswin opens a big encyclopedia, very, very slowly. Birimo copies the old turtle. Check your sources, young one!

### L1076 — Reading Three Sources
- **info** stiff-phrase `teacherScript` — "very, very" → OK in storytelling; don't overuse (really ~ / so ~)  
  > Hello, everyone! Last time, we said, Does anyone have any questions? Today, Haru has a problem. He wants to say how long giant squid can gr…
- **info** stiff-phrase `teacher.segments[6].say` — "very, very" → OK in storytelling; don't overuse (really ~ / so ~)  
  > At the Coral Library, Mr. Oswin puts three sources on the table, very, very slowly. Haru reads. Source A says the squid was twelve meters l…
- **info** stiff-phrase `teacher.segments[6].subtitleEn` — "very, very" → OK in storytelling; don't overuse (really ~ / so ~)  
  > At the Coral Library, Mr. Oswin puts three sources on the table, very, very slowly. Haru reads. Source A says the squid was twelve meters l…
- **info** lets-overuse `(lesson)` — 5 "Let's" in one lesson (aim ≤ 3)

### L1078 — My Presentation Script
- **warn** stiff-phrase `conversation.lines[2].en` — "very, very, very" → really ~ / super ~ / so ~  
  > Next, lanternfish are very, very, very cute!
- **warn** stiff-phrase `conversation.rolePlay.turns[1].partner.en` — "very, very, very" → really ~ / super ~ / so ~  
  > Here's my next line. Lanternfish are very, very, very cute! What do you think?
- **warn** stiff-phrase `teacher.segments[7].say` — "very, very, very" → really ~ / super ~ / so ~  
  > Birimo adds, Next, lanternfish are very, very, very cute! Kiko laughs. That's not a fact, Birimo. How can we make it better?
- **warn** stiff-phrase `teacher.segments[7].subtitleEn` — "very, very, very" → really ~ / super ~ / so ~  
  > Birimo adds, Next, lanternfish are very, very, very cute! Kiko laughs. That's not a fact, Birimo. How can we make it better?
- **warn** stiff-phrase `teacher.segments[7].slide.items[0]` — "very, very, very" → really ~ / super ~ / so ~  
  > Next, lanternfish are very, very, very cute!
- **warn** stiff-phrase `teacher.segments[19].say` — "very, very, very" → really ~ / super ~ / so ~  
  > Quiz time! Which is better for a script? A, Lanternfish are very, very, very cute! B, Many lanternfish swim up toward the surface at night …
- **warn** stiff-phrase `teacher.segments[19].subtitleEn` — "very, very, very" → really ~ / super ~ / so ~  
  > Quiz time! Which is better for a script? A, Lanternfish are very, very, very cute! B, Many lanternfish swim up toward the surface at night …
- **info** stiff-phrase `teacherScript` — "very, very" → OK in storytelling; don't overuse (really ~ / so ~)  
  > Hello, everyone! Last time, we said, We need to protect the places where these animals live. Today, it's time to write our presentation scr…
- **info** stiff-phrase `conversation.lines[2].en` — "very, very" → OK in storytelling; don't overuse (really ~ / so ~)  
  > Next, lanternfish are very, very, very cute!
- **info** stiff-phrase `conversation.rolePlay.turns[1].partner.en` — "very, very" → OK in storytelling; don't overuse (really ~ / so ~)  
  > Here's my next line. Lanternfish are very, very, very cute! What do you think?
- **info** stiff-phrase `teacher.segments[7].say` — "very, very" → OK in storytelling; don't overuse (really ~ / so ~)  
  > Birimo adds, Next, lanternfish are very, very, very cute! Kiko laughs. That's not a fact, Birimo. How can we make it better?
- **info** stiff-phrase `teacher.segments[7].subtitleEn` — "very, very" → OK in storytelling; don't overuse (really ~ / so ~)  
  > Birimo adds, Next, lanternfish are very, very, very cute! Kiko laughs. That's not a fact, Birimo. How can we make it better?
- **info** stiff-phrase `teacher.segments[7].slide.items[0]` — "very, very" → OK in storytelling; don't overuse (really ~ / so ~)  
  > Next, lanternfish are very, very, very cute!
- **info** stiff-phrase `teacher.segments[19].say` — "very, very" → OK in storytelling; don't overuse (really ~ / so ~)  
  > Quiz time! Which is better for a script? A, Lanternfish are very, very, very cute! B, Many lanternfish swim up toward the surface at night …
- **info** stiff-phrase `teacher.segments[19].subtitleEn` — "very, very" → OK in storytelling; don't overuse (really ~ / so ~)  
  > Quiz time! Which is better for a script? A, Lanternfish are very, very, very cute! B, Many lanternfish swim up toward the surface at night …
- **info** lets-overuse `(lesson)` — 11 "Let's" in one lesson (aim ≤ 3)

### L1081 — The Labyrinth of Tales
- **info** stiff-phrase `teacher.segments[8].say` — "very, very" → OK in storytelling; don't overuse (really ~ / so ~)  
  > Sound time! Stories use strong verbs that show how. Whisper. Speak very, very quietly. It starts with W, H, but it sounds like w. Whisper.
- **info** stiff-phrase `teacher.segments[8].subtitleEn` — "very, very" → OK in storytelling; don't overuse (really ~ / so ~)  
  > Sound time! Stories use strong verbs that show how. Whisper. Speak very, very quietly. It starts with W, H, but it sounds like w. Whisper.
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L1082 — The Clever Rabbit
- **info** stiff-phrase `teacher.segments[9].say` — "very, very" → OK in storytelling; don't overuse (really ~ / so ~)  
  > Glance. Look very, very quickly. Much faster than look! Glance left. Glance right. Your turn! Gasp. Stumble. Glance.
- **info** stiff-phrase `teacher.segments[9].subtitleEn` — "very, very" → OK in storytelling; don't overuse (really ~ / so ~)  
  > Glance. Look very, very quickly. Much faster than look! Glance left. Glance right. Your turn! Gasp. Stumble. Glance.
- **info** lets-overuse `(lesson)` — 5 "Let's" in one lesson (aim ≤ 3)

### L1085 — What's the Lesson?
- **info** stiff-phrase `teacher.segments[9].say` — "Very, very" → OK in storytelling; don't overuse (really ~ / so ~)  
  > Sound time! Let's review. Whisper. Very, very quiet. W-h sounds like w. Gasp. Oh! A quick breath, because you're surprised.
- **info** stiff-phrase `teacher.segments[9].subtitleEn` — "Very, very" → OK in storytelling; don't overuse (really ~ / so ~)  
  > Sound time! Let's review. Whisper. Very, very quiet. W-h sounds like w. Gasp. Oh! A quick breath, because you're surprised.
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L1091 — If I Were a Dragon
- **warn** punctuation `teacher.segments[9].subtitleEn` — "…" → "..."  
  > Sound time! Pause right before the surprise. Small and slow, then big! Inside was … a tiny dragon!
- **warn** punctuation `teacher.segments[9].slide.items[0]` — "…" → "..."  
  > was …
- **warn** punctuation `teacher.segments[10].subtitleEn` — "…" → "..."  
  > And then … they stopped. In the tree sat … a giant owl. Your turn! Behind the curtain stood … a little gray mouse!
- **warn** punctuation `teacher.segments[10].slide.items[0]` — "…" → "..."  
  > then …
- **warn** punctuation `teacher.segments[10].slide.items[1]` — "…" → "..."  
  > sat …
- **warn** punctuation `teacher.segments[10].slide.items[2]` — "…" → "..."  
  > stood …
- **info** contraction `conversation.lines[6].en` — "I am" → "I'm"?

### L1092 — I Wish I Could…
- **warn** punctuation `title` — "…" → "..."  
  > I Wish I Could…
- **warn** punctuation `teacher.segments[0].slide.items[0]` — "…" → "..."  
  > I Wish I Could…
- **warn** punctuation `teacher.segments[9].subtitleEn` — "…" → "..."  
  > Sound time! Pause before the surprise. Small and slow, then big! At the bottom of the well, she found … a golden key!
- **warn** punctuation `teacher.segments[9].slide.items[0]` — "…" → "..."  
  > found …
- **warn** punctuation `teacher.segments[10].subtitleEn` — "…" → "..."  
  > Under the bed was not a monster, … but a puppy! Aww. Your turn! When the clock struck twelve, the statue … opened its eyes!
- **warn** punctuation `teacher.segments[10].slide.items[0]` — "…" → "..."  
  > monster …
- **warn** punctuation `teacher.segments[10].slide.items[1]` — "…" → "..."  
  > statue …

### L1093 — What Would You Do?
- **warn** punctuation `teacher.segments[9].subtitleEn` — "…" → "..."  
  > Sound time! Pause before the surprise. Small and slow, then big! She lifted the lid and saw … a pair of eyes!
- **warn** punctuation `teacher.segments[9].slide.items[0]` — "…" → "..."  
  > saw …
- **warn** punctuation `teacher.segments[10].subtitleEn` — "…" → "..."  
  > Out of the egg came … a baby star! Keep a baby star together. Your turn! Under the cup sat … a frog!
- **warn** punctuation `teacher.segments[10].slide.items[0]` — "…" → "..."  
  > came …
- **warn** punctuation `teacher.segments[10].slide.items[1]` — "…" → "..."  
  > sat …
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L1094 — She Had Never Seen the Sea
- **warn** punctuation `teacher.segments[9].subtitleEn` — "…" → "..."  
  > Sound time! Pause before the big moment. Small and slow, then big! And now … it was right in front of her!
- **warn** punctuation `teacher.segments[9].slide.items[0]` — "…" → "..."  
  > now …
- **warn** punctuation `teacher.segments[10].subtitleEn` — "…" → "..."  
  > The fog cleared, and they saw … the castle! Your turn! The voice in the dark whispered one word, … welcome.
- **warn** punctuation `teacher.segments[10].slide.items[0]` — "…" → "..."  
  > saw …
- **warn** punctuation `teacher.segments[10].slide.items[1]` — "…" → "..."  
  > word …

### L1095 — Three Wishes
- **warn** sentence-length `school.expressions[0].en` — 23 words > 22 (stage 5): "If I had three wishes, I would ask for a flying bike, a library in my room and …"  
  > If I had three wishes, I would ask for a flying bike, a library in my room and a sunny day for everyone.
- **warn** sentence-length `conversation.lines[1].en` — 23 words > 22 (stage 5): "If I had three wishes, I would ask for a flying bike, a library in my room and …"  
  > If I had three wishes, I would ask for a flying bike, a library in my room and a sunny day for everyone.
- **warn** sentence-length `conversation.rolePlay.turns[0].answers[0].en` — 23 words > 22 (stage 5): "If I had three wishes, I would ask for a flying bike, a library in my room and …"  
  > If I had three wishes, I would ask for a flying bike, a library in my room and a sunny day for everyone.
- **warn** punctuation `teacher.segments[9].subtitleEn` — "…" → "..."  
  > Sound review! The story pause. Small and slow, then big! Inside was … a tiny dragon!
- **warn** punctuation `teacher.segments[9].slide.items[0]` — "…" → "..."  
  > was …
- **info** contraction `conversation.lines[9].en` — "it is" → "it's"?

### L1100 — Lesson 1100 Story Party
- **warn** punctuation `teacher.segments[9].subtitleEn` — "…" → "..."  
  > Sound review! Bravely. Brave plus l y. Now the story pause. At the bottom of the well, she found … a golden key! Small and slow, then big!
- **info** lets-overuse `(lesson)` — 9 "Let's" in one lesson (aim ≤ 3)

### L1101 — Telling a Story Aloud
- **warn** punctuation `teacher.segments[17].subtitleEn` — "…" → "..."  
  > Your turn! Make your own tiny surprise. The old box was very quiet, and then… it moved! BOO!

### L1105 — Storytelling Night
- **warn** punctuation `teacher.segments[10].subtitleEn` — "…" → "..."  
  > Out of the giant egg came… a baby star! Wait after came. Flutter has a short u, like up. Your turn! Out of the giant egg came… a baby star.…
- **warn** punctuation `teacher.segments[17].subtitleEn` — "…" → "..."  
  > Your turn! Begin your own story. Once, in a land beyond the sea, there lived… who? You choose!

### L1106 — Reading a Longer Tale
- **warn** punctuation `teacher.segments[2].subtitleEn` — "…" → "..."  
  > Tale. A story, often a very old one. Once upon a time… Tale!
- **warn** punctuation `teacher.segments[10].subtitleEn` — "…" → "..."  
  > Story pause! She had never seen the sea before, and now… it was right in front of her! Brrr, as cold as ice. Your turn! Glance. Sizzle. Gen…
- **warn** punctuation `teacher.segments[17].subtitleEn` — "…" → "..."  
  > Your turn! Was he a bad king, or a tired king? Say, I think, and then your reason. Because…

### L1107 — Same Story, Different Hero
- **warn** punctuation `teacher.segments[10].subtitleEn` — "…" → "..."  
  > Story pause! Little by little, the fog cleared, and they saw… the castle! Your turn! Wander. Rustle. Curiously. As light as a feather.

### L1108 — My Final Story
- **warn** punctuation `teacher.segments[10].subtitleEn` — "…" → "..."  
  > Story pause! He reached into his pocket and pulled out… a glowing stone! Your turn! Grin. Drip. Proudly. Sleep like a log.

### L1109 — Labyrinth of Tales Review
- **warn** punctuation `teacher.segments[10].subtitleEn` — "…" → "..."  
  > Story pause! The thing under the bed was not a monster… but a puppy! Your turn! Stumble. Whoosh. Nervously. As quiet as a mouse.

### L1110 — World 37 Grand Review
- **warn** punctuation `teacher.segments[7].subtitleEn` — "…" → "..."  
  > Kiko is last. Aria helped the youngest wind… Birimo asks, And then what happened? Kiko says, The wind carried her home!
- **warn** punctuation `teacher.segments[10].subtitleEn` — "…" → "..."  
  > Story pause! The voice in the dark whispered one word… welcome! Your turn! Glimmer. Creak. Bravely. Like a shooting star.

### L1111 — The Highlands of the Heart
- **warn** uk-word `teacherScript` — "Biscuit" → cookie(s)  
  > Hello, everyone! Last time, we said, Every one of us has a story to tell. Nib walks with us to the round exit of the Labyrinth, holding the…
- **warn** uk-word `teacher.segments[4].say` — "Biscuit" → cookie(s)  
  > Sheepdog. A smart dog that helps with the sheep. Woof! This is Biscuit. Sheepdog!
- **warn** uk-word `teacher.segments[4].subtitleEn` — "Biscuit" → cookie(s)  
  > Sheepdog. A smart dog that helps with the sheep. Woof! This is Biscuit. Sheepdog!
- **info** lets-overuse `(lesson)` — 5 "Let's" in one lesson (aim ≤ 3)

### L1112 — Not Just "Happy"
- **warn** uk-word `teacherScript` — "Biscuit" → cookie(s)  
  > Hello, everyone! Last time, we said, The weather here changes with your feelings. This morning, we wake up in Grandma Rowan's stone farmhou…
- **info** stiff-phrase `teacherScript` — "very, very" → OK in storytelling; don't overuse (really ~ / so ~)  
  > Hello, everyone! Last time, we said, The weather here changes with your feelings. This morning, we wake up in Grandma Rowan's stone farmhou…
- **info** stiff-phrase `teacher.segments[7].say` — "very, very" → OK in storytelling; don't overuse (really ~ / so ~)  
  > Over the moon means very, very happy. So happy, you could jump over the moon! Haru says, I'm thrilled! I want to climb Heart Hill.
- **info** stiff-phrase `teacher.segments[7].subtitleEn` — "very, very" → OK in storytelling; don't overuse (really ~ / so ~)  
  > Over the moon means very, very happy. So happy, you could jump over the moon! Haru says, I'm thrilled! I want to climb Heart Hill.
- **info** stiff-phrase `teacher.segments[19].say` — "very, very" → OK in storytelling; don't overuse (really ~ / so ~)  
  > Quiz time! You are very, very happy. Which words are bigger? A, I'm OK. B, I'm over the moon! Think!
- **info** stiff-phrase `teacher.segments[19].subtitleEn` — "very, very" → OK in storytelling; don't overuse (really ~ / so ~)  
  > Quiz time! You are very, very happy. Which words are bigger? A, I'm OK. B, I'm over the moon! Think!

### L1113 — Annoyed or Angry?
- **warn** uk-word `teacherScript` — "Biscuit" → cookie(s)  
  > Hello, everyone! Last time, we said, I'm not just happy. I'm over the moon! Today, we're helping Grandma Rowan in the farmyard. Birimo take…
- **warn** uk-word `conversation.scene` — "Biscuit" → cookie(s)  
  > Biscuit the sheepdog runs off with Birimo's sock
- **warn** uk-word `conversation.lines[0].en` — "Biscuit" → cookie(s)  
  > Hey! Biscuit, come back! That's my sock!
- **warn** uk-word `conversation.lines[6].en` — "Biscuit" → cookie(s)  
  > Because Biscuit is wagging his tail and looking at me with those big eyes. I can't stay grumpy!
- **warn** uk-word `conversation.aiTask.starterEn` — "Biscuit" → cookie(s)  
  > Let's pretend I'm Puff. Oh no! Biscuit the sheepdog just ran off with your sock! How are you really feeling?
- **warn** uk-word `conversation.rolePlay.turns[0].partner.en` — "Biscuit" → cookie(s)  
  > Let's pretend I'm Puff. Oh no! Biscuit the sheepdog just ran off with your sock! How are you really feeling?
- **warn** uk-word `conversation.rolePlay.turns[2].partner.en` — "Biscuit" → cookie(s)  
  > Look! Biscuit is wagging his tail and looking at you with big eyes. Is the number going down?
- **warn** uk-word `conversation.rolePlay.turns[4].partner.en` — "Biscuit" → cookie(s)  
  > Now let's switch! You're Puff, and I'm a traveler. Biscuit just took my hat! Ask me about it!
- **warn** uk-word `teacher.segments[0].say` — "Biscuit" → cookie(s)  
  > Hi, everyone! Last time, we said, I'm not just happy. I'm over the moon! But today, oh no! Biscuit has Birimo's sock!
- **warn** uk-word `teacher.segments[0].subtitleEn` — "Biscuit" → cookie(s)  
  > Hi, everyone! Last time, we said, I'm not just happy. I'm over the moon! But today, oh no! Biscuit has Birimo's sock!
- **warn** uk-word `teacher.segments[6].say` — "Biscuit" → cookie(s)  
  > Biscuit runs away with the sock. It's a game for Biscuit! The sock comes back all wet. Birimo says, I'm a little annoyed, not angry.
- **warn** uk-word `teacher.segments[6].subtitleEn` — "Biscuit" → cookie(s)  
  > Biscuit runs away with the sock. It's a game for Biscuit! The sock comes back all wet. Birimo says, I'm a little annoyed, not angry.
- **warn** uk-word `teacher.segments[6].slide.items[0]` — "Biscuit" → cookie(s)  
  > Hey! Biscuit, come back! That's my sock!

### L1114 — Relieved and Embarrassed
- **info** stiff-phrase `teacher.segments[9].say` — "Very, very" → OK in storytelling; don't overuse (really ~ / so ~)  
  > Sound time! Furious. Very, very angry! It starts like fury. It ends with I, O, U, S. Furious.
- **info** stiff-phrase `teacher.segments[9].subtitleEn` — "Very, very" → OK in storytelling; don't overuse (really ~ / so ~)  
  > Sound time! Furious. Very, very angry! It starts like fury. It ends with I, O, U, S. Furious.

### L1115 — Feelings Weather Report
- **warn** uk-word `teacherScript` — "Biscuit" → cookie(s)  
  > Hello, everyone! Last time, we said, I was so embarrassed, but then I felt relieved. Today, Grandma Rowan has an idea. Every evening, she l…
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L1117 — I Know How You Feel
- **error** spelling `teacher.segments[11].say` — unknown word "Getover"  
  > Get over. Feel better after something hard. Link it, like one word. Getover. Your turn! Look UP to. Let DOWN. Get OVER.

### L1118 — Just Listening
- **error** spelling `teacher.segments[9].say` — unknown word "Openup"  
  > Sound time! Open up. Start to talk about your feelings. Link it, like one word. Openup. UP is strong. Birimo opened up to Riko.
- **warn** punctuation `teacher.segments[12].subtitleEn` — "…" → "..."  
  > Let's move! Knit a scarf. Click, click. Now pull the yarn… oops, it's tangled!

### L1119 — Cheer Up!
- **warn** uk-word `teacherScript` — "Biscuit" → cookie(s)  
  > Hello, everyone! Last time, we said, Do you want advice, or do you just want me to listen? Today is the day of the welcome party! Kiko has …
- **warn** uk-word `teacher.segments[9].say` — "Biscuit" → cookie(s)  
  > Sound time! Put up with. Accept something annoying. Link it, pu-tup. UP is strong. Grandma Rowan puts up with Biscuit's sock stealing!
- **warn** uk-word `teacher.segments[9].subtitleEn` — "Biscuit" → cookie(s)  
  > Sound time! Put up with. Accept something annoying. Link it, pu-tup. UP is strong. Grandma Rowan puts up with Biscuit's sock stealing!

### L1120 — Good Listener Role-Play
- **warn** uk-word `teacherScript` — "Biscuit" → cookie(s)  
  > Hello, everyone! Last time, we said, Cheer up! You'll do better next time. The morning after the party, I have a plan. I say, You've learne…
- **warn** uk-word `conversation.lines[3].en` — "Biscuit" → cookie(s)  
  > I painted the purple heather and left it outside to dry. Then Biscuit ran right across it!
- **warn** uk-word `conversation.lines[9].en` — "Biscuit" → cookie(s)  
  > Orange returned to the rainbow! Biscuit, you helped too, with your muddy paws!
- **warn** uk-word `conversation.rolePlay.turns[1].partner.en` — "Biscuit" → cookie(s)  
  > Then guess what? Biscuit ran right across it!
- **warn** uk-word `conversation.rolePlay.turns[3].answers[0].en` — "Biscuit" → cookie(s)  
  > I think so, too! Now it's a painting by you and Biscuit.
- **warn** uk-word `teacher.segments[7].say` — "Biscuit" → cookie(s)  
  > Biscuit ran right across it! Kiko asks, Then what happened? My painting got muddy. There are paw prints all over my hills!
- **warn** uk-word `teacher.segments[7].subtitleEn` — "Biscuit" → cookie(s)  
  > Biscuit ran right across it! Kiko asks, Then what happened? My painting got muddy. There are paw prints all over my hills!
- **warn** uk-word `teacher.segments[19].slide.items[0]` — "Biscuit" → cookie(s)  
  > Orange returned to the rainbow! Biscuit, you helped too, with your muddy paws!

### L1126 — Wouldn't It Be Better If…?
- **warn** punctuation `title` — "…" → "..."  
  > Wouldn't It Be Better If…?
- **info** stiff-phrase `teacherScript` — "very, very" → OK in storytelling; don't overuse (really ~ / so ~)  
  > Hello, everyone! Last time, we said, Calm down. Listen. Say how you feel. Find a solution. Today, we are having dinner at Grandma Rowan's f…
- **info** stiff-phrase `teacher.segments[9].say` — "very, very" → OK in storytelling; don't overuse (really ~ / so ~)  
  > Idiom time! Over the moon. You're so happy, you jump over the moon! It means very, very happy.
- **info** stiff-phrase `teacher.segments[9].subtitleEn` — "very, very" → OK in storytelling; don't overuse (really ~ / so ~)  
  > Idiom time! Over the moon. You're so happy, you jump over the moon! It means very, very happy.
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L1129 — Saying No Politely
- **info** stiff-phrase `teacher.segments[2].say` — "very, very" → OK in storytelling; don't overuse (really ~ / so ~)  
  > Gooseberry. A small green berry. It's very, very sour! Gooseberry.
- **info** stiff-phrase `teacher.segments[2].subtitleEn` — "very, very" → OK in storytelling; don't overuse (really ~ / so ~)  
  > Gooseberry. A small green berry. It's very, very sour! Gooseberry.
- **info** lets-overuse `(lesson)` — 5 "Let's" in one lesson (aim ≤ 3)

### L1130 — Persuasion Challenge
- **warn** uk-word `teacherScript` — "Biscuit" → cookie(s)  
  > Hello, everyone! Last time, we said, Thanks for asking, but I'd rather not. Today is the Persuasion Challenge at the village hall. The hall…

### L1131 — Someone I Look Up To
- **warn** uk-word `teacherScript` — "Biscuit" → cookie(s)  
  > Hello, everyone! Last time, we said, Let me tell you why this is a great idea. Mr. Bram said yes, and next week the buddy bench will be bui…
- **warn** uk-word `teacher.segments[0].say` — "Biscuit" → cookie(s)  
  > Hi, everyone! Last time, Mr. Bram said yes to the buddy bench! Today, we're in Grandma Rowan's warm kitchen, with warm milk and Biscuit the…
- **warn** uk-word `teacher.segments[0].subtitleEn` — "Biscuit" → cookie(s)  
  > Hi, everyone! Last time, Mr. Bram said yes to the buddy bench! Today, we're in Grandma Rowan's warm kitchen, with warm milk and Biscuit the…

### L1133 — Interview a Grandparent
- **warn** uk-word `teacherScript` — "Biscuit" → cookie(s)  
  > Hello, everyone! Last time, we said, How did you feel at that moment? Today, Mr. Bram finally tells us the name of our guest for the Interv…
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L1134 — Writing an Interview Article
- **warn** uk-word `teacherScript` — "Biscuit" → cookie(s)  
  > Hello, everyone! Last time, we said, What was your childhood like? Today, we're turning our interview into an article for the Heatherbrook …
- **warn** uk-word `teacher.segments[9].say` — "Biscuit" → cookie(s)  
  > Sound time! Play plus F, U, L is playful, full of fun, like Biscuit chasing his tail. Attentive is from attention, plus I, V, E. You notice…
- **warn** uk-word `teacher.segments[9].subtitleEn` — "Biscuit" → cookie(s)  
  > Sound time! Play plus F, U, L is playful, full of fun, like Biscuit chasing his tail. Attentive is from attention, plus I, V, E. You notice…
- **info** lets-overuse `(lesson)` — 11 "Let's" in one lesson (aim ≤ 3)

### L1135 — Interview Show
- **warn** uk-word `teacherScript` — "Biscuit" → cookie(s)  
  > Hello, everyone! Last time, we said, “I never gave up,” she told me. Tonight is the Interview Show! The village hall is full. Families sit …
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L1136 — Idioms of the Heart
- **info** stiff-phrase `teacherScript` — "very, very" → OK in storytelling; don't overuse (really ~ / so ~)  
  > Hello, everyone! Last time, we said, Our guest today is Grandma Rowan. Today, a gentle rain is falling on Heatherbrook, so Grandma Rowan ha…
- **info** stiff-phrase `teacher.segments[19].say` — "very, very" → OK in storytelling; don't overuse (really ~ / so ~)  
  > Over the moon! She's very, very happy. You're an idiom star!
- **info** stiff-phrase `teacher.segments[19].subtitleEn` — "very, very" → OK in storytelling; don't overuse (really ~ / so ~)  
  > Over the moon! She's very, very happy. You're an idiom star!

### L1139 — Highlands of the Heart Review
- **warn** uk-word `school.expressions[2].en` — "Biscuit" → cookie(s)  
  > Is everything OK? ― Not really. I'm going to miss Biscuit.
- **warn** uk-word `teacherScript` — "Biscuit" → cookie(s)  
  > Hello, everyone! Last time, we said, One kind word can change someone's day. Today, we take a goodbye walk around the highlands with Puff, …
- **warn** uk-word `conversation.lines[4].en` — "Biscuit" → cookie(s)  
  > Not really. I'm going to miss Biscuit so much.
- **warn** uk-word `conversation.lines[8].en` — "Biscuit" → cookie(s)  
  > Let's take one last picture with Biscuit and Grandma Rowan.
- **warn** uk-word `conversation.aiTask.targetExpressions[2]` — "Biscuit" → cookie(s)  
  > Is everything OK? ― Not really. I'm going to miss Biscuit.
- **warn** uk-word `conversation.rolePlay.turns[1].answers[0].reply.en` — "Biscuit" → cookie(s)  
  > Playing with Biscuit every morning!
- **warn** uk-word `conversation.rolePlay.turns[1].answers[1].reply.en` — "Biscuit" → cookie(s)  
  > Biscuit's big brown eyes.
- **warn** uk-word `conversation.rolePlay.turns[2].answers[0].reply.en` — "Biscuit" → cookie(s)  
  > Not really. I'm going to miss Biscuit so much.
- **warn** uk-word `conversation.rolePlay.turns[2].answers[1].reply.en` — "Biscuit" → cookie(s)  
  > I am. I'm going to miss Biscuit.
- **warn** uk-word `conversation.rolePlay.turns[4].answers[0].en` — "Biscuit" → cookie(s)  
  > Not really. I'm going to miss Biscuit.
- **warn** uk-word `conversation.rolePlay.turns[5].answers[1].reply.en` — "Biscuit" → cookie(s)  
  > Even Biscuit was dancing!
- **warn** uk-word `conversation.rolePlay.closing.en` — "Biscuit" → cookie(s)  
  > What a wonderful trip. The whole sky is clear! Let's take one last picture with Biscuit!
- **warn** uk-word `teacher.segments[1].slide.items[2]` — "Biscuit" → cookie(s)  
  > Is everything OK? ― Not really. I'm going to miss Biscuit.
- **warn** uk-word `teacher.segments[7].say` — "Biscuit" → cookie(s)  
  > But Birimo is quiet. A tiny rain cloud follows along. Haru asks, Is everything OK? Birimo says, Not really. I'm going to miss Biscuit. Haru…
- **warn** uk-word `teacher.segments[7].slide.items[0]` — "Biscuit" → cookie(s)  
  > Is everything OK? ― Not really. I'm going to miss Biscuit.
- **warn** uk-word `teacher.segments[7].subtitleEn` — "Biscuit" → cookie(s)  
  > But Birimo is quiet. A tiny rain cloud follows along. Haru asks, Is everything OK? Birimo says, Not really. I'm going to miss Biscuit. Haru…
- **warn** uk-word `teacher.segments[8].say` — "Biscuit" → cookie(s)  
  > Here's the point. Every feeling is OK, and sharing it helps. Biscuit licks Birimo's nose, and the rain cloud is gone. The sky is clear!
- **warn** uk-word `teacher.segments[8].subtitleEn` — "Biscuit" → cookie(s)  
  > Here's the point. Every feeling is OK, and sharing it helps. Biscuit licks Birimo's nose, and the rain cloud is gone. The sky is clear!
- **warn** uk-word `teacher.segments[15].say` — "Biscuit" → cookie(s)  
  > Is everything OK? Not really. I'm going to miss Biscuit.
- **warn** uk-word `teacher.segments[15].slide.items[0]` — "Biscuit" → cookie(s)  
  > Is everything OK? ― Not really. I'm going to miss Biscuit.
- **warn** uk-word `teacher.segments[15].subtitleEn` — "Biscuit" → cookie(s)  
  > Is everything OK? Not really. I'm going to miss Biscuit.
- **warn** uk-word `teacher.segments[19].slide.items[2]` — "Biscuit" → cookie(s)  
  > Is everything OK? ― Not really. I'm going to miss Biscuit.

### L1140 — World 38 Grand Review
- **warn** uk-word `teacherScript` — "Biscuit" → cookie(s)  
  > Hello, everyone! Last time, we said, That must be hard for you. I should have noticed sooner. Today is the Heart Festival on Heart Hill! Th…

### L1148 — However…
- **warn** punctuation `title` — "…" → "..."  
  > However…
- **warn** punctuation `teacher.segments[0].slide.items[0]` — "…" → "..."  
  > However…
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L1149 — It Seems That…
- **warn** punctuation `title` — "…" → "..."  
  > It Seems That…
- **warn** punctuation `teacher.segments[0].slide.items[0]` — "…" → "..."  
  > It Seems That…
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L1152 — We Believe That…
- **warn** punctuation `title` — "…" → "..."  
  > We Believe That…
- **warn** punctuation `teacher.segments[0].slide.items[0]` — "…" → "..."  
  > We Believe That…
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L1153 — Our First Point Is…
- **warn** punctuation `title` — "…" → "..."  
  > Our First Point Is…
- **warn** punctuation `teacher.segments[0].slide.items[0]` — "…" → "..."  
  > Our First Point Is…

### L1154 — We Disagree Because…
- **warn** punctuation `title` — "…" → "..."  
  > We Disagree Because…
- **warn** punctuation `teacher.segments[0].slide.items[0]` — "…" → "..."  
  > We Disagree Because…
- **info** contraction `conversation.lines[1].en` — "what is" → "what's"?
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L1156 — One Solution Is…
- **warn** punctuation `title` — "…" → "..."  
  > One Solution Is…
- **warn** punctuation `teacher.segments[0].slide.items[0]` — "…" → "..."  
  > One Solution Is…

### L1157 — If Everyone Did It
- **warn** punctuation `teacher.segments[8].slide.items[0]` — "…" → "..."  
  > Moreover,…
- **warn** punctuation `teacher.segments[8].slide.items[1]` — "…" → "..."  
  > as a result,…
- **warn** punctuation `teacher.segments[8].slide.items[2]` — "…" → "..."  
  > on the other hand,…

### L1158 — Small Actions, Big Changes
- **warn** punctuation `teacher.segments[8].slide.items[0]` — "…" → "..."  
  > in addition,…
- **warn** punctuation `teacher.segments[8].slide.items[1]` — "…" → "..."  
  > Instead,…
- **warn** punctuation `teacher.segments[8].slide.items[2]` — "…" → "..."  
  > in conclusion,…

### L1159 — Working Together
- **warn** punctuation `teacher.segments[8].slide.items[0]` — "…" → "..."  
  > FIRST of all,…
- **warn** punctuation `teacher.segments[8].slide.items[1]` — "…" → "..."  
  > Finally,…
- **warn** punctuation `teacher.segments[8].slide.items[2]` — "…" → "..."  
  > because of THIS,…
- **info** lets-overuse `(lesson)` — 7 "Let's" in one lesson (aim ≤ 3)

### L1160 — Action Plan
- **warn** punctuation `teacher.segments[8].slide.items[0]` — "…" → "..."  
  > However,…
- **warn** punctuation `teacher.segments[8].slide.items[1]` — "…" → "..."  
  > Therefore,…

### L1163 — Presenting Our Proposal
- **info** please-command `conversation.lines[3].en` — "Please take me." → Can you ~? / Let's ~. / plain imperative  
  > I'm playing a banana! Please take me. I don't want to go to waste!

### L1166 — Reading Different Views
- **info** please-command `conversation.lines[4].en` — "Please turn off the lights." → Can you ~? / Let's ~. / plain imperative  
  > I'm playing an owl! Hoo! Please turn off the lights. I'm trying to find my dinner!
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L1181 — Interview Practice 1
- **info** please-command `conversation.lines[0].en` — "Please sit down." → Can you ~? / Let's ~. / plain imperative  
  > Good morning. Please sit down.
- **info** please-command `conversation.aiTask.starterEn` — "Please sit down." → Can you ~? / Let's ~. / plain imperative  
  > Let's pretend I'm the examiner. Good morning. Please sit down.
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L1182 — Interview Practice 2
- **info** contraction `conversation.lines[0].en` — "What is" → "what's"?
- **info** contraction `conversation.aiTask.starterEn` — "What is" → "what's"?

### L1184 — Interview Practice 4
- **warn** punctuation `school.grammar` — "…" → "..."  
  > Could you say that again, please? / Let me see… That's a good question. / I'm not sure, but I think ～.
- **warn** punctuation `school.expressions[1].en` — "…" → "..."  
  > Let me see… That's a good question. I think I'd choose a dolphin.
- **warn** punctuation `conversation.aiTask.targetExpressions[1]` — "…" → "..."  
  > Let me see… That's a good question. I think I'd choose a dolphin.
- **warn** punctuation `teacher.segments[1].slide.items[1]` — "…" → "..."  
  > Let me see… That's a good question. I think I'd choose a dolphin.
- **warn** punctuation `teacher.segments[16].slide.items[0]` — "…" → "..."  
  > Let me see… That's a good question. I think I'd choose a dolphin.
- **warn** punctuation `teacher.segments[21].slide.items[1]` — "…" → "..."  
  > Let me see… That's a good question. I think I'd choose a dolphin.

### L1185 — Mock Interview
- **info** stiff-phrase `teacherScript` — "do your best" → You can do it! (Do your best is OK)  
  > Hello, everyone! Last time, we said, Could you say that again, please? We've practiced every part of the interview: the self-introduction, …
- **info** please-command `conversation.aiTask.starterEn` — "Please sit down." → Can you ~? / Let's ~. / plain imperative  
  > Let's pretend I'm the examiner. Good morning. Please sit down. Please read this passage aloud.
- **info** please-command `conversation.aiTask.starterEn` — "Please read this passage aloud." → Can you ~? / Let's ~. / plain imperative  
  > Let's pretend I'm the examiner. Good morning. Please sit down. Please read this passage aloud.

### L1186 — I Hope to…
- **warn** punctuation `title` — "…" → "..."  
  > I Hope to…
- **warn** punctuation `teacher.segments[0].slide.items[0]` — "…" → "..."  
  > I Hope to…
- **warn** punctuation `teacher.segments[9].slide.items[0]` — "…" → "..."  
  > six years ago…
- **warn** punctuation `teacher.segments[10].slide.items[0]` — "…" → "..."  
  > good morning everyone…
- **warn** punctuation `teacher.segments[10].slide.items[1]` — "…" → "..."  
  > when I was SIX…

### L1187 — By the Time I'm Twenty
- **warn** punctuation `teacher.segments[9].slide.items[0]` — "…" → "..."  
  > at FIRST…
- **warn** punctuation `teacher.segments[9].slide.items[1]` — "…" → "..."  
  > after a WHILE…
- **warn** punctuation `teacher.segments[10].slide.items[0]` — "…" → "..."  
  > most of ALL…

### L1188 — English and My Future
- **warn** punctuation `teacher.segments[9].slide.items[0]` — "…" → "..."  
  > thanks to YOU…
- **warn** punctuation `teacher.segments[9].slide.items[1]` — "…" → "..."  
  > in the future…
- **warn** punctuation `teacher.segments[10].slide.items[0]` — "…" → "..."  
  > no matter WHAT…

### L1189 — A Letter to Future Me
- **warn** punctuation `teacher.segments[9].slide.items[0]` — "…" → "..."  
  > before I finish…
- **warn** punctuation `teacher.segments[9].slide.items[1]` — "…" → "..."  
  > looking BACK…
- **warn** punctuation `teacher.segments[10].slide.items[0]` — "…" → "..."  
  > Together…
- **info** lets-overuse `(lesson)` — 5 "Let's" in one lesson (aim ≤ 3)

### L1190 — Future Dreams Fair
- **warn** punctuation `teacher.segments[10].slide.items[0]` — "…" → "..."  
  > six years ago…
- **warn** punctuation `teacher.segments[10].slide.items[1]` — "…" → "..."  
  > most of ALL…
- **warn** punctuation `teacher.segments[10].slide.items[2]` — "…" → "..."  
  > looking BACK…

### L1195 — Birimo's Secret
- **warn** punctuation `teacher.segments[11].slide.items[1]` — "…" → "..."  
  > thanks to YOU…
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L1196 — Grand Review: Talk About Anything
- **warn** punctuation `teacher.segments[11].slide.items[1]` — "…" → "..."  
  > at FIRST…
- **info** lets-overuse `(lesson)` — 8 "Let's" in one lesson (aim ≤ 3)

### L1197 — Grand Review: Tell a Story
- **warn** punctuation `teacher.segments[10].slide.items[1]` — "…" → "..."  
  > when I was SIX…

### L1198 — Grand Review: Share Your Opinion
- **warn** punctuation `teacher.segments[10].slide.items[1]` — "…" → "..."  
  > no matter WHAT…

### L1199 — Graduation Eve
- **warn** punctuation `teacher.segments[10].slide.items[1]` — "…" → "..."  
  > in the future…

### L1200 — World 40 Grand Finale
- **warn** punctuation `teacher.segments[10].slide.items[1]` — "…" → "..."  
  > Together…
- **info** contraction `conversation.lines[7].en` — "is not" → "isn't"?
- **info** lets-overuse `(lesson)` — 5 "Let's" in one lesson (aim ≤ 3)

### chant:c-13 — What Are You Doing?
- **info** contraction `lines[1].en` — "What is" → "what's"?
- **info** contraction `lines[3].en` — "What is" → "what's"?

### chant:c-22 — It Was Made By
- **info** contraction `lines[3].en` — "it is" → "it's"?

### story:s1-07 — The Big Pig
- **info** contraction `lines[6].en` — "is not" → "isn't"?

### story:s2-13 — A Letter to the Future
- **warn** punctuation `lines[8].en` — missing end mark (. ! ?)  
  > From Kiko of today

### story:s2-16 — The Toy Machine
- **info** stiff-phrase `lines[7].en` — "very, very" → OK in storytelling; don't overuse (really ~ / so ~)  
  > The machine shakes and beeps. Out comes a rabbit with very, very long ears.

### story:s3-14 — Bored or Boring?
- **info** contraction `lines[10].en` — "I am" → "I'm"?

### story:s4-08 — What If...?
- **info** contraction `lines[7].en` — "it is" → "it's"?

### story:s4-11 — The Map on the Tent
- **info** contraction `lines[6].en` — "It is" → "it's"?

### story:s4-16 — The Lost Passport
- **info** please-command `lines[9].en` — ""Please wait here," says the officer." → Can you ~? / Let's ~. / plain imperative  
  > "Please wait here," says the officer. "Someone will check the plane for you."

### story:s5-02 — Three Sentences Only
- **info** contraction `lines[5].en` — "what is" → "what's"?

### story:s5-07 — What Would You Do?
- **info** contraction `lines[1].en` — "will not" → "won't"?

### story:s5-18 — The Old Me, the Me Now
- **info** contraction `lines[2].en` — "I am" → "I'm"?
- **info** contraction `lines[5].en` — "It is" → "it's"?

### talk:t-food — すきな たべもの
- **info** uk-word `lines[2].en` — "sweets" → candy (sweets is OK for 'sweet things')  
  > Curry! It's yummy! Do you like sweets?

### talk:t-dream — しょうらいの ゆめ
- **warn** sentence-length `lines[4].en` — 10 words > 8 (stage 1): "I want to be a writer because I love stories."  
  > That's wonderful! I want to be a writer because I love stories. What are you good at?

### yearly:3 — ステージ3 の 力だめし
- **info** contraction `listening[18].audio[0].en` — "do not" → "don't"?

### yearly:4 — ステージ4 の 力だめし
- **info** contraction `listening[13].audio[0].en` — "do not" → "don't"?
- **info** contraction `listening[16].audio[0].en` — "did not" → "didn't"?

### yearly:5 — ステージ5 の 力だめし
- **info** contraction `listening[17].audio[3].en` — "are not" → "aren't"?
- **info** contraction `listening[20].audio[1].en` — "it is" → "it's"?

### L0003 — How are you?
- **info** lets-overuse `(lesson)` — 5 "Let's" in one lesson (aim ≤ 3)

### L0011 — Head, Shoulders, Knees and Toes
- **info** lets-overuse `(lesson)` — 5 "Let's" in one lesson (aim ≤ 3)

### L0020 — Picnic Day (Review)
- **info** lets-overuse `(lesson)` — 6 "Let's" in one lesson (aim ≤ 3)

### L0021 — How's the Weather?
- **info** lets-overuse `(lesson)` — 5 "Let's" in one lesson (aim ≤ 3)

### L0022 — Put On Your Hat!
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0024 — Let's Play!
- **info** lets-overuse `(lesson)` — 10 "Let's" in one lesson (aim ≤ 3)

### L0025 — Family Day at the Park (Review)
- **info** lets-overuse `(lesson)` — 7 "Let's" in one lesson (aim ≤ 3)

### L0032 — Let's Be Friends!
- **info** lets-overuse `(lesson)` — 6 "Let's" in one lesson (aim ≤ 3)

### L0033 — I Like Drawing!
- **info** lets-overuse `(lesson)` — 6 "Let's" in one lesson (aim ≤ 3)

### L0051 — Let's Go to the Park!
- **info** lets-overuse `(lesson)` — 15 "Let's" in one lesson (aim ≤ 3)

### L0052 — By Bus!
- **info** lets-overuse `(lesson)` — 5 "Let's" in one lesson (aim ≤ 3)

### L0053 — Stop! It's Red!
- **info** lets-overuse `(lesson)` — 5 "Let's" in one lesson (aim ≤ 3)

### L0054 — At the Bakery
- **info** lets-overuse `(lesson)` — 8 "Let's" in one lesson (aim ≤ 3)

### L0055 — Bus Trip (Review)
- **info** lets-overuse `(lesson)` — 6 "Let's" in one lesson (aim ≤ 3)

### L0057 — The Summer Festival
- **info** lets-overuse `(lesson)` — 5 "Let's" in one lesson (aim ≤ 3)

### L0059 — Happy New Year!
- **info** lets-overuse `(lesson)` — 5 "Let's" in one lesson (aim ≤ 3)

### L0060 — World 2 Grand Review
- **info** lets-overuse `(lesson)` — 6 "Let's" in one lesson (aim ≤ 3)

### L0064 — Greetings Around the World
- **info** lets-overuse `(lesson)` — 8 "Let's" in one lesson (aim ≤ 3)

### L0066 — How Are You Today?
- **info** lets-overuse `(lesson)` — 5 "Let's" in one lesson (aim ≤ 3)

### L0067 — I'm Tired.
- **info** lets-overuse `(lesson)` — 9 "Let's" in one lesson (aim ≤ 3)

### L0069 — I'm Hot! I'm Cold!
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0071 — Numbers 11 to 15
- **info** lets-overuse `(lesson)` — 7 "Let's" in one lesson (aim ≤ 3)

### L0073 — How Many Balls?
- **info** lets-overuse `(lesson)` — 5 "Let's" in one lesson (aim ≤ 3)

### L0074 — Rock, Paper, Scissors!
- **info** lets-overuse `(lesson)` — 5 "Let's" in one lesson (aim ≤ 3)

### L0076 — What Color Do You Like?
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0078 — Mixing Colors
- **info** lets-overuse `(lesson)` — 8 "Let's" in one lesson (aim ≤ 3)

### L0081 — What Sport Do You Like?
- **info** lets-overuse `(lesson)` — 6 "Let's" in one lesson (aim ≤ 3)

### L0083 — I Don't Like Onions!
- **info** lets-overuse `(lesson)` — 5 "Let's" in one lesson (aim ≤ 3)

### L0084 — I Play Tennis.
- **info** lets-overuse `(lesson)` — 6 "Let's" in one lesson (aim ≤ 3)

### L0086 — My Profile Card
- **info** lets-overuse `(lesson)` — 6 "Let's" in one lesson (aim ≤ 3)

### L0091 — The ABC Song
- **info** lets-overuse `(lesson)` — 8 "Let's" in one lesson (aim ≤ 3)

### L0094 — Body Letters
- **info** lets-overuse `(lesson)` — 10 "Let's" in one lesson (aim ≤ 3)
- **info** near-duplicate `(lesson)` — lines differ by 1–2 letters (typo?)  
  > Let's make a T. / Let's make an X.
- **info** near-duplicate `(lesson)` — lines differ by 1–2 letters (typo?)  
  > Look at me! Is this an X? / Look at me! Is this a Y?
- **info** near-duplicate `(lesson)` — lines differ by 1–2 letters (typo?)  
  > Let's make an O! / Let's make a C!

### L0098 — Let's Make a Card!
- **info** lets-overuse `(lesson)` — 5 "Let's" in one lesson (aim ≤ 3)

### L0099 — A Card for You!
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0109 — The Little Mouse's Trip
- **info** lets-overuse `(lesson)` — 7 "Let's" in one lesson (aim ≤ 3)

### L0116 — My Poster
- **info** lets-overuse `(lesson)` — 8 "Let's" in one lesson (aim ≤ 3)

### L0122 — Hello Around the World
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0126 — How's the Weather Today?
- **info** lets-overuse `(lesson)` — 6 "Let's" in one lesson (aim ≤ 3)

### L0127 — Let's Play Tag!
- **info** lets-overuse `(lesson)` — 9 "Let's" in one lesson (aim ≤ 3)

### L0128 — Rainy Day Games
- **info** lets-overuse `(lesson)` — 11 "Let's" in one lesson (aim ≤ 3)

### L0129 — Hot Day, Cold Day
- **info** lets-overuse `(lesson)` — 8 "Let's" in one lesson (aim ≤ 3)

### L0130 — Rainy Day Plans
- **info** lets-overuse `(lesson)` — 14 "Let's" in one lesson (aim ≤ 3)

### L0132 — Friday, Saturday, Sunday
- **info** lets-overuse `(lesson)` — 5 "Let's" in one lesson (aim ≤ 3)

### L0134 — Let's Play on Saturday!
- **info** lets-overuse `(lesson)` — 11 "Let's" in one lesson (aim ≤ 3)

### L0135 — Our Weekly Schedule
- **info** lets-overuse `(lesson)` — 11 "Let's" in one lesson (aim ≤ 3)

### L0142 — I Have a Ruler.
- **info** lets-overuse `(lesson)` — 10 "Let's" in one lesson (aim ≤ 3)

### L0144 — How Many Pencils?
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0145 — Sharing School Supplies
- **info** lets-overuse `(lesson)` — 6 "Let's" in one lesson (aim ≤ 3)

### L0146 — My Morning
- **info** lets-overuse `(lesson)` — 5 "Let's" in one lesson (aim ≤ 3)

### L0147 — My Afternoon
- **info** lets-overuse `(lesson)` — 6 "Let's" in one lesson (aim ≤ 3)

### L0149 — Ready for School!
- **info** lets-overuse `(lesson)` — 6 "Let's" in one lesson (aim ≤ 3)

### L0150 — World 5 Grand Review
- **info** lets-overuse `(lesson)` — 10 "Let's" in one lesson (aim ≤ 3)

### L0152 — Small Letters n to z
- **info** near-duplicate `(lesson)` — lines differ by 1–2 letters (typo?)  
  > Is this p or q? / Is this b or d?
- **info** near-duplicate `(lesson)` — lines differ by 1–2 letters (typo?)  
  > Is this p or q? / Is this m or n?
- **info** near-duplicate `(lesson)` — lines differ by 1–2 letters (typo?)  
  > Is this b or d? / Is this m or n?

### L0153 — Look at the Sign!
- **info** lets-overuse `(lesson)` — 6 "Let's" in one lesson (aim ≤ 3)

### L0154 — Letters Around Town
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0155 — Town Sign Hunt
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0159 — My Dream Parfait
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0161 — This Is Our School
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0171 — First, Then
- **info** lets-overuse `(lesson)` — 6 "Let's" in one lesson (aim ≤ 3)

### L0177 — My School Day
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0179 — Let's Practice Together!
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0180 — World 6 Grand Review
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0181 — Hello, New Friends!
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0189 — A Birthday Wish
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0192 — What Do You Have on Monday?
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0193 — I Have Math and Art
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0205 — Town Interview
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0209 — Speech Rehearsal
- **info** lets-overuse `(lesson)` — 5 "Let's" in one lesson (aim ≤ 3)

### L0211 — Where Is the Station?
- **info** lets-overuse `(lesson)` — 5 "Let's" in one lesson (aim ≤ 3)

### L0218 — How Much Is It?
- **info** near-duplicate `(lesson)` — lines differ by 1–2 letters (typo?)  
  > It's 500 yen. / It's 800 yen.
- **info** near-duplicate `(lesson)` — lines differ by 1–2 letters (typo?)  
  > It's 500 yen. / It's 300 yen.
- **info** near-duplicate `(lesson)` — lines differ by 1–2 letters (typo?)  
  > It's 500 yen. / It's 300 yen!
- **info** near-duplicate `(lesson)` — lines differ by 1–2 letters (typo?)  
  > It's 500 yen. / It's 800 yen!
- **info** near-duplicate `(lesson)` — lines differ by 1–2 letters (typo?)  
  > It's 500 yen. / It's 200 yen.
- **info** near-duplicate `(lesson)` — lines differ by 1–2 letters (typo?)  
  > It's 500 yen. / It's 100 yen!
- **info** near-duplicate `(lesson)` — lines differ by 1–2 letters (typo?)  
  > It's 800 yen. / It's 300 yen.
- **info** near-duplicate `(lesson)` — lines differ by 1–2 letters (typo?)  
  > It's 800 yen. / It's 300 yen!
- **info** near-duplicate `(lesson)` — lines differ by 1–2 letters (typo?)  
  > It's 800 yen. / It's 200 yen.
- **info** near-duplicate `(lesson)` — lines differ by 1–2 letters (typo?)  
  > It's 800 yen. / It's 100 yen!
- **info** near-duplicate `(lesson)` — lines differ by 1–2 letters (typo?)  
  > It's 300 yen. / It's 800 yen!
- **info** near-duplicate `(lesson)` — lines differ by 1–2 letters (typo?)  
  > It's 300 yen. / It's 200 yen.
- **info** near-duplicate `(lesson)` — lines differ by 1–2 letters (typo?)  
  > It's 300 yen. / It's 100 yen!
- **info** near-duplicate `(lesson)` — lines differ by 1–2 letters (typo?)  
  > It's 300 yen! / It's 800 yen!
- **info** near-duplicate `(lesson)` — lines differ by 1–2 letters (typo?)  
  > It's 300 yen! / It's 200 yen.
- **info** near-duplicate `(lesson)` — lines differ by 1–2 letters (typo?)  
  > It's 300 yen! / It's 150 yen!
- **info** near-duplicate `(lesson)` — lines differ by 1–2 letters (typo?)  
  > It's 300 yen! / It's 100 yen!
- **info** near-duplicate `(lesson)` — lines differ by 1–2 letters (typo?)  
  > It's 800 yen! / It's 200 yen.
- **info** near-duplicate `(lesson)` — lines differ by 1–2 letters (typo?)  
  > It's 800 yen! / It's 150 yen!
- **info** near-duplicate `(lesson)` — lines differ by 1–2 letters (typo?)  
  > It's 800 yen! / It's 100 yen!
- **info** near-duplicate `(lesson)` — lines differ by 1–2 letters (typo?)  
  > It's 200 yen. / It's 100 yen!
- **info** near-duplicate `(lesson)` — lines differ by 1–2 letters (typo?)  
  > It's 150 yen! / It's 100 yen!

### L0219 — Here You Are
- **info** near-duplicate `(lesson)` — lines differ by 1–2 letters (typo?)  
  > Here you are. 500 yen! / Here you are. 600 yen!

### L0220 — Restaurant Role-Play
- **info** near-duplicate `(lesson)` — lines differ by 1–2 letters (typo?)  
  > It's 700 yen. / It's 600 yen.
- **info** near-duplicate `(lesson)` — lines differ by 1–2 letters (typo?)  
  > It's 700 yen. / It's 900 yen.
- **info** near-duplicate `(lesson)` — lines differ by 1–2 letters (typo?)  
  > It's 600 yen. / It's 900 yen.

### L0222 — You Can See Mount Fuji
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0231 — Our Town
- **info** lets-overuse `(lesson)` — 7 "Let's" in one lesson (aim ≤ 3)

### L0233 — I Want a Pool in Our Town
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0237 — Treasure Hunt
- **info** lets-overuse `(lesson)` — 5 "Let's" in one lesson (aim ≤ 3)

### L0238 — Road Cafe Quiz Show
- **info** near-duplicate `(lesson)` — lines differ by 1–2 letters (typo?)  
  > It's 400 yen! / It's 300 yen!

### L0241 — This Is Me!
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0255 — Travel Agency Role-Play
- **info** lets-overuse `(lesson)` — 5 "Let's" in one lesson (aim ≤ 3)

### L0274 — Animals in Danger
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0283 — Bow or Shake Hands?
- **info** lets-overuse `(lesson)` — 5 "Let's" in one lesson (aim ≤ 3)

### L0291 — We Can Save the Sea
- **info** lets-overuse `(lesson)` — 7 "Let's" in one lesson (aim ≤ 3)

### L0293 — Reduce, Reuse, Recycle
- **info** lets-overuse `(lesson)` — 5 "Let's" in one lesson (aim ≤ 3)

### L0294 — Save Energy
- **info** lets-overuse `(lesson)` — 7 "Let's" in one lesson (aim ≤ 3)

### L0295 — Save the Earth Idea Meeting
- **info** lets-overuse `(lesson)` — 9 "Let's" in one lesson (aim ≤ 3)

### L0296 — My Proposal Speech
- **info** lets-overuse `(lesson)` — 12 "Let's" in one lesson (aim ≤ 3)

### L0298 — Proposal Speech Rehearsal
- **info** lets-overuse `(lesson)` — 6 "Let's" in one lesson (aim ≤ 3)

### L0301 — What's Your Best Memory?
- **info** lets-overuse `(lesson)` — 5 "Let's" in one lesson (aim ≤ 3)

### L0303 — We Visited Kyoto
- **info** lets-overuse `(lesson)` — 5 "Let's" in one lesson (aim ≤ 3)

### L0304 — My Album Page
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0305 — Memory Album
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0308 — Our Teacher Said Well Done
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0309 — There Were Many People
- **info** lets-overuse `(lesson)` — 5 "Let's" in one lesson (aim ≤ 3)

### L0310 — Sports Day News
- **info** lets-overuse `(lesson)` — 9 "Let's" in one lesson (aim ≤ 3)

### L0313 — I Practice Every Day
- **info** lets-overuse `(lesson)` — 5 "Let's" in one lesson (aim ≤ 3)

### L0321 — Thank You for Your Help
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0324 — A Message for Our Teacher
- **info** lets-overuse `(lesson)` — 6 "Let's" in one lesson (aim ≤ 3)

### L0325 — Thank-You Party
- **info** lets-overuse `(lesson)` — 5 "Let's" in one lesson (aim ≤ 3)

### L0333 — Are You Ready?
- **info** lets-overuse `(lesson)` — 5 "Let's" in one lesson (aim ≤ 3)

### L0336 — Do You Like Basketball?
- **info** lets-overuse `(lesson)` — 6 "Let's" in one lesson (aim ≤ 3)

### L0337 — I Can Use a Computer.
- **info** lets-overuse `(lesson)` — 5 "Let's" in one lesson (aim ≤ 3)

### L0340 — Club Trial Review
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0342 — Where Is the Library?
- **info** lets-overuse `(lesson)` — 5 "Let's" in one lesson (aim ≤ 3)

### L0346 — Where Did You Go?
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0359 — Grand Finale Review
- **info** lets-overuse `(lesson)` — 5 "Let's" in one lesson (aim ≤ 3)

### L0365 — Hello, Sunrise Harbor!
- **info** lets-overuse `(lesson)` — 6 "Let's" in one lesson (aim ≤ 3)

### L0372 — Sometimes I Forget
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0379 — Who Catches the Fish?
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0381 — Really? Me Too!
- **info** lets-overuse `(lesson)` — 5 "Let's" in one lesson (aim ≤ 3)

### L0385 — Chat Time at the Harbor
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0391 — Welcome to the Market!
- **info** lets-overuse `(lesson)` — 7 "Let's" in one lesson (aim ≤ 3)

### L0395 — Shopping List Game
- **info** lets-overuse `(lesson)` — 13 "Let's" in one lesson (aim ≤ 3)

### L0397 — Fifty, Sixty, a Hundred
- **info** lets-overuse `(lesson)` — 5 "Let's" in one lesson (aim ≤ 3)

### L0403 — Mix It Well
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0405 — Our Market Recipe
- **info** lets-overuse `(lesson)` — 6 "Let's" in one lesson (aim ≤ 3)

### L0418 — A Recipe Card
- **info** lets-overuse `(lesson)` — 5 "Let's" in one lesson (aim ≤ 3)

### L0421 — The Wind Is Blowing!
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0441 — A Rainy Afternoon
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0450 — World 15 Grand Review
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0455 — Ruins Diary, Day One
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0459 — Where Did You Go Last Weekend?
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0460 — Weekend Talk
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0474 — My Best Day Ever
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0475 — Memory Interview
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0478 — My Diary Page
- **info** lets-overuse `(lesson)` — 6 "Let's" in one lesson (aim ≤ 3)

### L0483 — I'm Going to Visit My Grandma
- **info** lets-overuse `(lesson)` — 6 "Let's" in one lesson (aim ≤ 3)

### L0484 — Are You Going to Join Us?
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0488 — It Won't Be Cold
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0500 — Lesson 500 Star Party
- **info** lets-overuse `(lesson)` — 6 "Let's" in one lesson (aim ≤ 3)

### L0502 — My Own Constellation
- **info** lets-overuse `(lesson)` — 10 "Let's" in one lesson (aim ≤ 3)

### L0508 — A Note to Future Me
- **info** lets-overuse `(lesson)` — 6 "Let's" in one lesson (aim ≤ 3)

### L0509 — Starfall Observatory Review
- **info** lets-overuse `(lesson)` — 5 "Let's" in one lesson (aim ≤ 3)

### L0511 — Hello! Hello! Hello!
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0518 — Better and Best
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0520 — Group Ranking Survey
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0526 — The Unhappy Echo
- **info** lets-overuse `(lesson)` — 5 "Let's" in one lesson (aim ≤ 3)

### L0528 — I Think So, Too
- **info** lets-overuse `(lesson)` — 5 "Let's" in one lesson (aim ≤ 3)

### L0536 — The Biggest Echo
- **info** lets-overuse `(lesson)` — 8 "Let's" in one lesson (aim ≤ 3)

### L0538 — Valley Guidebook
- **info** lets-overuse `(lesson)` — 5 "Let's" in one lesson (aim ≤ 3)

### L0544 — Like This?
- **info** lets-overuse `(lesson)` — 6 "Let's" in one lesson (aim ≤ 3)

### L0547 — Next, Cut Along the Line
- **info** lets-overuse `(lesson)` — 5 "Let's" in one lesson (aim ≤ 3)

### L0549 — Let's Try Again
- **info** lets-overuse `(lesson)` — 10 "Let's" in one lesson (aim ≤ 3)

### L0555 — Workshop Rules Poster
- **info** lets-overuse `(lesson)` — 5 "Let's" in one lesson (aim ≤ 3)

### L0564 — Reuse and Remake
- **info** lets-overuse `(lesson)` — 5 "Let's" in one lesson (aim ≤ 3)

### L0567 — It's Broken!
- **info** lets-overuse `(lesson)` — 6 "Let's" in one lesson (aim ≤ 3)

### L0571 — Drums on the Island
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0572 — Would You Like to Come?
- **info** lets-overuse `(lesson)` — 6 "Let's" in one lesson (aim ≤ 3)

### L0573 — I'd Love To, But...
- **info** lets-overuse `(lesson)` — 6 "Let's" in one lesson (aim ≤ 3)

### L0574 — Shall We Dance?
- **info** lets-overuse `(lesson)` — 6 "Let's" in one lesson (aim ≤ 3)

### L0575 — Festival Invitation
- **info** lets-overuse `(lesson)` — 5 "Let's" in one lesson (aim ≤ 3)

### L0585 — Host Family Day
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0588 — Practice, Practice!
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0589 — Why Don't We...?
- **info** lets-overuse `(lesson)` — 6 "Let's" in one lesson (aim ≤ 3)

### L0593 — Stage 2 Review: Future
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0596 — Memory Album
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0597 — My Five-Sentence Speech
- **info** lets-overuse `(lesson)` — 5 "Let's" in one lesson (aim ≤ 3)

### L0599 — Festival Eve
- **info** lets-overuse `(lesson)` — 6 "Let's" in one lesson (aim ≤ 3)

### L0605 — Are You Free on Saturday?
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0618 — While We Were Sleeping
- **info** lets-overuse `(lesson)` — 5 "Let's" in one lesson (aim ≤ 3)

### L0633 — Who Wrote It?
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0650 — Feelings Map
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0653 — Read It with Feeling
- **info** lets-overuse `(lesson)` — 5 "Let's" in one lesson (aim ≤ 3)

### L0655 — Story Theater
- **info** lets-overuse `(lesson)` — 6 "Let's" in one lesson (aim ≤ 3)

### L0656 — The Book That Won't Open
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0664 — Measure It!
- **info** lets-overuse `(lesson)` — 6 "Let's" in one lesson (aim ≤ 3)

### L0666 — I Predict It Will Float
- **info** lets-overuse `(lesson)` — 8 "Let's" in one lesson (aim ≤ 3)

### L0668 — The Result Was Surprising
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0673 — What Happens If...?
- **info** lets-overuse `(lesson)` — 5 "Let's" in one lesson (aim ≤ 3)

### L0678 — Rice Is Grown in Japan
- **info** lets-overuse `(lesson)` — 5 "Let's" in one lesson (aim ≤ 3)

### L0681 — Seeds Need Water
- **info** lets-overuse `(lesson)` — 6 "Let's" in one lesson (aim ≤ 3)

### L0684 — Plants Need Sunlight
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0688 — My Lab Report
- **info** lets-overuse `(lesson)` — 5 "Let's" in one lesson (aim ≤ 3)

### L0691 — All Aboard the Cloud Train
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0695 — At the Station
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0700 — Experience Bingo
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0701 — I'm Lost
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0702 — I Missed the Train!
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0703 — I Left My Bag on the Train
- **info** lets-overuse `(lesson)` — 6 "Let's" in one lesson (aim ≤ 3)

### L0705 — Help at the Station
- **info** lets-overuse `(lesson)` — 9 "Let's" in one lesson (aim ≤ 3)

### L0709 — Lunch on the Train
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0716 — My Travel Blog
- **info** lets-overuse `(lesson)` — 5 "Let's" in one lesson (aim ≤ 3)

### L0721 — Into the Cave
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0722 — There's a Door at the Back
- **info** lets-overuse `(lesson)` — 8 "Let's" in one lesson (aim ≤ 3)

### L0725 — Cave Map
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0726 — It Might Be a Bat
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0731 — Look at These Footprints
- **info** lets-overuse `(lesson)` — 5 "Let's" in one lesson (aim ≤ 3)

### L0732 — The Missing Crown
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0733 — Where Were You?
- **info** lets-overuse `(lesson)` — 5 "Let's" in one lesson (aim ≤ 3)

### L0734 — Do You Know Who Did It?
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0735 — Clue Board
- **info** lets-overuse `(lesson)` — 9 "Let's" in one lesson (aim ≤ 3)

### L0736 — It Has Four Legs
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0739 — Write Your Own Riddle
- **info** lets-overuse `(lesson)` — 6 "Let's" in one lesson (aim ≤ 3)

### L0743 — It Can't Be Haru
- **info** lets-overuse `(lesson)` — 6 "Let's" in one lesson (aim ≤ 3)

### L0750 — World 25 Grand Review
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0771 — Costumes and Props
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0773 — Break a Leg!
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0785 — I Hope You Feel Better
- **info** lets-overuse `(lesson)` — 11 "Let's" in one lesson (aim ≤ 3)

### L0789 — Screen Time
- **info** lets-overuse `(lesson)` — 7 "Let's" in one lesson (aim ≤ 3)

### L0790 — Habit Survey
- **info** lets-overuse `(lesson)` — 6 "Let's" in one lesson (aim ≤ 3)

### L0791 — I've Lived Here for Ten Years
- **info** lets-overuse `(lesson)` — 5 "Let's" in one lesson (aim ≤ 3)

### L0801 — When I'm Worried
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0803 — It's OK to Feel Sad
- **info** lets-overuse `(lesson)` — 6 "Let's" in one lesson (aim ≤ 3)

### L0804 — Kind Words
- **info** lets-overuse `(lesson)` — 5 "Let's" in one lesson (aim ≤ 3)

### L0806 — A Healthy Week Plan
- **info** lets-overuse `(lesson)` — 5 "Let's" in one lesson (aim ≤ 3)

### L0809 — Village of Springs Review
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0810 — World 27 Grand Review
- **info** lets-overuse `(lesson)` — 5 "Let's" in one lesson (aim ≤ 3)

### L0811 — A Rainbow Bridge
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0813 — How About in Your Country?
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0814 — That's Interesting!
- **info** lets-overuse `(lesson)` — 9 "Let's" in one lesson (aim ≤ 3)

### L0815 — Culture Comparison Chart
- **info** lets-overuse `(lesson)` — 7 "Let's" in one lesson (aim ≤ 3)

### L0820 — Japan Guide Video
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0826 — Video Call with a Pen Pal
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0828 — Stage 3 Review: Story and Mystery
- **info** lets-overuse `(lesson)` — 8 "Let's" in one lesson (aim ≤ 3)

### L0829 — Stage 3 Review: Experiences
- **info** lets-overuse `(lesson)` — 6 "Let's" in one lesson (aim ≤ 3)

### L0835 — Friendship Festival
- **info** lets-overuse `(lesson)` — 9 "Let's" in one lesson (aim ≤ 3)

### L0839 — Rainbow Bridge Review
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0841 — The Lighthouse of Ideas
- **info** lets-overuse `(lesson)` — 5 "Let's" in one lesson (aim ≤ 3)

### L0850 — Agree or Disagree Game
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0851 — What Do You Think?
- **info** lets-overuse `(lesson)` — 5 "Let's" in one lesson (aim ≤ 3)

### L0852 — Let's Hear from Everyone
- **info** lets-overuse `(lesson)` — 6 "Let's" in one lesson (aim ≤ 3)

### L0853 — Taking Turns
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0854 — Let's Decide
- **info** lets-overuse `(lesson)` — 11 "Let's" in one lesson (aim ≤ 3)

### L0855 — Class Meeting Role-Play
- **info** lets-overuse `(lesson)` — 11 "Let's" in one lesson (aim ≤ 3)

### L0856 — What Do You Mean?
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0861 — Fact or Opinion?
- **info** lets-overuse `(lesson)` — 6 "Let's" in one lesson (aim ≤ 3)

### L0863 — Is That True?
- **info** lets-overuse `(lesson)` — 9 "Let's" in one lesson (aim ≤ 3)

### L0866 — Mini Discussion: Homework
- **info** lets-overuse `(lesson)` — 5 "Let's" in one lesson (aim ≤ 3)

### L0867 — Mini Discussion: Pets at School
- **info** lets-overuse `(lesson)` — 5 "Let's" in one lesson (aim ≤ 3)

### L0869 — Lighthouse of Ideas Review
- **info** lets-overuse `(lesson)` — 9 "Let's" in one lesson (aim ≤ 3)

### L0871 — Welcome to the City of Tomorrow
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0879 — Who Am I?
- **info** lets-overuse `(lesson)` — 5 "Let's" in one lesson (aim ≤ 3)

### L0887 — Screens Everywhere
- **info** lets-overuse `(lesson)` — 7 "Let's" in one lesson (aim ≤ 3)

### L0889 — AI Helpers
- **info** lets-overuse `(lesson)` — 6 "Let's" in one lesson (aim ≤ 3)

### L0892 — Schools in the Future
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0893 — Homes in the Future
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0900 — World 30 Grand Review
- **info** lets-overuse `(lesson)` — 5 "Let's" in one lesson (aim ≤ 3)

### L0901 — The Corridor of Time
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0904 — Old Toys, New Toys
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0911 — She Was Born in a Small Village
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0913 — She Became a Scientist
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0915 — A Life in Five Sentences
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0916 — Timeline Talk
- **info** lets-overuse `(lesson)` — 5 "Let's" in one lesson (aim ≤ 3)

### L0917 — It Had Already Started
- **info** lets-overuse `(lesson)` — 5 "Let's" in one lesson (aim ≤ 3)

### L0919 — What If?
- **info** lets-overuse `(lesson)` — 7 "Let's" in one lesson (aim ≤ 3)

### L0920 — Our Town's Timeline
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0928 — My Hero Report
- **info** lets-overuse `(lesson)` — 5 "Let's" in one lesson (aim ≤ 3)

### L0929 — Corridor of Time Review
- **info** lets-overuse `(lesson)` — 12 "Let's" in one lesson (aim ≤ 3)

### L0932 — Hot Days, Cold Nights
- **info** lets-overuse `(lesson)` — 7 "Let's" in one lesson (aim ≤ 3)

### L0933 — Sand, Rocks and Oases
- **info** lets-overuse `(lesson)` — 6 "Let's" in one lesson (aim ≤ 3)

### L0936 — Camels Are Amazing
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0942 — It's Located in the North
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0951 — Water Is Precious
- **info** lets-overuse `(lesson)` — 6 "Let's" in one lesson (aim ≤ 3)

### L0952 — Because of the Heat
- **info** lets-overuse `(lesson)` — 5 "Let's" in one lesson (aim ≤ 3)

### L0955 — Save Water Campaign
- **info** lets-overuse `(lesson)` — 7 "Let's" in one lesson (aim ≤ 3)

### L0957 — Geography Quiz Rally
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0958 — My Graph Report
- **info** lets-overuse `(lesson)` — 7 "Let's" in one lesson (aim ≤ 3)

### L0959 — Desert of the Sun Review
- **info** lets-overuse `(lesson)` — 6 "Let's" in one lesson (aim ≤ 3)

### L0960 — World 32 Grand Review
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0961 — The Island of Fire
- **info** lets-overuse `(lesson)` — 6 "Let's" in one lesson (aim ≤ 3)

### L0964 — Hot Springs and Islands
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0966 — Why Do Earthquakes Happen?
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0971 — Our Emergency Kit
- **info** lets-overuse `(lesson)` — 10 "Let's" in one lesson (aim ≤ 3)

### L0974 — Waterproof and Fireproof
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0977 — Stay Calm
- **info** lets-overuse `(lesson)` — 10 "Let's" in one lesson (aim ≤ 3)

### L0978 — As Soon As the Shaking Stops
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0981 — Helping Each Other
- **info** lets-overuse `(lesson)` — 8 "Let's" in one lesson (aim ≤ 3)

### L0982 — Kind Words for Neighbors
- **info** lets-overuse `(lesson)` — 8 "Let's" in one lesson (aim ≤ 3)

### L0986 — A Safety Poster
- **info** lets-overuse `(lesson)` — 13 "Let's" in one lesson (aim ≤ 3)

### L0988 — My Safety Promise
- **info** lets-overuse `(lesson)` — 5 "Let's" in one lesson (aim ≤ 3)

### L0990 — World 33 Grand Review
- **info** lets-overuse `(lesson)` — 5 "Let's" in one lesson (aim ≤ 3)

### L0994 — Gate 23B
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0998 — Transfer to Another Flight
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L0999 — Changing Money
- **info** lets-overuse `(lesson)` — 7 "Let's" in one lesson (aim ≤ 3)

### L1006 — My Suitcase Didn't Arrive
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L1008 — Could You Change It Instead?
- **info** lets-overuse `(lesson)` — 6 "Let's" in one lesson (aim ≤ 3)

### L1009 — I Lost My Passport
- **info** lets-overuse `(lesson)` — 7 "Let's" in one lesson (aim ≤ 3)

### L1011 — Exploring the City
- **info** lets-overuse `(lesson)` — 5 "Let's" in one lesson (aim ≤ 3)

### L1012 — At the Restaurant
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L1013 — Which Floor?
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L1014 — Museum Tickets
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L1017 — Travel Brochure
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L1018 — My Travel Journal
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L1019 — Airport of Wings Review
- **info** lets-overuse `(lesson)` — 8 "Let's" in one lesson (aim ≤ 3)

### L1020 — World 34 Grand Review
- **info** lets-overuse `(lesson)` — 5 "Let's" in one lesson (aim ≤ 3)

### L1025 — School Rules Discussion
- **info** lets-overuse `(lesson)` — 7 "Let's" in one lesson (aim ≤ 3)

### L1028 — Standing Up for a Friend
- **info** lets-overuse `(lesson)` — 7 "Let's" in one lesson (aim ≤ 3)

### L1030 — Kindness Campaign
- **info** lets-overuse `(lesson)` — 7 "Let's" in one lesson (aim ≤ 3)

### L1037 — How About Making a Map?
- **info** lets-overuse `(lesson)` — 10 "Let's" in one lesson (aim ≤ 3)

### L1038 — Let's Find a Compromise
- **info** lets-overuse `(lesson)` — 7 "Let's" in one lesson (aim ≤ 3)

### L1039 — Vote and Report
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L1041 — Animals and Us
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L1043 — Stage 4 Review: Opinions
- **info** lets-overuse `(lesson)` — 6 "Let's" in one lesson (aim ≤ 3)

### L1047 — My Proposal Letter
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L1048 — Final Debate Practice
- **info** lets-overuse `(lesson)` — 5 "Let's" in one lesson (aim ≤ 3)

### L1049 — Hall of Wisdom Review
- **info** lets-overuse `(lesson)` — 5 "Let's" in one lesson (aim ≤ 3)

### L1059 — Is This Website Reliable?
- **info** lets-overuse `(lesson)` — 6 "Let's" in one lesson (aim ≤ 3)

### L1064 — Notes, Not Sentences
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L1069 — In Conclusion
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L1075 — Q&A Session
- **info** lets-overuse `(lesson)` — 5 "Let's" in one lesson (aim ≤ 3)

### L1077 — Protecting the Deep Sea
- **info** lets-overuse `(lesson)` — 5 "Let's" in one lesson (aim ≤ 3)

### L1079 — Deep Sea City Review
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L1083 — Why the Moon Changes
- **info** lets-overuse `(lesson)` — 6 "Let's" in one lesson (aim ≤ 3)

### L1084 — Tales from Many Lands
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L1088 — As Brave as a Lion
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L1089 — Crash! Splash! Creak!
- **info** lets-overuse `(lesson)` — 8 "Let's" in one lesson (aim ≤ 3)

### L1096 — Planning My Story
- **info** lets-overuse `(lesson)` — 6 "Let's" in one lesson (aim ≤ 3)

### L1098 — The Turning Point
- **info** lets-overuse `(lesson)` — 5 "Let's" in one lesson (aim ≤ 3)

### L1121 — We Had a Fight
- **info** lets-overuse `(lesson)` — 9 "Let's" in one lesson (aim ≤ 3)

### L1122 — I Didn't Mean to Hurt You
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L1123 — I Should Have Listened
- **info** lets-overuse `(lesson)` — 6 "Let's" in one lesson (aim ≤ 3)

### L1124 — Let's Make Up
- **info** lets-overuse `(lesson)` — 8 "Let's" in one lesson (aim ≤ 3)

### L1127 — Trust Me
- **info** lets-overuse `(lesson)` — 7 "Let's" in one lesson (aim ≤ 3)

### L1128 — Persuade with Reasons
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L1132 — Deep Interview Questions
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L1137 — A Letter to a Friend
- **info** lets-overuse `(lesson)` — 6 "Let's" in one lesson (aim ≤ 3)

### L1138 — Kindness Chain
- **info** lets-overuse `(lesson)` — 6 "Let's" in one lesson (aim ≤ 3)

### L1141 — The World Round Table
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L1142 — Food Waste
- **info** lets-overuse `(lesson)` — 6 "Let's" in one lesson (aim ≤ 3)

### L1144 — Every Child Can Learn
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L1145 — Our World Map of Challenges
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L1146 — From the Farmer's Point of View
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L1147 — From the Shop's Point of View
- **info** lets-overuse `(lesson)` — 5 "Let's" in one lesson (aim ≤ 3)

### L1150 — Many Points of View
- **info** lets-overuse `(lesson)` — 6 "Let's" in one lesson (aim ≤ 3)

### L1155 — Mini Debate
- **info** lets-overuse `(lesson)` — 6 "Let's" in one lesson (aim ≤ 3)

### L1161 — Preparing for the Conference
- **info** lets-overuse `(lesson)` — 5 "Let's" in one lesson (aim ≤ 3)

### L1165 — Reaching an Agreement
- **info** lets-overuse `(lesson)` — 5 "Let's" in one lesson (aim ≤ 3)

### L1167 — My Global Opinion Essay
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L1168 — A Message to the World
- **info** lets-overuse `(lesson)` — 12 "Let's" in one lesson (aim ≤ 3)

### L1169 — World Round Table Review
- **info** lets-overuse `(lesson)` — 5 "Let's" in one lesson (aim ≤ 3)

### L1170 — World 39 Grand Review
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

### L1172 — Back to the Forest
- **info** lets-overuse `(lesson)` — 6 "Let's" in one lesson (aim ≤ 3)

### L1173 — I've Learned So Much
- **info** lets-overuse `(lesson)` — 8 "Let's" in one lesson (aim ≤ 3)

### L1176 — My Best Work
- **info** lets-overuse `(lesson)` — 5 "Let's" in one lesson (aim ≤ 3)

### L1191 — Thank You, Everyone
- **info** lets-overuse `(lesson)` — 7 "Let's" in one lesson (aim ≤ 3)

### L1192 — Thank You, Ms. Emma
- **info** lets-overuse `(lesson)` — 7 "Let's" in one lesson (aim ≤ 3)

### L1194 — Final Speech Rehearsal
- **info** lets-overuse `(lesson)` — 4 "Let's" in one lesson (aim ≤ 3)

## 書きかたの ゆれ（はんい ぜんたい）
- "riko" ×316 (L0003, L0012, L0014, …) vs "r-I-K-O" ×2 (L0182, L0185)
- "yes. I'm ready" ×29 (L0003, L0035, L0118, …) vs "yes, I'm ready" ×2 (L0772, L0773)
- "yes. Let's go" ×14 (L0003, L0054, L0057, …) vs "yes, let's go" ×1 (L0796)
- "thank you" ×56 (L0007, L0010, L0019, …) vs "thank-you" ×1 (L0569)
- "hmm. Yes, I do" ×1 (L0020) vs "hmm. yes, I do" ×1 (L0088)
- "OK. Here I go" ×6 (L0035, L0074, L0180, …) vs "OK, here I go" ×1 (L1119)
- "oh. There it is. Thanks" ×2 (L0060, L0424) vs "oh, there it is. Thanks" ×1 (L0371)
- "here. Have some water" ×1 (L0067) vs "here, have some water" ×1 (L0796)
- "wow, so many" ×2 (L0072, L0089) vs "wow. So many" ×1 (L0291)
- "beep, beep" ×1 (L0104) vs "beep beep" ×1 (L0498)
- "wow, great" ×11 (L0120, L0199, L0202, …) vs "wow. Great" ×2 (L0228, L0240)
- "thank you. You, too" ×1 (L0124) vs "thank you. You too" ×1 (L0710)
- "say thank you and bow" ×4 (L0145, L0160, L0380, …) vs "say, "Thank you!" and bow" ×1 (L0633)
- "once upon a time" ×5 (L0174, L0175, L0654, …) vs "once. upon. a. time" ×1 (L0778)
- "make an x with your arms" ×1 (L0178) vs "make an X with your arms" ×1 (L0386)
- "blue like the sea" ×1 (L0184) vs "blue, like the sea" ×1 (L0290)
- "january, February, March, April" ×1 (L0186) vs "january, February, March, April," ×1 (chant:c-10)
- "that's all, thank you" ×1 (L0219) vs "that's all. Thank you" ×1 (L0825)
- "bow and say thank you" ×10 (L0219, L0298, L0520, …) vs "bow and say, “Thank you!”" ×3 (L1001, L1180, L1191)
- "bow like this" ×1 (L0221) vs "bow. Like this" ×1 (L0297)
- "wow. I want to see it" ×4 (L0221, L0222, L0303, …) vs "wow, I want to see it" ×1 (L0286)
- "wow. Lucky you" ×1 (L0232) vs "wow, lucky you" ×1 (L0372)
- "wow, early" ×3 (L0341, L0344, L0345) vs "wow. Early" ×1 (L0375)
- "oh. Thank you" ×2 (L0371, L0770) vs "oh, thank you" ×1 (L0611) vs "oh. thank you" ×1 (L0770)
- "let's pretend I'm a kid from this town. Hi. I like collecting badges" ×1 (L0381) vs "let's pretend. I'm a kid from this town. Hi. I like collecting badges" ×1 (L0381)
- "OK. I'll try" ×2 (L0433, L0802) vs "OK, I'll try" ×1 (L0834)
- "yes. I think so, too" ×2 (L0498, L0528) vs "yes, I think so, too" ×2 (L0528, L0637)
- "shout Bingo" ×1 (L0506) vs "shout, "Bingo" ×1 (L0700)
- "yes. Of course" ×1 (L0507) vs "yes, of course" ×1 (L0776)
- "yes. It really is" ×1 (L0510) vs "yes, it really is" ×1 (L0753)
- "whisper thank you" ×1 (L0537) vs "whisper, "Thank you" ×1 (L0651)
- "yes, that's right" ×5 (L0544, L0546, L0694, …) vs "yes. That's right" ×2 (L0724, L0736)
- "rub your tummy and say yum" ×1 (L0582) vs "rub your tummy and say, “Yum!”" ×1 (L1174)
- "hello everyone welcome to our show" ×1 (L0598) vs "hello, everyone. Welcome to our show" ×1 (L0598)
- "yes, loud and clear" ×5 (L0606, L0607, L0630, …) vs "yes. Loud and clear" ×1 (L0780)
- "dear Ms. Emma, How are you" ×1 (L0621) vs "dear Ms. Emma, how are you" ×1 (L0621)
- "this emoji means "I'm excited" ×1 (L0626) vs "this emoji means I'm excited" ×1 (L0626)
- "wow. Everyone is clapping" ×3 (L0635, L0715, L0955) vs "wow, everyone is clapping" ×3 (L0670, L0685, L0690)
- "shout, "Help" ×1 (L0651) vs "shout, Help" ×1 (L0762)
- "stem" ×2 (L0682, L0938) vs "STEM" ×2 (L0889, L0898)
- "sure. Go ahead" ×3 (L0708, L0833, L1119) vs "sure, go ahead" ×1 (L0853)
- "let's try that scene again. From the top" ×1 (L0770) vs "let's try that scene again from the top" ×1 (L0770)
- "take a deep breath. In and out" ×1 (L0773) vs "take a deep breath, in and out" ×1 (L1113)
- "yes. Thank you" ×1 (L0998) vs "yes, thank you" ×1 (L1071)
- "put your hand on your heart and say thank you" ×2 (L1112, L1169) vs "put your hand on your heart and say, “Thank you!”" ×1 (L1010)
- "six years ago. I didn't know any English. How was that" ×1 (L1194) vs "six years ago, I didn't know any English. How was that" ×1 (L1194)
