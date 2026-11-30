# Phase 3 - password gate for the private test
Add a site-wide password gate (middleware): when SITE_ACCESS_PASSWORD is set, every page and API (except /api/health, the LINE webhook and cron routes, which keep their own auth)
asks for the password once (simple polite Japanese page "試験公開中です。合い言葉を入力してください"), then sets a signed httpOnly cookie for 30 days. When the variable is empty, nothing changes.
Constant-time comparison, rate limit, no password in logs. Tests.
