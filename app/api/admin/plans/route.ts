import { NextResponse, type NextRequest } from "next/server"

import { prisma } from "@/lib/prisma"
import { assertAdmin } from "@/lib/admin-auth"

export async function POST(req: NextRequest) {
  const admin = await assertAdmin(req)
  if (!admin.ok) {
    return NextResponse.json({ error: admin.error }, { status: admin.status })
  }

  let body: unknown
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 })
  }

  const payload = body as Partial<{
    id: string
    name: string
    tagline: string | null
    priceMonthly: number
    features: string[]
  }>

  if (!payload.id || !payload.name) {
    return NextResponse.json(
      { error: "`id` and `name` are required" },
      { status: 400 }
    )
  }
  if (typeof payload.priceMonthly !== "number" || payload.priceMonthly < 0) {
    return NextResponse.json(
      { error: "`priceMonthly` must be a non-negative number" },
      { status: 400 }
    )
  }
  const features =
    Array.isArray(payload.features) && payload.features.every((f) => typeof f === "string")
      ? payload.features
      : []

  const plan = await prisma.plan.upsert({
    where: { id: payload.id },
    update: {
      name: payload.name,
      tagline: payload.tagline ?? null,
      priceMonthly: payload.priceMonthly,
      features,
    },
    create: {
      id: payload.id,
      name: payload.name,
      tagline: payload.tagline ?? null,
      priceMonthly: payload.priceMonthly,
      features,
    },
  })

  return NextResponse.json({
    ok: true,
    plan: {
      id: plan.id,
      name: plan.name,
      tagline: plan.tagline,
      priceMonthly: plan.priceMonthly,
      features: plan.features as unknown,
    },
  })
}

