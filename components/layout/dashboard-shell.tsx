"use client"

import * as React from "react"

import { AppSidebar } from "@/components/custom/app-sidebar"
import { DashboardHeader } from "@/components/custom/dashboard-header"
import { FeedbackTab } from "@/components/custom/feedback-tab"
import { ShellProvider, useShell } from "@/components/layout/shell-context"
import { Toaster } from "@/components/ui/sonner"
import { Sheet, SheetContent } from "@/components/ui/sheet"
import { ChatThreadsProvider } from "@/contexts/chat-threads-context"

function DashboardShellInner({ children }: { children: React.ReactNode }) {
  const { mobileSidebarOpen, setMobileSidebarOpen } = useShell()

  return (
    <div className="flex min-h-screen bg-white">
      <aside className="sticky top-0 hidden h-screen shrink-0 lg:block">
        <AppSidebar />
      </aside>

      <Sheet open={mobileSidebarOpen} onOpenChange={setMobileSidebarOpen}>
        <SheetContent
          side="left"
          showCloseButton
          className="w-[min(272px,100vw)] max-w-[min(272px,100vw)] border-0 bg-[#0b0e14] p-0 text-zinc-200 [&_[data-slot=sheet-close]]:text-zinc-200 [&_[data-slot=sheet-close]]:hover:bg-white/10"
        >
          <AppSidebar onNavigate={() => setMobileSidebarOpen(false)} />
        </SheetContent>
      </Sheet>

      <div className="flex min-w-0 flex-1 flex-col">
        <DashboardHeader />
        {children}
      </div>

      <FeedbackTab />
    </div>
  )
}

export function DashboardShell({ children }: { children: React.ReactNode }) {
  return (
    <ShellProvider>
      <ChatThreadsProvider>
        <DashboardShellInner>{children}</DashboardShellInner>
        <Toaster position="top-center" richColors closeButton />
      </ChatThreadsProvider>
    </ShellProvider>
  )
}
