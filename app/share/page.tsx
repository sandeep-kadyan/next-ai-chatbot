import Link from "next/link"
import { redirect } from "next/navigation"

import { prisma } from "@/lib/prisma"
import { SecondaryPageShell } from "@/components/custom/secondary-page-shell"

export default async function SharePage({
  searchParams,
}: {
  searchParams?: Promise<{ ref?: string }>
}) {
  const ref = (await searchParams)?.ref?.trim()
  if (!ref) redirect("/")

  // Record the lead immediately when someone lands on the affiliate page.
  await prisma.lead.create({
    data: {
      affiliateCode: ref,
      source: "share_landing",
      converted: process.env.NODE_ENV === "development",
    },
  })

  return (
    <SecondaryPageShell
      eyebrow="Paraogle"
      title="Welcome to Paraogle"
      description="Thanks for clicking the affiliate link. We’ll keep this demo flow lightweight."
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-zinc-200/90 bg-white p-6 shadow-sm">
          <p className="text-sm font-medium text-zinc-900">What happens next</p>
          <p className="mt-2 text-sm text-zinc-600">
            In production, this is where you’d wire onboarding + conversion.
            For now we track the lead click.
          </p>
          <div className="mt-5">
            <Link
              href="/"
              className="inline-flex h-10 items-center justify-center rounded-xl border border-violet-200 bg-white px-4 text-sm font-medium text-violet-800 shadow-sm transition-colors hover:bg-violet-50"
            >
              Go to chat
            </Link>
          </div>
        </div>

        <div className="rounded-2xl border border-zinc-200/90 bg-zinc-50/40 p-6 shadow-sm">
          <p className="text-sm font-medium text-zinc-900">Earn feature (affiliate)</p>
          <p className="mt-2 text-sm text-zinc-600">
            Your affiliate earnings are calculated after converted leads are
            recorded. This is dummy for now.
          </p>
        </div>
      </div>
    </SecondaryPageShell>
  )
}

