"use client"

import * as React from "react"
import Link from "next/link"
import { MessageSquare, Search } from "lucide-react"

import { useChatThreads } from "@/contexts/chat-threads-context"

export function HistoryThreadList() {
  const { threads, hydrated } = useChatThreads()
  const [q, setQ] = React.useState("")
  const qq = q.trim().toLowerCase()

  if (!hydrated) {
    return <p className="text-sm text-zinc-500">Loading history…</p>
  }

  const visible = !qq
    ? threads
    : threads.filter(
        (t) =>
          t.title.toLowerCase().includes(qq) ||
          t.preview.toLowerCase().includes(qq)
      )

  return (
    <div className="space-y-4">
      <div className="relative">
        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-zinc-500" />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search conversations..."
          className="h-10 w-full rounded-xl border border-zinc-200 bg-white pl-9 pr-3 text-sm text-zinc-900 placeholder:text-zinc-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500/40"
        />
      </div>

      {visible.length === 0 ? (
        <p className="rounded-2xl border border-zinc-200 bg-white p-6 text-center text-sm text-zinc-500">
          No conversations match your search.
        </p>
      ) : (
        <ul className="space-y-2">
          {visible.map((t) => (
            <li key={t.id}>
              <Link
                href={`/chat/${t.id}`}
                className="flex items-center gap-3 rounded-2xl border border-zinc-200/90 bg-white px-4 py-3 text-left shadow-sm transition-shadow hover:shadow-md"
              >
                <span className="flex size-10 items-center justify-center rounded-full bg-zinc-100 text-zinc-600">
                  <MessageSquare className="size-5" />
                </span>
                <span className="flex-1">
                  <span className="block text-sm font-medium text-zinc-900">
                    {t.title}
                  </span>
                  <span className="mt-0.5 block text-xs text-zinc-500 line-clamp-1">
                    {t.preview}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
