"use client"

import * as React from "react"
import { Bot, User } from "lucide-react"

import { ChatInputArea } from "@/components/custom/chat-input-area"
import { ScrollArea } from "@/components/ui/scroll-area"
import { useChatThreads } from "@/contexts/chat-threads-context"
import { cn } from "@/lib/utils"

type Props = {
  routeId: string
}

export function ChatThreadView({ routeId }: Props) {
  const { getThread } = useChatThreads()
  const thread =
    routeId === "new" ? null : (getThread(routeId) ?? null)
  const bottomRef = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [routeId, thread?.id, thread?.messages.length])

  return (
    <div className="flex min-h-[calc(100vh-3.5rem)] flex-col bg-white sm:min-h-[calc(100vh-4rem)]">
      <div className="border-b border-zinc-100 bg-zinc-50/50 px-4 py-3 sm:px-6">
        <p className="text-xs font-medium uppercase tracking-wide text-violet-600">
          Chat
        </p>
        <h1 className="truncate text-base font-semibold text-zinc-900 sm:text-lg">
          {thread ? thread.title : "New conversation"}
        </h1>
      </div>

      <ScrollArea className="min-h-0 flex-1">
        <div className="mx-auto max-w-3xl space-y-6 px-4 py-8 sm:px-6">
          {!thread || thread.messages.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-zinc-200 bg-zinc-50/80 px-6 py-12 text-center">
              <p className="text-sm font-medium text-zinc-800">Start a new chat</p>
              <p className="mt-2 text-sm text-zinc-500">
                Type a message below or pick a previous chat from the sidebar.
              </p>
            </div>
          ) : (
            thread.messages.map((m) => (
              <div
                key={m.id}
                className={cn(
                  "flex gap-3",
                  m.role === "user" ? "flex-row-reverse" : "flex-row"
                )}
              >
                <div
                  className={cn(
                    "flex size-9 shrink-0 items-center justify-center rounded-full",
                    m.role === "user"
                      ? "bg-gradient-to-br from-violet-500 to-blue-500 text-white"
                      : "bg-zinc-200 text-zinc-700"
                  )}
                >
                  {m.role === "user" ? (
                    <User className="size-4" />
                  ) : (
                    <Bot className="size-4" />
                  )}
                </div>
                <div
                  className={cn(
                    "max-w-[85%] rounded-2xl border px-4 py-3 text-sm leading-relaxed shadow-sm",
                    m.role === "user"
                      ? "border-violet-100 bg-violet-50 text-zinc-900"
                      : "border-zinc-100 bg-white text-zinc-800"
                  )}
                >
                  <p className="whitespace-pre-wrap">{m.content}</p>
                </div>
              </div>
            ))
          )}
          <div ref={bottomRef} />
        </div>
      </ScrollArea>

      <ChatInputArea chatRouteId={routeId} />
    </div>
  )
}
