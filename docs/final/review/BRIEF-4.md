# FINAL Work list 4 — content review brief (library stories, chants, talk themes, yearly tests)

You are ONE of three independent reviewers of an English course for Japanese children. Work alone; do not try to agree with
other reviewers. Your file is a text dump (`.tmp/review4/<block>.txt`). Every line is `<JSON path>: <text>` inside `## <id> (...)` sections.
Lines like `(answer of X = choice N: text)` show the correct answer of a multiple-choice question (choices are 0-based).

## The product
- Japanese families, children 6-12. EVERY child starts at Lesson 1 of 1,200. Child's school grade by lesson:
  L1-200 = 1st grade, L201-400 = 2nd, L401-600 = 3rd, L601-800 = 4th, L801-1000 = 5th, L1001-1200 = 6th.
- **Library stories / chants / talk themes** open when the child clears `unlockLesson`; the section header tells you the YOUNGEST reader's grade.
  Stories are read-along: each line has English (voiced by TTS) and a Japanese translation on screen. 3 quiz questions after each story
  (`q` English, `qJa` Japanese, `choices`). Chants are short rhythmic lines (voiced). Talk themes are scripted chats with a character
  (`lines` = model dialog used when AI is off; `starterEn`, `goalJa`, `targetExpressions`).
- **Yearly tests** (`content/yearly/stage-N.json`, "ちからだめし", once a year): listening (audio), reading (short prompts; at stage 1 every
  English line and choice can be played with 🔊, so stage 1 is effectively listening), speaking prompts (child answers aloud; `keywords`/`sample`),
  writing (stage 1: pick a word for a picture with 🔊; stage 2+: typed sentences). The header says which grade takes it first.
  Stage 1 is taken by grades 1-3 (from L1), stage 2 from about L420 (3rd grade), stage 3 from L660 (4th), stage 4 from L900 (5th), stage 5 from L1110 (6th).
- Japanese-script rules for child-facing Japanese, by the YOUNGEST reader's grade:
  - grade 1-2: hiragana/katakana only (NO kanji), spaces between bunsetsu (`きょうは はれ だよ`), friendly tone.
  - grade 3: kanji from Japanese grades 1-2 only (日・月・名前・先生・山・音・話・絵・会), harder → kana.
  - grade 4: kanji from grades 1-3 (島・港・世界・練習・発表・問題); grade-4+ kanji (英・説・節・候・競) → kana.
  - grade 5: kanji from grades 1-4 (英語・説明・特別・季節); grade-5+ (賞・解・過・複・確・準・設・営) → kana.
  - grade 6: kanji from grades 1-5; grade-6 kanji (詞・劇・宇宙・論・宝・誌・展・郷・承・頂・難?) and non-school kanji → kana.
  - Grammar jargon (動詞・名詞・過去形・母音・子音) → child words (うごきの ことば, むかしの かたち) in child text.
- Tasks: grade 1-2 = no reading-required or typing tasks (audio must carry it); grade 3-4 = letters and single words fine, no sentence
  reading/writing tasks for the child; grade 5-6 = short sentences fine, long writing only where the format requires it (yearly test).
- Cast: Ms. Emma (エマせんせい, warm teacher), Haru (boy, ぼく), Riko (girl, わたし), Kiko (friend), Birimo (the mascot, ビリモ).
  American English only (US spelling and usage: store, faucet, vacation, soccer, color). Original content, no company or brand names.
  A child-facing text must not make the child older than the youngest reader (e.g. "you are a 6th grader / graduating" for a 4th grader = objective).

## What to look for (all reviewers)
1. Objective errors: grammar, spelling, wrong fact, wrong meaning, EN/JA mismatch (line `en` vs `ja`, `askEn` vs `askJa`), wrong speaker,
   a quiz whose marked answer is wrong / not supported by the story / two choices both correct, a story question about something not in the story,
   kanji above the youngest reader's grade, unnatural or wrong Japanese, UK spelling/usage.
2. Level: too hard / too long for the youngest reader; grammar far beyond the lessons around `unlockLesson` (stage-1 stories/tests should use
   simple present, can, like, have, there is, basic past only near the end of stage 1).
3. Consistency: names and who is who, same phrase translated the same way, same character voice (Haru ぼく, Riko わたし).
4. Kid-appropriateness: anything scary, unkind, unsafe, culturally insensitive, gender-stereotyped, or about money/brands.
5. Japanese naturalness for the child's age. Odd word choice, stiff translationese.
6. Yearly test only: a question that a child cannot answer from the audio/text, distractors that are also correct, unclear `promptJa`,
   speaking `keywords` that a good answer would not contain, `sample` answers that are wrong or too hard.

## Your role (only the lens differs; everyone also does the list above)
- **A — American elementary school teacher**: is this what a US teacher/child would really say? Natural story English, warmth.
- **B — child ESL / language-acquisition specialist (bilingual Japanese/English)**: level, progression, EN/JA meaning match,
  Japanese naturalness and script level for the youngest reader, quiz fairness.
- **C — voice actor reading the English (and Japanese) aloud with TTS**: rhythm (chants must have a clear beat), easy to say, lines TTS will misread
  (symbols, abbreviations, numbers like 10:00 a.m., all-caps), awkward joins.

## Rules for your suggestions
- Suggest the SMALLEST natural fix. Do not rewrite for taste. Do not flag things that are fine. Quality over quantity.
- Do not change ids, names, the story's plot, or quiz answer indexes (if a quiz is wrong, fix the question or a choice text instead).
- A story `words[].en` must still appear in the story lines; keep it in sync if you change a line.

## Output (REQUIRED)
Write ONE file with the Write tool: `.tmp/review4/findings/<block>-<A|B|C>.jsonl` (exact name in your task). One JSON object per line, no other text:
`{"file": "content/library/stories-2.json", "path": "stories[3].lines[2].ja", "before": "<FULL current text of that field, copied exactly>", "after": "<FULL new text>", "cat": "objective|level|consistency|kid|ja|en|tts|quiz", "objective": true, "why": "<short reason in English>"}`
- `path` is exactly as in the dump. `file` is from the `# FILE` line of that section.
- `objective: true` only for real errors (grammar, spelling, fact, wrong meaning, mismatch, wrong speaker, kanji above grade, wrong quiz answer, UK usage).
- If you find nothing, write an empty file. Then reply with one line: the number of findings.
