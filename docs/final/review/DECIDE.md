# FINAL Work list 3 — decide-and-apply brief (one agent per world)

You decide which reviewer findings to apply for ONE world, apply them, verify, and write the log. Work fully autonomously;
never ask questions. Do NOT commit (the lead commits). Edit only: `content/curriculum/worlds/world-NN.json`,
`scripts/roleplay/world-NN.ts` (via the apply tool), files under `.tmp/review/`, and `docs/final/review/world-NN.md` / `findings-NN.md`.
Never touch any database, never start servers.

## Inputs
- Reviewer brief (product rules, grade rules): `docs/final/review/BRIEF.md` — read it first.
- Example of a finished log: `docs/final/review/world-10.md` (follow its format, Japanese, kana-heavy like the other logs).
- Findings: `.tmp/review/findings/wNN{a,b}-{A,B,C}.jsonl`.

## Steps
1. `npx tsx scripts/content-review-merge.ts .tmp/review/findings NN docs/final/review/findings-NN.md` → groups by field, with votes and OBJ.
2. Decide. Apply a change ONLY when (a) 2+ reviewers flagged the same field (`votes>=2`) and the problem is real, or (b) it is an objective
   error (grammar, spelling, fact, wrong meaning, EN/JA mismatch, wrong speaker, kanji in L<=400 child text, kanji beyond Japanese grades 1-2 in L401-600 child text (see world-15.md), kanji beyond Japanese grades 1-3 in L601-800 child text (check with `node .tmp/review/w21-scan.cjs content/curriculum/worlds/world-NN.json`; `〇` is a role-play blank), kanji beyond Japanese grades 1-4 in L801-1000 child text (check with `node .tmp/review/w27-scan.cjs ...`), kanji beyond grades 1-5 in L1001-1200 child text (`w33-scan.cjs`), broken logic, child's own grade wrong).
   A single reviewer's taste is NOT applied. When reviewers propose different `after` texts, pick the smallest natural one (you may merge).
   Reject findings that are wrong. Keep names, scenes and target grammar.
   - Same fix must be applied consistently: if a phrase is wrong in one field, fix the same phrase in its sibling fields (say/subtitleEn/subtitleJa,
     role-play en/ja, `conversation.lines`, `recap`) of that lesson — use grep on the world JSON to find siblings.
   - Child's own grade: children at L301-400 are 2nd graders, L401-600 3rd graders, L601-800 4th graders. Text that makes the child a 6th grader / graduating /
     entering junior high / "小6 はっぴょうかい" is objective: change to "ワールドN はっぴょうかい" / "our big show" (as in world-06..10), or make the
     older-kid content about Riko's/Haru's older sibling or "big kids" when the scene needs it. Keep it minimal and consistent within the world.
   - Reading/writing tasks for L<=400 ("Read it!", "Write it down", 音読 of sentences) → listen/say/look versions (as in world-10).
     For L401-800 (3rd-4th grade) letters and single short words are fine, but sentence reading/writing tasks → say versions (as in world-15).
     For L801-1000 (5th grade) reading one short sentence aloud is fine; long writing tasks the child must produce (letter, diary, report) → say versions.
   - Child's own grade at L801-1000 is 5th grade (6th grader / graduating / junior high = objective).
   - L1001-1200 is 6th grade: kanji from Japanese grades 1-5 are fine, grade-6 kanji in child text → kana
     (check with `node .tmp/review/w33-scan.cjs content/curriculum/worlds/world-NN.json`; for L991-1000 in world 34 use w27-scan rules).
     Graduation / junior high next year is fine for the 6th grader. Long writing tasks → say versions (short sentence reading is fine).
   - Learning items (`vocab[].en`, `school.expressions[].en`, `tpr[].en`, `phonics.words`, `conversation.lines[].en`, `aiTask.targetExpressions`):
     change only for objective errors. If you change one, also change every reference in that world (slides `teacher.segments[i].slide.items`,
     say/subtitles, role-play, recap, targetExpressions) so `check:data` stays clean.
   - Lines voiced by TTS: lessons >= 89 have no recorded audio yet, so TTS-readability fixes from 2 reviewers are fine. Single-letter / IPA phonics
     voice notes from only reviewer C are BACKLOG (do not fix line by line).
   - Code-template quiz issues (`path: quiz-template`): do not change code; list them in the log under BACKLOG.
3. Write `.tmp/review/wNN-patches.json` (array of `{L, path, before, after, why}`; `why` in short Japanese like world-10.md:
   e.g. `objective(A)+B: ...` or `A+B: ...`). Use `from`/`to` instead of before/after for a partial replacement when convenient.
   Run `npx tsx scripts/content-review-apply.ts .tmp/review/wNN-patches.json --dry-run` until there are no errors, then without `--dry-run`
   and with `--log .tmp/review/wNN-log.md`.
4. Verify (all must pass; fix your patches if not):
   - `npx tsx scripts/roleplay-sim.ts NN` → 0 problems
   - `npx vitest run tests/run20-roleplay.test.ts` → pass (if the same sentence appears twice in one lesson's script, the apply tool changes both; patch the data so they match)
   - `npm run check:data` → 0 problem data (it checks all lessons; slides must use words that exist in the lesson)
   - `npx tsx scripts/content-kana-sweep.ts NN NN .tmp/review/wNN-kana.json 400` → reports no leftover kanji for L<=400 (fix leftovers by patch)
5. Write `docs/final/review/world-NN.md` like world-10.md: header (date 2026-12-06, method, counts: 指摘 X（欄 Y・2人 いじょう Z・客観 W）→ なおし N),
   おもな なおし, なおさなかった おもな もの, BACKLOG (code templates, voice notes), then the table from `.tmp/review/wNN-log.md`.
6. Reply in at most 15 lines (English or Japanese): counts, the main fix themes, any code/template issues, anything you could not finish.
