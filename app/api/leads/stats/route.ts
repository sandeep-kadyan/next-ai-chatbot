import { NextResponse } from "next/server"

import { prisma } from "@/lib/prisma"

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url)
  const affiliateCode = searchParams.get("affiliateCode")?.trim() ?? ""
  if (!affiliateCode) {
    return NextResponse.json({ error: "`affiliateCode` is required" }, { status: 400 })
  }

  const [total, converted] = await Promise.all([
    prisma.lead.count({ where: { affiliateCode } }),
    prisma.lead.count({ where: { affiliateCode, converted: true } }),
  ])

  // Demo: $5 per converted lead. Wire to your actual billing/referrals later.
  const earningsUsd = converted * 5

  return NextResponse.json({ total, converted, earningsUsd })
}

