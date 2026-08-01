import {
  Image as ImageIcon,
  LayoutGrid,
  Mic,
  Pencil,
} from "lucide-react"

import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"

const ITEMS = [
  {
    icon: Pencil,
    title: "Ask complex questions",
    prompt:
      '"Who won the Academy Award for Best Actor in 2022, and what film was it for?"',
    iconBg: "bg-violet-100 text-violet-600",
  },
  {
    icon: ImageIcon,
    title: "Create digital artwork",
    prompt:
      '"A serene Japanese garden at sunrise, watercolor style, soft pastels."',
    iconBg: "bg-fuchsia-100 text-fuchsia-600",
  },
  {
    icon: Mic,
    title: "Give voice commands",
    prompt: '"Summarize my last three emails and list action items."',
    iconBg: "bg-blue-100 text-blue-600",
  },
  {
    icon: LayoutGrid,
    title: "Generate professional content",
    prompt:
      '"Outline a one-pager for a B2B SaaS product launch including key benefits."',
    iconBg: "bg-emerald-100 text-emerald-600",
  },
] as const

export function PromptSuggestionGrid() {
  return (
    <div className="mx-auto grid max-w-6xl grid-cols-1 gap-4 px-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4 lg:px-6">
      {ITEMS.map(({ icon: Icon, title, prompt, iconBg }) => (
        <Card
          key={title}
          className="border-zinc-200/90 shadow-sm transition-shadow hover:shadow-md rounded-2xl"
        >
          <CardContent className="p-5">
            <div
              className={cn(
                "mb-4 flex size-11 items-center justify-center rounded-full",
                iconBg
              )}
            >
              <Icon className="size-5" strokeWidth={2} />
            </div>
            <h3 className="mb-3 text-sm font-semibold leading-snug text-zinc-900">
              {title}
            </h3>
            <div className="rounded-xl border border-zinc-100 bg-zinc-50/80 px-3 py-3 text-xs leading-relaxed text-zinc-600">
              {prompt}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
