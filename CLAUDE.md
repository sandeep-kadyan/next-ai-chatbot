# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev          # start dev server (localhost:3000)
npm run dev:turbo    # dev server with Turbopack
npm run dev:fresh    # rm -rf .next, then dev (use if you hit stale-manifest/ENOENT errors)
npm run build        # production build
npm run lint         # next lint

npm run db:generate  # prisma generate (also runs automatically via postinstall)
npm run db:migrate   # prisma migrate dev
npm run db:push      # push schema without a migration
npm run db:seed      # run prisma/seed.ts (tsx)
npm run db:studio    # open Prisma Studio
```

There is no test runner configured in this repo (no Vitest/Jest/Playwright).

The DB is SQLite by default (`prisma/dev.db`, `DATABASE_URL` in `.env`, see `.env.example`). Swap the `provider` in `prisma/schema.prisma` to `postgresql` for production.

## Architecture

**Paraogle** is a Chatsonic-style AI chat UI built on Next.js 15 (App Router) + React 19, backed by Prisma/SQLite. It started as a static-mock UI shell and now has real persistence and API routes wired in; several concerns (auth, LLM calls) are intentionally stubbed with clearly-marked demo implementations meant to be swapped for production ones.

### Data flow: client → API route → Prisma → SQLite

- `contexts/chat-threads-context.tsx` (`ChatThreadsProvider`/`useChatThreads`) is the client-side source of truth for chat threads. On mount it `GET /api/threads`; `sendMessage(routeId, text)` posts to `POST /api/chat` and either redirects `new` → `/chat/{id}` or merges the updated thread into state.
- `app/api/chat/route.ts` creates a thread (if `threadId` is absent/`"new"`) or appends to an existing one, calling `generateAssistantReply()` from `lib/chat-reply.ts` for the assistant's turn, then returns the full thread via `threadToChatThread()`.
- `lib/chat-reply.ts` is a **stub**: it echoes the user's message after an artificial delay. This is the integration point for a real LLM call/stream.
- `lib/thread-db.ts` bridges Prisma rows and the app's `ChatThread`/`ChatMessage` shape (`lib/threads.ts`), and owns demo-seeding: `ensureThreadsNotEmpty()` auto-seeds from `CHAT_THREADS` (the original static mock data) on first `GET /api/threads` unless `DISABLE_AUTO_SEED=1`. `seedDemoThreads()` is destructive (wipes all threads/messages).
- "Clear conversations" in the sidebar calls the server action `resetThreadsToDemoAction` (`app/actions/threads.ts`), which is disabled in favor of `POST /api/threads/reset` whenever `THREADS_RESET_SECRET` is set.

### Auth/session — demo-only, by design

`lib/auth-session.ts`'s `getDemoSession()` always returns a hardcoded demo user (email from `DEMO_USER_EMAIL`, default `jamie@example.com`) unless `DISABLE_DEMO_AUTH=1`. `GET /api/session` exposes this. There is no real auth; replace `getDemoSession()` with a real session resolver (Auth.js, Clerk, verified JWT, etc.) when wiring production auth. Route-level protection for `/api/chat` and `/api/feedback` is optional via shared-secret headers (`CHAT_ROUTE_SECRET`/`x-chat-secret`, `FEEDBACK_ROUTE_SECRET`/`x-feedback-secret`) — no-op if the env var is unset.

Admin endpoints (`/api/admin/plans`, prompt creation) go through `lib/admin-auth.ts`'s `assertAdmin()`: preferred path is `ADMIN_API_SECRET` + `x-admin-secret` header; in `NODE_ENV=development` there's a fallback allowing `x-admin-email` to match `ADMIN_EMAIL` or the demo user's email. Never rely on the dev fallback for anything production-facing.

### Shell / layout composition

`app/layout.tsx` wraps everything in `ThemeProvider` (`components/theme/theme-provider.tsx` — "natural"/"zinc" palette, persisted in `localStorage`, applied via `document.documentElement.dataset.theme`) and `DashboardShell` (`components/layout/dashboard-shell.tsx`). `components/layout/shell-context.tsx`'s `ShellProvider`/`useShell` manages the mobile sidebar and a single right-hand `Sheet` drawer (`feedback` | `settings` | `share` | `account`) whose content is all defined inline in that one file — check there first when touching any drawer.

`ChatThreadsProvider` is separate from `ShellProvider`; both are client contexts consumed by `components/custom/*` — grep for `useChatThreads`/`useShell` to find consumers rather than assuming a single provider tree location.

### Route structure

App Router pages under `app/`: `/` (home/hero), `/chat/[id]` (thread view, `id === "new"` for an unsaved thread), `/history`, `/prompts`, `/community`, `/settings`, `/share`, `/upgrade`. API routes live under `app/api/**/route.ts` following the standard Next.js Route Handler convention (`GET`/`POST` named exports, `NextResponse.json`). Server Actions live in `app/actions/`.

### Other persistence models (Prisma schema)

Beyond `Thread`/`Message`, `prisma/schema.prisma` defines `Feedback` (from the feedback drawer), `Plan` (pricing, managed via admin API), `PromptCategory`/`Prompt` (prompt library), and `Lead` (affiliate/referral tracking used by the share drawer's stats, `POST /api/leads`, `GET /api/leads/stats`). Client-side-only preferences (theme, the settings drawer's toggles) use `localStorage` directly (`lib/settings-storage.ts`, `theme-provider.tsx`) rather than the DB.

### UI components

`components/ui/*` are shadcn/ui primitives (config: `components.json`, style `base-nova`, base color `neutral`, icon library `lucide`) built on Base UI + Tailwind; `components/custom/*` are app-specific compositions. Tailwind config (`tailwind.config.ts`) adds custom `data-open`/`data-closed`/`data-checked`/`data-unchecked` variants matching Base UI's `data-state`/boolean-data-attribute patterns — use these instead of ad hoc `[data-state=...]` selectors when styling interactive primitives.
