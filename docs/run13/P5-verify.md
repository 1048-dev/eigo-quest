# Phase 5 - verify the live site
- GET /api/health on the production URL: DB ok, storage persistent, cron configured (mail/LINE not configured is expected).
- With Playwright against the production URL (enter the site password): welcome page, trial mode, lesson 1 teacher step, a test, recap, library, register a test parent,
  add a child, play lesson 1, parent page, monthly PDF dry-run link if available, then delete the test account.
- Fix any problem, commit, redeploy, verify again. Save a few screenshots to docs/run13/screens/.
