/**
 * Demo session for the Account drawer and `/api/session`.
 *
 * Production: replace `getDemoSession()` with your session resolver (e.g. Auth.js
 * `auth()`, Clerk `currentUser()`, or a verified JWT). Optionally protect `/api/chat`
 * and `/api/feedback` with `CHAT_ROUTE_SECRET` / `FEEDBACK_ROUTE_SECRET` and stream
 * tokens via `ReadableStream` or the Vercel AI SDK from `app/api/chat/route.ts`.
 */
export type DemoUser = { id: string; email: string }

export type DemoSession = { user: DemoUser | null }

export function getDemoSession(): DemoSession {
  if (process.env.DISABLE_DEMO_AUTH === "1") {
    return { user: null }
  }
  return {
    user: {
      id: "demo-user",
      email: process.env.DEMO_USER_EMAIL ?? "jamie@example.com",
    },
  }
}
