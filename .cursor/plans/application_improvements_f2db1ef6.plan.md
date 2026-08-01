---
name: Application improvements
overview: "The Chatsonic-style app is a solid UI shell with static mock data. The highest-impact improvements are: real chat/send flow (or believable mocks), persistence, accessibility and error handling, then backend/auth when you are ready."
todos:
  - id: wire-composer
    content: Wire ChatInputArea to threadId + send flow (mock API or real)
    status: completed
  - id: persist-threads
    content: Replace static lib/threads-only with localStorage MVP or DB
    status: completed
  - id: feedback-api
    content: POST feedback from right drawer + user feedback (toast/errors)
    status: completed
  - id: sidebar-search-clear
    content: Implement search filter + clear conversations with confirm
    status: completed
  - id: errors-loading
    content: Add app/error.tsx, loading.tsx, optional generateMetadata on chat
    status: completed
  - id: auth-backend
    content: "Optional: auth + DB + streaming for production chat"
    status: completed
isProject: false
---

# Application improvement roadmap

## Current baseline (from the repo)

- **UI**: Sidebar, header, home hero + prompt cards, chat thread view, right drawers (feedback/settings/share/account) via `[components/layout/shell-context.tsx](components/layout/shell-context.tsx)`.
- **Data**: All conversations are **static** in `[lib/threads.ts](lib/threads.ts)`. `[components/custom/chat-input-area.tsx](components/custom/chat-input-area.tsx)` is **not wired** to send messages or update the thread list.
- **Tooling**: ESLint only; **no tests**, no E2E, no CI script beyond `build`/`lint` (`[package.json](package.json)`).

```mermaid
flowchart LR
  subgraph today [Today]
    threads[lib/threads.ts]
    pages[App Router pages]
    ui[Client components]
    threads --> pages
    pages --> ui
  end
  subgraph target [Target]
    api[API or server actions]
    store[DB or durable store]
    auth[Auth session]
    api --> store
    auth --> api
  end
  today -.-> target
```



---

## 1. Product and UX (highest user value)


| Gap                   | Suggestion                                                                                                                                                                                                                                                                                                                                |
| --------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Composer does nothing | On Send: append a user message, show optimistic UI, call an API route or mock stream, then append assistant reply. Pass `threadId` (or `null` for new) from `[app/chat/[id]/page.tsx](app/chat/[id]/page.tsx)` + `[chat-thread-view.tsx](components/custom/chat-thread-view.tsx)` into `ChatInputArea` via props or a small chat context. |
| New chat flow         | After first message on `/chat/new`, **redirect** to `/chat/{id}` and persist the new thread (client state + localStorage as MVP, or server).                                                                                                                                                                                              |
| Sidebar search        | Wire the search `[Input](components/custom/app-sidebar.tsx)` to filter `CHAT_THREADS` (client) or query server later.                                                                                                                                                                                                                     |
| Clear conversations   | Implement confirm dialog + reset store / call API instead of a no-op.                                                                                                                                                                                                                                                                     |
| Feedback drawer       | POST to `/api/feedback` or third-party (e.g. webhook); add validation + toast on success/failure (`[shell-context.tsx](components/layout/shell-context.tsx)` submit handler).                                                                                                                                                             |
| Settings persistence  | Persist toggles (Google data, memory) in `localStorage` or user profile API; today they reset on refresh (`[settings/page.tsx](app/settings/page.tsx)`, `[chat-input-area.tsx](components/custom/chat-input-area.tsx)`).                                                                                                                  |


---

## 2. Architecture and “production ready” backend

- **API layer**: Next.js [Route Handlers](https://nextjs.org/docs/app/building-your-application/routing/route-handlers) under `app/api/…` or **Server Actions** for chat send, feedback, and settings.
- **Persistence**: Replace static `[lib/threads.ts](lib/threads.ts)` with a DB (Postgres + Prisma/Drizzle) or hosted KV; keep a **seed** for demos.
- **Auth**: NextAuth/Auth.js or Clerk for real “Account” drawer actions (profile, billing, logout).
- **Streaming**: If using a real LLM, use `ReadableStream` / AI SDK for assistant tokens in the chat area (optional but matches modern chat UX).

---

## 3. Reliability, DX, and ops

- **Error boundaries**: `app/error.tsx` and optional `app/chat/[id]/error.tsx` for fatals; **toast** for API errors from the composer.
- **Loading states**: `loading.tsx` for chat routes and heavy segments.
- **Turbopack**: Keep `[dev:turbo](package.json)` optional; document `npm run clean` when `.next` manifests break (you already hit ENOENT issues with a bad cache).
- **Security**: Rate-limit chat/feedback routes; validate body size; env-based API keys; never expose secrets to the client.

---

## 4. Quality and maintainability

- **Tests**: Vitest/Jest for `lib/` helpers; Playwright for “open home → open chat → send message”.
- **Types**: Shared types for API request/response next to routes.
- **ESLint**: Tighten rules or add `eslint-plugin-jsx-a11y` for accessibility.

---

## 5. Accessibility and performance

- **Focus**: Trap focus in Sheets (Base UI often does; verify with keyboard); ensure close buttons and drawer titles are announced (`SheetTitle` already used in right panel).
- **Routes**: `**generateMetadata`** on `[app/chat/[id]/page.tsx](app/chat/[id]/page.tsx)` for thread title in the tab.
- **Performance**: `dynamic` import for heavy subtrees if you add charts or large markdown; image assets via `next/image` if you add avatars or uploads.

---

## Suggested priority order

1. **Wire composer + thread updates** (even with a fake `/api/chat` delay) so the app feels real.
2. **Persistence** (localStorage MVP → DB when needed).
3. **Feedback API + toasts + error/loading UI**.
4. **Auth + real account/settings** when product requires it.
5. **Tests + CI** once behavior stabilizes.

If you say which slice you want first (e.g. “composer + mock API only” vs “Postgres + real LLM”), the implementation plan can be narrowed to a concrete file list and tasks.
