import { NextResponse } from "next/server"

import { prisma } from "@/lib/prisma"

export async function GET() {
  const rows = await prisma.plan.findMany({
    orderBy: { priceMonthly: "asc" },
  })

  return NextResponse.json({
    plans: rows.map((p) => ({
      id: p.id,
      name: p.name,
      tagline: p.tagline,
      priceMonthly: p.priceMonthly,
      features: p.features as unknown,
    })),
  })
}

