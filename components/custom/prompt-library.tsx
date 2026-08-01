"use client"

import * as React from "react"
import { Plus, Search, Sparkles } from "lucide-react"

import { toast } from "sonner"

import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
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

type Category = { id: string; name: string }

type PromptRow = {
  id: string
  title: string
  description: string | null
  body: string
  categoryId: string
  categoryName: string
}

export function PromptLibrary() {
  const [categories, setCategories] = React.useState<Category[]>([])
  const [prompts, setPrompts] = React.useState<PromptRow[]>([])

  const [q, setQ] = React.useState("")
  const [categoryId, setCategoryId] = React.useState<string>("all")
  const [loading, setLoading] = React.useState(true)

  const [addOpen, setAddOpen] = React.useState(false)
  const [newTitle, setNewTitle] = React.useState("")
  const [newBody, setNewBody] = React.useState("")
  const [newCategoryId, setNewCategoryId] = React.useState<string>("")
  const [submitting, setSubmitting] = React.useState(false)

  React.useEffect(() => {
    let cancelled = false
    ;(async () => {
      const res = await fetch("/api/prompts/categories")
      const data = (await res.json().catch(() => ({}))) as {
        categories?: Category[]
        error?: string
      }
      if (!res.ok) {
        toast.error(data.error ?? "Failed to load prompt categories")
        return
      }
      if (cancelled) return
      const cats = data.categories ?? []
      setCategories(cats)
      setCategoryId((prev) => (prev === "all" ? "all" : prev))
      setNewCategoryId(cats[0]?.id ?? "")
    })()
    return () => {
      cancelled = true
    }
  }, [])

  React.useEffect(() => {
    const controller = new AbortController()

    const run = async () => {
      setLoading(true)
      try {
        const params = new URLSearchParams()
        if (q.trim()) params.set("q", q.trim())
        if (categoryId !== "all") params.set("categoryId", categoryId)

        const res = await fetch(`/api/prompts?${params.toString()}`, {
          signal: controller.signal,
        })
        const data = (await res.json().catch(() => ({}))) as {
          prompts?: PromptRow[]
          error?: string
        }

        if (!res.ok) {
          throw new Error(data.error ?? "Failed to load prompts")
        }
        setPrompts(data.prompts ?? [])
      } catch (e) {
        if (controller.signal.aborted) return
        toast.error(e instanceof Error ? e.message : "Could not load prompts")
      } finally {
        setLoading(false)
      }
    }

    // Simple debounce so it feels “real-time” without spamming the server.
    const t = window.setTimeout(run, 180)
    return () => {
      window.clearTimeout(t)
      controller.abort()
    }
  }, [q, categoryId])

  const onCreate = async () => {
    const title = newTitle.trim()
    const body = newBody.trim()
    if (!title || !body || !newCategoryId) {
      toast.error("Please fill title, body, and category.")
      return
    }

    setSubmitting(true)
    try {
      const res = await fetch("/api/prompts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          body,
          description: null,
          categoryId: newCategoryId,
        }),
      })
      const data = (await res.json().catch(() => ({}))) as {
        error?: string
      }
      if (!res.ok) {
        throw new Error(data.error ?? "Create failed")
      }
      toast.success("Prompt added")
      setAddOpen(false)
      setNewTitle("")
      setNewBody("")
      // Refetch via query effect
      setQ((prev) => prev)
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Could not create prompt")
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-sm">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-zinc-500" />
          <Input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search prompts..."
            className="h-10 rounded-xl border-zinc-200 bg-white pl-9"
          />
        </div>

        <div className="w-full sm:max-w-xs">
          <Select
            value={categoryId}
            onValueChange={(v) => setCategoryId(v ?? "all")}
          >
            <SelectTrigger className="h-10 rounded-xl border-zinc-200 bg-white">
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All categories</SelectItem>
              {categories.map((c) => (
                <SelectItem key={c.id} value={c.id}>
                  {c.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Card
          className="cursor-pointer rounded-2xl border-dashed border-zinc-200 bg-white/60 transition-shadow hover:shadow-md"
          onClick={() => setAddOpen(true)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") setAddOpen(true)
          }}
        >
          <CardContent className="p-5">
            <div className="flex size-11 items-center justify-center rounded-full bg-zinc-100 text-zinc-700">
              <Plus className="size-5" />
            </div>
            <h3 className="mt-4 text-sm font-semibold text-zinc-900">
              Add new prompt
            </h3>
            <p className="mt-2 text-sm text-zinc-500">
              Create a custom starter for your workspace.
            </p>
          </CardContent>
        </Card>

        {loading ? (
          <div className="col-span-full rounded-2xl border border-zinc-200 bg-white p-6 text-center text-sm text-zinc-500">
            Loading prompts…
          </div>
        ) : prompts.length === 0 ? (
          <div className="col-span-full rounded-2xl border border-zinc-200 bg-white p-6 text-center text-sm text-zinc-500">
            No prompts match your search.
          </div>
        ) : (
          prompts.map((p) => (
            <Card
              key={p.id}
              className="rounded-2xl border-zinc-200/90 bg-white shadow-sm transition-shadow hover:shadow-md"
            >
              <CardContent className="p-5">
                <div className="flex items-center justify-between gap-3">
                  <div className="inline-flex items-center gap-2">
                    <Sparkles className="size-4 text-violet-600" />
                    <h3 className="text-sm font-semibold text-zinc-900">
                      {p.title}
                    </h3>
                  </div>
                  <span className="rounded-full border border-zinc-200 bg-zinc-50 px-2 py-0.5 text-xs text-zinc-600">
                    {p.categoryName}
                  </span>
                </div>

                {p.description ? (
                  <p className="mt-3 text-sm text-zinc-600">{p.description}</p>
                ) : null}

                <p className="mt-3 whitespace-pre-wrap rounded-xl border border-zinc-100 bg-zinc-50/70 px-3 py-3 text-xs leading-relaxed text-zinc-600">
                  {p.body}
                </p>
              </CardContent>
            </Card>
          ))
        )}
      </div>

      <AlertDialog open={addOpen} onOpenChange={setAddOpen}>
        <AlertDialogContent className="border-zinc-200 bg-white text-zinc-900">
          <AlertDialogHeader>
            <AlertDialogTitle>Add a new prompt</AlertDialogTitle>
            <AlertDialogDescription className="text-zinc-600">
              This is a lightweight demo create flow. We’ll connect it to a
              richer editor later.
            </AlertDialogDescription>
          </AlertDialogHeader>

          <div className="space-y-3">
            <div className="space-y-1">
              <label className="text-sm font-medium text-zinc-900">
                Title
              </label>
              <Input
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="e.g. Write an email follow-up"
                className="rounded-xl border-zinc-200 bg-white"
              />
            </div>

            <div className="space-y-1">
              <label className="text-sm font-medium text-zinc-900">
                Category
              </label>
              <Select
                value={newCategoryId}
                onValueChange={(v) => setNewCategoryId(v ?? "")}
              >
                <SelectTrigger className="h-10 rounded-xl border-zinc-200 bg-white">
                  <SelectValue placeholder="Pick a category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((c) => (
                    <SelectItem key={c.id} value={c.id}>
                      {c.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1">
              <label className="text-sm font-medium text-zinc-900">Body</label>
              <textarea
                value={newBody}
                onChange={(e) => setNewBody(e.target.value)}
                rows={6}
                placeholder="Write the prompt template..."
                className="w-full rounded-xl border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500/40"
              />
            </div>
          </div>

          <AlertDialogFooter>
            <AlertDialogCancel disabled={submitting}>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => void onCreate()}
              className="bg-violet-600 hover:bg-violet-700"
              disabled={submitting}
            >
              {submitting ? "Saving…" : "Save prompt"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}

