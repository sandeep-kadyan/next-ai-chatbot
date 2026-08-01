"use client"

import Link from "next/link"

import { ChatThreadView } from "@/components/custom/chat-thread-view"
import { useChatThreads } from "@/contexts/chat-threads-context"

export function ChatRouteView({ routeId }: { routeId: string }) {
  const { hydrated, getThread } = useChatThreads()

  if (!hydrated) {
    return (
      <div className="flex min-h-[calc(100vh-3.5rem)] flex-col items-center justify-center gap-3 bg-white px-4 sm:min-h-[calc(100vh-4rem)]">
        <p className="text-sm text-zinc-500">Loading conversations…</p>
      </div>
    )
  }

  if (routeId !== "new" && !getThread(routeId)) {
    return (
      <div className="flex min-h-[calc(100vh-3.5rem)] flex-col items-center justify-center gap-4 bg-white px-4 text-center sm:min-h-[calc(100vh-4rem)]">
        <p className="text-sm font-medium text-zinc-900">Chat not found</p>
        <p className="max-w-sm text-sm text-zinc-500">
          This conversation may have been removed or the link is invalid.
        </p>
        <Link
          href="/"
          className="text-sm font-medium text-violet-600 hover:text-violet-700"
        >
          Back to home
        </Link>
      </div>
    )
  }

  return <ChatThreadView routeId={routeId} />
}
