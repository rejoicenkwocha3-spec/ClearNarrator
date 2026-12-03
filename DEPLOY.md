# Deploy checklist

## 1. Supabase (one time)
1. SQL editor -> paste and run `supabase/schema.sql`.
2. Authentication -> URL Configuration:
   - Site URL: your Vercel URL (e.g. https://clearnarrator.vercel.app)
   - Redirect URLs: `https://YOUR-DOMAIN/dashboard`, `https://YOUR-DOMAIN/reset-password`
3. (Optional) Authentication -> Providers -> Email: keep "Confirm email" off for instant sign-up, or turn it on for verified sign-up.

## 2. Vercel
1. Import the GitHub repo. Framework: Next.js (auto). Production branch: the branch you merge to (this work is on `claude/zen-goldberg-a8fyq3`; merge to `main` first or pick that branch).
2. Environment variables (see `.env.example`):
   - NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY
   - NEXT_PUBLIC_SITE_URL
   - NEXT_PUBLIC_SELAR_PLAN_47 / _57 / _97
   - GEMINI_API_KEY (optional, enables AI script assist; server only)
3. Deploy.

## 3. Activating a paid plan (manual, after verifying payment in Selar)
Run in the SQL editor:
`update public.cn_subscriptions set plan='pro', status='active', updated_at=now() where user_id=(select id from auth.users where email='buyer@example.com');`
Plan ids: starter, pro, studio.
