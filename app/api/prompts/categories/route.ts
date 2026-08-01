import { NextResponse } from "next/server"

import { prisma } from "@/lib/prisma"

export async function GET() {
  const rows = await prisma.promptCategory.findMany({
    orderBy: { createdAt: "asc" },
  })

  return NextResponse.json({
    categories: rows.map((c) => ({ id: c.id, name: c.name })),
  })
}

