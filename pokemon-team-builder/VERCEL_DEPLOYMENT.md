# Vercel deployment checklist

## Project settings
- Framework preset: Vite
- Install command: `npm install`
- Build command: `npm run build`
- Output directory: `dist`

## Environment variables
Set these in Vercel Project Settings → Environment Variables:
- `SUPABASE_URL`
- `SUPABASE_ANON_KEY`
- `APP_ORIGIN` (exact production origin, without a trailing slash)

Set the matching Site URL and allowed redirect URL in Supabase Authentication → URL Configuration.

## Before deployment
1. Push all project files, including `api/`, `server/`, `vercel.json`, and `.env.example`, to GitHub.
2. Confirm `.env` is ignored by Git and no private keys are committed.
3. Deploy the project.
4. Test account registration, email confirmation if enabled, login, session refresh, and logout.
5. Confirm `/teams` redirects signed-out users to `/login`.
6. Confirm signed-in users can create teams and add Pokémon to a selected team.
7. Refresh `/pokedex`, `/pokemon/pikachu`, `/teams`, and a team detail URL directly.
8. Run `npm test` and `npm run build` before submitting.

Local authentication testing requires `npx vercel dev` so the `/api/auth/*` serverless functions run.
