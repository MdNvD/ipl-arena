# IPL Arena – The Ultimate Cricket Experience

> **Full-stack IPL cricket platform** featuring all 10 franchises, 214 squad profiles with real headshots, 1,243 verified matches (2008–2026), live `iplt20.com` scorecard proxying, 19-season Recharts analytics, Dark/Light mode, floating mobile dock, Express REST API, Prisma ORM, and PostgreSQL.

**Live Demo:** https://ipl-arena-gules.vercel.app  
**Live API:** https://ipl-arena-backend-ygjp.onrender.com/api/health  
**Repository:** https://github.com/MdNvD/ipl-arena

Built with **React, TypeScript, Vite, Tailwind CSS, Framer Motion, GSAP ScrollTrigger, Lenis, Recharts, React Router, TanStack Query, Axios, Node.js, Express, PostgreSQL, and Prisma ORM**.

## Structure

- `frontend/` – React + TypeScript + Vite SPA (all 13 routes, Dark/Light theme toggle, floating mobile dock, shimmer skeletons, route-level lazy loading, and 4-sketch homepage layout)
- `backend/` – Express.js + TypeScript REST API with Zod validation, Helmet, CORS, Prisma ORM integration, live `iplt20.com` scorecard proxy, and automatic verified local JSON fallback when PostgreSQL is offline
- `prisma/` – PostgreSQL schema (`Season`, `Team`, `Player`, `Match`, `MatchScorecard`, `PlayerStatistics`, `TeamStatistics`, `Video`, `NewsArticle`), seed script, and exported verified dataset snapshot (`prisma/data/seed-data.json`)
- `docker-compose.yml` – Optional local PostgreSQL 16 service

## REST API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/health` | Health check reporting active data source (`database` or `local-fallback`) |
| `GET` | `/api/teams` | All 10 IPL franchises |
| `GET` | `/api/teams/:slug` | Team profile by slug or code |
| `GET` | `/api/players` | Squad players (supports `?team=`, `?role=`, `?nationality=`, `?search=`) |
| `GET` | `/api/players/:slug` | Player career profile |
| `GET` | `/api/matches` | Match archive (supports `?season=`, `?team=`, `?status=`, `?search=`, `?limit=`, `?offset=`) |
| `GET` | `/api/matches/:id` | Single match summary |
| `GET` | `/api/match-detail/:matchId` | Live official scorecard proxy from `iplt20.com` with TTL cache |
| `GET` | `/api/stats` | Season summary & leaders (`?season=`) |
| `GET` | `/api/stats/players` | Top run scorers & wicket takers |
| `GET` | `/api/stats/teams` | Franchise win rate & title comparison |
| `GET` | `/api/videos` | Latest videos (`?category=`) |
| `GET` | `/api/news` | Latest news articles (`?category=`, `?search=`) |
| `GET` | `/api/news/:slug` | Single news article |
| `GET` | `/api/auth/providers` | Reports which OAuth / email-reset providers are configured |
| `GET` | `/api/auth/me` | Returns the currently signed-in user from HTTP-only session cookie |
| `POST` | `/api/auth/register` | Email/password signup (bcrypt cost 12) |
| `POST` | `/api/auth/login` | Email/password sign-in |
| `POST` | `/api/auth/logout` | Revokes the active session in PostgreSQL and clears cookie |
| `POST` | `/api/auth/forgot-password` | Issues a 1-hour hashed password reset token |
| `POST` | `/api/auth/reset-password` | Resets password and revokes all prior sessions |
| `GET` | `/api/auth/google` | Starts Google OAuth 2.0 flow (with CSRF state cookie) |
| `GET` | `/api/auth/facebook` | Starts Facebook OAuth 2.0 flow (with CSRF state cookie) |

## Authentication & OAuth Setup

Configure these environment variables in `backend/.env` (locally) or in **Render → Environment** (production). See [backend/.env.example](backend/.env.example) for the full template.

1. **Core URLs:**
   - `APP_URL` – Frontend origin (e.g. `http://localhost:5173` locally, `https://ipl-arena-gules.vercel.app` in production)
   - `API_PUBLIC_URL` – Public base URL used for OAuth callbacks (e.g. `http://localhost:4000` locally, or `https://ipl-arena-gules.vercel.app` in production via Vercel's `/api/*` proxy)
2. **Google OAuth 2.0:**
   - Create an OAuth 2.0 Client ID at https://console.cloud.google.com/apis/credentials
   - Add Authorized Redirect URI: `<API_PUBLIC_URL>/api/auth/google/callback`
   - Set `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET`
3. **Facebook OAuth 2.0:**
   - Create a Meta App with Facebook Login at https://developers.facebook.com/apps
   - Add Valid OAuth Redirect URI: `<API_PUBLIC_URL>/api/auth/facebook/callback`
   - Set `FACEBOOK_APP_ID` and `FACEBOOK_APP_SECRET`
4. **Password Reset Emails (SMTP):**
   - Set `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, and `SMTP_FROM`
   - When SMTP is omitted in local development, password reset links are printed directly to the backend terminal console.

## Running Locally

### Frontend (standalone or connected)

```bash
npm run dev
```

To point the frontend at the Express backend, copy `frontend/.env.example` to `frontend/.env` and set `VITE_API_BASE_URL=http://localhost:4000/api`.

### Backend (works immediately with or without PostgreSQL)

```bash
npm run dev:backend
```

Copy `backend/.env.example` to `backend/.env` to customize `PORT`, `CORS_ORIGIN`, or `DATABASE_URL`.

### PostgreSQL + Prisma Setup (Optional via Docker)

```bash
npm run db:up
npm run db:generate
npm run db:migrate
npm run db:seed
```

## Verification Scripts

```bash
npm run typecheck
npm run typecheck:backend
npm run lint
npm run build
npm run build:backend
npm run db:validate
```
