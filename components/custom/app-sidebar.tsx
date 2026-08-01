"use client"

import * as React from "react"

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import {
  MessageSquare,
  Plus,
  Search,
  Trash2,
  Zap,
} from "lucide-react"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import Link from "next/link"
import { ScrollArea } from "@/components/ui/scroll-area"
import { cn } from "@/lib/utils"
import { useChatThreads } from "@/contexts/chat-threads-context"
import { usePathname } from "next/navigation"

type AppSidebarProps = {
  className?: string
  onNavigate?: () => void
}

export function AppSidebar({ className, onNavigate }: AppSidebarProps) {
  const pathname = usePathname()
  const { threads, hydrated, resetToSeedThreads } = useChatThreads()
  const [search, setSearch] = React.useState("")
  const [clearOpen, setClearOpen] = React.useState(false)

  const q = search.trim().toLowerCase()
  const visible = React.useMemo(() => {
    if (!q) return threads
    return threads.filter(
      (t) =>
        t.title.toLowerCase().includes(q) ||
        t.preview.toLowerCase().includes(q)
    )
  }, [threads, q])

  return (
    <div
      className={cn(
        "flex h-full w-[272px] shrink-0 flex-col bg-[#0b0e14] text-zinc-200",
        className
      )}
    >
      <div className="space-y-3 border-b border-white/10 p-4 pb-4">
        <div className="flex items-center gap-2">
          <Link
            href="/"
            className="shrink-0 text-lg font-semibold tracking-tight text-white sm:text-xl"
          >
            Paraogle
          </Link>
          <span
            className="rounded-md bg-gradient-to-r from-violet-500 to-blue-500 px-1.5 py-0.5 text-[10px] font-bold uppercase leading-none text-white"
          >
            PRO
          </span>
        </div>
        <Button
          variant="outline"
          className="h-9 w-full border-zinc-600/80 bg-transparent text-xs font-medium text-zinc-200 hover:bg-white/5 hover:text-white"
          onClick={onNavigate}
        >
          Try out 100+ other features
        </Button>
        <Link
          href="/chat/new"
          onClick={onNavigate}
          className={cn(
            "inline-flex h-10 w-full items-center justify-center gap-2 rounded-xl border-0 bg-gradient-to-r from-violet-600 to-blue-600 text-sm font-semibold text-white shadow-sm transition-opacity hover:opacity-95",
            pathname === "/chat/new" &&
              "ring-2 ring-violet-300 ring-offset-2 ring-offset-[#0b0e14]"
          )}
        >
          <Plus className="size-4" />
          New Chat
        </Link>
      </div>

      <div className="flex min-h-0 flex-1 flex-col gap-3 p-4">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-zinc-500" />
          <Input
            placeholder="Search..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="h-9 rounded-lg border-zinc-700/80 bg-[#13161c] pl-9 text-sm text-zinc-200 placeholder:text-zinc-500 focus-visible:ring-violet-500/40"
          />
        </div>
        <ScrollArea className="min-h-0 flex-1 pr-2">
          {!hydrated ? (
            <p className="px-2 py-3 text-xs text-zinc-500">Loading…</p>
          ) : visible.length === 0 ? (
            <p className="px-2 py-3 text-xs text-zinc-500">
              No conversations match your search.
            </p>
          ) : (
            <ul className="space-y-0.5">
              {visible.map((thread) => {
                const href = `/chat/${thread.id}`
                const active = pathname === href
                return (
                  <li key={thread.id}>
                    <Link
                      href={href}
                      onClick={onNavigate}
                      className={cn(
                        "flex w-full items-start gap-2 rounded-lg px-2 py-2 text-left text-sm text-zinc-400 transition-colors hover:bg-white/5 hover:text-zinc-200",
                        active && "bg-white/10 text-zinc-100"
                      )}
                    >
                      <MessageSquare className="mt-0.5 size-4 shrink-0 text-zinc-500" />
                      <span className="line-clamp-2">{thread.title}</span>
                    </Link>
                  </li>
                )
              })}
            </ul>
          )}
        </ScrollArea>
      </div>

      <div className="space-y-3 border-t border-white/10 p-4">
        <AlertDialog open={clearOpen} onOpenChange={setClearOpen}>
          <button
            type="button"
            onClick={() => setClearOpen(true)}
            className="flex w-full items-center gap-2 rounded-lg px-2 py-2 text-left text-sm text-zinc-500 transition-colors hover:bg-white/5 hover:text-zinc-300"
          >
            <Trash2 className="size-4" />
            Clear conversations
          </button>
          <AlertDialogContent className="border-zinc-200 bg-white text-zinc-900">
            <AlertDialogHeader>
              <AlertDialogTitle>Clear all conversations?</AlertDialogTitle>
              <AlertDialogDescription className="text-zinc-600">
                This replaces all conversations in the database with the demo seed
                data, including chats you created here.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction
                onClick={() => {
                  void (async () => {
                    await resetToSeedThreads()
                    setClearOpen(false)
                    onNavigate?.()
                  })()
                }}
                className="bg-red-600 hover:bg-red-700"
              >
                Clear all
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>

        {/* <div className="rounded-2xl border border-zinc-700/60 bg-[#13161c] p-3">
          <div className="mb-3 flex items-center gap-2 text-sm text-zinc-300">
            <span className="flex size-8 items-center justify-center rounded-lg bg-zinc-800 text-xs font-semibold text-zinc-400">
              W
            </span>
            <span>Words · 444,058</span>
          </div>
          <Select defaultValue="superior">
            <SelectTrigger
              size="sm"
              className="h-8 w-full border-zinc-600/80 bg-[#0b0e14] text-xs text-zinc-200 hover:bg-[#0b0e14]"
            >
              <SelectValue placeholder="Model" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="superior">Superior</SelectItem>
              <SelectItem value="premium">Premium</SelectItem>
            </SelectContent>
          </Select>
        </div> */}

        <Link
          href="/upgrade"
          onClick={onNavigate}
          className="flex h-10 w-full items-center justify-center gap-2 rounded-xl border-0 bg-gradient-to-r from-pink-500 via-fuchsia-500 to-violet-600 text-sm font-semibold text-white shadow-md hover:opacity-95"
        >
          Upgrade
          <Zap className="size-4 fill-current" />
        </Link>
      </div>
    </div>
  )
}
