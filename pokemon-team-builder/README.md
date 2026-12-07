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

