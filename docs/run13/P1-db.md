# Phase 1 - Supabase database
1. Find the owner's Supabase organization; create project "eigo-quest" in ap-northeast-1 with a generated DB password (reuse if it exists). Wait until it is healthy.
2. Get the pooled connection string (transaction pooler, port 6543, add ?pgbouncer=true) for DATABASE_URL and the session pooler / direct string (port 5432) for DIRECT_URL
   (use the Supabase Management API with the CLI access token if the CLI has no command for it).
3. Run prisma migrate deploy and the seed (npm run db:seed) against it from this PC (temporarily via environment variables, not by editing .env).
4. Save the values in the secrets file. Record non-secret facts (project ref, region) in PROGRESS.md.
