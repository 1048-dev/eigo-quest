# Run 13 - private test deployment (read earlier BRIEF.md files and docs/run5/DEPLOY.md; this file wins)

You are working ALONE on the owner's Windows PC. Never ask questions. Record decisions in docs/run13/PROGRESS.md (Japanese).
The owner already logged in to the Vercel CLI and the Supabase CLI (use: npx --yes vercel@latest ..., npx --yes supabase@latest ...).

## Goal
A PRIVATE test deployment on Vercel (Hobby) + Supabase (Free, region Northeast Asia (Tokyo) = ap-northeast-1) that only people with a password can open.
Mail, LINE and a custom domain are NOT part of this run (leave them unset; the app already handles that).

## Secrets (very important)
- Generate strong random secrets yourself (DB password, CRON_SECRET, site password).
- Save every secret and connection string ONLY in the owner's desktop file eigo-quest-secrets.txt (path is given in the request) and in Vercel environment variables / local .env.production.local (gitignored).
- Never write secrets into the repository, docs, commit messages or PROGRESS.md. Never print full secrets in command output (mask them).

## Rules
- If something already exists (project, bucket, env var, deployment), reuse it; this run can be restarted safely.
- Every code change: tsc, vitest, next build pass; git add -A; git commit (Japanese message). Never put a company name in the product.
- Never touch the local database on port 5432 (another project).
- If an official CLI/API step is impossible, find a documented alternative (e.g. Supabase Management API with the CLI's access token; the Supabase dashboard is NOT available to you), and record what the owner would need to do by hand in docs/run13/OWNER-TODO.md (Japanese, short).
