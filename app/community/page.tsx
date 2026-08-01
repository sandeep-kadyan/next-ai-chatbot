import { SecondaryPageShell } from "@/components/custom/secondary-page-shell"
import { Card, CardContent } from "@/components/ui/card"
import { DiscordIcon } from "@/components/custom/discord-icon"
import { Mail, Share2 } from "lucide-react"

export default function CommunityPage() {
  return (
    <SecondaryPageShell
      title="Community"
      description="Connect with other Paraogle users — layout aligned with your landing experience."
    >
      <div className="grid gap-4 md:grid-cols-2">
        {[
          {
            id: "discord",
            title: "Join Discord",
            description: "Share prompts, ask questions, get product updates.",
            href: "https://discord.com",
            Icon: DiscordIcon,
            iconClass:
              "bg-indigo-100 text-indigo-600",
          },
          {
            id: "twitter",
            title: "Follow on X",
            description: "Launch notes, prompt drops, and community highlights.",
            href: "https://x.com",
            Icon: Share2,
            iconClass: "bg-black/5 text-zinc-900",
          },
          {
            id: "linkedin",
            title: "LinkedIn",
            description: "For creators and teams — updates and announcements.",
            href: "https://linkedin.com",
            Icon: Mail,
            iconClass: "bg-blue-100 text-blue-700",
          },
          {
            id: "youtube",
            title: "YouTube",
            description: "Tutorials, workflow breakdowns, and short demos.",
            href: "https://youtube.com",
            Icon: Mail,
            iconClass: "bg-red-100 text-red-700",
          },
          {
            id: "github",
            title: "GitHub",
            description: "Open ideas and sample prompt templates.",
            href: "https://github.com",
            Icon: Share2,
            iconClass: "bg-zinc-100 text-zinc-800",
          },
          {
            id: "newsletter",
            title: "Newsletter",
            description: "Get a weekly prompt and product updates.",
            href: "/prompts",
            Icon: Mail,
            iconClass:
              "bg-violet-100 text-violet-700",
          },
        ].map((s) => (
          <Card
            key={s.id}
            className="rounded-2xl border-zinc-200/90 shadow-sm"
          >
            <CardContent className="flex flex-col gap-4 p-6 text-center sm:items-start sm:text-left">
              <div
                className={`flex size-14 items-center justify-center rounded-2xl ${s.iconClass}`}
              >
                <s.Icon className="size-8" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-zinc-900">
                  {s.title}
                </h2>
                <p className="mt-1 text-sm text-zinc-600">
                  {s.description}
                </p>
              </div>
              <div>
                <a
                  href={s.href}
                  target={s.href.startsWith("http") ? "_blank" : undefined}
                  rel={s.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="inline-flex rounded-xl bg-violet-600 px-4 py-2 text-sm font-medium text-white hover:bg-violet-700"
                >
                  Open
                </a>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </SecondaryPageShell>
  )
}
