export type ChatMessage = {
  id: string
  role: "user" | "assistant"
  content: string
}

export type ChatThread = {
  id: string
  title: string
  preview: string
  messages: ChatMessage[]
}

export const CHAT_THREADS: ChatThread[] = [
  {
    id: "fitness-coach",
    title: "I am a fitness train...",
    preview: "I am a fitness train...",
    messages: [
      {
        id: "1",
        role: "user",
        content:
          "I am a fitness trainer. Help me write a 4-week strength plan for beginners.",
      },
      {
        id: "2",
        role: "assistant",
        content:
          "Here is a simple 4-week linear progression plan focusing on compound lifts 3×/week. Week 1–2: learn form with light loads; week 3–4: add 2.5–5 lb when all sets hit RPE 7–8. Include squat, hinge, push, pull, and a carry each session…",
      },
    ],
  },
  {
    id: "youtube-script",
    title: "Write a detailed You...",
    preview: "Write a detailed You...",
    messages: [
      {
        id: "1",
        role: "user",
        content: "Write a detailed YouTube script about AI tools for marketers.",
      },
      {
        id: "2",
        role: "assistant",
        content:
          "**Hook (0:00–0:30)** — Ask a relatable question about content bottlenecks.\n**Intro** — Promise three tools and one workflow…\n**Section 1** — Tool A: what it does, demo beat, CTA to try…",
      },
    ],
  },
  {
    id: "article-summary",
    title: "Summarize this artic...",
    preview: "Summarize this artic...",
    messages: [
      {
        id: "1",
        role: "user",
        content: "Summarize this article on climate policy in 5 bullet points.",
      },
      {
        id: "2",
        role: "assistant",
        content:
          "1) Targets align with Paris goals by 2035.\n2) Carbon pricing phased in for heavy industry.\n3) Grid modernization funded via green bonds…",
      },
    ],
  },
  {
    id: "nextjs-practices",
    title: "Best practices for N...",
    preview: "Best practices for N...",
    messages: [
      {
        id: "1",
        role: "user",
        content: "Best practices for Next.js App Router data fetching?",
      },
      {
        id: "2",
        role: "assistant",
        content:
          "Prefer Server Components and fetch with caching tags; use loading.tsx and error boundaries; colocate data with the route; avoid waterfalls by parallelizing promises…",
      },
    ],
  },
  {
    id: "email-draft",
    title: "Draft an email to...",
    preview: "Draft an email to...",
    messages: [
      {
        id: "1",
        role: "user",
        content: "Draft an email to a client postponing the launch by one week.",
      },
      {
        id: "2",
        role: "assistant",
        content:
          "Subject: Quick update on launch timing\n\nHi [Name],\nWe need one more week to polish QA and performance. The new target go-live is [date]…",
      },
    ],
  },
]

const byId = Object.fromEntries(CHAT_THREADS.map((t) => [t.id, t])) as Record<
  string,
  ChatThread
>

export function getThreadById(id: string): ChatThread | undefined {
  return byId[id]
}

export function listThreadSummaries() {
  return CHAT_THREADS.map((t) => ({ id: t.id, title: t.title, preview: t.preview }))
}
