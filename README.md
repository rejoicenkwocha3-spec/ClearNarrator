# ClearNarrator
Enterprise voiceover production platform (Next.js 14, Tailwind, Supabase).

## Setup
1. `cp .env.example .env.local` and fill in values.
2. Run `supabase/schema.sql` in the Supabase SQL editor (creates `cn_*` tables with RLS).
3. `npm install && npm run dev`. Deploy on Vercel with the same env vars.

## Status / limitations
- Auth (sign-up, sign-in, sign-out, password reset, protected routes) is tested end to end.
- Studio preview uses the browser speech engine; WAV/MP3 rendering needs a TTS provider key (not configured).
- AI script assist needs `GEMINI_API_KEY`.
- Plans link to Selar checkout; the Selar-link-to-tier mapping ($47/$57/$97) is an assumption (`lib/plans.ts`). Plans are activated by writing `cn_subscriptions` with the service role after verifying payment; there is no payment webhook yet.
