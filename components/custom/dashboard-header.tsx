"use client"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Group, GroupIcon, History, Home, Library, Menu, Settings, Share2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import { DiscordIcon } from "@/components/custom/discord-icon"
import Link from "next/link"
import { cn } from "@/lib/utils"
import { usePathname } from "next/navigation"
import { useShell } from "@/components/layout/shell-context"

const navIconBtn =
  "flex size-9 items-center justify-center rounded-lg text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-900"

export function DashboardHeader() {
  const pathname = usePathname()
  const { setMobileSidebarOpen, openRightPanel } = useShell()

  return (
    <header className="sticky top-0 z-30 flex h-14 shrink-0 items-center justify-between gap-3 border-b border-zinc-200/80 bg-white/95 px-4 backdrop-blur-sm sm:h-16 sm:px-6">
      <div className="flex min-w-0 flex-1 items-center gap-2 sm:gap-4">
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          className="shrink-0 text-zinc-600 lg:hidden"
          onClick={() => setMobileSidebarOpen(true)}
          aria-label="Open menu"
        >
          <Menu className="size-5" />
        </Button>
        <Link
          href="/prompts"
          className={cn(
            "ml-1 inline-flex h-7 max-w-[7rem] items-center justify-center truncate rounded-lg border border-violet-300 bg-white px-2 text-[10px] font-medium text-violet-700 shadow-sm transition-colors hover:bg-violet-50 sm:hidden",
            pathname === "/prompts" && "border-violet-500 bg-violet-50"
          )}
        >
          Prompts
        </Link>
        <Link
          href="/prompts"
          className={cn(
            "hidden h-8 items-center justify-center rounded-lg border border-violet-300 bg-white px-3 text-xs font-medium text-violet-700 shadow-sm transition-colors hover:bg-violet-50 sm:inline-flex",
            pathname === "/prompts" && "border-violet-500 bg-violet-50"
          )}
        >
          Prompts library
        </Link>
        <nav className="ml-auto hidden items-center gap-1 md:flex lg:ml-0">
          
          <Link href="/community" className={navIconBtn} aria-label="Community">
            <GroupIcon className="size-[18px]" />
          </Link>
          <Link
            href="/history"
            className={cn(
              navIconBtn,
              pathname === "/history" && "bg-zinc-100 text-zinc-900"
            )}
            aria-label="History"
          >
            <History className="size-[18px]" />
          </Link>
        </nav>
      </div>
      <div className="flex shrink-0 items-center gap-1 sm:gap-2">
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          className="text-zinc-600"
          aria-label="Quick settings"
          onClick={() => openRightPanel("settings")}
        >
          <Settings className="size-[18px]" />
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          className="text-zinc-600"
          aria-label="Share"
          onClick={() => openRightPanel("share")}
        >
          <Share2 className="size-[18px]" />
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          className="rounded-full p-0"
          aria-label="Account menu"
          onClick={() => openRightPanel("account")}
        >
          <Avatar className="size-8 border border-zinc-200">
            <AvatarImage src="" alt="" />
            <AvatarFallback className="bg-gradient-to-br from-violet-500 to-blue-500 text-xs font-semibold text-white">
              JD
            </AvatarFallback>
          </Avatar>
        </Button>
      </div>
    </header>
  )
}
