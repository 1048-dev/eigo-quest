# Run 16 - PDF fix + beta-test kit (read earlier BRIEF.md files; this file wins)

You are working ALONE on the owner's Windows PC. Never ask questions. Record decisions in docs/run16/PROGRESS.md (Japanese).

## A. Fix the PDFs (Vercel Blob free store is blocked by its monthly operation limit)
- Stop depending on Blob for PDFs. Monthly workbooks are the same for everyone: ship them as static files in the deployment (like public/tts), protected by the site-password cookie,
  and make the download page link to them. If they are too large for a deployment, compress or split sensibly and record the sizes.
- Learning reports: generate the PDF on demand when the download link is opened (Node only, no storage), after checking the token and ownership. Keep the 30-day link behaviour.
- Remove Blob from the production path (keep the driver code for later). Update /api/health so storage is reported correctly. Tests.

## B. Beta-test kit (the owner will soon let a few families try the app)
- In-app feedback: a small "ご意見" button for parents (parent area and the end of each lesson for the parent), free text + optional rating + automatic context (page, lesson, device type). Stored in the DB.
- Owner admin page /admin protected by ADMIN_PASSWORD (generate a strong random value, save it ONLY in the owner's desktop secrets file and in Vercel production env; never print it):
  number of families/children, daily active children, lessons completed per day, how far each child got (anonymous ids + nicknames only), where children stopped (drop-off per lesson step),
  speaking-check success rate, and the feedback list. Read-only. Simple charts. Polite Japanese.
- A guide page /guide for trial families (polite Japanese, phone first): how to open the site, enter the site password, add to home screen, allow the microphone, turn off silent mode, how a lesson works, how to send feedback.
- Privacy: collect the minimum, no audio is stored, mention it on the guide page and the privacy draft.

## Rules
- Every phase: tsc, vitest, next build pass; git add -A; git commit (Japanese). Never put a company name in the product. Local DB checks: port 5544 only (never 5432). Secrets never printed or committed.
- Database schema changes: add a Prisma migration and apply it to the production Supabase DB with prisma migrate deploy (connection strings are in the secrets file).
- Final: npm run check:all (full) must PASS, then deploy to the existing Vercel production project (npx --yes vercel@latest deploy --prod --yes) and verify the live site (site password from the secrets file): PDFs open, feedback can be sent, /admin works with ADMIN_PASSWORD, /guide shows.
