"use client"

import { MessageSquareText } from "lucide-react"

import { useShell } from "@/components/layout/shell-context"
export function FeedbackTab() {
  const { openRightPanel } = useShell()

  return (
    <>
      <button
        type="button"
        onClick={() => openRightPanel("feedback")}
        className="fixed right-0 top-1/2 z-40 hidden -translate-y-1/2 rounded-l-lg bg-pink-500 px-1.5 py-6 text-xs font-semibold uppercase tracking-widest text-white shadow-md transition-colors hover:bg-pink-600 lg:inline-flex lg:items-center"
        style={{ writingMode: "vertical-rl" }}
      >
        Feedback
      </button>
      <button
        type="button"
        onClick={() => openRightPanel("feedback")}
        className="fixed bottom-5 right-5 z-40 flex size-12 items-center justify-center rounded-full bg-pink-500 text-white shadow-lg transition-colors hover:bg-pink-600 lg:hidden"
        aria-label="Feedback"
      >
        <MessageSquareText className="size-5" />
      </button>
    </>
  )
}
