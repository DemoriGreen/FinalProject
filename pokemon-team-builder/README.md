# Pokémon Team Builder — Final MVP

A responsive React single-page application for exploring Pokémon, viewing their stats, and building multiple teams of up to six Pokémon. It uses PokéAPI for Pokémon data and Supabase Auth for account registration and JWT-based authentication.

## Features

- Browse a paginated Pokédex and filter the loaded entries by name or type.
- Search for a Pokémon and view its artwork, types, abilities, and base stats.
- Create, view, and delete multiple teams.
- Choose the destination team before adding a Pokémon.
- Prevent duplicate Pokémon and enforce the six-member team limit.
- Remove Pokémon from a team.
- Save team data in browser local storage.
- Register, log in, and log out using Supabase Auth.
- Protect team routes so signed-out visitors are redirected to the login page.
- Keep access and refresh tokens in `HttpOnly`, `SameSite=Lax` cookies; browser JavaScript cannot read them.
- Validate same-origin requests for authentication mutations and apply production security headers.
- Display loading, empty, not-found, and API error states.
- Responsive layout for desktop, tablet, and mobile.

> Team data is currently stored in the browser's local storage. Accounts authenticate users, but teams are not yet synchronized across devices or stored in a shared database.

## Routes

| Route | Purpose | Access |
|---|---|---|
| `/` | Home and Pokémon name search | Public |
| `/pokedex` | Browse, search, and filter Pokémon | Public |
| `/pokemon/:name` | Pokémon details | Public |
| `/login` | Sign in | Public |
| `/register` | Create an account | Public |
| `/teams` | Create and view teams | Protected |
| `/teams/:teamId` | Team details and member removal | Protected |
| `*` | 404 page | Public |

## Technologies

React, Vite, React Router, React Context API, React Hooks, CSS, Vitest, React Testing Library, Supabase Auth, Vercel serverless functions, and PokéAPI.

## External API

Pokémon data comes from `https://pokeapi.co/api/v2/`. The app uses the Pokémon list endpoint and individual Pokémon endpoints. PokéAPI does not require an API key.

Documentation: https://pokeapi.co/docs/v2

## Authentication setup

Authentication requires a Supabase project. The serverless functions call Supabase Auth; the Supabase project signs and verifies the JWTs. This app does not store a JWT signing secret in frontend code.

1. Create a project at https://supabase.com/.
2. In the Supabase dashboard, open **Project Settings → API**.
3. Copy the Project URL and the public `anon` key.
4. In Vercel, open **Project Settings → Environment Variables** and add:
   - `SUPABASE_URL` — your Supabase Project URL.
   - `SUPABASE_ANON_KEY` — your Supabase public anon key.
   - `APP_ORIGIN` — your exact deployed origin, such as `https://your-project.vercel.app` (no trailing slash).
5. Add the same variables to your local Vercel development environment if testing the serverless auth routes locally.
6. In Supabase **Authentication → URL Configuration**, set the site URL to your deployed Vercel URL and configure the allowed redirect URLs.
7. Review Supabase email-confirmation settings. If email confirmation is enabled, a new user must confirm their email before logging in.

The app stores the Supabase access and refresh tokens in `HttpOnly` cookies. Cookies use `SameSite=Lax`, and are marked `Secure` in production. Authentication-changing requests are checked against the configured same-origin. The server never exposes the Supabase service-role key to the browser; this project does not need one.

## Run locally

Install Node.js LTS and the Vercel CLI. Because authentication uses Vercel serverless functions under `/api`, use Vercel's local development server rather than Vite's standalone server when testing the complete application.

```bash
npm install
npx vercel dev
```

Set the Supabase environment variables in your Vercel development environment before testing registration or login. The Vite-only command `npm run dev` is useful for frontend-only work, but its local server does not execute the `/api` functions.

## Tests and production build

```bash
npm test
npm run build
```

`npm test` runs Vitest in single-run mode. Tests cover team rules, the Pokémon card, PokéAPI transformation and request/error behavior, Pokédex filtering and API error states, and protected-route behavior.

## Deploy to Vercel

1. Push the complete project to a public GitHub repository.
2. In Vercel, select **Add New → Project** and import the repository.
3. Use `npm install` for installation and `npm run build` for the build command. The output directory is `dist`.
4. Add `SUPABASE_URL`, `SUPABASE_ANON_KEY`, and `APP_ORIGIN` in Vercel Project Settings → Environment Variables for the Production environment (and Preview if desired).
5. Set the exact production URL in `APP_ORIGIN` and Supabase's allowed site/redirect URL settings.
6. Deploy, then test registration, login, logout, and the protected `/teams` routes.
7. Test direct refresh/navigation on `/pokedex`, `/pokemon/pikachu`, `/teams`, and `/teams/<team-id>`.

A Vercel rewrite is included so client-side React Router routes resolve to the SPA entry point. API handlers are located in `api/auth/`.

## Screenshots

Add screenshots of the running application here before final submission. Suggested captures:
- Home page on desktop.
- Pokédex with search/type filters.
- Team list showing multiple teams and the selected-team control.
- Login or registration screen.
- Mobile layout.

Save the images in a `screenshots/` folder and embed them here using Markdown image links, for example `![Pokédex](screenshots/pokedex.png)`.

## Security notes and remaining limitations

- React renders user-provided text as text by default; do not add `dangerouslySetInnerHTML` for user-controlled content.
- Authentication tokens are not stored in `localStorage` or exposed to client-side JavaScript.
- Auth mutation endpoints validate the request origin, and session cookies use `HttpOnly` and `SameSite=Lax`.
- Vercel response headers include a Content Security Policy and common browser security headers.
- Supabase provides password handling and JWT signing/verification. Keep project secrets out of GitHub and never use a Supabase service-role key in frontend code.
- For a public production launch, configure Supabase email verification, review password and abuse protections, and consider CAPTCHA/rate limiting.
- Teams remain browser-local and are not backed up or synchronized to a user account.
- The type filter applies to the currently loaded page of 24 entries.

## Submission links

- GitHub repository: add the final public repository URL after pushing the completed project.
- Live Vercel application: add the actual deployed URL after a successful deployment.
