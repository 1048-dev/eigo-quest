# Run 20 - remaining QA problems after run 19 (read earlier BRIEF.md files, especially docs/run19/BRIEF.md; this file wins)

You are working ALONE on the owner's Windows PC. Never ask questions. Record decisions in docs/run20/PROGRESS.md (Japanese).
Grades: L1-200 = grade 1, L201-400 = grade 2, ... L1001-1200 = grade 6 (same as run 19). Keep every run-19 rule and check passing.

## Problems found by the cloud QA after run 19
Q1 The scripted conversation (no ANTHROPIC_API_KEY) follows the rules now, but in many lessons the child's suggested line does not answer the partner:
   L900 partner "Which invention do you like best? Why do you like it?" -> child suggestion "Congratulations on 900 lessons! ..."
   L150 partner "I like Fridays. Your turn!" -> child "It's ten o'clock. It's sunny. It's Sunday. Let's play tag!"
   L300/L750 child says "Great job, Haru!" / "Great detective work, Haru!" when the partner is not Haru; partner says "Let's go to World 6!" mid-talk.
   Conversations became very short (turns per lesson with the first suggestion: 1 turn 157 lessons, 2 turns 418, 3 turns 605, 4 turns 20). L1 is a single exchange.
Q2 Tests/quizzes with two correct-looking choices: hearing "goodbye" offers both "さようなら" and "バイバイ"; near-duplicate choices such as "げんき？" and
   "げんき？ ― げんきだよ。" side by side (mini-1-5). Distractors must be clearly wrong for a child.
Q3 Grade 1-2 children still see kanji on other screens: dashboard/status, monster names in the dex/gacha, partner (Birimo) speech bubbles, map labels,
   recap, library, rewards, buttons. Lessons/tests are already kanji-free.

## What to build
A. Rewrite the conversation data for all 1,200 lessons as a real child-partner role-play script for the scripted engine (a new field, e.g. conversation.rolePlay):
   4-6 child turns per lesson (grade 1: 3-4 very short turns), each partner line followed by the child's natural answer that uses this lesson's target
   expressions; 2-3 alternative child answers per turn for the suggestion chips (one may be a personal-answer slot like "I like ~."); the partner reacts to
   what the child actually said when it matches an alternative, otherwise a friendly generic follow-up. Partner speaks as the partner character, names
   correct, no world-travel lines mid-talk, a natural closing line at the end. American English, child-directed, level-appropriate per stage
   (docs/english-style-guide.md). Japanese translation for every partner line and chip (hiragana only for L1-400).
   Do it world by world; review each world with the three-reviewer method of docs/run9/BRIEF.md before committing.
B. Engine: use rolePlay when present; keep the old path as fallback. Extend the conversation simulation check in check:all: every child suggestion must be
   a plausible answer to the partner line before it (store and check the pairing), turns per lesson in range, no other character's name as the addressee.
C. Distractor quality: a check over every generated question (lessons, checks, mini, boss, arena, treasure, yearly) that no two choices share a meaning
   (same Japanese gloss, synonyms like さようなら/バイバイ, one choice contained in another, same emoji). Fix the generator, then fix data it still finds.
D. Kanji-free UI for grades 1-2: all child-facing screens use hiragana/katakana when the child's lesson is <= 400 (monster names may get furigana-free
   kana names). Add a Playwright check that visits every child screen as a L1 child and a L300 child and fails on kanji (parents' pages excluded).
- Lessons L1-88 have ElevenLabs audio; new lines will use browser TTS until next month's quota (npm run tts:generate makes only missing audio).

## Rules
- Every phase: tsc, vitest, next build pass; git add -A; git commit (Japanese message). Real DB for local checks: port 5544 only (never 5432).
- No company name in the product. Never print secrets. The secrets file path is given in the request.
