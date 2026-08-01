import { NextResponse, type NextRequest } from "next/server"

import { prisma } from "@/lib/prisma"
import { assertAdmin } from "@/lib/admin-auth"

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url)
  const q = (searchParams.get("q") ?? "").trim()
  const categoryId = searchParams.get("categoryId") ?? undefined

  const where =
    q && q.length > 0
      ? {
          AND: [
            categoryId ? { categoryId } : {},
            {
              OR: [
                { title: { contains: q, mode: "insensitive" as const } },
                { body: { contains: q, mode: "insensitive" as const } },
              ],
            },
          ],
        }
      : categoryId
        ? { categoryId }
        : {}

  const rows = await prisma.prompt.findMany({
    where,
    orderBy: { createdAt: "desc" },
    include: { category: true },
    take: 200,
  })

  return NextResponse.json({
    prompts: rows.map((p) => ({
      id: p.id,
      title: p.title,
      description: p.description,
      body: p.body,
      categoryId: p.categoryId,
      categoryName: p.category.name,
    })),
  })
}

export async function POST(req: NextRequest) {
  const publicCreate =
    process.env.PROMPTS_PUBLIC_CREATE === "1" ||
    process.env.NODE_ENV === "development"
  if (!publicCreate) {
    const admin = await assertAdmin(req)
    if (!admin.ok) {
      return NextResponse.json({ error: admin.error }, { status: admin.status })
    }
  }

  let body: unknown
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 })
  }

  const payload = body as Partial<{
    title: string
    description: string | null
    body: string
    categoryId: string
  }>

  if (!payload.title || !payload.body || !payload.categoryId) {
    return NextResponse.json(
      { error: "`title`, `body`, and `categoryId` are required" },
      { status: 400 }
    )
  }

  const created = await prisma.prompt.create({
    data: {
      id: crypto.randomUUID(),
      title: payload.title.trim(),
      description: payload.description ?? null,
      body: payload.body.trim(),
      categoryId: payload.categoryId,
    },
  })

  return NextResponse.json({
    ok: true,
    prompt: created,
  })
}

