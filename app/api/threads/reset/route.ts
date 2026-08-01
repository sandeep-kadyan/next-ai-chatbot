import { NextResponse } from "next/server"

import { seedDemoThreads } from "@/lib/thread-db"

function assertResetSecret(req: Request): boolean {
  const secret = process.env.THREADS_RESET_SECRET
  if (!secret) return true
  return req.headers.get("x-threads-reset-secret") === secret
}

/**
 * Destructive: replaces all threads with demo seed data.
 * When THREADS_RESET_SECRET is set, send header x-threads-reset-secret.
 */
export async function POST(req: Request) {
  if (!assertResetSecret(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }
  try {
    await seedDemoThreads()
    return NextResponse.json({ ok: true })
  } catch (e) {
    console.error("[POST /api/threads/reset]", e)
    return NextResponse.json({ error: "Reset failed" }, { status: 500 })
  }
}
