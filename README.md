# Paraogle — AI Chatbot

A Chatsonic-style AI chat application built with Next.js (App Router), React 19, Prisma, and Tailwind CSS. It ships with chat threads, a prompt library, an affiliate/referral share flow, a feedback drawer, and account/settings drawers — backed by a real SQLite database via Prisma.

Several integration points (the assistant's reply, auth/session, admin auth) are intentionally stubbed with clearly-marked demo implementations so the app is usable and testable out of the box, while leaving obvious seams for plugging in a real LLM, auth provider, and admin system.

## Features

- **Chat** — create new threads and send messages; the server persists both the user message and an assistant reply and returns the updated thread (`app/chat/[id]`, `app/api/chat`).
- **Conversation history** — threads are listed and searchable from the sidebar, with a "clear conversations" reset back to demo data (`app/history`, `app/api/threads`).
- **Prompt library** — browse categorized prompt templates (`app/prompts`, `app/api/prompts`).
- **Feedback** — submit feedback (with optional email) from a right-hand drawer, persisted to the database (`app/api/feedback`).
- **Share / affiliate** — a per-visitor affiliate code and referral link with basic lead/conversion stats (`app/share`, `app/api/leads`).
- **Settings & theming** — a "natural"/"zinc" theme toggle and a couple of workspace toggles, persisted in `localStorage` (`app/settings`, `lib/settings-storage.ts`).
- **Plans / upgrade** — pricing plans served from the database and manageable via an admin API (`app/upgrade`, `app/api/plans`, `app/api/admin/plans`).

## Tech stack

- [Next.js 15](https://nextjs.org) (App Router) + [React 19](https://react.dev)
- [Prisma](https://www.prisma.io) + SQLite (swappable to PostgreSQL)
- [Tailwind CSS](https://tailwindcss.com) + [shadcn/ui](https://ui.shadcn.com) (Base UI primitives, `base-nova` style)
- TypeScript throughout, ESLint (`next/core-web-vitals`, `next/typescript`)

## Getting started

### Prerequisites

- Node.js 20+
- npm

### Install

```bash
npm install
```

`postinstall` runs `prisma generate` automatically.

### Configure environment

Copy the example env file and adjust as needed:

```bash
cp .env.example .env
```

By default the app runs against a local SQLite file (`prisma/dev.db`) with no auth or secrets required. See [Environment variables](#environment-variables) below for what each setting does.

### Set up the database

```bash
npm run db:push     # create/sync the SQLite schema
npm run db:seed     # optional: seed demo plans/prompts, etc.
```

The chat thread list also **auto-seeds** demo conversations the first time `GET /api/threads` runs against an empty database (disable with `DISABLE_AUTO_SEED=1`).

### Run the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Script | Description |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run dev:turbo` | Start the dev server with Turbopack |
| `npm run dev:fresh` | Clear `.next` then start the dev server (use if you hit a stale build-manifest / ENOENT error) |
| `npm run build` | Production build |
| `npm run start` | Start the production server (after `build`) |
| `npm run lint` | Run ESLint |
| `npm run db:generate` | Regenerate the Prisma client |
| `npm run db:migrate` | Create/apply a Prisma migration (dev) |
| `npm run db:push` | Push the Prisma schema to the database without a migration |
| `npm run db:seed` | Run `prisma/seed.ts` |
| `npm run db:studio` | Open Prisma Studio |

There is currently no automated test suite configured.

## Environment variables

All variables are optional for local development — see `.env.example` for the full list with inline comments. The notable ones:

| Variable | Purpose |
| --- | --- |
| `DATABASE_URL` | Prisma connection string (defaults to local SQLite file) |
| `CHAT_ROUTE_SECRET` | If set, requires a matching `x-chat-secret` header on `POST /api/chat` |
| `FEEDBACK_ROUTE_SECRET` | If set, requires a matching `x-feedback-secret` header on `POST /api/feedback` |
| `THREADS_RESET_SECRET` | If set, disables the client-side "clear conversations" action in favor of `POST /api/threads/reset` with a matching secret |
| `ADMIN_API_SECRET` / `x-admin-secret` header | Preferred way to authenticate admin endpoints (`/api/admin/plans`, prompt creation) |
| `ADMIN_EMAIL`, `DEMO_USER_EMAIL` | Dev-only fallback admin auth via `x-admin-email` header (only active when `NODE_ENV=development`) |
| `DISABLE_DEMO_AUTH` | Set to `1` to make `/api/session` return no user instead of the hardcoded demo user |
| `PROMPTS_PUBLIC_CREATE` | Set to `1` in production to allow public prompt creation (allowed by default in development) |
| `DISABLE_AUTO_SEED` | Set to `1` to stop auto-seeding demo threads into an empty database |

## Project structure

```
app/                  Next.js App Router pages and API routes
  api/                 Route handlers (chat, threads, feedback, prompts, plans, leads, session, admin)
  actions/             Server actions (e.g. resetting threads to demo data)
  chat/[id]/           Chat thread view ("new" for an unsaved thread)
  history/ prompts/ community/ settings/ share/ upgrade/   Secondary pages
components/
  ui/                  shadcn/ui primitives (Base UI + Tailwind)
  custom/              App-specific components (sidebar, composer, prompt library, etc.)
  layout/              Dashboard shell + right-panel drawer context
  theme/               Theme provider (natural/zinc palette)
contexts/              Client-side chat threads context (fetches/sends via the API)
lib/                   Server/client helpers: Prisma client, auth stubs, chat reply generator, thread<->DB mapping
prisma/                Prisma schema, migrations, seed script, dev SQLite database
```

## Architecture notes

- **Chat flow**: the client (`contexts/chat-threads-context.tsx`) posts to `POST /api/chat`, which persists the user message, generates a reply via `lib/chat-reply.ts`, persists that too, and returns the full thread. `lib/chat-reply.ts` currently just echoes the user's input after a short delay — swap it out for a real LLM call/stream when ready.
- **Auth is a demo stub**: `lib/auth-session.ts` always returns a hardcoded user unless `DISABLE_DEMO_AUTH=1`. Replace it with a real session resolver (e.g. Auth.js, Clerk) for production use.
- **Database**: SQLite by default; switch the `provider` in `prisma/schema.prisma` to `postgresql` (and update `DATABASE_URL`) for production.

See `CLAUDE.md` for more detailed architecture notes aimed at AI coding assistants working in this repo.

## Deploy

The easiest way to deploy is via the [Vercel Platform](https://vercel.com/new). If deploying with the default SQLite setup, switch to a hosted database (e.g. Postgres) first, since SQLite's local file won't persist across serverless deployments.
