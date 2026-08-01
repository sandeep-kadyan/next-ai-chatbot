import { prisma } from "@/lib/prisma"
import { SecondaryPageShell } from "@/components/custom/secondary-page-shell"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export default async function UpgradePage() {
  const plans = await prisma.plan.findMany({
    orderBy: { priceMonthly: "asc" },
  })

  return (
    <SecondaryPageShell
      eyebrow="Paraogle"
      title="Upgrade"
      description="Pricing plans are loaded from the backend (admin-managed)."
    >
      <div className="grid gap-4 lg:grid-cols-3">
        {plans.map((p) => (
          <Card
            key={p.id}
            className="rounded-2xl border-zinc-200/90 bg-white shadow-sm"
          >
            <CardContent className="p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="text-lg font-semibold text-zinc-900">
                    {p.name}
                  </h2>
                  {p.tagline ? (
                    <p className="mt-1 text-sm text-zinc-600">{p.tagline}</p>
                  ) : null}
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold text-zinc-900">
                    {p.priceMonthly === 0 ? "$0" : `$${p.priceMonthly}`}
                  </div>
                  <div className="text-xs text-zinc-500">/ month</div>
                </div>
              </div>

              <ul className="mt-5 space-y-2">
                {(p.features as unknown as string[]).map((f, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="mt-1 size-1.5 rounded-full bg-violet-600" />
                    <span className="text-sm text-zinc-700">{f}</span>
                  </li>
                ))}
              </ul>

              <Button
                className="mt-6 w-full rounded-xl bg-violet-600 hover:bg-violet-700"
                type="button"
              >
                Choose {p.name}
              </Button>
              <p className="mt-2 text-center text-xs text-zinc-500">
                Checkout is a demo UI for now.
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </SecondaryPageShell>
  )
}

