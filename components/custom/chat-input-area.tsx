"use client"

import * as React from "react"
import { Mic, Plus, Send } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useChatThreads } from "@/contexts/chat-threads-context"
import { loadSettings, saveSettings } from "@/lib/settings-storage"

type ChatInputAreaProps = {
  /** `new` on home or `/chat/new`; concrete id on `/chat/[id]`. */
  chatRouteId?: string
}

export function ChatInputArea({ chatRouteId = "new" }: ChatInputAreaProps) {
  const { sendMessage, isSending } = useChatThreads()
  const [googleData, setGoogleData] = React.useState(true)
  const [memory, setMemory] = React.useState(true)
  const [prefsReady, setPrefsReady] = React.useState(false)
  const [value, setValue] = React.useState("")

  React.useEffect(() => {
    const s = loadSettings()
    setGoogleData(s.googleData)
    setMemory(s.memory)
    setPrefsReady(true)
  }, [])

  React.useEffect(() => {
    if (!prefsReady) return
    saveSettings({ googleData, memory })
  }, [googleData, memory, prefsReady])

  const submit = React.useCallback(async () => {
    const text = value.trim()
    if (!text || isSending) return
    setValue("")
    await sendMessage(chatRouteId, text)
  }, [value, isSending, sendMessage, chatRouteId])

  return (
    <div className="sticky bottom-0 z-20 mt-auto border-t border-zinc-100/80 bg-gradient-to-t from-white via-white to-white/0 px-4 pb-6 pt-4 sm:px-6">
      <div className="mx-auto max-w-4xl">
        <div className="mb-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
          <div className="flex items-center gap-2.5">
            <Switch
              id="google-data"
              checked={googleData}
              onCheckedChange={setGoogleData}
              className="data-checked:bg-violet-600"
            />
            <Label htmlFor="google-data" className="cursor-pointer text-sm font-normal text-zinc-600">
              Include latest Google data
            </Label>
          </div>
          <div className="flex items-center gap-2.5">
            <Switch
              id="memory"
              checked={memory}
              onCheckedChange={setMemory}
              className="data-checked:bg-violet-600"
            />
            <Label htmlFor="memory" className="cursor-pointer text-sm font-normal text-zinc-600">
              Enable Memory
            </Label>
          </div>
        </div>

        <div className="rounded-2xl border border-violet-100/80 bg-violet-50/60 p-4 shadow-sm">
          <div className="mb-3 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-2 text-sm">
              <span className="text-zinc-500">Current personality</span>
              <Select defaultValue="general">
                <SelectTrigger
                  size="sm"
                  className="h-8 border-violet-200/80 bg-white text-zinc-800"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="general">General AI</SelectItem>
                  <SelectItem value="creative">Creative</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex flex-wrap items-center gap-3 text-xs text-zinc-500 sm:text-sm">
              <button
                type="button"
                className="font-medium text-violet-600 hover:text-violet-700"
              >
                + New prompt
              </button>
              <span className="hidden sm:inline">Charge: 2 * output words</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex min-h-12 flex-1 items-center gap-2 rounded-full border border-zinc-200/90 bg-white px-2 py-1.5 shadow-sm sm:px-3">
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                className="shrink-0 text-zinc-500"
                aria-label="Add attachment"
              >
                <Plus className="size-5" />
              </Button>
              <Input
                className="h-9 flex-1 border-0 bg-transparent px-0 text-sm shadow-none focus-visible:ring-0"
                placeholder="Write a Facebook ad for Paraogle."
                value={value}
                disabled={isSending}
                onChange={(e) => setValue(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault()
                    void submit()
                  }
                }}
              />
              <Button
                type="button"
                size="icon-sm"
                className="shrink-0 rounded-full bg-violet-600 text-white hover:bg-violet-700 disabled:opacity-60"
                aria-label="Send"
                disabled={isSending || !value.trim()}
                onClick={() => void submit()}
              >
                <Send className="size-4" />
              </Button>
            </div>
            <Button
              type="button"
              variant="ghost"
              size="icon-lg"
              className="shrink-0 text-zinc-500 hover:bg-violet-100/80 hover:text-violet-700"
              aria-label="Voice input"
            >
              <Mic className="size-5" />
            </Button>
          </div>
          <p className="mt-2 text-center text-xs text-zinc-400 sm:hidden">
            Charge: 2 * output words
          </p>
        </div>
      </div>
    </div>
  )
}
