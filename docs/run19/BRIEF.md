# Run 19 - fix the problems found in the full QA check (read earlier BRIEF.md files; this file wins)

You are working ALONE on the owner's Windows PC. Never ask questions. Record decisions in docs/run19/PROGRESS.md (Japanese).
Children start at age 6 (grade 1) and do about 200 lessons per school year: L1-200 = grade 1, L201-400 = grade 2, L401-600 = grade 3,
L601-800 = grade 4, L801-1000 = grade 5, L1001-1200 = grade 6. Grade 1-2 children cannot read or write yet. Japanese schools start writing English in grade 5.

## QA findings to fix (all must be fixed, with regression tests)
P1 (critical) Grade-1 children cannot pass gates. Mini/boss tests need 80%, but e.g. mini-1-5 has 5/15 "英語で書いてみよう" spelling questions
   (e.g. "Goodbye, Ms. Emma."), check-6 has 4/6. A non-writer is stuck after lesson 5.
P2 (critical) The AI conversation without ANTHROPIC_API_KEY (scripted engine, src/lib/conversation/engine.ts) is incoherent in almost every lesson:
   it reads the "next line" of the script regardless of speaker, so Haru says "I'm Riko.", the child is suggested "I'm Haru." while talking to Haru,
   the partner says "Haru, your turn!" to the child, "See you in World 2!" mid-talk, suggestions join two speakers' lines with "—",
   goal text names a character who is not the partner (L1200 says "AI の セレスト" but the partner is Birimo; "AI の" should not be shown to kids).
P3 (critical) Picture questions with identical pictures: vocab in one lesson sharing one emoji (L131 Monday-Thursday all [calendar], L132, L165 tour/map [world map],
   L363 sea/wave [water wave], L434, L448, L561, L664, L682, L933 ...). L71-72 numbers 11-20 use plain text "11".."20" instead of a picture.
P4 Emoji quality: an independent review of all ~6,800 (word, emoji) pairs flagged ~2,500: 455 WRONG ([person raising both hands in celebration] for hi = hooray; [name badge] name; [tokyo tower] lighthouse = Tokyo Tower;
   [hot springs] oven/steam = onsen mark; [roll of paper] napkin/towel = toilet paper; [lotion bottle] glue/water bottle = lotion; [fallen leaf] fox; [sponge] eraser = sponge; [chequered flag] "Start running" = finish flag;
   [face with ok gesture] stretch = Japanese "maru" OK pose; [face with no good gesture] shake your head; [dove of peace] crane; [playground slide] swing = slide; [raised hand with fingers splayed] six fingers; [input symbol for numbers] for counting; [elevator] escalator; [lock] seat belt;
   [billed cap] bottle cap; [ferris wheel] pinwheel; [probing cane] stick; [billiards] bingo; [postal horn] whistle; [latin cross] letter t; [top with upwards arrow above] on), ~990 AMBIGUOUS, ~950 ABSTRACT (tomorrow, kind, evidence, rebuttal ...),
   84 emoji from Unicode 14+ that show as a box on older phones ([pink heart] [wing] [bubbles] [playground slide] [identification card] [palm up hand] [heart hands] [palm down hand] [face with peeking eye] [saluting face] [hand with index finger and thumb crossed] [jar] [jellyfish] [nest with eggs] [dotted line face] [shaking face] [pregnant person] [face with open eyes and hand over mouth] [heavy equals sign] [wheel] [ring buoy] [folding hand fan] [pouring liquid] [grey heart] [rightwards pushing hand] [leftwards hand] [rightwards hand] [hair pick] [flute] ...).
P5 Grade-1/2 screens show kanji: all 180 grade-1 lessons, mostly from templates ("もう一度", "体をうごかしながら言うと覚えやすいよ",
   "文の最初は大文字、最後はピリオド", "英語にすると？", "正解", "音"). Every grade-1 lesson has an English sentence writing task (L1 asks a 6-year-old to type
   "Hello. I'm Haru."); 255 "read English text and choose" questions in grade 1.
P6 Recap video: speaker label and text do not match (Haru's bubble says "やあ！わたしは リコです。"); the first frame is only a [clapper board] icon.
P7 Late lessons: the teacher board shows stress markup ("toGETHer ‖", "beLIEVE", 32 slides) - must not be shown or read aloud; the lesson header shows
   school labels like "高校上級" to elementary children (show the stage/level instead; keep school labels only on the parent page if useful).
P8 Small UI: phonics word buttons use wide letter spacing, long words ("thought") overflow the button; on long steps the "つぎへ ▶" button can sit under the
   fixed bottom nav (a child could tap the nav and leave the lesson) - add bottom padding and/or hide the bottom nav during lessons.
P9 Monotony: every lesson L1-L1200 has the identical step pattern and counts. Keep the core flow, but make grades 5-6 feel older (e.g. less emoji-only,
   short listening/reading passages, no babyish wording) where this can be done safely with existing content.

## Design decisions (owner approved "fix everything")
- Grades 1-2 (L1-400): no typing and no reading-required questions anywhere (lessons, daily checks, mini, boss, arena, treasure, yearly stage-1 test).
  Use listening, pictures, speaking (with the existing "can't use mic -> still OK" path) and "listen and choose" where every text choice has a [speaker with three sound waves] button and
  the audio plays automatically. The writing step in lessons becomes a listen-and-repeat / tap-the-right-sentence-by-sound activity.
- Grades 3-4 (L401-800): letters and single short words may be shown; spelling of single known words may appear as practice but never decides a gate.
- Grade 5+ (L801-): sentence writing as now, gradually.
- Gates must be passable by a child who can do everything appropriate for their grade. Add a test that simulates such a child on every gate test
  (all 1,200 lessons' gates) and proves the pass rate is reachable.
- Words that cannot be pictured (ABSTRACT) must not appear in picture-choice questions; use listen-and-choose-the-meaning with audio instead.
- Scripted conversation becomes a real role-play: the partner speaks only the lines of one speaker (rewritten as the partner, with correct names),
  the child's turns are the other speaker's lines (with the child's own name/nickname slot where the line introduces a name), suggestions are only
  the child's next line(s), never the partner's line, never the partner's name as the child's name. Praise must fit (no "Good job!" before an unrelated line).
  Goal text for kids must name the actual partner and never say "AI".
- American English only, no company name in the product. Lessons L1-46 have recorded ElevenLabs audio: avoid changing spoken English there unless it is wrong;
  after all changes run npm run tts:generate (it only makes missing audio, within the monthly quota) before deploying.

## Rules
- Fix root causes in the generators/templates AND the data. Add automated checks to npm run check:all so these problems can never come back:
  no kanji in child-facing text for L1-400; no typing/reading questions for L1-400; no Unicode 14+ emoji; no duplicate emoji among picture-choice items
  in a lesson; no plain-text "emoji"; conversation simulation (partner never claims another name, child never told to say the partner's name,
  no two-speaker suggestions); recap speaker/text match; no stress markup on boards or in TTS text.
- For emoji: review EVERY vocab/TPR emoji yourself, world by world, with the P4 categories; write the change log to docs/run19/emoji/world-NN.md.
- Every phase: tsc, vitest, next build pass; git add -A; git commit (Japanese message). Real DB for local checks: port 5544 only (never 5432).
- Never print secrets. The secrets file path is given in the request.
