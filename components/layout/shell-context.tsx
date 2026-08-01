"use client"

import * as React from "react"
import Link from "next/link"
import { Copy, LogOut, User } from "lucide-react"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Separator } from "@/components/ui/separator"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { cn } from "@/lib/utils"
import { loadSettings, saveSettings } from "@/lib/settings-storage"
import { useThemeMode } from "@/components/theme/theme-provider"

export type RightPanelId = "feedback" | "settings" | "share" | "account"

type ShellContextValue = {
  mobileSidebarOpen: boolean
  setMobileSidebarOpen: React.Dispatch<React.SetStateAction<boolean>>
  rightPanel: RightPanelId | null
  openRightPanel: (id: RightPanelId) => void
  closeRightPanel: () => void
}

const ShellContext = React.createContext<ShellContextValue | null>(null)

const drawerLinkClass =
  "inline-flex h-10 w-full items-center justify-start rounded-xl px-4 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100"

function RightPanelSheet({
  panel,
  onOpenChange,
}: {
  panel: RightPanelId | null
  onOpenChange: (open: boolean) => void
}) {
  const open = panel !== null
  const [feedback, setFeedback] = React.useState("")
  const [feedbackEmail, setFeedbackEmail] = React.useState("")
  const [feedbackSubmitting, setFeedbackSubmitting] = React.useState(false)
  const [accountEmail, setAccountEmail] = React.useState<string | null>(null)
  const AFFILIATE_KEY = "paraogle-affiliate-code-v1"
  const [affiliateCode, setAffiliateCode] = React.useState<string>("")
  const [shareUrl, setShareUrl] = React.useState<string>("")
  const [leadStats, setLeadStats] = React.useState<{
    total: number
    converted: number
    earningsUsd: number
  }>({ total: 0, converted: 0, earningsUsd: 0 })

  const { theme, setTheme } = useThemeMode()

  const [googleData, setGoogleData] = React.useState(true)
  const [memory, setMemory] = React.useState(true)
  const [settingsReady, setSettingsReady] = React.useState(false)

  React.useEffect(() => {
    if (panel !== "share" || typeof window === "undefined") return

    let code = ""
    try {
      code =
        localStorage.getItem(AFFILIATE_KEY) ??
        // stable enough for a demo
        crypto.randomUUID()
      if (!localStorage.getItem(AFFILIATE_KEY)) {
        localStorage.setItem(AFFILIATE_KEY, code)
      }
    } catch {
      code = crypto.randomUUID()
    }

    setAffiliateCode(code)
    const origin = window.location.origin
    setShareUrl(`${origin}/share?ref=${encodeURIComponent(code)}`)

    void fetch(`/api/leads/stats?affiliateCode=${encodeURIComponent(code)}`)
      .then(async (r) => {
        const data = (await r.json().catch(() => ({}))) as {
          total?: number
          converted?: number
          earningsUsd?: number
        }
        if (!r.ok) throw new Error("Failed to load lead stats")
        setLeadStats({
          total: data.total ?? 0,
          converted: data.converted ?? 0,
          earningsUsd: data.earningsUsd ?? 0,
        })
      })
      .catch(() => {
        setLeadStats({ total: 0, converted: 0, earningsUsd: 0 })
      })
  }, [panel, AFFILIATE_KEY])

  React.useEffect(() => {
    if (panel !== "account") return
    let cancelled = false
    setAccountEmail(null)
    void fetch("/api/session")
      .then((r) => r.json())
      .then((d: { user?: { email?: string } | null }) => {
        if (!cancelled) {
          setAccountEmail(d.user?.email ?? "jamie@example.com")
        }
      })
      .catch(() => {
        if (!cancelled) setAccountEmail("jamie@example.com")
      })
    return () => {
      cancelled = true
    }
  }, [panel])

  React.useEffect(() => {
    if (panel !== "feedback") return
    setFeedback("")
    setFeedbackEmail("")
  }, [panel])

  React.useEffect(() => {
    if (panel !== "settings") return
    const s = loadSettings()
    setGoogleData(s.googleData)
    setMemory(s.memory)
    setSettingsReady(true)
  }, [panel])

  React.useEffect(() => {
    if (!settingsReady) return
    saveSettings({ googleData, memory })
  }, [googleData, memory, settingsReady])

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        showCloseButton
        className="z-[100] flex w-full flex-col border-l border-zinc-200 bg-white p-0 sm:max-w-md"
      >
        {panel === "feedback" && (
          <>
            <SheetHeader className="border-b border-zinc-100 p-6 text-left">
              <SheetTitle className="text-xl font-semibold text-zinc-900">
                Send feedback
              </SheetTitle>
              <SheetDescription className="text-zinc-500">
                Tell us what is working and what we should improve. We read every message.
              </SheetDescription>
            </SheetHeader>
            <div className="flex flex-1 flex-col gap-4 p-6">
              <div className="space-y-2">
                <Label htmlFor="feedback-email">Email (optional)</Label>
                <Input
                  id="feedback-email"
                  type="email"
                  placeholder="you@company.com"
                  className="rounded-xl"
                  value={feedbackEmail}
                  onChange={(e) => setFeedbackEmail(e.target.value)}
                  disabled={feedbackSubmitting}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="feedback-body">Your feedback</Label>
                <textarea
                  id="feedback-body"
                  value={feedback}
                  onChange={(e) => setFeedback(e.target.value)}
                  rows={6}
                  placeholder="Describe the issue or idea…"
                  disabled={feedbackSubmitting}
                  className={cn(
                    "border-input bg-background ring-offset-background placeholder:text-muted-foreground",
                    "focus-visible:ring-ring flex w-full rounded-xl border px-3 py-2 text-sm",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
                    "disabled:cursor-not-allowed disabled:opacity-50"
                  )}
                />
              </div>
              <Button
                type="button"
                className="mt-auto rounded-xl bg-violet-600 hover:bg-violet-700"
                disabled={feedbackSubmitting}
                onClick={() => {
                  const trimmed = feedback.trim()
                  if (trimmed.length < 3) {
                    toast.error("Please enter at least a few characters.")
                    return
                  }
                  setFeedbackSubmitting(true)
                  void fetch("/api/feedback", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                      message: trimmed,
                      email: feedbackEmail.trim() || undefined,
                    }),
                  })
                    .then(async (res) => {
                      const data = (await res.json().catch(() => ({}))) as {
                        error?: string
                      }
                      if (!res.ok) {
                        throw new Error(data.error || "Something went wrong")
                      }
                      toast.success("Thanks — we received your feedback.")
                      onOpenChange(false)
                    })
                    .catch((e: unknown) => {
                      toast.error(
                        e instanceof Error
                          ? e.message
                          : "Could not send feedback"
                      )
                    })
                    .finally(() => setFeedbackSubmitting(false))
                }}
              >
                {feedbackSubmitting ? "Sending…" : "Submit feedback"}
              </Button>
            </div>
          </>
        )}

        {panel === "settings" && (
          <>
            <SheetHeader className="border-b border-zinc-100 p-6 text-left">
              <SheetTitle className="text-xl font-semibold text-zinc-900">
                Settings
              </SheetTitle>
              <SheetDescription className="text-zinc-500">
                Minimal, fast controls for your Paraogle workspace.
              </SheetDescription>
            </SheetHeader>
            <div className="flex flex-col gap-5 p-4">
              <div className="flex items-center justify-between gap-4 rounded-xl border border-zinc-200 bg-white p-3">
                <div>
                  <p className="text-sm font-medium text-zinc-900">Theme</p>
                  <p className="mt-0.5 text-xs text-zinc-500">Natural or zinc palette.</p>
                </div>
                <Select
                  value={theme}
                  onValueChange={(v) => setTheme((v as "natural" | "zinc") ?? "natural")}
                >
                  <SelectTrigger className="h-9 w-[130px] rounded-xl border-zinc-200 bg-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="natural">Natural</SelectItem>
                    <SelectItem value="zinc">Zinc</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-3 rounded-xl border border-zinc-200 bg-white p-3">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-medium text-zinc-900">
                      Include latest Google data
                    </p>
                    <p className="mt-0.5 text-xs text-zinc-500">
                      Dummy label; value is persisted locally.
                    </p>
                  </div>
                  <Switch
                    checked={googleData}
                    onCheckedChange={setGoogleData}
                    className="data-checked:bg-violet-600"
                    aria-label="Google data"
                  />
                </div>

                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-medium text-zinc-900">
                      Enable Memory
                    </p>
                    <p className="mt-0.5 text-xs text-zinc-500">
                      Keeps your chat preferences across reloads.
                    </p>
                  </div>
                  <Switch
                    checked={memory}
                    onCheckedChange={setMemory}
                    className="data-checked:bg-violet-600"
                    aria-label="Memory"
                  />
                </div>
              </div>

              <div className="space-y-2 rounded-xl border border-zinc-200 bg-white p-3">
                <p className="text-xs font-medium uppercase tracking-wide text-zinc-400">
                  More settings (dummy)
                </p>

                {[
                  { key: "email", label: "Email notifications" },
                  { key: "updates", label: "Product updates" },
                  { key: "shortcuts", label: "Keyboard shortcuts" },
                  { key: "retention", label: "Data retention policy (dummy)" },
                ].map((x) => (
                  <button
                    key={x.key}
                    type="button"
                    className={cn(drawerLinkClass, "h-11")}
                    onClick={() =>
                      toast.info(
                        "Coming soon: this setting is a UI demo for now."
                      )
                    }
                  >
                    <span className="flex-1 text-left">{x.label}</span>
                    <span className="text-xs font-semibold text-zinc-400">
                      Demo
                    </span>
                  </button>
                ))}
              </div>

              <div>
                <Link href="/settings" className={drawerLinkClass}>
                  Open full settings
                </Link>
              </div>
            </div>
          </>
        )}

        {panel === "share" && (
          <>
            <SheetHeader className="border-b border-zinc-100 p-6 text-left">
              <SheetTitle className="text-xl font-semibold text-zinc-900">
                Share Paraogle (affiliate)
              </SheetTitle>
              <SheetDescription className="text-zinc-500">
                Send a referral link. When leads convert, you earn (demo).
              </SheetDescription>
            </SheetHeader>
            <div className="flex flex-col gap-4 p-6">
              <div className="rounded-xl border border-zinc-200/90 bg-zinc-50/50 p-3">
                <p className="text-xs font-medium uppercase tracking-wide text-zinc-500">
                  Your affiliate code
                </p>
                <p className="mt-1 font-mono text-sm text-zinc-900">
                  {affiliateCode || "—"}
                </p>
              </div>
              <div className="flex gap-2">
                <Input readOnly value={shareUrl} className="rounded-xl font-mono text-xs" />
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  className="shrink-0 rounded-xl"
                  onClick={() => {
                    void navigator.clipboard?.writeText(shareUrl)
                  }}
                  aria-label="Copy link"
                >
                  <Copy className="size-4" />
                </Button>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-xl border border-zinc-200/90 bg-white p-3">
                  <p className="text-xs font-medium text-zinc-500">
                    Leads
                  </p>
                  <p className="mt-1 text-sm font-semibold text-zinc-900">
                    {leadStats.total}
                  </p>
                </div>
                <div className="rounded-xl border border-zinc-200/90 bg-white p-3">
                  <p className="text-xs font-medium text-zinc-500">
                    Converted
                  </p>
                  <p className="mt-1 text-sm font-semibold text-zinc-900">
                    {leadStats.converted}
                  </p>
                </div>
                <div className="rounded-xl border border-zinc-200/90 bg-white p-3">
                  <p className="text-xs font-medium text-zinc-500">
                    Earnings
                  </p>
                  <p className="mt-1 text-sm font-semibold text-zinc-900">
                    ${leadStats.earningsUsd}
                  </p>
                </div>
              </div>
            </div>
          </>
        )}

        {panel === "account" && (
          <>
            <SheetHeader className="border-b border-zinc-100 p-6 text-left">
              <SheetTitle className="text-xl font-semibold text-zinc-900">
                Account
              </SheetTitle>
              <SheetDescription className="text-zinc-500">
                Signed in as{" "}
                <span className="font-medium text-zinc-700">
                  {accountEmail ?? "Loading…"}
                </span>
              </SheetDescription>
            </SheetHeader>
            <div className="flex flex-col gap-1 p-4">
              <button type="button" className={drawerLinkClass}>
                <User className="mr-2 size-4" />
                Profile
              </button>
              <button type="button" className={drawerLinkClass}>
                Billing & plan
              </button>
              <Separator className="my-2" />
              <button
                type="button"
                className={cn(
                  drawerLinkClass,
                  "text-red-600 hover:bg-red-50 hover:text-red-700"
                )}
              >
                <LogOut className="mr-2 size-4" />
                Log out
              </button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  )
}

export function ShellProvider({ children }: { children: React.ReactNode }) {
  const [mobileSidebarOpen, setMobileSidebarOpen] = React.useState(false)
  const [rightPanel, setRightPanel] = React.useState<RightPanelId | null>(null)

  const closeRightPanel = React.useCallback(() => setRightPanel(null), [])

  const value = React.useMemo<ShellContextValue>(
    () => ({
      mobileSidebarOpen,
      setMobileSidebarOpen,
      rightPanel,
      openRightPanel: setRightPanel,
      closeRightPanel,
    }),
    [mobileSidebarOpen, rightPanel, closeRightPanel]
  )

  return (
    <ShellContext.Provider value={value}>
      {children}
      <RightPanelSheet
        panel={rightPanel}
        onOpenChange={(next) => {
          if (!next) closeRightPanel()
        }}
      />
    </ShellContext.Provider>
  )
}

export function useShell() {
  const ctx = React.useContext(ShellContext)
  if (!ctx) {
    throw new Error("useShell must be used within ShellProvider")
  }
  return ctx
}
