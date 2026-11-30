# Phase 4 - Vercel project and deploy
1. Link/create the Vercel project "eigo-quest" from this folder (npx --yes vercel@latest link --yes --project eigo-quest).
2. Set Production environment variables (vercel env add ... production): DATABASE_URL, DIRECT_URL, APP_TIMEZONE=Asia/Tokyo, APP_BASE_URL (the production *.vercel.app URL),
   CRON_SECRET, SITE_ACCESS_PASSWORD, storage variables from Phase 2. Leave mail unset (outbox does not work on serverless).
   Do not set SEED_DEMO_PARENT. Do not give Preview deployments the production DB.
3. Deploy to production (npx --yes vercel@latest deploy --prod --yes). Record the URL in PROGRESS.md and in the secrets file.
