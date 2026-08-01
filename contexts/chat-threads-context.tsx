"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { toast } from "sonner"

import { resetThreadsToDemoAction } from "@/app/actions/threads"
import type { ChatThread } from "@/lib/threads"

type ChatThreadsContextValue = {
  threads: ChatThread[]
  hydrated: boolean
  getThread: (id: string) => ChatThread | undefined
  sendMessage: (routeId: string, text: string) => Promise<void>
  resetToSeedThreads: () => Promise<void>
  refetchThreads: () => Promise<void>
  isSending: boolean
}

const ChatThreadsContext = React.createContext<ChatThreadsContextValue | null>(
  null
)

export function ChatThreadsProvider({
  children,
}: {
  children: React.ReactNode
}) {
  const router = useRouter()
  const [threads, setThreads] = React.useState<ChatThread[]>([])
  const [hydrated, setHydrated] = React.useState(false)
  const [isSending, setIsSending] = React.useState(false)

  const refetchThreads = React.useCallback(async () => {
    const res = await fetch("/api/threads")
    if (!res.ok) {
      throw new Error("Failed to load conversations")
    }
    const data = (await res.json()) as { threads: ChatThread[] }
    setThreads(data.threads)
  }, [])

  React.useEffect(() => {
    let cancelled = false
    ;(async () => {
      try {
        await refetchThreads()
      } catch (e) {
        if (!cancelled) {
          console.error(e)
          toast.error("Could not load conversations from the server.")
        }
      } finally {
        if (!cancelled) setHydrated(true)
      }
    })()
    return () => {
      cancelled = true
    }
  }, [refetchThreads])

  const getThread = React.useCallback(
    (id: string) => threads.find((t) => t.id === id),
    [threads]
  )

  const resetToSeedThreads = React.useCallback(async () => {
    const result = await resetThreadsToDemoAction()
    if (!result.ok) {
      toast.error(result.error)
      return
    }
    toast.success("Conversations reset to demo data")
    try {
      await refetchThreads()
    } catch {
      toast.error("Reset succeeded but reloading the list failed.")
    }
  }, [refetchThreads])

  const sendMessage = React.useCallback(
    async (routeId: string, text: string) => {
      const trimmed = text.trim()
      if (!trimmed || isSending) return

      setIsSending(true)

      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            message: trimmed,
            threadId: routeId === "new" ? undefined : routeId,
          }),
        })
        const data = (await res.json().catch(() => ({}))) as {
          error?: string
          thread?: ChatThread
        }
        if (!res.ok) {
          throw new Error(data.error || "Request failed")
        }
        if (!data.thread) {
          throw new Error("Invalid response from server")
        }

        const thread = data.thread
        if (routeId === "new") {
          setThreads((prev) => [
            thread,
            ...prev.filter((t) => t.id !== thread.id),
          ])
          router.replace(`/chat/${thread.id}`)
        } else {
          setThreads((prev) =>
            prev.map((t) => (t.id === thread.id ? thread : t))
          )
        }
      } catch (e) {
        toast.error(
          e instanceof Error ? e.message : "Could not get a reply"
        )
      } finally {
        setIsSending(false)
      }
    },
    [isSending, router]
  )

  const value = React.useMemo(
    () => ({
      threads,
      hydrated,
      getThread,
      sendMessage,
      resetToSeedThreads,
      refetchThreads,
      isSending,
    }),
    [
      threads,
      hydrated,
      getThread,
      sendMessage,
      resetToSeedThreads,
      refetchThreads,
      isSending,
    ]
  )

  return (
    <ChatThreadsContext.Provider value={value}>
      {children}
    </ChatThreadsContext.Provider>
  )
}

export function useChatThreads() {
  const ctx = React.useContext(ChatThreadsContext)
  if (!ctx) {
    throw new Error("useChatThreads must be used within ChatThreadsProvider")
  }
  return ctx
}
