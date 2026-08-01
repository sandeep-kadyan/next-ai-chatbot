import { NextResponse } from "next/server"

import { prisma } from "@/lib/prisma"

export async function POST(req: Request) {
  let body: unknown
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 })
  }

  const payload = body as Partial<{
    affiliateCode: string
    source: string
  }>

  const affiliateCode = payload.affiliateCode?.trim()
  const source = payload.source?.trim() || null

  if (!affiliateCode) {
    return NextResponse.json(
      { error: "`affiliateCode` is required" },
      { status: 400 }
    )
  }

  // Demo behavior: track clicks as non-converted until you wire conversion later.
  const created = await prisma.lead.create({
    data: {
      affiliateCode,
      source,
      converted: false,
    },
  })

  return NextResponse.json({
    ok: true,
    lead: { id: created.id, converted: created.converted },
  })
}

