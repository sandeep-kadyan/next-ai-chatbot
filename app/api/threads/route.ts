import { NextResponse } from "next/server"

import { prisma } from "@/lib/prisma"
import {
  ensureThreadsNotEmpty,
  threadToChatThread,
} from "@/lib/thread-db"

export async function GET() {
  try {
    await ensureThreadsNotEmpty()
    const rows = await prisma.thread.findMany({
      orderBy: { updatedAt: "desc" },
      include: { messages: { orderBy: { createdAt: "asc" } } },
    })
    return NextResponse.json({
      threads: rows.map(threadToChatThread),
    })
  } catch (e) {
    console.error("[GET /api/threads]", e)
    return NextResponse.json(
      { error: "Failed to load conversations" },
      { status: 500 }
    )
  }
}
