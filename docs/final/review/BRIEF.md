# FINAL Work list 3 — content review brief (for each reviewer agent)

You are ONE of three independent reviewers of an English course for Japanese children. Work alone; do not try to agree with
other reviewers. Your file is a text dump of 15 lessons (`.tmp/review/world-NNa.txt` or `...b.txt`). Every line is
`<JSON path>: <text>` inside `## L<n> (lessons[i]) <title>` sections. At the end of each lesson there is a "generated quiz"
(made by code from the item data above it; its "解説" is the explanation a child sees after a wrong answer).

## The product
- Japanese families, children 6-12. EVERY child starts at L1. **Lessons 1-200 are taken by 1st graders (age 6-7);
  lessons 201-400 by 2nd graders (age 7-8).** The same grade 1-2 rules apply to both (no kanji, no reading/typing tasks).
  `school.grade` (小1/小2/小3/小4) only says which school-curriculum topic a lesson borrows; it is NOT the child's grade.
  So any child-facing text that says "this is 3rd-grade English" etc. is wrong for our child.
- **Lessons 401-600 are taken by 3rd graders (age 8-9).** From L401 child-facing Japanese MAY use simple kanji taught in
  Japanese grades 1-2 (e.g. 日・月・小・大・名前・先生・山・音), but harder kanji (e.g. 称・単数・港・都・王国 for this age) should
  be kana. Grade 3-4 children can see letters and single short words, but still no sentence reading/writing tasks
  ("Read this sentence", "Write it down", 音読 of sentences). Short listen-and-say is fine.
- **Lessons 601-800 are taken by 4th graders (age 9-10).** Child-facing Japanese MAY use kanji taught in Japanese grades 1-3
  (e.g. 日・名前・先生・音・島・港・世界・夏休み・練習・発表・問題), but kanji from grade 4 and up (e.g. 英・節・勢・複・過・詞・現在・完了・縮・劇・描・洞)
  should be kana, and grammar jargon (過去形・現在完了・短縮形・複合語・母音・子音) should be child words (すぎた かたち・みじかく した かたち など, as in worlds 15-20).
  Same task rule as grade 3: letters and single short words are fine, but no sentence reading/writing tasks for the child
  ("Read this sentence", "Write it down", "write a letter/diary", 音読 of sentences) → say/tell versions. A child at L601-800 is a 4th grader:
  text that makes the child a 5th/6th grader, graduating or entering junior high is wrong (objective).
- **Lessons 801-1000 are taken by 5th graders (age 10-11).** Child-facing Japanese MAY use kanji taught in Japanese grades 1-4
  (e.g. 英語・説明・特別・関係・必ず・季節・願い), but kanji from grade 5 and up (e.g. 勢・詞・劇・賞・廊・架・過・複・現在・完了・確) should be kana.
  Grammar jargon (過去形・現在完了・過去分詞・受け身・母音・子音・動詞・名詞) should still be child words in subtitles, tips and quiz help
  (`school.grammar`/`testPoints` are for parents and may keep terms). Like Japanese 5th-grade English, the child MAY read a short sentence
  aloud or trace/copy a word, but long writing tasks for the child to produce ("write a letter/diary/report") → say/tell versions
  (the app cannot check writing). A child at L801-1000 is a 5th grader: text that makes the child a 6th grader, graduating or entering
  junior high is wrong (objective); talking about next year or older kids is fine.
- **Lessons 1001-1200 are taken by 6th graders (age 11-12).** Child-facing Japanese MAY use kanji taught in Japanese grades 1-5
  (e.g. 過去・現在・確認・提案・演技・資料・賞・講堂・総合), but grade-6 kanji (e.g. 詞・劇・砂・宇宙・誌・宝・論・片・異・遺・机・巻・郷・筋・廊・偉・漠)
  should be kana. Grammar jargon (過去分詞・現在完了・受け身・関係代名詞・母音・子音・動詞・名詞) should still be child words in subtitles, tips and quiz help
  (`school.grammar`/`testPoints` are for parents and may keep terms). Like Japanese 6th-grade English, the child MAY read short sentences
  aloud and copy a short sentence, but long writing tasks to produce ("write a letter/diary/report/speech") → say/tell versions.
  A child at L1001-1200 IS a 6th grader: graduation, "my best memory", and "junior high school next year" are fine. Lessons 901-1000
  are still 5th graders (6th grader / graduating / entering junior high = objective there).
- Many middle worlds were first written for older kids (topics like 中学校の入学式・部活・小6 はっぴょうかい). Our child at
  L301-600 is in 2nd/3rd grade: child-facing words like 小6・ちゅうがっこう(as "we start junior high")・6ねんせい that assume
  the child's own grade are wrong (objective). Talking ABOUT older kids (Riko's big brother joins a club) is fine.
- Teacher: Ms. Emma (エマせんせい), warm, upbeat, calm. Cast: Haru (boy, ぼく), Riko (girl, わたし), Kiko (friend), Birimo (the mascot).
  American English only (US spelling/usage). Original content, no company or brand names.
- Fields: `teacher.segments[i].say` = what Ms. Emma SAYS aloud (Japanese + English mixed; it is voiced by TTS).
  `subtitleJa` / `subtitleEn` = on-screen subtitles for that segment. `conversation.lines` = model dialog. `conversation.rolePlay` =
  scripted role-play: partner line → child picks one of 2 answers → partner `reply` to that answer; `closing` at the end.
  `recap.highlightsJa` = end-of-lesson summary. `tpr` = action commands. `vocab`/`school.expressions`/`tpr`/`phonics.words` = learning items.
- Grade 1-2 rules: child-facing Japanese is hiragana/katakana only (NO kanji, except what the product already shows such as 小1
  in `school.grade`), short phrases with spaces between bunsetsu (`きょうは はれ だよ`), friendly tone (〜してね・〜だよ・〜かな？),
  no reading-required or typing tasks. `teacherScript` is an internal summary (not voiced) but keep it kanji-free too.
- English for 6-7-year-olds: short, natural, child-directed. Ms. Emma praises the specific thing; never says "No."/"Wrong."

## What to look for (all reviewers)
1. Objective errors: grammar, spelling, wrong fact, wrong meaning, EN/JA mismatch (subtitle vs say, `ja` vs `en`), wrong speaker
   (the script says Riko said it but the dialog says Haru), a quiz/answer that does not match, kanji in child-facing Japanese,
   unnatural or wrong Japanese, a role-play `reply` that does not fit the answer it follows, a question with no answer.
2. Level: too hard / too long for a 6-7-year-old at this point, grammar not taught yet used as a target, a new word with no help.
3. Consistency with earlier lessons in your file (names, who is who, same phrase translated the same way, same character voice).
4. Kid-appropriateness: anything scary, unkind, unsafe, culturally insensitive, gender-stereotyped, or about money/brands.
5. Japanese naturalness: would a Japanese elementary teacher say it this way to a 1st grader? Odd word choice, stiff translationese.
6. Quiz explanations (解説) and choices: wrong, confusing, or two choices that mean the same thing.

## Your role (only the lens differs; everyone also does the list above)
- **A — American elementary school teacher**: is this what a US teacher/child would really say? Classroom realism, warmth.
- **B — child ESL / language-acquisition specialist (bilingual Japanese/English)**: level, progression, one new thing at a time,
  clarity of the Japanese explanations, EN/JA meaning match, Japanese naturalness for a 6-year-old.
- **C — voice actor reading `say` aloud (Japanese and English)**: rhythm, easy to say, good pauses, lines that TTS will misread
  (missing space between English and Japanese, `us.u`, symbols read aloud, a Japanese word that could be misread), awkward joins.

## Rules for your suggestions
- Suggest the SMALLEST natural fix. Do not rewrite for taste. Do not flag things that are fine. Quality over quantity:
  a typical lesson has 0-3 real problems.
- Learning-item English (`vocab[].en`, `school.expressions[].en`, `tpr[].en`, `phonics.words`, `conversation.lines[].en`,
  `conversation.aiTask.targetExpressions`) is used across tests and audio: flag it only for an objective error, and say so.
- Role-play: each child answer must stay a short sentence the child can say; keep the lesson's target expression in the answers.
- `say` in lessons 1-88 already has recorded audio; still flag real problems there, but not small style preferences.
- Do not change names, the lesson's scene, or its target grammar.

## Output (REQUIRED)
Write ONE file with the Write tool: `.tmp/review/findings/wNN{a|b}-{A|B|C}.jsonl` (the exact name is in your task).
One JSON object per line, no other text:
`{"L": 12, "path": "teacher.segments[3].say", "before": "<the FULL current text of that field, copied exactly>", "after": "<the FULL new text>", "cat": "objective|level|consistency|kid|ja|en|tts|quiz", "objective": true, "why": "<short reason in English>"}`
- `path` is exactly as in the dump (for a ` | `-joined list like `recap.highlightsJa`, use the element index: `recap.highlightsJa[1]`,
  and before/after are that element only).
- `objective: true` only for real errors (grammar, spelling, fact, wrong meaning, mismatch, wrong speaker, kanji, broken logic).
- For a problem in the generated quiz text that comes from code templates (not data), use `"path": "quiz-template"` and put the
  shown text in `before` and your idea in `after`.
- If your file has no problems, write an empty file. Then reply with one line: the number of findings.
