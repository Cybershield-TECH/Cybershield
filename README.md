# CyberShield AI

Cybersecurity education for students and beginners: AI assistant, phishing awareness check, quizzes, lessons and a progress dashboard. No sign-up; each browser gets a random anonymous ID.

Stack: React + TypeScript + Tailwind (Vite) · Vercel serverless routes in `/api` · Supabase Postgres · Claude API.

## How it is secured
- `ANTHROPIC_API_KEY` and `SUPABASE_SERVICE_ROLE_KEY` exist only in server routes (`/api`). The browser never sees them (no `VITE_` variables).
- Supabase Row Level Security is ON for every table with no public policies, so the browser cannot read or write the database directly. Only the validated server routes can.
- Every input is validated (UUID format, length limits, enums, integer ranges), requests are rate-limited, and the phishing tool never opens a submitted link.
- AI replies render as plain text (no HTML injection). Messages from users are passed to Claude as untrusted data.
- Only an anonymous random ID, quiz scores and completed lesson IDs are stored.

## Setup (beginner steps)
1. **Install Node.js 20+** from nodejs.org. Check with `node -v`.
2. **Unzip the project**, open a terminal in the folder and run `npm install`.
3. **Create the Supabase project**: supabase.com -> New project (free tier). Wait until it is ready.
   Open **SQL Editor -> New query**, paste all of `supabase/schema.sql`, click **Run**.
   Then **Project Settings -> API**: copy the **Project URL** and the **service_role** key (keep it secret).
4. **Get a Claude API key**: console.anthropic.com -> API Keys -> Create key.
5. **Create `.env.local`** in the project root (copy `.env.example`) and fill in the four values.
6. **Run locally** (API routes need the Vercel CLI): `npm i -g vercel`, then `vercel dev`. Log in when asked, accept defaults, open http://localhost:3000.
7. **Deploy**: push the folder to GitHub, go to vercel.com -> Add New -> Project -> import the repo.
   Before deploying, add the four environment variables (Settings -> Environment Variables). Click **Deploy**.
8. **Verify**: open the site, ask the assistant a question, take a quiz, complete a lesson, then check the Dashboard and the `quiz_results` table in Supabase.

## Troubleshooting
- "Could not reach the progress database": wrong `SUPABASE_URL`/service key, or `schema.sql` was not run.
- "The assistant is unavailable": check `ANTHROPIC_API_KEY`, your API credit balance and `CLAUDE_MODEL`.
- `npm run dev` alone serves only the frontend; use `vercel dev` for the `/api` routes.
- Run `npm run typecheck` to check types.

## Ideas for next steps
Persistent rate limiting (Vercel KV/Upstash), more quiz questions stored in Supabase, a data-deletion button, tests.
