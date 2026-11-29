# Run 12 - small fixes and cleanup (read earlier BRIEF.md files; this file wins)

You are working ALONE. Never ask questions. Record decisions in docs/run12/PROGRESS.md (Japanese).

## Owner decisions
1. American English ONLY. Remove the UK-vs-US comparison content (lessons L1011-1018 and anything else that teaches or shows British spellings/words, e.g. colour, theatre, queue as a UK word).
   Rewrite those 8 lessons as new American-English-only lessons at the same stage/level and with the same world theme (keep lesson numbers, structure, conversation, recap, teacher script, review quests).
   Remove the test that protects the UK-vs-US lessons and add a test that fails if British spellings/words appear anywhere in the content (except inside the lint rule lists themselves).
2. W25 lesson 22: the word "can't be" and the TPR "Shake your head" both use the same emoji. Give each a distinct, fitting emoji.
3. Keep everything else unchanged.

## Rules
- Every phase ends with tsc, vitest, next build passing; git add -A; git commit (Japanese message). Never push. Never put a company name in the product.
- Real DB for checks: Docker or embedded-postgres on port 5544 only (never 5432).
